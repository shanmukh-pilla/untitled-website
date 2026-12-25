/* One tree, grown in code. tree(canvas) returns { size, render }.
   render(g, t, yaw): g is growth from 0 (seed) to 1 (full), t is time in seconds for the wind. */
window.tree = (canvas, { low = false, ground = true, keep = false } = {}) => {
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z);
  let seed = 11; const R = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: keep });
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 200), root = new T.Group(); scene.add(root);

  /* The crown is a few overlapping spheres. Branches grow towards points scattered inside them. */
  const lobes = [[0, 5, 0, 1.75], [-1.75, 4.2, .2, 1.35], [1.8, 4.35, -.1, 1.4], [.3, 4.3, 1.3, 1.35], [-.2, 4.4, -1.3, 1.3], [-.9, 5.6, .3, 1.15], [1, 5.75, .1, 1.1], [.1, 6.15, 0, 1.05]].map(l => ({ c: V(l[0], l[1], l[2]), r: l[3] }));
  const inside = () => { const l = lobes[Math.floor(R() * lobes.length)], u = V(R() - .5, R() - .5, R() - .5).normalize(); return l.c.clone().addScaledVector(u, l.r * Math.cbrt(R())) };
  const goals = Array.from({ length: 1000 }, () => ({ p: inside(), n: 0, d: 1e9 }));
  const N = [], add = (p, up) => { N.push({ p, up, len: up < 0 ? 0 : N[up].len + p.distanceTo(N[up].p), kids: 0, r: 0 }); return N.length - 1 };
  let tip = add(V(0, 0, 0), -1); for (let i = 1; i < 15; i++) tip = add(V(Math.sin(i * .33) * .09, i * .15, Math.cos(i * .27) * .07 - .07), tip);
  const STEP = .15; let from = 0, open = goals;
  for (let it = 0; it < 90 && open.length; it++) {
    for (const g of open) for (let i = from; i < N.length; i++) { const d = g.p.distanceTo(N[i].p); if (d < g.d) { g.d = d; g.n = i } }
    from = N.length; open = open.filter(g => g.d > .26); const pull = new Map();
    for (const g of open) { if (g.d > 4) continue; const v = pull.get(g.n) || V(0, 0, 0); v.add(g.p.clone().sub(N[g.n].p).normalize()); pull.set(g.n, v) }
    if (!pull.size) break;
    for (const [i, v] of pull) { v.normalize().add(V(R() - .5, R() * .5 - .1, R() - .5).multiplyScalar(.35)).normalize(); add(N[i].p.clone().addScaledVector(v, STEP), i) }
  }
  for (let i = N.length - 1; i >= 0; i--) { const n = N[i]; n.r = n.kids ? Math.pow(n.kids, 1 / 2.35) : .011; if (n.up >= 0) N[n.up].kids += Math.pow(n.r, 2.35) }
  const far = Math.max(...N.map(n => n.len)), born = n => .12 * n.len / far;
  const base = N[0].r, fit = .2 / base; N.forEach(n => n.r = Math.max(.007, n.r * (n.r > .03 ? fit * 1 : 1)));

  const wind = `uniform float g,t;vec3 blow(vec3 p){float h=max(p.y,0.)*.16;h*=h;return p+vec3(sin(t*.7+p.y*.35)*.07+sin(t*1.3+p.x*.8)*.025,0.,cos(t*.55+p.x*.4)*.05)*h;}`;
  const U = { g: { value: 1 }, t: { value: 0 }, L: { value: V(-.5, .72, .48).normalize() } };

  /* Trunk and branches */
  { const pos = [], nor = [], bir = [], rad = [], idx = [], up = V(0, 1, 0);
    N.forEach(n => n.q = new T.Quaternion().setFromUnitVectors(up, n.up < 0 ? up : n.p.clone().sub(N[n.up].p).normalize()));
    N.forEach((n, i) => { if (n.up < 0) return; const a = N[n.up], S = a.r > .05 ? 12 : 4; const o = pos.length / 3;
      for (const m of [a, n]) for (let s = 0; s < S; s++) { const w = s / S * Math.PI * 2, d = V(Math.cos(w), 0, Math.sin(w)).applyQuaternion(m.q), size = Math.min(m.r, n.r * 1.25), flare = m.len < .9 ? 1 + Math.pow(1 - m.len / .9, 2.2) * (.8 + .35 * Math.sin(w * 3 + 1)) : 1; pos.push(m.p.x, m.p.y, m.p.z); nor.push(d.x, d.y, d.z); bir.push(born(m)); rad.push(size * flare) }
      for (let s = 0; s < S; s++) { const e = (s + 1) % S; idx.push(o + s, o + S + s, o + e, o + e, o + S + s, o + S + e) } });
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); G.setAttribute('b', new T.Float32BufferAttribute(bir, 1)); G.setAttribute('r', new T.Float32BufferAttribute(rad, 1)); G.setIndex(idx);
    const m = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: wind + `attribute float b,r;varying vec3 n,w;varying float th;void main(){th=r;n=normal;w=position;float k=smoothstep(b,b+.08,g)*mix(.42,1.,g);vec3 p=blow(position)+normal*r*k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `uniform vec3 L;varying vec3 n,w;varying float th;void main(){float l=dot(normalize(n),L)*.5+.5;float s=smoothstep(2.4,4.,w.y);vec3 c=mix(vec3(.25,.2,.18),vec3(.62,.52,.44),l*l);c=mix(c,c*vec3(.62,.68,.56),s);gl_FragColor=vec4(mix(vec3(.24,.42,.22),c,smoothstep(.02,.06,th)),1.);}` })); m.frustumCulled = false; root.add(m) }

  /* Leaves */
  { const shape = [0, 0, 0, -.27, .32, .05, .27, .32, .05, -.22, .66, .04, .22, .66, .04, 0, 1, -.04], tri = [0, 2, 1, 1, 2, 4, 1, 4, 3, 3, 4, 5], P = [], Q = [], Nn = [], A = [], spots = [];
    const leaf = (p, b, s) => { const l = lobes.reduce((a, c) => p.distanceTo(c.c) / c.r < p.distanceTo(a.c) / a.r ? c : a), out = p.clone().sub(l.c).multiplyScalar(1 / l.r), all = p.clone().sub(V(0, 4.6, 0)).multiply(V(.33, .5, .4));
      const n = out.clone().multiplyScalar(.75).add(all.clone().multiplyScalar(.7)).add(V(R() - .5, R() - .5, R() - .5).multiplyScalar(.75)).normalize(), z = V(R() - .5, R() * .6 - .45, R() - .5).add(out.multiplyScalar(.8)).normalize();
      const q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), z).multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), R() * 6.28));
      P.push(p.x, p.y, p.z); Q.push(q.x, q.y, q.z, q.w); Nn.push(n.x, n.y, n.z, Math.min(1, all.length())); A.push(b, s, R()); spots.push(p) };
    const twigs = N.filter(n => n.p.y > 2.75 && (n.kids < .01 || n.r < .022)), per = Math.max(1, (low ? 14000 : 26000) / twigs.length);
    for (const n of twigs) for (let i = 0; i < per; i++) { const p = n.p.clone().add(V(R() - .5, R() - .5, R() - .5).multiplyScalar(.5)); leaf(p, born(n) + .02 + R() * .12, .12 + R() * .085) }
    const G = new T.InstancedBufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(shape, 3)); G.setIndex(tri);
    for (const [k, a, n] of [['p', P, 3], ['q', Q, 4], ['n', Nn, 4], ['a', A, 3]]) G.setAttribute(k, new T.InstancedBufferAttribute(new Float32Array(a), n)); G.instanceCount = P.length / 3;
    const m = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: wind + `attribute vec3 p;attribute vec4 q,n;attribute vec3 a;varying vec3 c;uniform vec3 L;
      void main(){float s=a.y*smoothstep(a.x,a.x+.13,g)*mix(2.3,1.,g)*smoothstep(0.,.12,mix(.2,1.12,g)-a.z);vec3 v=position*s;float f=sin(t*(1.6+a.z)+a.z*40.)*.16;v.xz+=v.y*f;v=v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);
      float l=dot(n.xyz,L)*.5+.5;l=smoothstep(.12,1.,l);float d=mix(.5,1.,smoothstep(.25,.95,n.w));
      vec3 k=mix(vec3(.12,.29,.2),vec3(.3,.53,.29),smoothstep(0.,.55,l));k=mix(k,vec3(.66,.79,.4),smoothstep(.5,1.,l)*.85);c=k*d*(.9+.2*a.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(blow(p)+v,1.);}`,
      fragmentShader: `varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; root.add(m);

    /* A calm hill with the tree's own shadow */
    if (ground) { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#000'; x.globalAlpha = .12; const l = U.L.value;
      for (const p of spots) { const k = p.y / l.y, X = (p.x - l.x * k) / 12 * 512 + 180, Y = (p.z - l.z * k) / 12 * 512 + 360; x.beginPath(); x.ellipse(X, Y, 5.5, 4, R() * 3, 0, 7); x.fill() }
      x.globalAlpha = .55; x.lineCap = 'round'; for (const n of N) if (n.up >= 0 && n.r > .03) { const a = N[n.up]; x.lineWidth = n.r * 2 / 12 * 512; x.beginPath(); for (const [m, f] of [[a, 'moveTo'], [n, 'lineTo']]) { const k = m.p.y / l.y; x[f]((m.p.x - l.x * k) / 12 * 512 + 180, (m.p.z - l.z * k) / 12 * 512 + 360) } x.stroke() }
      const tx = new T.CanvasTexture(cv); tx.flipY = false;
      const H = new T.PlaneGeometry(160, 60, 160, 60); H.rotateX(-Math.PI / 2); H.translate(0, 0, -6); const a = H.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Z = a.getZ(i); a.setY(i, -(X * X * .0016 + Math.max(0, Z * Z) * .006) + Math.sin(X * .13 + 1) * .0) }
      const hill = new T.Mesh(H, new T.ShaderMaterial({ uniforms: { ...U, s: { value: tx } }, vertexShader: `varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `uniform sampler2D s;uniform float g;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){float z=smoothstep(-16.,9.,w.z);vec3 c=mix(vec3(.72,.83,.6),vec3(.5,.69,.38),z);c+=(no(w.xz*vec2(.35,.7))-.5)*.03+(no(w.xz*vec2(16.,5.))-.5)*.035*z;
        vec2 u=(w.xz/(.1+.9*g)*512./12.+vec2(180.,360.))/512.;float k=0.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)k=texture2D(s,u).a;c=mix(c,vec3(.2,.42,.26),k*.62*smoothstep(.1,.5,g));gl_FragColor=vec4(c,1.);}` })); scene.add(hill) }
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
