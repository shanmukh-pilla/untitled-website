/* One tree and the world around it, grown and lit in code.
   grove(canvas, { low, bare }) returns { size, render, still }.
   render(p, t, g, yaw): p is the place in the story (0 open sky, 1 roots, 2 trunk, 3 branches, 4 night), t is seconds, g is growth 0 to 1. */
window.grove = (canvas, { low = false, bare = false, keep = false } = {}) => {
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), clamp = k => Math.max(0, Math.min(1, k));
  let seed = 23; const R = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const jit = k => V(R() - .5, R() - .5, R() - .5).multiplyScalar(k);
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: bare, preserveDrawingBuffer: keep }); gl.autoClear = true;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 300), root = new T.Group(); scene.add(root);
  const nz = new Uint8Array(256 * 256 * 4); for (let i = 0; i < nz.length; i++) nz[i] = R() * 255;
  const noise = new T.DataTexture(nz, 256, 256, T.RGBAFormat); noise.wrapS = noise.wrapT = T.RepeatWrapping; noise.magFilter = noise.minFilter = T.LinearFilter; noise.needsUpdate = true;
  const U = { g: { value: 1 }, t: { value: 0 }, L: { value: V(-.5, .72, .48).normalize() }, N: { value: noise }, night: { value: 0 }, flow: { value: 0 }, cut: { value: 60 }, tint: { value: V(1, 1, 1) }, haze: { value: V(1, 1, 1) } };
  const NO = `uniform sampler2D N;float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(N,(i+f+.5)/256.).r;}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<${low ? 4 : 5};i++){s+=a*no(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}`;
  const WIND = `uniform float g,t;vec3 blow(vec3 p){float h=max(p.y,0.)*.16;h*=h;return p+vec3(sin(t*.7+p.y*.35)*.07+sin(t*1.3+p.x*.8)*.025,0.,cos(t*.55+p.x*.4)*.05)*h;}`;

  /* ---------- growing: branches reach for points scattered in a volume ---------- */
  const node = (N, p, up) => { N.push({ p, up, len: up < 0 ? 0 : N[up].len + p.distanceTo(N[up].p), kids: 0, r: 0, c: 0 }); return N.length - 1 };
  const reach = (N, goals, STEP, KILL, wob, lift, turns = 110) => { let from = 0, open = goals.map(p => ({ p, n: 0, d: 1e9 }));
    for (let it = 0; it < turns && open.length; it++) {
      for (const a of open) for (let i = from; i < N.length; i++) { const d = a.p.distanceTo(N[i].p); if (d < a.d) { a.d = d; a.n = i } }
      from = N.length; open = open.filter(a => a.d > KILL); const pull = new Map();
      for (const a of open) { const v = pull.get(a.n) || V(0, 0, 0); v.add(a.p.clone().sub(N[a.n].p).normalize()); pull.set(a.n, v) }
      if (!pull.size) break;
      for (const [i, v] of pull) { v.normalize(); if (N[i].dir) v.addScaledVector(N[i].dir, .55); v.add(V(0, lift, 0)).add(jit(wob)).normalize(); const k = node(N, N[i].p.clone().addScaledVector(v, STEP), i); N[k].dir = v }
    }
    N.forEach(n => { if (n.up >= 0) N[n.up].c++ });
    for (let s = 0; s < 3; s++) N.forEach((n, i) => { if (n.up > 0 && n.c && n.len > .6) { const k = N.findIndex((m, j) => j > i && m.up == i); n.p.multiplyScalar(2).add(N[n.up].p).add(N[k].p).multiplyScalar(.25) } }) };
  const thick = (N, thin, base, e = 2.3) => { for (let i = N.length - 1; i >= 0; i--) { const n = N[i]; n.r = n.kids ? Math.pow(n.kids, 1 / e) : thin; if (n.up >= 0) N[n.up].kids += Math.pow(n.r, e) } const f = base / N[0].r; N.forEach(n => n.r = Math.max(thin * .7, n.r * mix(1, f, clamp(n.r / N[0].r * 3)))) };

  /* a broad crown: rings of overlapping spheres */
  const lobes = []; const ring = (n, rad, y, r, off) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + off; lobes.push({ c: V(Math.cos(a) * rad * (1 + (R() - .5) * .2), y + (R() - .5) * .5, Math.sin(a) * rad * .92), r: r * (1 + (R() - .5) * .24) }) } };
  ring(9, 2.55, 3.95, .98, .2); ring(7, 1.6, 4.8, 1.05, .6); ring(4, .7, 5.55, .95, .3); lobes.push({ c: V(0, 4.6, 0), r: 1.3 });
  const W = []; { let k = node(W, V(0, 0, 0), -1); const stem = [k]; for (let i = 1; i < 12; i++) stem.push(k = node(W, V(Math.sin(i * .3) * .13, i * .135, Math.cos(i * .33) * .09 - .09), k));
    /* five main limbs leave the trunk at different heights and bend upwards */
    [[8, .5, 1.05], [9, 3.35, 1.1], [10, 5.1, .9], [11, 1.9, .8], [11, 4.2, .55]].forEach(([from, a, out], n) => { let q = stem[from], o = W[q].p; for (let j = 1; j < 9; j++) { const u = j / 8; q = node(W, V(o.x + Math.cos(a + u * .35) * out * (u * 1.25 - u * u * .25), o.y + u * (.62 + .75 * u) + Math.sin(j * 1.3 + n) * .015, o.z + Math.sin(a + u * .35) * out * (u * 1.25 - u * u * .25)), q) } }) }
  reach(W, Array.from({ length: low ? 900 : 1300 }, () => { const l = lobes[Math.floor(R() * lobes.length)]; return l.c.clone().addScaledVector(jit(1).normalize(), l.r * Math.cbrt(R()) * .96) }), .15, .27, .34, .04);
  thick(W, .011, .215);
  /* roots spread below the ground */
  const B = []; node(B, V(0, .06, 0), -1); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .4, o = .16 + R() * .16; let k = 0; for (let j = 1; j < 6; j++) k = node(B, V(Math.cos(a) * j * o, .06 - j * j * (.018 + .016 * (i % 3)), Math.sin(a) * j * .1 + .05), k) }
  if (!bare) reach(B, Array.from({ length: low ? 600 : 1150 }, () => { const a = R() * 6.283, d = Math.sqrt(R()), y = -.35 - Math.pow(R(), 1.2) * 3.3; return V(Math.cos(a) * d * (4.4 + y * .7), y, Math.sin(a) * d * .85 + .1) }), .12, .19, .95, -.03);
  thick(B, .0065, .17, 2.15);
  const far = Math.max(...W.map(n => n.len)), born = n => .12 * n.len / far;

  const wood = (N, below) => { const pos = [], nor = [], at = [], idx = [], up = V(0, 1, 0); N.forEach(n => n.q = new T.Quaternion().setFromUnitVectors(up, n.up < 0 ? up : n.p.clone().sub(N[n.up].p).normalize()));
    N.forEach(n => { if (n.up < 0) return; const a = N[n.up], S = a.r > .05 ? 12 : a.r > .02 ? 6 : 4, o = pos.length / 3;
      for (const m of [a, n]) for (let s = 0; s < S; s++) { const w = s / S * 6.283, d = V(Math.cos(w), 0, Math.sin(w)).applyQuaternion(m.q), z = Math.min(m.r, n.r * 1.25), fl = !below && m.len < 1 ? 1 + Math.pow(1 - m.len, 2.4) * (.85 + .5 * Math.sin(w * 5 + 1)) : 1; pos.push(m.p.x, m.p.y, m.p.z); nor.push(d.x, d.y, d.z); at.push(born(m), z * fl, below ? -m.len : m.len, w) }
      for (let s = 0; s < S; s++) { const e = (s + 1) % S; idx.push(o + s, o + S + s, o + e, o + e, o + S + s, o + S + e) } });
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); G.setAttribute('a', new T.Float32BufferAttribute(at, 4)); G.setIndex(idx);
    const m = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: WIND + `attribute vec4 a;varying vec3 n,w;varying vec4 v;void main(){v=a;n=normalize(normalMatrix*normal);n=normal;w=position;float k=smoothstep(a.x,a.x+.08,g)*mix(.42,1.,g);vec3 p=blow(position)+normal*a.y*k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: NO + `uniform vec3 L,tint;uniform float t,night,flow;varying vec3 n,w;varying vec4 v;void main(){float l=dot(normalize(n),L)*.5+.5;float b=no(vec2(sin(v.w)*3.+5.,w.y*3.2+cos(v.w)*2.))*.6+no(vec2(sin(v.w)*9.+cos(v.w)*7.,w.y*7.))*.4;float s=smoothstep(2.6,4.,w.y);
        vec3 c=mix(vec3(.17,.135,.12),vec3(.6,.5,.42),l*l*(.55+.75*b));c=mix(c,c*vec3(.55,.62,.5),s);c=mix(vec3(.24,.42,.22),c,smoothstep(.014,.045,v.y));${below ? 'c=mix(vec3(.2,.17,.15),vec3(.5,.43,.37),l*b*1.5);' : ''}c*=tint;
        float q=v.z*.42-t*.33,f=fract(q),pulse=exp(-pow((f-.5)*9.,2.))+.55*exp(-pow((fract(q*1.7+.3)-.5)*14.,2.));float rim=${below ? '.45+.55*b' : 'smoothstep(.45,.8,b)'};
        c+=mix(vec3(.25,.95,.72),vec3(1.,.72,.42),smoothstep(-1.,4.,v.z))*(pulse*rim+${below ? '.13' : '.02'})*flow;gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; root.add(m) };
  wood(W, false); if (!bare) wood(B, true);

  /* ---------- leaves ---------- */
  const spots = [], lamps = [];
  { const shape = [0, 0, 0, -.25, .32, .05, .25, .32, .05, -.2, .66, .04, .2, .66, .04, 0, 1, -.04], tri = [0, 2, 1, 1, 2, 4, 1, 4, 3, 3, 4, 5], P = [], Q = [], M = [], A = [];
    const twigs = W.filter(n => n.p.y > 2.7 && n.r < .021), per = Math.max(1, (low ? 15000 : 30000) / twigs.length);
    for (const n of twigs) { let l = lobes[0], bd = 9; for (const c of lobes) { const d = n.p.distanceTo(c.c) / c.r; if (d < bd) { bd = d; l = c } }
      for (let i = R(); i < per; i++) { const p = n.p.clone().add(jit(.52)), out = p.clone().sub(l.c).multiplyScalar(1 / l.r), all = p.clone().sub(V(0, 4.3, 0)).multiply(V(.31, .5, .33));
        const m = out.clone().multiplyScalar(1.05).add(all.clone().multiplyScalar(.6)).add(jit(.7)).normalize(), z = jit(1).add(V(0, -.18, 0)).add(out.clone().multiplyScalar(.75)).normalize();
        const q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), z).multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), R() * 6.28));
        P.push(p.x, p.y, p.z); Q.push(q.x, q.y, q.z, q.w); M.push(m.x, m.y, m.z, Math.min(1, all.length()) * (.55 + .45 * Math.min(1, out.length()))); A.push(born(n) + .02 + R() * .12, .095 + R() * .09, R()); spots.push(p); if (R() < .0042 && all.length() > .7) lamps.push(p.clone().add(V(0, -.12, 0))) } }
    const G = new T.InstancedBufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(shape, 3)); G.setIndex(tri);
    for (const [k, a, n] of [['p', P, 3], ['q', Q, 4], ['n', M, 4], ['a', A, 3]]) G.setAttribute(k, new T.InstancedBufferAttribute(new Float32Array(a), n)); G.instanceCount = P.length / 3;
    const m = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: WIND + `attribute vec3 p;attribute vec4 q,n;attribute vec3 a;varying vec3 c;uniform vec3 L,tint;uniform float night,flow;
      void main(){float s=a.y*smoothstep(a.x,a.x+.13,g)*mix(2.3,1.,g)*smoothstep(0.,.12,mix(.2,1.12,g)-a.z);vec3 v=position*s;float f=sin(t*(1.6+a.z)+a.z*40.)*.16;v.xz+=v.y*f;v=v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);
      float l=smoothstep(.1,1.,dot(n.xyz,L)*.5+.5),d=mix(.38,1.,smoothstep(.2,.9,n.w));
      vec3 k=mix(vec3(.07,.2,.15),vec3(.25,.48,.25),smoothstep(0.,.55,l));k=mix(k,vec3(.68,.79,.36),smoothstep(.5,1.,l)*.85);k=mix(k,k*vec3(1.18,1.,.72),step(.86,a.z)*.7);c=k*d*(.86+.28*fract(a.z*7.))*tint;
      float tw=pow(.5+.5*sin(t*(.6+a.z*1.4)+a.z*60.),6.)*step(.72,fract(a.z*13.));c+=mix(vec3(.2,.85,.66),vec3(.95,.8,.45),fract(a.z*5.))*(tw*.8+.05)*night*n.w;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(blow(p)+v,1.);}`, fragmentShader: `varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; root.add(m) }

  if (!bare) {
    /* ---------- sky: clouds, far hills, a pale planet, stars ---------- */
    U.ip = { value: new T.Matrix4() }; U.cw = { value: new T.Matrix4() }; for (const k of ['top', 'low', 'cl', 'cs', 'hill']) U[k] = { value: V(1, 1, 1) };
    const sky = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: `uniform mat4 ip,cw;varying vec3 d;void main(){vec4 e=ip*vec4(position.xy,1.,1.);d=mat3(cw[0].xyz,cw[1].xyz,cw[2].xyz)*(e.xyz/e.w);gl_Position=vec4(position.xy,.99999,1.);}`,
      fragmentShader: `precision highp float;` + NO + `uniform vec3 top,low,cl,cs,hill;uniform float t,night;varying vec3 d;
      vec2 cloud(vec2 q,float cov){vec2 w=vec2(fb(q*.7+3.),fb(q*.7+9.))*1.1;float a=fb(q+w),b=fb(q+w+vec2(-.16,.24));return vec2(smoothstep(cov,cov+.2,a),clamp((a-b)*3.+.56,0.,1.));}
      void main(){vec3 r=normalize(d);float y=r.y,x=r.x/max(-r.z,.2);vec3 c=mix(low,top,smoothstep(-.02,.42,y));
        vec2 sp=vec2(x,y)*150.;float st=step(.985,texture2D(N,floor(sp)/256.).g)*smoothstep(.42,.0,length(fract(sp)-.5));vec2 m=vec2(x-.17,y-.235)/.062;float R2=dot(m,m);c+=st*step(1.,R2)*night*(.5+.5*sin(t*1.5+floor(sp.x)))*smoothstep(.0,.12,y);
        /* the planet and its ring */
        float disc=smoothstep(1.,.97,R2);float sh=clamp(dot(vec3(m,sqrt(max(0.,1.-R2))),normalize(vec3(-.7,.5,.45))),0.,1.);vec3 pc=mix(top,vec3(1.),.62+.12*no(vec2(m.y*7.+m.x*1.5,3.)));c=mix(c,mix(c,pc,.25+.75*sh),disc*.72);
        vec2 mr=vec2(m.x*.94+m.y*.34,(m.y*.94-m.x*.34)*4.2);float rr=length(mr);float ring=smoothstep(1.35,1.42,rr)*smoothstep(2.15,2.05,rr)*(.55+.45*sin(rr*34.));ring*=1.-disc*step(0.,mr.y);c=mix(c,vec3(1.),ring*.38);
        float hz=smoothstep(-.02,.1,y);vec2 q=vec2(x*3.4,y*7.6);vec2 a=cloud(q+vec2(t*.016,0.),mix(.41,.53,smoothstep(.06,.36,y)));vec2 b=cloud(q*2.1+vec2(t*.03,4.),.56);
        c=mix(c,mix(cs,cl,b.y),b.x*.5*hz);c=mix(c,mix(cs,cl,a.y),a.x*.93*hz);
        float h1=.03+.05*fb(vec2(x*3.+2.,1.)),h2=.005+.045*fb(vec2(x*5.+11.,4.));c=mix(c,mix(hill,low,.62),smoothstep(h1+.003,h1,y));c=mix(c,mix(hill,low,.3),smoothstep(h2+.002,h2,y));
        gl_FragColor=vec4(c+(texture2D(N,gl_FragCoord.xy/256.).b-.5)*.012,1.);}` })); sky.frustumCulled = false; sky.renderOrder = -2; scene.add(sky);

    /* ---------- the ground, which opens in front of the roots ---------- */
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'), l = U.L.value; x.globalAlpha = .1;
    const at = p => { const k = p.y / l.y; return [(p.x - l.x * k) / 12 * 512 + 180, (p.z - l.z * k) / 12 * 512 + 360] };
    for (const p of spots) if (R() < .6) { const [X, Y] = at(p); x.beginPath(); x.ellipse(X, Y, 5, 4, R() * 3, 0, 7); x.fill() }
    x.globalAlpha = .55; x.lineCap = 'round'; for (const n of W) if (n.up >= 0 && n.r > .03) { x.lineWidth = n.r * 85; x.beginPath(); x.moveTo(...at(W[n.up].p)); x.lineTo(...at(n.p)); x.stroke() }
    const tx = new T.CanvasTexture(cv); tx.flipY = false; U.s = { value: tx };
    const land = (X, Z) => -(X * X * .0016 + Math.max(0, Z) ** 2 * .006);
    const H = new T.PlaneGeometry(200, 70, 100, 70); H.rotateX(-Math.PI / 2); H.translate(0, 0, -10); { const a = H.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, land(a.getX(i), a.getZ(i))) }
    scene.add(new T.Mesh(H, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: `varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `precision highp float;` + NO + `uniform sampler2D s;uniform float g,cut,flow;uniform vec3 tint,low;varying vec3 w;void main(){if(w.z>cut+(no(w.xz*1.7)-.5)*.7)discard;float z=smoothstep(-22.,9.,w.z);vec3 c=mix(vec3(.6,.74,.5),vec3(.4,.58,.29),z);c*=.86+.28*fb(w.xz*vec2(.5,1.1));c+=(no(w.xz*vec2(15.,6.))-.5)*.05*z;
        vec2 u=(w.xz/(.1+.9*g)*512./12.+vec2(180.,360.))/512.;float k=0.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)k=texture2D(s,u).a;c=mix(c,vec3(.1,.27,.18),k*.7*smoothstep(.1,.5,g))*tint;c=mix(low,c,smoothstep(-44.,-14.,w.z)*.75+.25);if(!gl_FrontFacing)c=vec3(.09,.1,.07);gl_FragColor=vec4(c,1.);}` })));
    { const P = [], A = [], n = low ? 5000 : 14000; for (let i = 0; i < n; i++) { const r = 7.5 * Math.sqrt(R()), a = R() * 6.283, X = Math.cos(a) * r * 1.7, Z = Math.sin(a) * r * .8 + .6; P.push(X, land(X, Z), Z); A.push(R(), .07 + R() * .13 * (1 - r / 11), R() * 6.28) }
      const G = new T.InstancedBufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute([-.09, 0, 0, .09, 0, 0, 0, 1, 0], 3)); G.setAttribute('p', new T.InstancedBufferAttribute(new Float32Array(P), 3)); G.setAttribute('a', new T.InstancedBufferAttribute(new Float32Array(A), 3)); G.instanceCount = n;
      const m = new T.Mesh(G, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: `uniform float t,cut;uniform vec3 tint;attribute vec3 p,a;varying vec3 c;void main(){float s=a.y*(1.-step(cut-.1,p.z));vec3 v=position*s;v.x=position.x*s*cos(a.z);v.z=position.x*s*sin(a.z);v.x+=position.y*s*(.35*sin(a.z*3.)+.18*sin(t*1.4+p.x*1.2+p.z));float sh=smoothstep(3.4,1.2,length((p.xz-vec2(3.1,-2.4))*vec2(.62,1.)));c=mix(vec3(.3,.47,.22),vec3(.62,.76,.38),position.y*.8+a.x*.2)*mix(1.,.55,sh)*tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v,1.);}`, fragmentShader: `varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; scene.add(m) }
    /* soil behind the roots */
    const E = new T.PlaneGeometry(120, 40, 60, 1); { const a = E.attributes.position; for (let i = 0; i < a.count; i++) { a.setZ(i, -1.25); a.setY(i, a.getY(i) > 0 ? land(a.getX(i), 0) - .01 : -40) } }
    const soil = new T.Mesh(E, new T.ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `precision highp float;` + NO + `uniform float t,flow;varying vec3 w;void main(){float y=-w.y;float b=fb(w.xy*vec2(.6,1.6)+4.);vec3 c=mix(vec3(.15,.155,.12),vec3(.025,.05,.045),smoothstep(0.,3.6,y+b*1.4-.6));c*=.75+.5*fb(w.xy*vec2(1.2,5.));
        float gl=exp(-dot(w.xy*vec2(.3,.42)+vec2(0.,.55),w.xy*vec2(.3,.42)+vec2(0.,.55))*1.6);c+=vec3(.03,.13,.1)*gl;vec2 q=w.xy*3.2,f=fract(q)-.5;float r=no(floor(q)+7.);c+=vec3(.3,.8,.62)*smoothstep(.06,.02,length(f))*step(.6,r)*(.1+.35*pow(.5+.5*sin(t*.9+r*40.),4.))*gl*flow;gl_FragColor=vec4(c,1.);}` })); scene.add(soil);
  }

  /* ---------- small lights: lanterns in the crown and dust in the air ---------- */
  if (!bare) { const P = [], A = []; for (const p of lamps.slice(0, 90)) { P.push(p.x, p.y, p.z); A.push(R(), 1, 1.1 + R() * 1.1) } for (let i = 0; i < (low ? 90 : 220); i++) { P.push((R() - .5) * 13, -3.6 + R() * 10.5, (R() - .4) * 5); A.push(R(), 0, .16 + R() * .2) }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('a', new T.Float32BufferAttribute(A, 3)); U.px = { value: 1 };
    const m = new T.Points(G, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: WIND + `uniform float px,night,flow;attribute vec3 a;varying float v;varying float k;void main(){vec3 p=position;k=a.x;if(a.y>.5){p=blow(p);v=(.75+.25*sin(t*.8+a.x*30.))*night*smoothstep(.8,1.,g);}else{p+=vec3(sin(t*.13+a.x*50.)*.6,mod(t*.09+a.x*9.,1.5)-.75,cos(t*.1+a.x*80.)*.4);v=(.35+.65*pow(.5+.5*sin(t*.7+a.x*90.),3.))*max(night*.8,p.y<0.?flow:.0);}vec4 e=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=a.z*px/-e.z;}`,
      fragmentShader: `varying float v,k;void main(){float r=length(gl_PointCoord-.5)*2.;float i=exp(-r*r*34.)*1.1+exp(-r*r*5.)*.3*(1.-r);gl_FragColor=vec4(mix(vec3(1.,.78,.42),vec3(.45,1.,.8),step(.62,k))*max(i,0.)*v,1.);}` })); m.frustumCulled = false; root.add(m) }

  /* ---------- the story: where the camera is and what the light is like ---------- */
  const C = h => { const c = new T.Color(h); return V(c.r, c.g, c.b) };
  const day = [
    { top: C('#5f9fc6'), low: C('#eaf3f2'), cl: C('#ffffff'), cs: C('#b7cfdc'), hill: C('#6d9a9b'), tint: V(1, 1, 1), night: 0 },
    { top: C('#4d87ad'), low: C('#dfeceb'), cl: C('#ffffff'), cs: C('#a5c0cf'), hill: C('#5d8b8d'), tint: V(.94, .97, 1), night: 0 },
    { top: C('#4f7fa8'), low: C('#ffe3c4'), cl: C('#fff3e2'), cs: C('#c3b4b8'), hill: C('#7b8794'), tint: V(1.06, .98, .86), night: .08 },
    { top: C('#28406b'), low: C('#ffb088'), cl: C('#ffc09a'), cs: C('#5d5876'), hill: C('#5a4a68'), tint: V(.92, .72, .66), night: .5 },
    { top: C('#040a12'), low: C('#174a4e'), cl: C('#2f6b70'), cs: C('#0a1c26'), hill: C('#071a1f'), tint: V(.3, .42, .46), night: 1 }];
  let w = 1, h = 1, narrow = false;
  /* y: height the camera looks at, d: how many units tall the picture is, e: camera height, at: where the trunk stands across */
  const shots = () => { const wide = w / h, full = Math.max(narrow ? 12.6 : 8.2, 7.4 / (wide * .5)); return narrow
    ? [{ y: Math.max(14.6, 6.9 / wide) * .42, d: Math.max(14.6, 6.9 / wide), e: 2, at: .5 }, { y: -1.7, d: 8.4, e: -1.4, at: .5 }, { y: 1.5, d: 7, e: .7, at: .5 }, { y: 3.6, d: 8, e: 3.4, at: .5 }, { y: 2.2, d: Math.max(13.4, 6.9 / wide), e: 1.8, at: .5 }]
    : [{ y: full * .385, d: full, e: 2, at: .7 }, { y: -1.15, d: 5.4, e: -1.2, at: .72 }, { y: 1.95, d: 4.1, e: .9, at: .69 }, { y: 4.3, d: 5.1, e: 3.5, at: .755 }, { y: full * .41, d: full * 1.06, e: 1.5, at: .69 }] };
  const aim = V(0, 0, 0);
  return {
    size(W0, H0, dpr, thin = false) { w = W0; h = H0; narrow = thin; gl.setPixelRatio(dpr); gl.setSize(w, h, false); if (U.px) U.px.value = h * dpr * .62 },
    render(p, t, g = 1, yaw = 0, shot = null) { const S = shots(), i = Math.min(3, Math.floor(p)), k = ease(clamp(p - i)), a = S[i], b = S[i + 1], s = {}; for (const q of ['y', 'd', 'e', 'at']) s[q] = mix(a[q], b[q], k);
      for (const q of ['top', 'low', 'cl', 'cs', 'hill', 'tint']) U[q].value.lerpVectors(day[i][q], day[i + 1][q], k); U.night.value = mix(day[i].night, day[i + 1].night, k);
      U.flow.value = [.12, 1, .85, .6, .75][i] * (1 - k) + [.12, 1, .85, .6, .75][i + 1] * k; const under = 1 - clamp(Math.abs(p - 1) * 1.5); U.cut.value = mix(26, .55, ease(clamp(under * 1.7)));
      U.g.value = g; U.t.value = t; root.scale.setScalar(.1 + .9 * g); root.rotation.y = yaw + Math.sin(p * 1.1) * .55;
      Object.assign(s, shot); const D = s.d / 2 / Math.tan(13 * Math.PI / 180); cam.aspect = w / h; cam.position.set(Math.sin(yaw * .3) * D, s.e, D); aim.set(0, s.y, 0); cam.lookAt(aim); cam.setViewOffset(w, h, w * (.5 - s.at), 0, w, h);
      cam.updateMatrixWorld(); U.ip.value.copy(cam.projectionMatrixInverse); U.cw.value.copy(cam.matrixWorld); gl.render(scene, cam) },
    /* a tree alone on a clear background */
    still(g, t) { U.g.value = g; U.t.value = t; root.scale.setScalar(.1 + .9 * g); cam.aspect = 1; cam.position.set(0, 3.25, 15.4); cam.lookAt(V(0, 3.25, 0)); cam.updateProjectionMatrix(); gl.render(scene, cam) }
  };
};
