/* The story on the home page: from space, down through the clouds, to the hill where the tree grows.
   sky(hero) returns { draw(state), clear }. The tree itself is drawn by tree.js.
   state: alt (1 = space, 0 = ground), dusk (0..1), papers (0..1), t seconds, x and ground in pixels. */
window.sky = hero => {
  const back = document.createElement('canvas'), front = document.createElement('canvas'); back.className = front.className = 'air'; hero.prepend(back); hero.querySelector('#tree').after(front);
  const b = back.getContext('2d'), f = front.getContext('2d'), img = n => Object.assign(new Image(), { src: `assets/img/sky/${n}.webp` });
  const pic = { earth: img('earth'), c: [1, 2, 3].map(i => img('cloud-' + i)) }; let w = 0, h = 0, k = 1;
  let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647, sat = (v, a, z) => { v = Math.min(1, Math.max(0, (v - a) / (z - a))); return v * v * (3 - 2 * v) }, mix = (a, z, v) => a + (z - a) * v;
  const stars = Array.from({ length: 150 }, () => [R(), R(), .5 + R() * 1.3, R() * 6]);
  const clouds = Array.from({ length: 20 }, (_, i) => ({ at: .1 + .5 * i / 19 + R() * .02, x: R() * 1.3 - .15, z: .55 + R() * 1.15, k: i % 3, flip: R() > .5 })).sort((p, q) => p.z - q.z);
  const col = (p, q, v) => `rgb(${p.map((c, i) => Math.round(mix(c, q[i], v)))})`;
  const dots = Array.from({ length: 22 }, () => [R() * 6.28, .5 + R() * .9, R() * 6.28, .4 + R() * .8]);
  const papers = [['M4 6h16v12H4zM4 7l8 6 8-6', -1.5], ['M6 3.500h12v17H6zM9 8h6M9 12h6M9 16h3', -.5], ['M3.500 5h17v14.500h-17zM3.500 10h17M3.500 14.800h17M9.500 5v14.500', .5], ['M4 5h16v11.500h-9L6.500 20v-3.500H4z', 1.5]].map(p => [new Path2D(p[0]), p[1]]);
  const size = () => { w = hero.clientWidth; h = hero.clientHeight; k = Math.min(devicePixelRatio || 1, 1.5); for (const c of [back, front]) { c.width = w * k; c.height = h * k } };
  const cloud = (c, x, alt, t) => { const y = h * .5 + (alt - c.at) * 7 * c.z * h, W = Math.max(w * .42, 380) * c.z, H = W * 400 / 760, m = pic.c[c.k]; if (y < -H || y > h + H || !m.naturalWidth) return;
    x.save(); x.globalAlpha = Math.min(1, .75 + c.z * .2); x.translate(c.x * w + t * 5 * c.z, y); if (c.flip) x.scale(-1, 1); x.drawImage(m, -W / 2, -H / 2, W, H); x.restore() };
  size();
  return { size, clear() { for (const x of [b, f]) x.clearRect(0, 0, w * k, h * k) },
    draw({ alt = 0, dusk = 0, paper = 0, t = 0, x: X, ground, unit = 60 }) {
      b.setTransform(k, 0, 0, k, 0, 0); f.setTransform(k, 0, 0, k, 0, 0); b.clearRect(0, 0, w, h); f.clearRect(0, 0, w, h);
      if (alt > .001 || dusk > .001) { const u = sat(alt, .3, .85), g = b.createLinearGradient(0, 0, 0, h * .86); let top = [181, 216, 237], low = [239, 247, 251]; top = top.map((c, i) => mix(c, [122, 174, 224][i], u)); low = low.map((c, i) => mix(c, [196, 224, 245][i], u));
        g.addColorStop(0, col(top, [160, 196, 226], dusk)); g.addColorStop(.55, col(top.map((c, i) => (c + low[i]) / 2), [240, 224, 214], dusk)); g.addColorStop(1, col(low, [255, 222, 178], dusk)); b.fillStyle = g; b.fillRect(0, 0, w, h);
        const st = sat(alt, .55, .8); if (st) { b.fillStyle = '#fff'; for (const q of stars) { b.globalAlpha = st * (.55 + .45 * Math.sin(t * 1.5 + q[3])); b.beginPath(); b.arc(q[0] * w, q[1] * h * .9 + (1 - alt) * h * .15, q[2], 0, 7); b.fill() } b.globalAlpha = 1 }
        const ea = sat(alt, .56, .7); if (ea && pic.earth.naturalWidth) { const go = Math.pow(Math.max(0, 1 - alt) / .44, 2.2), r = Math.min(w * .5, h * .5) * (1 + go * 7); b.globalAlpha = ea; b.save(); b.translate(mix(w < 701 ? w * .5 : w * .72, X, Math.min(1, go * 2)), h * (w < 701 ? .98 : .86) + go * r * .55); b.rotate(t * .012); b.drawImage(pic.earth, -r * 1.12, -r * 1.12, r * 2.24, r * 2.24); b.restore(); b.globalAlpha = 1 }
        for (const c of clouds) if (c.z < 1.15) cloud(c, b, alt, t) }
      if (alt > .001) for (const c of clouds) if (c.z >= 1.15) cloud(c, f, alt, t);
      if (paper > 0) papers.forEach(([p, o], i) => { const q = Math.min(1, Math.max(0, paper * 1.75 - i * .22)); if (!q || q == 1) return; const e = q * q, sp = Math.min(110, w * .19), x = X + o * sp * (1 - e * .82), y = mix(ground - h * .5, ground - 6, e), a = Math.min(1, q * 5) * (1 - sat(q, .86, 1)), z = 27 * (1 - e * .45);
        f.save(); f.globalAlpha = a; f.translate(x, y); f.rotate(Math.sin(t * 1.4 + i * 2) * .12); f.shadowColor = 'rgba(20,51,42,.22)'; f.shadowBlur = 16; f.shadowOffsetY = 6; f.fillStyle = '#fff'; f.beginPath(); f.arc(0, 0, z, 0, 7); f.fill(); f.shadowColor = 'transparent'; f.scale(z / 23, z / 23); f.translate(-12, -12); f.strokeStyle = '#14332a'; f.lineWidth = 1.4; f.lineJoin = f.lineCap = 'round'; f.stroke(p); f.restore() });
      if (dusk) { const cy = ground - unit * 4.1; for (const q of dots) { const a = q[0] + t * .1 * q[3], r = unit * 2.7 * q[1], x = X + Math.cos(a) * r * 1.15, y = cy + Math.sin(a * 1.3 + q[2]) * r * .8, g = f.createRadialGradient(x, y, 0, x, y, 9); f.globalAlpha = dusk * (.35 + .65 * Math.max(0, Math.sin(t * 1.1 * q[3] + q[2]))); g.addColorStop(0, '#fffbe6'); g.addColorStop(.25, 'rgba(255,226,130,.9)'); g.addColorStop(1, 'rgba(255,214,110,0)'); f.fillStyle = g; f.fillRect(x - 9, y - 9, 18, 18) } f.globalAlpha = 1 }
    } };
};
