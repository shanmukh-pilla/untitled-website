/* One tree, grown in code. tree(canvas) returns { size, render }.
   render(g, t, yaw): g is growth from 0 (seed) to 1 (full), t is time in seconds for the wind. */
window.tree = (canvas, { low = false, ground = true, keep = false } = {}) => {
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z);
  let seed = 11; const R = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: keep });
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 200), root = new T.Group(); scene.add(root);

  /* The crown is one uneven, rounded volume. Branches grow from a leading stem towards points scattered inside it. */
  const jit = k => V(R() - .5, R() - .5, R() - .5).multiplyScalar(k), mid = V(.08, 4.25, 0);
  const edge = u => { const a = Math.atan2(u.z, u.x); return 1 + .06 * Math.sin(a * 3 + 1 + u.y * 2) + .05 * Math.sin(a * 5 + u.y * 5) + .035 * Math.sin(u.y * 6 + a * 2) - (u.y < -.25 ? .2 * (-.25 - u.y) : 0) };
  const inside = () => { const u = jit(1).normalize(), k = Math.pow(R(), .38) * edge(u); return V(mid.x + u.x * k * 2.62, mid.y + u.y * k * (u.y > 0 ? 2.3 : 1.95), mid.z + u.z * k * 2.45) };
  const goals = Array.from({ length: low ? 1500 : 2400 }, () => ({ p: inside(), n: 0, d: 1e9 }));
  const N = [], add = (p, up) => { N.push({ p, up, len: up < 0 ? 0 : N[up].len + p.distanceTo(N[up].p), kids: 0, r: 0 }); return N.length - 1 };
  let tip = add(V(0, 0, 0), -1); for (let i = 1; i < 30; i++) tip = add(V(Math.sin(i * .21) * .13 + i * .002, i * .138, Math.cos(i * .19) * .11 - .11), tip);
  const STEP = .13; let from = 0, open = goals;
  for (let it = 0; it < 120 && open.length; it++) {
    for (const g of open) for (let i = Math.max(from, 11); i < N.length; i++) { const q = N[i].p, dx = g.p.x - q.x, dy = g.p.y - q.y, dz = g.p.z - q.z, d = dx * dx + dy * dy + dz * dz; if (d < g.d) { g.d = d; g.n = i } }
    from = N.length; open = open.filter(g => g.d > .045); const pull = new Map();
    for (const g of open) { const v = pull.get(g.n) || V(0, 0, 0); v.add(g.p.clone().sub(N[g.n].p).normalize()); pull.set(g.n, v) }
    if (!pull.size) break;
    for (const [i, v] of pull) { v.normalize(); if (N[i].dir) v.addScaledVector(N[i].dir, .75); v.add(jit(.5)).add(V(0, .1, 0)).normalize(); N[add(N[i].p.clone().addScaledVector(v, STEP), i)].dir = v }
  }
  const next = new Map(); N.forEach((n, i) => { if (n.up >= 0 && !next.has(n.up)) next.set(n.up, i) });
  for (let s = 0; s < 3; s++) N.forEach((n, i) => { if (i > 29 && next.has(i)) n.p.multiplyScalar(2).add(N[n.up].p).add(N[next.get(i)].p).multiplyScalar(.25) });
  for (let i = N.length - 1; i >= 0; i--) { const n = N[i]; n.r = n.kids ? Math.pow(n.kids, 1 / 2.25) : .008; if (n.up >= 0) N[n.up].kids += Math.pow(n.r, 2.25) }
  const far = Math.max(...N.map(n => n.len)), born = n => .06 * n.len / far, base = N[0].r;
  N.forEach(n => { const k = n.r / base; n.r = Math.max(.0055, n.r * (1 + (.215 / base - 1) * Math.min(1, k * 3))) });

  const wind = `uniform float g,t;vec3 blow(vec3 p){float h=max(p.y,0.)*.16;h*=h;return p+vec3(sin(t*.7+p.y*.35)*.07+sin(t*1.3+p.x*.8)*.025,0.,cos(t*.55+p.x*.4)*.05)*h;}`;
  const U = { g: { value: 1 }, t: { value: 0 }, L: { value: V(-.5, .72, .48).normalize() } };

  /* Real shadow: the tree is seen once from the sun, and every leaf checks how much stands in its light. */
  const sun = new T.OrthographicCamera(-3.7, 3.7, 3.7, -3.7, .1, 24); sun.position.copy(mid).addScaledVector(U.L.value, 12); sun.lookAt(mid); sun.updateMatrixWorld(); sun.updateProjectionMatrix();
  const depth = new T.WebGLRenderTarget(1024, 1024, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); U.sm = { value: depth.texture }; U.sv = { value: new T.Matrix4().multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse) };
  const SHADE = `uniform sampler2D sm;uniform mat4 sv;float lit(vec3 p,float bias){vec4 q=sv*vec4(p,1.);vec3 c=q.xyz*.5+.5;float s=0.;for(int i=0;i<9;i++){vec2 o=vec2(float(i-(i/3)*3)-1.,float(i/3)-1.)*.0055;vec4 d=texture2D(sm,c.xy+o);s+=exp(-max(0.,c.z-dot(d.rg,vec2(1.,1./255.))-bias/24.)*24.*1.5);}return s/9.;}`;
  const PACK = `void main(){float z=gl_FragCoord.z*255.;gl_FragColor=vec4(floor(z)/255.,fract(z),0.,1.);}`;

  /* Trunk and branches */
  { const pos = [], nor = [], bir = [], rad = [], idx = [], up = V(0, 1, 0);
    N.forEach(n => n.q = new T.Quaternion().setFromUnitVectors(up, n.up < 0 ? up : n.p.clone().sub(N[n.up].p).normalize()));
    N.forEach((n, i) => { if (n.up < 0) return; const a = N[n.up], S = a.r > .05 ? 12 : 4; const o = pos.length / 3;
      for (const m of [a, n]) for (let s = 0; s < S; s++) { const w = s / S * Math.PI * 2, d = V(Math.cos(w), 0, Math.sin(w)).applyQuaternion(m.q), size = Math.min(m.r, n.r * 1.25), flare = m.len < .9 ? 1 + Math.pow(1 - m.len / .9, 2.2) * (.8 + .35 * Math.sin(w * 3 + 1)) : 1; pos.push(m.p.x, m.p.y, m.p.z); nor.push(d.x, d.y, d.z); bir.push(born(m)); rad.push(size * flare) }
      for (let s = 0; s < S; s++) { const e = (s + 1) % S; idx.push(o + s, o + S + s, o + e, o + e, o + S + s, o + S + e) } });
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); G.setAttribute('b', new T.Float32BufferAttribute(bir, 1)); G.setAttribute('r', new T.Float32BufferAttribute(rad, 1)); G.setIndex(idx);
    const m = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: wind + `attribute float b,r;varying vec3 n,w;varying float th;void main(){th=r;n=normal;w=position;float k=smoothstep(b,b+.08,g)*mix(.42,1.,g);vec3 p=blow(position)+normal*r*k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `uniform vec3 L;varying vec3 n,w;varying float th;void main(){float l=dot(normalize(n),L)*.5+.5;float s=smoothstep(2.4,4.,w.y);vec3 c=mix(vec3(.33,.26,.23),vec3(.66,.54,.46),l*l);float a=atan(n.x,n.z),y=w.y;float q=a*11.+sin(y*2.3+a*2.)*1.3+sin(y*6.1+a*5.)*.55;float b=pow(abs(sin(q)),.6)*.7+.3*abs(sin(q*2.3+y*4.));c*=mix(1.,.74+.36*b,smoothstep(.03,.1,th));c*=mix(1.04,.74,smoothstep(.9,2.5,y));c=mix(c,c*vec3(.8,.84,.76),s);gl_FragColor=vec4(mix(vec3(.24,.42,.22),c,smoothstep(.009,.02,th)),1.);}` })); m.frustumCulled = false; root.add(m) }

  /* Leaves */
  { const shape = [0, 0, 0, -.2, .3, .06, .2, .3, .06, -.19, .62, .05, .19, .62, .05, 0, 1, -.06, 0, .45, 0], tri = [0, 6, 1, 0, 2, 6, 1, 6, 3, 2, 4, 6, 3, 6, 5, 6, 4, 5], P = [], Q = [], Nn = [], A = [], spots = [];
    const twigs = N.filter(n => n.p.y > 2.2 && n.r < .0125), per = (low ? 30000 : 76000) / twigs.length;
    for (const n of twigs) { let a = n; for (let i = 0; i < 7 && a.up >= 0; i++) a = N[a.up]; const lean = n.p.clone().sub(a.p).normalize();
      for (let i = R(); i < per; i++) { const p = n.p.clone().add(jit(.36)), all = p.clone().sub(mid).multiply(V(.38, .43, .4)), z = jit(1.1).add(lean.clone().multiplyScalar(.7)).add(V(0, -.28, 0)).normalize();
        const m = all.clone().multiplyScalar(.75).add(lean.clone().multiplyScalar(.55)).add(jit(1.1)).normalize(), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), z).multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), R() * 6.28));
        P.push(p.x, p.y, p.z); Q.push(q.x, q.y, q.z, q.w); Nn.push(m.x, m.y, m.z, Math.min(1, all.length())); A.push(born(n) + .01 + R() * .05, .062 + R() * .056, R()); spots.push(p) } }
    const G = new T.InstancedBufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(shape, 3)); G.setIndex(tri);
    for (const [k, a, n] of [['p', P, 3], ['q', Q, 4], ['n', Nn, 4], ['a', A, 3]]) G.setAttribute(k, new T.InstancedBufferAttribute(new Float32Array(a), n)); G.instanceCount = P.length / 3;
    const place = `float s=a.y*smoothstep(a.x,a.x+.08,g)*mix(2.3,1.,g)*smoothstep(0.,.12,mix(.34,1.12,g)-a.z);vec3 v=position*s;float f=sin(t*(1.6+a.z)+a.z*40.)*.16;v.xz+=v.y*f;v=v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);`;
    const dark = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: wind + `attribute vec3 p;attribute vec4 q,n;attribute vec3 a;void main(){` + place + `gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.);}`, fragmentShader: PACK })); dark.frustumCulled = false;
    const m = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: wind + SHADE + `attribute vec3 p;attribute vec4 q,n;attribute vec3 a;varying vec3 c;uniform vec3 L;
      void main(){` + place + `float sh=lit(p,.16),l=dot(n.xyz,L),front=clamp(l,0.,1.),sky=.5+.5*n.y,deep=smoothstep(.25,1.,n.w);
      float b=.1+.16*sky+.12*deep+(front*.62+.1)*sh+(a.z-.5)*.13+(step(0.,position.x)-.5)*.05+position.y*.05;
      vec3 col=mix(vec3(.1,.27,.19),vec3(.25,.48,.27),smoothstep(.12,.44,b));col=mix(col,vec3(.47,.66,.32),smoothstep(.4,.72,b));col=mix(col,vec3(.68,.82,.45),smoothstep(.7,1.08,b));
      c=mix(col,vec3(.6,.68,.34),step(.93,fract(a.z*7.3))*.3*sh);gl_Position=projectionMatrix*modelViewMatrix*vec4(blow(p)+v,1.);}`,
      fragmentShader: `varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; root.add(m);
    const look = new T.Scene(); look.add(dark); U.sm.value = null; gl.setClearColor(0xffffff, 1); gl.setRenderTarget(depth); gl.clear(); gl.render(look, sun); gl.setRenderTarget(null); gl.setClearColor(0, 0); U.sm.value = depth.texture;

    /* A calm hill with the tree's own shadow */
    if (ground) { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#000'; x.globalAlpha = .035; const l = U.L.value;
      for (const p of spots) { const k = p.y / l.y, X = (p.x - l.x * k) / 12 * 512 + 180, Y = (p.z - l.z * k) / 12 * 512 + 360; x.beginPath(); x.ellipse(X, Y, 4.5, 3.2, R() * 3, 0, 7); x.fill() }
      x.globalAlpha = .55; x.lineCap = 'round'; for (const n of N) if (n.up >= 0 && n.r > .02) { const a = N[n.up]; x.lineWidth = n.r * 2 / 12 * 512; x.beginPath(); for (const [m, f] of [[a, 'moveTo'], [n, 'lineTo']]) { const k = m.p.y / l.y; x[f]((m.p.x - l.x * k) / 12 * 512 + 180, (m.p.z - l.z * k) / 12 * 512 + 360) } x.stroke() }
      const tx = new T.CanvasTexture(cv); tx.flipY = false;
      const H = new T.PlaneGeometry(160, 60, 160, 60); H.rotateX(-Math.PI / 2); H.translate(0, 0, -6); const a = H.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Z = a.getZ(i); a.setY(i, -(X * X * .0016 + Math.max(0, Z * Z) * .006) + Math.sin(X * .13 + 1) * .0) }
      const hill = new T.Mesh(H, new T.ShaderMaterial({ uniforms: { ...U, s: { value: tx } }, vertexShader: `varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `uniform sampler2D s;uniform float g;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){float z=smoothstep(-16.,9.,w.z);vec3 c=mix(vec3(.72,.83,.6),vec3(.5,.69,.38),z);c+=(no(w.xz*vec2(.35,.7))-.5)*.03+(no(w.xz*vec2(16.,5.))-.5)*.035*z;
        vec2 u=(w.xz/(.1+.9*g)*512./12.+vec2(180.,360.))/512.;float k=0.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)k=texture2D(s,u).a;c=mix(c,vec3(.2,.42,.26),k*.62*smoothstep(.1,.5,g));gl_FragColor=vec4(c,1.);}` })); scene.add(hill);
      const gp = [], ga = [], n = low ? 6000 : 20000; for (let i = 0; i < n; i++) { const k = 10 * Math.sqrt(R()), b = R() * 6.283, X = Math.cos(b) * k * 1.6, Z = Math.sin(b) * k * .75 + 1; gp.push(X, -(X * X * .0016 + Math.max(0, Z * Z) * .006), Z); ga.push(R(), (.035 + R() * .075) * (1.1 - k / 12), R() * 6.28) }
      const B = new T.InstancedBufferGeometry(); B.setAttribute('position', new T.Float32BufferAttribute([-.09, 0, 0, .09, 0, 0, 0, 1, 0], 3)); B.setAttribute('p', new T.InstancedBufferAttribute(new Float32Array(gp), 3)); B.setAttribute('a', new T.InstancedBufferAttribute(new Float32Array(ga), 3)); B.instanceCount = n;
      const grass = new T.Mesh(B, new T.ShaderMaterial({ uniforms: { ...U, s: { value: tx } }, side: T.DoubleSide, vertexShader: `uniform float t,g;uniform sampler2D s;attribute vec3 p,a;varying vec3 c;void main(){vec3 v=position*a.y;v.x=position.x*a.y*cos(a.z)+position.y*a.y*(.4*sin(a.z*3.)+.15*sin(t*1.3+p.x+p.z));v.z=position.x*a.y*sin(a.z);
        float z=smoothstep(-16.,9.,p.z);c=mix(vec3(.72,.83,.6),vec3(.5,.69,.38),z)*(.95+position.y*.1+a.x*.05);vec2 u=(p.xz/(.1+.9*g)*512./12.+vec2(180.,360.))/512.;float k=0.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)k=texture2D(s,u).a;c=mix(c,vec3(.2,.42,.26),k*.62*smoothstep(.1,.5,g));gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v,1.);}`, fragmentShader: `varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}` })); grass.frustumCulled = false; scene.add(grass) }
  }
  const look = V(0, 3, 0); let W = 1, Hh = 1;
  return {
    /* place: where the trunk stands across the picture, 0 to 1. fill: tree height as a share of the picture. foot: ground line from the bottom. */
    size(w, h, dpr, { place = .5, fill = .8, foot = .1 } = {}) { W = w; Hh = h; gl.setPixelRatio(dpr); gl.setSize(w, h, false); cam.aspect = w / h; const tan = Math.tan(13 * Math.PI / 180), D = 6.9 / fill / 2 / tan; cam.position.set(0, 2.1, D); look.set(0, 2.1, 0); cam.lookAt(look); cam.updateProjectionMatrix();
      const px = h / (6.9 / fill), y0 = h / 2 + 2.1 * px; cam.setViewOffset(w, h, w * (.5 - place), y0 - h * (1 - foot), w, h) },
    render(g, t, yaw = 0) { U.g.value = g; U.t.value = t; root.scale.setScalar(.1 + .9 * g); root.rotation.y = yaw; gl.render(scene, cam) },
    info: { nodes: N.length }
  };
};
