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
/* the tree on the home page: it grows once, then moves a little in the wind. "Play the story" tells it in full. */
const hero = $('#hero');
/* the story: it starts by itself after the opening, once a visit, and again from "Watch our story".
   Browsers keep a page silent until the first tap or key, so the sound joins in at that moment if it has to. */
const root = document.documentElement, tale = {};
{ const at = [], GAP = .75, lines = hero ? JSON.parse($('#lines').textContent) : [], ease = (v, a, z) => { v = Math.min(1, Math.max(0, (v - a) / (z - a))); return v * v * (3 - 2 * v) }; lines.reduce((a, l) => (at.push(a), a + l[1] + GAP), .5);
  const end = at.at(-1) + lines.at(-1)?.[1] + 1.4; let music, voice, mute = false, locked = false, from = 0, now = -1, s = 0;
  const label = () => { const b = $('#mute'); b.textContent = locked && !mute ? 'Tap for sound' : mute ? 'Sound on' : 'Sound off'; b.classList.toggle('call', locked && !mute) };
  const line = () => { const a = voice[now], d = s - at[now]; if (!a || d > lines[now][1]) return; a.currentTime = Math.max(0, d); a.play().catch(() => { locked = true; label() }) };
  const unlock = e => { if (!locked || !tale.on) return; if (e.target.closest?.('#mute')) e.stopPropagation(), e.preventDefault(); locked = false; music.play().catch(() => {}); voice.forEach((a, i) => { if (i != now) a.play().then(() => i != now && a.pause()).catch(() => {}) }); line(); label() };
  addEventListener('click', unlock, true); addEventListener('keydown', e => e.key != 'Escape' && unlock(e), true);
  tale.start = auto => { if (tale.on) return; from = 0; now = -1; music ||= Object.assign(new Audio('assets/audio/music.mp3'), { loop: true }); voice ||= lines.map((l, i) => Object.assign(new Audio(`assets/audio/story-${i + 1}.mp3`), { preload: 'auto' })); music.currentTime = 0; music.volume = 0; for (const a of [music, ...voice]) a.muted = mute;
    locked = false; music.play().catch(() => { locked = true; label() }); label(); hero.classList.add('telling'); root.classList.add('telling', 'night'); $('#dawn').style.opacity = 1; $('#player').hidden = false; if (!auto) { $('#mute').focus({ preventScroll: true }); scrollTo({ top: 0, behavior: 'smooth' }) } tale.on = true; tale.wake?.() };
  tale.step = t => { from ||= t; s = (t - from) / 1000 * (tale.speed || 1) + (tale.skip || 0); if (s > end) return tale.end(true); music.volume = Math.max(0, Math.min(.3, s * .12, (end - s) * .25));
    const i = Math.max(0, at.findLastIndex(a => s >= a)), text = $('#tale'); if (i != now && s >= at[0]) { voice[now]?.pause(); now = i; text.classList.remove('on'); setTimeout(() => { if (!tale.on) return; text.textContent = lines[i][0]; text.classList.add('on') }, i ? 240 : 0); if (!locked) line() }
    $$('#player i').forEach((b, j) => b.style.width = Math.max(0, Math.min(1, (s - at[j]) / (lines[j][1] + GAP))) * 100 + '%');
    const day = ease(s, at[3] - 1.1, at[3] + 1.1), sun = $('#dawn'); sun.style.opacity = 1 - day; sun.style.transform = `scale(${1.12 - .1 * ease(s, 0, at[3])}) translateY(${-3 * ease(s, 0, at[3])}%)`; sun.style.filter = `brightness(${.72 + .4 * ease(s, 0, at[2]) + .9 * day})`; root.classList.toggle('night', day < .45);
    $('#chain').classList.toggle('gone', s > at[3] - .9); [...$('#chain').children].forEach((e, j) => e.classList.toggle('on', s > [at[0] + .8, at[1] + .3, at[1] + 1.5, at[2] + .3][j]));
    const fruit = $('#fruit'), f = at[3] + 2.6; fruit.hidden = s < f - .2 || s > end - .5; [...fruit.children].forEach((e, j) => e.classList.toggle('on', s > f + j * .45)); tale.draw?.(s, at, t) };
  tale.end = done => { if (!tale.on) return; tale.on = false; voice.forEach(a => a.pause()); const fade = setInterval(() => { if (tale.on) return clearInterval(fade); music.volume = Math.max(0, music.volume - .03); if (!music.volume) { music.pause(); clearInterval(fade) } }, 60); hero.classList.remove('telling'); root.classList.remove('telling', 'night'); $('#dawn').style.opacity = 0; $('#tale').classList.remove('on'); $('#player').hidden = true; $('#fruit').hidden = true; [...$('#chain').children].forEach(e => e.classList.remove('on')); startTree.after?.(); if (done === 'key') $('#play').focus({ preventScroll: true }) };
  if (hero) { $('#play').onclick = () => tale.start(); $('#stop').onclick = () => tale.end(true); $('#mute').onclick = () => { if (locked) return; mute = !mute; for (const a of [music, ...voice]) a.muted = mute; label() };
    addEventListener('keydown', e => { if (e.key == 'Escape') tale.end('key') }); document.addEventListener('visibilitychange', () => { if (document.hidden) tale.end() }) } }
/* without 3D the story still plays over the pictures */
const tellFlat = () => { let go = false; const tick = t => { if (!tale.on) return go = false; tale.step(t); requestAnimationFrame(tick) }; tale.wake = () => { if (!go) { go = true; requestAnimationFrame(tick) } }; startTree.begin = () => {}; new IntersectionObserver(e => { if (!e[0].isIntersecting) tale.end() }).observe(hero) };
const startTree = () => {
  const cv = $('#tree'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let W = null, dpr = 1, seen = true, t0 = 0, last = 0, sum = 0, n = 0, yaw = 0, aim = 0, stop = calm, X = 0, ground = 0, unit = 60;
  const small = () => hero.clientWidth < 701, ease = (v, a, z) => { v = Math.min(1, Math.max(0, (v - a) / (z - a))); return v * v * (3 - 2 * v) };
  try { W = tree(cv, { low: small() }) } catch (e) { cv.remove(); hero.classList.add('still'); tellFlat(); return }
  let held = document.documentElement.classList.contains('opening'); startTree.begin = () => { held = false; t0 = 0 };
  const show = (g, t) => W.render(g, t, yaw);
  const draw = t => { yaw += (aim - yaw) * .04; if (tale.on) return tale.step(t); if (stop) return show(1, 3); if (held) return show(.04, t / 1000); const k = Math.min(1, (t - t0) / 3200); show(.04 + .96 * (1 - Math.pow(1 - k, 3)), t / 1000) };
  const size = () => { const w = hero.clientWidth, h = hero.clientHeight; if (!w) return; const narrow = small(), o = narrow ? { place: .5, fill: Math.min((h * .91 - $('.say').offsetHeight - 136) / h / 1.07, w * .86 / h), foot: .09 } : { place: w < 1100 ? .75 : .71, fill: Math.min((h * .87 - 96) / h / 1.07, w * .47 / h), foot: .13 };
    W.size(w, h, dpr, o); X = w * o.place; ground = h * (1 - o.foot); unit = h * o.fill / 6.9; [[-1.75, 4.5], [.15, 5.75], [1.8, 3.9]].forEach((p, i) => { const e = $('#fruit').children[i]; e.style.left = Math.max(72, Math.min(w - 72, X + p[0] * unit)) + 'px'; e.style.top = ground - p[1] * unit + 'px' }); if (stop && !tale.on) draw(0) };
  dpr = Math.min(devicePixelRatio || 1, 2); const treeRO = new ResizeObserver(size); treeRO.observe(hero); size();
  const treeIO = new IntersectionObserver(e => { seen = e[0].isIntersecting; last = 0; if (!seen && tale.on) tale.end() }); treeIO.observe(hero);
  if (!calm) addEventListener('pointermove', e => aim = (e.clientX / innerWidth - .5) * .25, { passive: true });
  let looping = false; const wake = () => { if (!looping) { looping = true; last = 0; requestAnimationFrame(loop) } };
  const loop = t => { if (stop && !tale.on) { looping = false; draw(0); return } requestAnimationFrame(loop); if (!seen || document.hidden || !hero.clientWidth) { last = 0; return }
    t0 ||= t; if (last && !tale.on && !held) { sum += t - last; if (++n == 30) { const a = sum / n; n = sum = 0; if (a > 30 && dpr > 1) { dpr = Math.max(1, dpr * .7); size() } else if (a > 120 && t - t0 > 7000) { stop = true; size() } } } last = t; draw(t) };

  tale.wake = wake; startTree.after = () => { t0 = performance.now() - 9e3 };
  tale.draw = (s, at, t) => { yaw += (aim - yaw) * .04; if (s > at[3] - 1.2) show(.04 + .96 * ease(s, at[3] - .4, at[3] + 4.6), t / 1000) };
  draw(performance.now()); cv.classList.add('on'); if (!stop) wake();
};
/* picture sets: change by themselves while on screen, until someone picks one */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('.flip').forEach(box => { const pics = [...box.querySelectorAll('img')], tabs = [...box.querySelectorAll('button')]; let k = 0, timer = 0; const go = i => { k = i; pics.forEach((p, j) => { p.classList.toggle('on', j == i); if (j == (i + 1) % pics.length) p.loading = 'eager' }); tabs.forEach((b, j) => b.setAttribute('aria-pressed', j == i)) };
  tabs.forEach((b, i) => b.onclick = () => { clearInterval(timer); timer = -1; pics[i].loading = 'eager'; go(i) }); if (!still) new IntersectionObserver(e => { if (timer == -1) return; clearInterval(timer); timer = e[0].isIntersecting ? setInterval(() => go((k + 1) % pics.length), 3600) : 0 }, { threshold: .4 }).observe(box) });
/* sections come in softly, and icons draw themselves */
if (!still) { document.documentElement.classList.add('move'); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(e => io.observe(e)) }
$('#print')?.addEventListener('click', () => print());
$('#brief')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)); location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent('A job for you' + (d.firm ? ' from ' + d.firm : ''))}&body=${encodeURIComponent(d.job + '\n\n' + d.who)}` });
/* the opening: over the edge of the Earth the logo grows, the sun comes up over the sea, and the story begins */
const opening = () => { const box = $('#intro'); let done = false; const leave = skip => { if (done) return; done = true; try { sessionStorage.opened = 1 } catch (e) {} document.body.style.overflow = ''; if (skip !== true) tale.start(true); root.classList.add('leaving');
    const fly = box.querySelector('.draw'), from = fly.getBoundingClientRect(), to = $('header .logo svg').getBoundingClientRect(), k = to.height / from.height, off = () => { root.classList.remove('opening', 'leaving', 'go'); startTree.begin?.() };
    fly.animate([{ transform: 'none' }, { transform: `translate(${to.left + to.width / 2 - from.left - from.width / 2}px,${to.top + to.height / 2 - from.top - from.height / 2}px) scale(${k})` }], { duration: 900, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }); setTimeout(off, 920) };
  document.body.style.overflow = 'hidden'; const pics = ['limb', 'dawn'].map(n => { const i = new Image(); i.src = `assets/img/sky/${n}.webp`; return i.decode().catch(() => {}) }); Promise.race([Promise.all(pics), new Promise(r => setTimeout(r, 1500))]).then(() => { root.classList.add('go'); setTimeout(leave, 2900) }); $('#skip').onclick = () => leave(true); addEventListener('keydown', e => { if (e.key == 'Escape') leave(true) }) };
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
  btn.onclick = () => open(box.hidden); addEventListener('keydown', e => { if (e.key == 'Escape' && !box.hidden) { open(false); btn.focus({ preventScroll: true }) } }); document.addEventListener('click', e => { if (!box.hidden && !e.composedPath().includes(g)) open(false) }) }
/* start the interactive parts when their page is on screen */
const boot = () => { if (hero?.offsetParent && !boot.w) { boot.w = 1; setTimeout(() => { startTree(); if (root.classList.contains('opening')) opening() }, 30) } if (($('#stage')?.offsetParent || $('#tower')?.offsetParent) && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } if (($('#floorcalc') || $('#workcalc')) && !boot.c) { boot.c = 1; startSums() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else { boot(); shade() }
}
