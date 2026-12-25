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
/* the tree on the home page: a seed lands and grows once, then the tree moves a little in the wind. "Play the story" tells it in full. */
const hero = $('#hero');
const startTree = () => {
  const cv = $('#tree'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let W = null, A = null, dpr = 1, seen = true, t0 = 0, last = 0, sum = 0, n = 0, yaw = 0, aim = 0, stop = calm, tale = null, X = 0, ground = 0, unit = 60;
  const small = () => hero.clientWidth < 701, ease = (v, a, z) => { v = Math.min(1, Math.max(0, (v - a) / (z - a))); return v * v * (3 - 2 * v) };
  try { W = tree(cv, { low: small() }); A = sky(hero) } catch (e) { cv.remove(); $('#play').remove(); hero.classList.add('still'); return }
  let first = false; try { first = !calm && !sessionStorage.seen; sessionStorage.seen = 1 } catch (e) {}
  const show = (g, t, s = {}) => { cv.style.transform = s.alt ? `translateY(${Math.min(1.1, s.alt * 7) * hero.clientHeight}px)` : ''; if (s.alt || s.seed || s.dusk || s.paper) { A.draw({ ...s, t, x: X, ground, unit }); show.on = 1 } else if (show.on) { A.clear(); show.on = 0 } if (!(s.alt > .16)) W.render(g, t, yaw) };
  const draw = t => { yaw += (aim - yaw) * .04; if (tale) return tale.step(t); if (stop) return show(1, 3); const d = (t - t0) / 1000, lead = first ? 2.6 : 0;
    if (d < lead) return show(0, t / 1000, { alt: .34 * Math.pow(1 - ease(d, 0, 2.1), 1.5), seed: 1, sink: ease(d, 2.1, 2.6) }); const k = Math.min(1, (d - lead) / 3.2); show(.04 + .96 * (1 - Math.pow(1 - k, 3)), t / 1000) };
  const size = () => { const w = hero.clientWidth, h = hero.clientHeight; if (!w) return; const narrow = small(), o = narrow ? { place: .5, fill: Math.min((h * .91 - $('.say').offsetHeight - 136) / h / 1.07, w * .86 / h), foot: .09 } : { place: w < 1100 ? .75 : .71, fill: Math.min((h * .87 - 96) / h / 1.07, w * .47 / h), foot: .13 };
    W.size(w, h, dpr, o); A.size(); X = w * o.place; ground = h * (1 - o.foot); unit = h * o.fill / 6.9; [[-1.75, 4.5], [.15, 5.75], [1.8, 3.9]].forEach((p, i) => { const e = $('#fruit').children[i]; e.style.left = Math.max(72, Math.min(w - 72, X + p[0] * unit)) + 'px'; e.style.top = ground - p[1] * unit + 'px' }); if (stop && !tale) draw(0) };
  dpr = Math.min(devicePixelRatio || 1, 2); const treeRO = new ResizeObserver(size); treeRO.observe(hero); size();
  const treeIO = new IntersectionObserver(e => { seen = e[0].isIntersecting; last = 0; if (!seen && tale) tale.end() }); treeIO.observe(hero);
  if (!calm) addEventListener('pointermove', e => aim = (e.clientX / innerWidth - .5) * .25, { passive: true });
  let looping = false; const wake = () => { if (!looping) { looping = true; last = 0; requestAnimationFrame(loop) } };
  const loop = t => { if (stop && !tale) { looping = false; draw(0); return } requestAnimationFrame(loop); if (!seen || document.hidden || !hero.clientWidth) { last = 0; return }
    t0 ||= t; if (last && !tale) { sum += t - last; if (++n == 30) { const a = sum / n; n = sum = 0; if (a > 30 && dpr > 1) { dpr = Math.max(1, dpr * .7); size() } else if (a > 120 && t - t0 > 7000) { stop = true; size() } } } last = t; draw(t) };

  /* the story: nothing is loaded or played until someone presses Play */
  const lines = JSON.parse($('#lines').textContent), GAP = .9, at = lines.map((l, i) => lines.slice(0, i).reduce((a, x) => a + x[1] + GAP, 0)), end = at[5] + lines[5][1] + 1.6; let music, voice, mute = false;
  const play = () => { let from = 0, now = -1, vol = 0; const text = $('#tale'), bars = $$('#player i'), fruit = $('#fruit');
    music ||= Object.assign(new Audio('assets/audio/music.mp3'), { loop: true }); voice ||= lines.map((l, i) => Object.assign(new Audio(`assets/audio/story-${i + 1}.mp3`), { preload: 'auto' })); music.currentTime = 0; music.volume = 0; for (const a of [music, ...voice]) a.muted = mute; music.play().catch(() => {});
    hero.classList.add('telling'); $('#player').hidden = false; $('#player button').focus({ preventScroll: true }); scrollTo({ top: 0, behavior: 'smooth' });
    tale = { step(t) { from ||= t; const s = (t - from) / 1000 * (tale.speed || 1) + (tale.skip || 0); if (s > end) return tale.end(true); vol = Math.min(.3, s * .12, (end - s) * .25); music.volume = Math.max(0, vol);
        const i = at.findLastIndex(a => s >= a), d = s - at[i]; if (i != now) { voice[now]?.pause(); now = i; text.classList.remove('on'); setTimeout(() => { if (!tale) return; text.innerHTML = lines[i][0]; text.classList.add('on') }, i ? 260 : 0); voice[i].currentTime = 0; voice[i].play().catch(() => {}) }
        bars.forEach((b, j) => b.style.width = Math.max(0, Math.min(1, (s - at[j]) / (lines[j][1] + GAP))) * 100 + '%');
        const alt = 1 - .12 * ease(s, 0, at[1]) - .88 * ease(s, at[1] - .4, at[2] - .5), g = s < at[2] + 5.4 ? 0 : .04 + .13 * ease(s, at[2] + 5.4, at[3]) + .23 * ease(s, at[3], at[4]) + .6 * ease(s, at[4], at[4] + 4);
        const dusk = ease(s, at[5], at[5] + 2.2) * (1 - ease(s, end - 1.5, end)); fruit.hidden = s < at[4] + 2.2 || s > end - .8; [...fruit.children].forEach((e, j) => e.classList.toggle('on', s > at[4] + 2.5 + j * .7));
        show(g, t / 1000, { alt: alt < .002 ? 0 : alt, seed: s < at[2] + 1.2 ? 1 : 0, sink: ease(s, at[2] - .3, at[2] + 1), paper: Math.max(0, Math.min(1, (s - at[2] - .9) / 5)), dusk }) },
      end(done) { tale = null; voice.forEach(a => a.pause()); const fade = setInterval(() => { if (tale) return clearInterval(fade); music.volume = Math.max(0, music.volume - .03); if (!music.volume) { music.pause(); clearInterval(fade) } }, 60); hero.classList.remove('telling'); text.classList.remove('on'); $('#player').hidden = true; fruit.hidden = true; first = false; t0 = performance.now() - 9e3; if (done) $('#play').focus({ preventScroll: true }) } }; startTree.tale = tale; wake() };
  $('#play').onclick = play; $('#stop').onclick = () => tale?.end(true); $('#mute').onclick = e => { mute = !mute; for (const a of [music, ...voice]) a.muted = mute; e.target.textContent = mute ? 'Sound on' : 'Sound off' };
  addEventListener('keydown', e => { if (e.key == 'Escape') tale?.end(true) }); document.addEventListener('visibilitychange', () => { if (document.hidden) tale?.end() });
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
/* start the interactive parts when their page is on screen */
const boot = () => { if (hero?.offsetParent && !boot.w) { boot.w = 1; setTimeout(startTree, 30) } if (($('#stage')?.offsetParent || $('#tower')?.offsetParent) && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } if (($('#floorcalc') || $('#workcalc')) && !boot.c) { boot.c = 1; startSums() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else { boot(); shade() }
}
