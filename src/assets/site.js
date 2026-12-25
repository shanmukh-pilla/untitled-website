{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
/* menu */
const hd = $('header'), close = () => $$('.mega').forEach(m => { m.hidden = true; m.previousElementSibling.setAttribute('aria-expanded', false) });
const menu = on => { hd.classList.toggle('open', on); $('#burger').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : '' };
$$('header nav>div>button').forEach(b => b.onclick = () => { const was = b.getAttribute('aria-expanded') == 'true'; close(); if (!was) { b.nextElementSibling.hidden = false; b.setAttribute('aria-expanded', true) } shade() });
$('#burger').onclick = () => { close(); menu(!hd.classList.contains('open')) };
const shade = () => hd.classList.toggle('on', scrollY > 40);
addEventListener('scroll', shade, { passive: true });
document.addEventListener('click', e => { if (!e.target.closest('header nav,#burger') || e.target.closest('header a')) { close(); if (e.target.closest('a')) menu(false); shade() } });
addEventListener('keydown', e => { if (e.key == 'Escape') { close(); menu(false); shade() } });
/* use case filter */
$('.chips')?.addEventListener('click', e => { const k = e.target.dataset.k; if (k === undefined) return;
  $$('.chips button').forEach(b => b.setAttribute('aria-pressed', b == e.target)); e.target.closest('.in').querySelectorAll('.case').forEach(c => c.hidden = k && c.dataset.ind != k) });
const hero = $('#hero');
/* the story: it starts by itself after the opening, once a visit, and again from "Watch our story".
   Browsers keep a page silent until the first tap or key, so the sound joins in at that moment if it has to. */
const root = document.documentElement, tale = {};
{ const at = [], GAP = .75, lines = hero ? JSON.parse($('#lines').textContent) : []; const flow = n => { const f = $('#flow'); if (f.dataset.s != n) f.dataset.s = n }; lines.reduce((a, l) => (at.push(a), a + l[1] + GAP), .5);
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
  tale.end = done => { if (!tale.on) return; tale.on = false; voice.forEach(a => a.pause()); const fade = setInterval(() => { if (tale.on) return clearInterval(fade); music.volume = Math.max(0, music.volume - .03); if (!music.volume) { music.pause(); clearInterval(fade) } }, 60); hero.classList.remove('telling'); root.classList.remove('telling'); flow(5); $('#tale').classList.remove('on'); $('#player').hidden = true; if (done === 'key') $('#play').focus({ preventScroll: true }) };
  if (hero) { $('#play').onclick = () => tale.start(); $('#stop').onclick = () => tale.end(true); $('#mute').onclick = () => { if (locked) return; mute = !mute; for (const a of [music, ...voice]) a.muted = mute; label() };
    addEventListener('keydown', e => { if (e.key == 'Escape') tale.end('key') }); document.addEventListener('visibilitychange', () => { if (document.hidden) tale.end() }) } }
/* the picture of the work: lines from what comes in, through our AI and a person, to what is done */
const startHero = () => { let go = false; const tick = t => { if (!tale.on) return go = false; tale.step(t); requestAnimationFrame(tick) }; tale.wake = () => { if (!go) { go = true; requestAnimationFrame(tick) } }; new IntersectionObserver(e => { if (!e[0].isIntersecting) tale.end() }).observe(hero);
  const box = $('#flow'), svg = box.querySelector('.wires'), wire = () => { const B = box.getBoundingClientRect(), at = e => { let x = 0, y = 0, n = e; while (n && n != box) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent } return { l: x, r: x + e.offsetWidth, t: y, m: y + e.offsetHeight / 2 } }; if (!B.width) return; const c = at(box.querySelector('.core span')), g = box.querySelector('.gate'), G = at(g), p = g.offsetParent && { l: (G.l + G.r) / 2 - 28, r: (G.l + G.r) / 2 + 28, m: G.t + 28 }, last = p || c, bend = (x, y, X, Y) => `M${x} ${y}C${(x + X) / 2} ${y} ${(x + X) / 2} ${Y} ${X} ${Y}`;
    const d = [...[...box.querySelectorAll('.from li')].map((e, i) => [bend(at(e).r, at(e).m, c.l, c.m), i * .55]), ...(p ? [[bend(c.r, c.m, p.l, p.m), 1.1]] : []), ...[...box.querySelectorAll('.to li')].map((e, i) => (e.style.setProperty('--i', i), [bend(last.r, last.m, at(e).l, at(e).m), 1.9 + i * .55]))]; svg.innerHTML = d.map(x => `<path d="${x[0]}"/>`).join('') + d.map(x => `<path class="run" d="${x[0]}" style="--d:${x[1]}s"/>`).join(''); svg.querySelectorAll('.run').forEach(e => e.style.setProperty('--l', Math.ceil(e.getTotalLength()))) }; new ResizeObserver(wire).observe(box); document.fonts?.ready.then(wire) };
/* picture sets: change by themselves while on screen, until someone picks one */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('.flip').forEach(box => { const pics = [...box.querySelectorAll('img')], tabs = [...box.querySelectorAll('button')]; let k = 0, timer = 0; const go = i => { k = i; pics.forEach((p, j) => { p.classList.toggle('on', j == i); if (j == (i + 1) % pics.length) p.loading = 'eager' }); tabs.forEach((b, j) => b.setAttribute('aria-pressed', j == i)) };
  tabs.forEach((b, i) => b.onclick = () => { clearInterval(timer); timer = -1; pics[i].loading = 'eager'; go(i) }); if (!still) new IntersectionObserver(e => { if (timer == -1) return; clearInterval(timer); timer = e[0].isIntersecting ? setInterval(() => go((k + 1) % pics.length), 3600) : 0 }, { threshold: .4 }).observe(box) });
/* sections come in softly, and icons draw themselves */
if (!still) { document.documentElement.classList.add('move'); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(e => io.observe(e)) }
$('#print')?.addEventListener('click', () => print());
$('#brief')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)); location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent('A job for you' + (d.firm ? ' from ' + d.firm : ''))}&body=${encodeURIComponent(d.job + '\n\n' + d.who)}` });
/* the opening: a small logo grows on white, moves to its place in the header, and the story begins */
const opening = () => { const box = $('#intro'); let done = false; const leave = skip => { if (done) return; done = true; try { sessionStorage.opened = 1 } catch (e) {} document.body.style.overflow = ''; if (skip !== true) setTimeout(() => tale.start(true), 750);
    const lock = box.querySelector('.reveal'), a = lock.querySelector('svg').getBoundingClientRect(), b = $('header .logo svg').getBoundingClientRect(), k = b.height / a.height * 1.9, cx = innerWidth / 2, cy = innerHeight / 2; root.classList.add('leaving');
    const x = b.left - cx - (a.left - cx) * k / 1.9, y = b.top - cy - (a.top - cy) * k / 1.9; lock.animate([{ transform: 'scale(1.9)' }, { transform: `translate(${x}px,${y}px) scale(${k})` }], { duration: 800, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }); setTimeout(() => root.classList.remove('opening', 'leaving', 'go'), 820) };
  document.body.style.overflow = 'hidden'; const pic = new Image(); pic.src = 'assets/img/meadow.webp'; Promise.race([Promise.all([pic.decode().catch(() => {}), document.fonts?.ready]), new Promise(r => setTimeout(r, 1200))]).then(() => { root.classList.add('go'); setTimeout(leave, 1500) }); $('#skip').onclick = () => leave(true); addEventListener('keydown', e => { if (e.key == 'Escape') leave(true) }) };
$$('.here a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false)); document.addEventListener('click', e => $$('.here[open]').forEach(d => { if (!d.contains(e.target)) d.open = false }));
/* the sentence that lights up as you scroll */
const words = $$('#say-it span'); if (words.length && !still) { const light = () => { const b = $('#say-it').getBoundingClientRect(), k = (innerHeight * .86 - b.top) / (b.height + innerHeight * .34); words.forEach((w, i) => w.classList.toggle('lit', k > i / words.length)) }; addEventListener('scroll', light, { passive: true }); addEventListener('resize', light); light() } else words.forEach(w => w.classList.add('lit'));
/* the guide: asks what a visitor needs and points to the page. Everything happens in the browser. */
{ const g = $('#guide'), box = $('#guide-box'), btn = $('#ask'), data = JSON.parse(g.querySelector('script').textContent), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e };
  const arrow = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  const open = on => { box.hidden = !on; btn.setAttribute('aria-expanded', on); if (on) { ask(); box.querySelector('button').focus({ preventScroll: true }) } };
  const answer = (said, t, text) => { const log = box.querySelector('.log'), hit = !!t; t ||= data.topics.at(-1); log.replaceChildren(el('p', 'said', said), el('p', 'told', text || (hit ? t[1] : 'I am not sure which page fits. Our team can answer that one.'))); const ul = el('div', 'to'); t[2].forEach(([x, h]) => { const a = el('a', '', x); a.href = h; a.insertAdjacentHTML('beforeend', arrow); a.onclick = () => open(false); ul.append(a) }); const back = el('button', 'back', 'Ask something else'); back.onclick = () => { ask(); box.querySelector('.pick button').focus({ preventScroll: true }) }; log.append(ul, back); box.scrollTop = 0; back.focus({ preventScroll: true }) };
  const find = q => { const w = q.toLowerCase().match(/[a-z0-9]{2,}/g) || []; let best = null, top = 0; data.topics.forEach(t => { const k = (t[3] + ' ' + t[0].toLowerCase()).split(/\W+/); const n = w.reduce((a, x) => a + (k.includes(x) ? 2 : x.length > 3 && k.some(y => y.length > 3 && (y.startsWith(x) || x.startsWith(y))) ? 1 : 0), 0); if (n > top) { top = n; best = t } }); return best };
  const ask = () => { const x = el('button', 'shut', '×'), log = el('div', 'log'), pick = el('div', 'pick'), f = el('form'), i = el('input'), b = el('button', 'btn a', 'Ask'); x.setAttribute('aria-label', 'Close'); x.onclick = () => { open(false); btn.focus({ preventScroll: true }) }; data.topics.forEach(t => { const c = el('button', '', t[0]); c.onclick = () => answer(t[0], t); pick.append(c) });
    i.placeholder = 'Or say it in your own words'; i.setAttribute('aria-label', 'What do you need?'); i.maxLength = 200; f.append(i, b); f.onsubmit = e => { e.preventDefault(); const q = i.value.trim(); if (q) { answer(q, find(q)); i.value = '' } }; log.append(el('h2', '', data.ask), pick); box.replaceChildren(x, log, f) };
  /* the button can be moved; it stays inside the window and remembers its place for the visit */
  const place = (x, y) => { x = Math.max(8, Math.min(innerWidth - 64, x)); y = Math.max(80, Math.min(innerHeight - 64, y)); g.style.cssText = `left:${x}px;top:${y}px;right:auto;bottom:auto`; g.classList.toggle('left', x < innerWidth / 2); g.classList.toggle('top', y < innerHeight / 2); g.style.setProperty('--room', (y < innerHeight / 2 ? innerHeight - y - 84 : y - 24) + 'px'); return [x, y] };
  let hold = null, moved = false; btn.onpointerdown = e => { const b = btn.getBoundingClientRect(); hold = [e.clientX - b.left, e.clientY - b.top, e.clientX, e.clientY]; moved = false; btn.setPointerCapture(e.pointerId) };
  btn.onpointermove = e => { if (!hold || (!moved && Math.hypot(e.clientX - hold[2], e.clientY - hold[3]) < 6)) return; moved = true; g.classList.add('drag'); place(e.clientX - hold[0], e.clientY - hold[1]) };
  btn.onpointerup = btn.onpointercancel = () => { hold = null; g.classList.remove('drag'); if (moved) { const b = btn.getBoundingClientRect(); try { sessionStorage.guide = JSON.stringify([b.left / innerWidth, b.top / innerHeight]) } catch (e) {} } };
  const back = () => { try { const p = JSON.parse(sessionStorage.guide || 'null'); if (p) place(p[0] * innerWidth, p[1] * innerHeight) } catch (e) {} }; back(); addEventListener('resize', back);
  btn.onclick = () => { if (moved) return moved = false; open(box.hidden) }; addEventListener('keydown', e => { if (e.key == 'Escape' && !box.hidden) { open(false); btn.focus({ preventScroll: true }) } }); document.addEventListener('click', e => { if (!box.hidden && !e.composedPath().includes(g)) open(false) }) }
/* start the interactive parts when their page is on screen */
const boot = () => { if (hero?.offsetParent && !boot.w) { boot.w = 1; startHero(); if (root.classList.contains('opening')) opening() } if (($('#stage')?.offsetParent || $('#tower')?.offsetParent) && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } if (($('#floorcalc') || $('#workcalc')) && !boot.c) { boot.c = 1; startSums() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else { boot(); shade() }
}
