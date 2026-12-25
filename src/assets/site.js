{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
/* menu */
const hd = $('header'), close = () => $$('.mega').forEach(m => { m.hidden = true; m.previousElementSibling.setAttribute('aria-expanded', false) });
const menu = on => { hd.classList.toggle('open', on); $('#burger').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : '' };
$$('header nav>div>button').forEach(b => b.onclick = () => { const was = b.getAttribute('aria-expanded') == 'true'; close(); if (!was) { b.nextElementSibling.hidden = false; b.setAttribute('aria-expanded', true) } shade() });
$('#burger').onclick = () => { close(); menu(!hd.classList.contains('open')) };
const shade = () => [hd, ...$$('.pbar')].forEach(e => e.classList.toggle('on', scrollY > 12));
addEventListener('scroll', shade, { passive: true });
document.addEventListener('click', e => { if (!e.target.closest('header nav,#burger') || e.target.closest('header a')) { close(); if (e.target.closest('a')) menu(false); shade() } });
addEventListener('keydown', e => { if (e.key == 'Escape') { close(); menu(false); shade() } });
/* use case filter */
$('.chips')?.addEventListener('click', e => { const k = e.target.dataset.k; if (k === undefined) return;
  $$('.chips button').forEach(b => b.setAttribute('aria-pressed', b == e.target)); e.target.closest('.in').querySelectorAll('.case').forEach(c => c.hidden = k && c.dataset.ind != k) });
const hero = $('#hero');
/* the story: it starts by itself after the opening, once a visit, and again from "Watch the overview".
   Browsers keep a page silent until the first tap or key, so the sound joins in at that moment if it has to. */
const root = document.documentElement, tale = {};
{ const at = [], GAP = .75, lines = hero ? JSON.parse($('#lines').textContent) : []; const flow = n => { if (tale.shown != n) { tale.shown = n; tale.focus?.(n) } }; lines.reduce((a, l) => (at.push(a), a + l[1] + GAP), .5);
  const end = at.at(-1) + lines.at(-1)?.[1] + 1.4; let music, voice, mute = false, locked = false, from = 0, now = -1, s = 0;
  const label = () => { const b = $('#mute'); b.textContent = locked && !mute ? 'Tap for sound' : mute ? 'Sound on' : 'Sound off'; b.classList.toggle('call', locked && !mute) };
  const line = () => { const a = voice[now], d = s - at[now]; if (!a || d > lines[now][1]) return; a.currentTime = Math.max(0, d); a.play().catch(() => { locked = true; label() }) };
  const unlock = e => { if (!locked || !tale.on) return; if (e.target.closest?.('#mute')) e.stopPropagation(), e.preventDefault(); locked = false; music.play().catch(() => {}); voice.forEach((a, i) => { if (i != now) a.play().then(() => i != now && a.pause()).catch(() => {}) }); line(); label() };
  addEventListener('click', unlock, true); addEventListener('keydown', e => e.key != 'Escape' && unlock(e), true);
  tale.start = auto => { if (tale.on) return; from = 0; now = -1; music ||= Object.assign(new Audio('assets/audio/music.mp3'), { loop: true }); voice ||= lines.map((l, i) => Object.assign(new Audio(`assets/audio/story-${i + 1}.mp3`), { preload: 'auto' })); music.currentTime = 0; music.volume = 0; for (const a of [music, ...voice]) a.muted = mute;
    locked = false; music.play().catch(() => { locked = true; label() }); label(); hero.classList.add('telling'); root.classList.add('telling'); flow(0); $('#player').hidden = false; if (!auto) { $('#mute').focus({ preventScroll: true }); scrollTo({ top: 0, behavior: 'smooth' }) } tale.on = true; tale.wake?.() };
  tale.step = t => { from ||= t; s = (t - from) / 1000 * (tale.speed || 1) + (tale.skip || 0); if (s > end) return tale.end(true); music.volume = Math.max(0, Math.min(.3, s * .12, (end - s) * .25));
    const i = Math.max(0, at.findLastIndex(a => s >= a)), text = $('#tale'); if (i != now && s >= at[0]) { voice[now]?.pause(); now = i; text.classList.remove('on'); setTimeout(() => { if (!tale.on) return; text.textContent = lines[i][0]; text.classList.add('on') }, i ? 240 : 0); if (!locked) line() }
    $$('#player i').forEach((b, j) => b.style.width = Math.max(0, Math.min(1, (s - at[j]) / (lines[j][1] + GAP))) * 100 + '%');
    flow(s < at[0] + .1 ? 0 : now + 1) };
  tale.end = done => { if (!tale.on) return; tale.on = false; voice.forEach(a => a.pause()); const fade = setInterval(() => { if (tale.on) return clearInterval(fade); music.volume = Math.max(0, music.volume - .03); if (!music.volume) { music.pause(); clearInterval(fade) } }, 60); hero.classList.remove('telling'); root.classList.remove('telling'); tale.shown = 0; tale.focus?.(0); $('#tale').classList.remove('on'); $('#player').hidden = true; if (done === 'key') $('#play').focus({ preventScroll: true }) };
  if (hero) { $('#play').onclick = () => tale.start(); $('#stop').onclick = () => tale.end(true); $('#mute').onclick = () => { if (locked) return; mute = !mute; for (const a of [music, ...voice]) a.muted = mute; label() };
    addEventListener('keydown', e => { if (e.key == 'Escape') tale.end('key') }); document.addEventListener('visibilitychange', () => { if (document.hidden) tale.end() }) } }
/* the 3D scene on the home page, and the moving icons further down */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const startHero = () => { let go = false; const tick = t => { if (!tale.on) return go = false; tale.step(t); requestAnimationFrame(tick) }; tale.wake = () => { if (!go) { go = true; requestAnimationFrame(tick) } }; new IntersectionObserver(e => { if (!e[0].isIntersecting) tale.end() }).observe(hero);
};
/* the landscape: on the home page it also follows the overview. Without 3D support the painted background stays */
const startLand = () => { const cv = $('#land'), small = innerWidth < 760, figure = !hero; let scene, seen = false, on = false; try { scene = land(cv, { still: still || figure, small, low: figure ? 1.600 : undefined }) } catch (e) { cv.remove(); return }
  /* on a slow device: less grass first, then every third frame */
  let from = 0, count = 0, slow = 0, skip = 0;
  const pace = t => { if (slow > 1 || document.hidden) return; if (!from || t - from > 9000) { from = t; count = 0; return } if (++count == 40) { if ((t - from) / 40 > 38) { slow++; scene.lite() } from = 0 } };
  const frame = t => { if (!seen) { from = 0; return on = false } if (!root.classList.contains('opening') || root.classList.contains('leaving')) { pace(t); if (slow < 2 || !(skip++ % 3)) scene.draw(t) } requestAnimationFrame(frame) };
  new ResizeObserver(() => { if (!cv.clientWidth) return; scene.size(cv.clientWidth, cv.clientHeight, Math.min(small ? 2 : 1.500, devicePixelRatio)); scene.draw(1000, still) }).observe(cv); new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !on && !still) { on = true; requestAnimationFrame(frame) } }).observe(cv);
  if (hero) { hero.addEventListener('pointermove', e => scene.point((e.clientX / innerWidth - .5) * 1.600)); tale.focus = n => { scene.show(n); if (still) scene.draw(1000, true) } } };
/* outline drawings: they draw themselves, change view on their own until someone picks one, and react to the pointer */
$$('.live').forEach(box => { const cv = box.querySelector('canvas'), kind = box.dataset.kind, tabs = [...box.querySelectorAll('.seg button')], auto = box.classList.contains('auto'), dark = !!box.dataset.dark, n = { home: 4, sun: 3, finish: 4, tower: 3, interior: 1 }[kind] || 1; let l, seen = false, on = false, next = 0, k = 0, held = false, drag = null, moved = 0;
  const go = i => { k = i; l.go(i); tabs.forEach((b, j) => b.setAttribute('aria-pressed', j == i)); next = 0; if (still) for (let j = 0; j < 3; j++) l.draw(1000, true) };
  const frame = t => { if (!seen) return on = false; next ||= t + (kind == 'home' ? 4200 : 3800); if (t > next && !held && n > 1) go((k + 1) % n); l.draw(t); requestAnimationFrame(frame) };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (!seen) return; if (!l) { l = kind == 'field' ? field(cv, still) : lines(cv, kind, { still, dark }); new ResizeObserver(() => { if (!cv.clientWidth) return; l.size(cv.clientWidth, cv.clientHeight, Math.min(2, devicePixelRatio)); l.draw(kind == 'walk' ? 9000 : 1000, still) }).observe(cv); if (dark && n > 1) { l.go(kind == 'home' ? 1 : 0); k = kind == 'home' ? 1 : 0; held = true } if (still && auto) go(1) } if (!on && !still) { on = true; next = 0; requestAnimationFrame(frame) } }, { rootMargin: '60px' }).observe(box);
  if (kind == 'interior') box.parentNode.querySelectorAll('[data-set]').forEach(f => f.onclick = e => { const b = e.target.closest('button'); if (!b || !l) return; const all = [...f.querySelectorAll('button')]; all.forEach(x => x.setAttribute('aria-pressed', x == b)); l.finish(f.dataset.set, all.indexOf(b)); if (k) go(0); else if (still) for (let j = 0; j < 2; j++) l.draw(1000, true) });
  const slate = box.closest('.slate'), room = slate?.querySelector('.room'), inside = on => { slate.classList.toggle('inside', on); tabs.forEach((b, j) => b.setAttribute('aria-pressed', on ? j == 3 : j == k)) };
  if (room && kind == 'interior') { tabs[1].onclick = () => slate.dispatchEvent(new Event('leave')); return }
  if (room) slate.addEventListener('leave', () => { inside(false); tabs[2].focus({ preventScroll: true }) });
  tabs.forEach((b, i) => b.onclick = () => { held = true; if (room) inside(i == 3); if (i < n) go(i) }); if (auto || dark || kind == 'walk' || kind == 'agent') return;
  const where = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }, card = box.parentNode.querySelector('.unitcard'), tell = () => { if (!card) return; const [f, u] = l.unit(); card.children[0].textContent = `Apartment ${f}${'ABCD'[u]}`; card.children[1].textContent = `Level ${f}`; const sold = l.sold(f, u); card.children[2].textContent = sold ? 'Reserved' : 'Available'; card.classList.toggle('sold', !!sold) };
  cv.onpointerdown = e => { drag = e.clientX; moved = 0 }; cv.onpointermove = e => { if (!l) return; if (drag !== null && e.buttons) { const d = e.clientX - drag; moved += Math.abs(d); drag = e.clientX; if (k || kind != 'home') { l.turn(d); held = true } return } cv.style.cursor = l.over(...where(e)) ? 'pointer' : 'grab' }; cv.onpointerleave = () => l?.over(-9, -9);
  cv.onpointerup = e => { drag = null; if (moved > 6 || !l) return; const p = l.pick(...where(e)); if (p) { held = true; if (kind == 'tower') { tell(); go(2) } else if (still) l.draw(1000, true) } } });
/* sections come in softly, and icons draw themselves */
if (!still) { document.documentElement.classList.add('move'); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(e => io.observe(e)) }
$('#print')?.addEventListener('click', () => print());
$('#brief')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)); location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent('Project enquiry' + (d.firm ? ' from ' + d.firm : ''))}&body=${encodeURIComponent(d.job + '\n\n' + d.who)}` });
/* the opening: the logo is drawn as an isometric solid, turns to face the visitor and moves to its place in the header; then the overview begins */
const opening = () => { const box = $('#intro'), cv = box.querySelector('canvas'), l = lines(cv, 'logo', { steer: true, w: 2, w0: 13, h0: 12.5 }), a = $('header .logo svg').getBoundingClientRect(), ease = x => { x = Math.max(0, Math.min(1, x)); return x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2 }, mix = (p, q, k) => p + (q - p) * k; let t0 = 0, done = false; document.body.style.overflow = 'hidden'; l.size(innerWidth, innerHeight, Math.min(2, devicePixelRatio)); const S = l.home();
  const leave = skip => { if (done) return; done = true; try { sessionStorage.opened = 1 } catch (e) {} document.body.style.overflow = ''; root.classList.remove('opening', 'leaving'); if (skip !== true) setTimeout(() => tale.start(true), 900) };
  const frame = t => { if (done) return; t0 ||= t; const s = (t - t0) / 1000, turn = ease((s - 1.250) / .85), fill = ease((s - .75) / .6); if (s > 1.500) root.classList.add('leaving'); if (s > 2.150) return leave();
    const z = a.height / 92 * 22, X = a.left + a.width / 2, Y = a.top + a.height / 2; l.set({ yaw: mix(52 - 18 * Math.min(1, s / 1.2), 0, turn), pitch: mix(30, 0, turn), dist: 3.6, x: 0, y: 0, h0: mix(1.500, 2.045, turn), zoom: mix(S.zoom, z, turn), ox: (X / innerWidth - .5) * turn, oy: (Y / innerHeight - .5) * turn, deep: 1 - turn, full: fill, base: 1 - ease((s - 1.1) / .45), flat: turn }); l.draw(t); requestAnimationFrame(frame) };
  requestAnimationFrame(frame); setTimeout(leave, 5000); $('#skip').onclick = () => leave(true); addEventListener('keydown', e => { if (e.key == 'Escape') leave(true) }) };
$$('.here a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false)); document.addEventListener('click', e => $$('.here[open]').forEach(d => { if (!d.contains(e.target)) d.open = false }));
/* the guide: asks what a visitor needs and points to the page. Everything happens in the browser. */
{ const g = $('#guide'), box = $('#guide-box'), btn = $('#ask'), data = JSON.parse(g.querySelector('script').textContent), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e };
  const arrow = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  const open = on => { box.hidden = !on; btn.setAttribute('aria-expanded', on); if (on) { ask(); box.querySelector('button').focus({ preventScroll: true }) } };
  const answer = (said, t, text) => { const log = box.querySelector('.log'), hit = !!t; t ||= data.topics.at(-1); log.replaceChildren(el('p', 'said', said), el('p', 'told', text || (hit ? t[1] : 'No direct match found. Our team can advise on this request.'))); const ul = el('div', 'to'); t[2].forEach(([x, h]) => { const a = el('a', '', x); a.href = h; a.insertAdjacentHTML('beforeend', arrow); a.onclick = () => open(false); ul.append(a) }); const back = el('button', 'back', 'New question'); back.onclick = () => { ask(); box.querySelector('.pick button').focus({ preventScroll: true }) }; log.append(ul, back); box.scrollTop = 0; back.focus({ preventScroll: true }) };
  const find = q => { const w = q.toLowerCase().match(/[a-z0-9]{2,}/g) || []; let best = null, top = 0; data.topics.forEach(t => { const k = (t[3] + ' ' + t[0].toLowerCase()).split(/\W+/); const n = w.reduce((a, x) => a + (k.includes(x) ? 2 : x.length > 3 && k.some(y => y.length > 3 && (y.startsWith(x) || x.startsWith(y))) ? 1 : 0), 0); if (n > top) { top = n; best = t } }); return best };
  const ask = () => { const x = el('button', 'shut', '×'), log = el('div', 'log'), pick = el('div', 'pick'), f = el('form'), i = el('input'), b = el('button', 'btn a', 'Ask'); x.setAttribute('aria-label', 'Close'); x.onclick = () => { open(false); btn.focus({ preventScroll: true }) }; data.topics.forEach(t => { const c = el('button', '', t[0]); c.onclick = () => answer(t[0], t); pick.append(c) });
    i.placeholder = 'Describe your requirement'; i.setAttribute('aria-label', 'Describe your requirement'); i.maxLength = 200; f.append(i, b); f.onsubmit = e => { e.preventDefault(); const q = i.value.trim(); if (q) { answer(q, find(q)); i.value = '' } }; log.append(el('h2', '', data.ask), pick); box.replaceChildren(x, log, f) };
  /* the button can be moved; it stays inside the window and remembers its place for the visit */
  const place = (x, y) => { x = Math.max(8, Math.min(innerWidth - 64, x)); y = Math.max(80, Math.min(innerHeight - 64, y)); g.style.cssText = `left:${x}px;top:${y}px;right:auto;bottom:auto`; g.classList.toggle('left', x < innerWidth / 2); g.classList.toggle('top', y < innerHeight / 2); g.style.setProperty('--room', (y < innerHeight / 2 ? innerHeight - y - 84 : y - 24) + 'px'); return [x, y] };
  let hold = null, moved = false; btn.onpointerdown = e => { const b = btn.getBoundingClientRect(); hold = [e.clientX - b.left, e.clientY - b.top, e.clientX, e.clientY]; moved = false; btn.setPointerCapture(e.pointerId) };
  btn.onpointermove = e => { if (!hold || (!moved && Math.hypot(e.clientX - hold[2], e.clientY - hold[3]) < 6)) return; moved = true; g.classList.add('drag'); place(e.clientX - hold[0], e.clientY - hold[1]) };
  btn.onpointerup = btn.onpointercancel = () => { hold = null; g.classList.remove('drag'); if (moved) { const b = btn.getBoundingClientRect(); try { sessionStorage.guide = JSON.stringify([b.left / innerWidth, b.top / innerHeight]) } catch (e) {} } };
  const back = () => { try { const p = JSON.parse(sessionStorage.guide || 'null'); if (p) place(p[0] * innerWidth, p[1] * innerHeight) } catch (e) {} }; back(); addEventListener('resize', back);
  btn.onclick = () => { if (moved) return moved = false; open(box.hidden) }; addEventListener('keydown', e => { if (e.key == 'Escape' && !box.hidden) { open(false); btn.focus({ preventScroll: true }) } }); document.addEventListener('click', e => { if (!box.hidden && !e.composedPath().includes(g)) open(false) }) }
/* start the interactive parts when their page is on screen */
const boot = () => { if ($('#land')?.offsetParent && !boot.t) { boot.t = 1; startLand() } if (hero?.offsetParent && !boot.w) { boot.w = 1; startHero(); if (root.classList.contains('opening')) opening() } if ($('#stage')?.offsetParent && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } if (($('#floorcalc') || $('#workcalc')) && !boot.c) { boot.c = 1; startSums() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else { boot(); shade() }
}
