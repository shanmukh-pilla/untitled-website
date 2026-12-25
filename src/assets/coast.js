/* The Vizag coast: Dolphin's Nose, its lighthouse, our tree, and the Bay of Bengal. Used on the About page (dawn) and in the footer (night). */
window.coast = (cv, still) => {
  const g = cv.getContext('2d'), dawn = cv.dataset.kind == 'dawn', wave = (x, a, b, c) => Math.sin(x * a + b) * .6 + Math.sin(x * a * 2.3 + b * 1.7 + c) * .4;
  let W = 0, H = 0, on = false, raf = 0, prev = 0; const born = performance.now();
  const stars = Array.from({ length: 90 }, (_, i) => [(i * 73.13 % 100) / 100, (i * 37.77 % 100) / 100, i * 1.7]);
  const draw = now => {
    const t = still ? 6 : now / 1000, rise = still ? 1 : Math.min(1, (now - born) / 5000), e = 1 - Math.pow(1 - rise, 3), sea = H * (dawn ? W < 700 ? .82 : .66 : .7), u = Math.min(W, 1500) / 100;
    let s = g.createLinearGradient(0, 0, 0, sea); for (const [k, c] of dawn ? [[0, '#16324a'], [.45, '#5c7f9c'], [.8, '#f0b795'], [1, '#ffd9ae']] : [[0, '#0b100e'], [.6, '#0c2526'], [1, '#1d4d4c']]) s.addColorStop(k, c); g.fillStyle = s; g.fillRect(0, 0, W, sea + 1);
    if (!dawn) for (const [x, y, p] of stars) { g.globalAlpha = .25 + .45 * Math.abs(Math.sin(t * .5 + p)); g.fillStyle = '#dff'; g.fillRect(x * W, y * sea * .75, 1.5, 1.5) } g.globalAlpha = 1;
    /* the sun comes up out of the sea, as it does here */
    const sx = W * (dawn ? .6 : .2), sy = dawn ? sea + u * 5 - e * u * 13 : sea - u * 13, sr = u * (dawn ? 4.6 : 1.9);
    s = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 7); s.addColorStop(0, dawn ? '#fff1cfcc' : '#cfeee655'); s.addColorStop(1, dawn ? '#ffb27a00' : '#cfeee600'); g.fillStyle = s; g.fillRect(0, 0, W, sea);
    g.fillStyle = dawn ? '#fff3d8' : '#e4f3ec'; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
    /* thin moving cloud bands */
    for (let i = 0; i < 5; i++) { const y = sea * (.2 + i * .13), x = ((t * (3 + i) + i * 390) % (W + 900)) - 450; s = g.createRadialGradient(0, 0, 0, 0, 0, 1); s.addColorStop(0, dawn ? '#ffffff55' : '#7fc4bb1c'); s.addColorStop(1, '#ffffff00'); g.save(); g.translate(x, y); g.scale(260 + i * 60, 9 + i * 2); g.fillStyle = s; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore() }
    const hill = (pts, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(pts[0][0] * u + W, sea + 2); let last = pts[0]; for (const p of pts.slice(1)) { const m = [(last[0] + p[0]) / 2, (last[1] + p[1]) / 2]; g.quadraticCurveTo(last[0] * u + W, sea - last[1] * u, m[0] * u + W, sea - m[1] * u); last = p } g.lineTo(W + 5, sea - last[1] * u); g.lineTo(W + 5, sea + 2); g.fill() };
    hill([[-62, 0], [-52, 2.2], [-40, 4.6], [-30, 4], [-18, 6.4], [0, 5.4]], dawn ? '#8d8f9f' : '#143436');
    hill([[-37, 0], [-35, 2.6], [-31.5, 7.2], [-26, 8.8], [-17, 9], [-8, 10.8], [0, 11.4]], dawn ? '#24413d' : '#081a19');
    /* lighthouse */
    const lx = W - 25 * u, ly = sea - 8.5 * u, a = t * .55, beam = Math.cos(a), top = ly - 3.5 * u; if (!dawn || beam) { for (const d of [0, Math.PI]) { const q = Math.cos(a + d), L = q * W * .75; s = g.createLinearGradient(lx, 0, lx + L, 0); s.addColorStop(0, dawn ? '#fff4d055' : '#ffe9b088'); s.addColorStop(1, '#ffe9b000'); g.fillStyle = s; g.beginPath(); g.moveTo(lx, top); g.lineTo(lx + L, top - Math.abs(L) * .075 - 4); g.lineTo(lx + L, top + Math.abs(L) * .035 + 4); g.fill() } }
    g.fillStyle = dawn ? '#f5efe6' : '#9fb8b0'; g.beginPath(); g.moveTo(lx - .55 * u, ly + .5 * u); g.lineTo(lx - .32 * u, top + .35 * u); g.lineTo(lx + .32 * u, top + .35 * u); g.lineTo(lx + .55 * u, ly + .5 * u); g.fill(); g.fillStyle = '#ff7759'; g.fillRect(lx - .44 * u, ly - 1.5 * u, .88 * u, .6 * u); g.fillStyle = '#ffe9b0'; g.beginPath(); g.arc(lx, top, .34 * u, 0, 7); g.fill();
    /* the same tree, up on the headland */
    const tx = W - 13 * u, ty = sea - 9.4 * u, sw = Math.sin(t * .8) * .06 * u; g.fillStyle = g.strokeStyle = dawn ? '#1a3430' : '#061413'; g.lineWidth = .42 * u; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx, ty + .8 * u); g.lineTo(tx, ty - 2.2 * u); g.moveTo(tx, ty - .7 * u); g.lineTo(tx - 1.3 * u, ty - 2.5 * u); g.moveTo(tx, ty - .9 * u); g.lineTo(tx + 1.3 * u, ty - 2.6 * u); g.stroke(); for (const [x, y, r] of [[-1.9, 2.7, 1.2], [1.9, 2.7, 1.2], [-1, 3.8, 1.25], [1, 3.8, 1.25], [0, 2.9, 1.4]]) { g.beginPath(); g.arc(tx + x * u + sw * y, ty - y * u, r * u, 0, 7); g.fill() }
    if (!dawn) for (let i = 0; i < 9; i++) { g.globalAlpha = .3 + .7 * Math.abs(Math.sin(t * .7 + i * 2)); g.fillStyle = i % 3 ? '#5ef0b8' : '#ffd9a0'; g.beginPath(); g.arc(tx + Math.sin(i * 2.4) * 2.3 * u, ty - (2.9 + Math.cos(i * 3.1) * 1.1) * u, .11 * u, 0, 7); g.fill() } g.globalAlpha = 1;
    /* the sea */
    s = g.createLinearGradient(0, sea, 0, H); for (const [k, c] of dawn ? [[0, '#d99e85'], [.25, '#5d7686'], [1, '#12332a']] : [[0, '#17403f'], [.5, '#0c211f'], [1, '#0b100e']]) s.addColorStop(k, c); g.fillStyle = s; g.fillRect(0, sea, W, H - sea);
    for (let i = 0; i < 13; i++) { const k = i / 12, y = sea + 3 + (H - sea) * Math.pow(k, 1.5) * .96, amp = 1 + k * 7; g.strokeStyle = dawn ? `rgba(255,236,214,${.42 - k * .3})` : `rgba(150,226,206,${.3 - k * .2})`; g.lineWidth = 1 + k * .6; g.beginPath(); for (let x = 0; x <= W; x += 10) { const Y = y + wave(x, .012 - k * .006, t * (.5 + k * .5) + i * 2, i) * amp; x ? g.lineTo(x, Y) : g.moveTo(x, Y) } g.stroke();
      for (let j = 0; j < 6; j++) { const w = (6 + k * 30) * (.5 + .5 * Math.sin(t * 1.7 + j * 2 + i)), x = sx + Math.sin(j * 5 + i * 3 + t * .3) * (sr * .7 + k * u * 7); g.strokeStyle = dawn ? `rgba(255,243,214,${.8 - k * .6})` : `rgba(214,245,232,${.4 - k * .3})`; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x + w, y); g.stroke() } }
    /* a fishing boat going out */
    const bx = ((t * 9 + W * .28) % (W * .72 + 80)) - 40, by = sea + H * .045 + Math.sin(t) * 1.5; g.fillStyle = dawn ? '#1a2f33' : '#040c0b'; g.beginPath(); g.moveTo(bx - 1.9 * u, by - .5 * u); g.quadraticCurveTo(bx, by + .9 * u, bx + 2.3 * u, by - .8 * u); g.quadraticCurveTo(bx, by - .1 * u, bx - 1.9 * u, by - .5 * u); g.fill(); g.fillRect(bx - .05 * u, by - 2.4 * u, .1 * u, 2.3 * u); g.beginPath(); g.moveTo(bx + .1 * u, by - 2.3 * u); g.lineTo(bx + 1.4 * u, by - .6 * u); g.lineTo(bx + .1 * u, by - .5 * u); g.fill();
  };
  const loop = now => { raf = on && !document.hidden ? requestAnimationFrame(loop) : 0; if (now - prev < 30) return; prev = now; draw(now) };
  const size = () => { const d = Math.min(devicePixelRatio || 1, 1.75); W = cv.clientWidth; H = cv.clientHeight; if (!W) return; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(performance.now()) };
  const coastRO = new ResizeObserver(size); coastRO.observe(cv);
  if (!still) { const coastIO = new IntersectionObserver(e => { on = e[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop) }); coastIO.observe(cv); document.addEventListener('visibilitychange', () => { if (on && !raf && !document.hidden) raf = requestAnimationFrame(loop) }) }
};
