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
const root = document.documentElement;
/* the company video opens in a window above the page */
{ const film = $('#film'), v = film?.querySelector('video'); if (film) { $('#play').onclick = () => { film.showModal(); document.body.style.overflow = 'hidden'; v.currentTime = 0; v.play().catch(() => {}) }; $('#shut').onclick = () => film.close(); film.onclick = e => { if (e.target == film) film.close() }; film.onclose = () => { v.pause(); document.body.style.overflow = '' };
  /* the music of the video is its own track, so it can be switched off while the voice goes on */
  const m = film.querySelector('audio'), b = film.querySelector('.tune'); let quiet = false; try { quiet = localStorage.music == 'off' } catch (e) {} const sync = () => { m.muted = quiet || v.muted; m.volume = v.volume; m.playbackRate = v.playbackRate; if (Math.abs(m.currentTime - v.currentTime) > .3) m.currentTime = v.currentTime; if (v.paused || v.ended || quiet || v.seeking) m.pause(); else if (m.paused) m.play().catch(() => {}) }, face = () => { b.classList.toggle('mute', quiet); b.setAttribute('aria-pressed', !quiet); b.lastChild.textContent = quiet ? 'Music off' : 'Music on' }; face();
  for (const e of ['playing', 'pause', 'seeked', 'seeking', 'waiting', 'volumechange', 'ratechange', 'timeupdate', 'ended']) v.addEventListener(e, e == 'waiting' ? () => m.pause() : sync); b.onclick = () => { quiet = !quiet; try { localStorage.music = quiet ? 'off' : 'on' } catch (e) {} face(); sync() } } }
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const icons = () => JSON.parse($('#glyphs').textContent);
/* the town on the home page. It turns a little with the pointer */
if (hero) { const cv = $('#town'); let sharp = Math.min(2, devicePixelRatio), slow = 0, art, seen = false, run = false, x = 0, y = 0, at = 0, last = 0, tx = 0, ty = 0; try { art = town(cv, { still, small: innerWidth < 700 }) } catch (e) { cv.remove() }
  if (art) { const fit = () => { if (!cv.clientWidth) return; art.size(cv.clientWidth, cv.clientHeight, sharp); if (still || !run) art.draw(at) }; const frame = t => { if (!seen) return run = false; const gap = t - last; /* a slower computer gets a coarser picture instead of a jerky one */ if (at > 4 && sharp > 1 && gap < 400) { slow = slow * .95 + (gap > 30 ? .05 : 0); if (slow > .8) { sharp = 1; slow = 0; fit() } } at += Math.min(.05, gap / 1000); last = t; x += (tx - x) * .04; y += (ty - y) * .04; art.draw(at, { px: x, py: y }); requestAnimationFrame(frame) };
    new ResizeObserver(fit).observe(cv); if (!still) { new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !run) { run = true; setTimeout(() => requestAnimationFrame(t => { last = t; frame(t) }), at || !root.classList.contains('opening') ? 0 : 1500) } }).observe(cv); if (matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = .5 - e.clientY / innerHeight }) } } }
/* outline drawings: they draw themselves, change view on their own until someone picks one, and react to the pointer */
$$('.live').forEach(box => { const cv = box.querySelector('canvas'), kind = box.dataset.kind, tabs = [...box.querySelectorAll('.seg button')], auto = box.classList.contains('auto'), dark = !!box.dataset.dark, n = { home: 4, sun: 3, finish: 4, tower: 3, interior: 1 }[kind] || 1; let l, seen = false, on = false, next = 0, k = 0, held = false, drag = null, moved = 0;
  const go = i => { k = i; l.go(i); tabs.forEach((b, j) => b.setAttribute('aria-pressed', j == i)); next = 0; if (still) for (let j = 0; j < 3; j++) l.draw(1000, true) };
  const frame = t => { if (!seen) return on = false; next ||= t + (kind == 'home' ? 4200 : 3800); if (t > next && !held && n > 1) go((k + 1) % n); l.draw(t); requestAnimationFrame(frame) };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (!seen) return; if (!l) { l = kind == 'agent' ? flow(cv, icons(), kind, still) : lines(cv, kind, { still, dark }); new ResizeObserver(() => { if (!cv.clientWidth) return; l.size(cv.clientWidth, cv.clientHeight, Math.min(2, devicePixelRatio)); l.draw(kind == 'walk' ? 9000 : 1000, still) }).observe(cv); if (dark && n > 1) { l.go(kind == 'home' ? 1 : 0); k = kind == 'home' ? 1 : 0; held = true } if (still && auto) go(1) } if (!on && !still) { on = true; next = 0; requestAnimationFrame(frame) } }, { rootMargin: '60px' }).observe(box);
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
/* the opening is drawn by the style sheet; a click or a key ends it early */
if (root.classList.contains('opening')) { try { sessionStorage.opened = 1 } catch (e) {} const leave = () => root.classList.remove('opening'); addEventListener('pointerdown', leave, { once: true }); addEventListener('keydown', leave, { once: true }) }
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
const boot = () => {  if ($('#stage')?.offsetParent && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } if (($('#floorcalc') || $('#workcalc')) && !boot.c) { boot.c = 1; startSums() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else { boot(); shade() }
}
