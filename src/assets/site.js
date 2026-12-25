{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
/* menu */
const hd = $('header'), close = () => $$('.mega').forEach(m => { m.hidden = true; m.previousElementSibling.setAttribute('aria-expanded', false) });
const menu = on => { hd.classList.toggle('open', on); $('#burger').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : '' };
$$('header nav>div>button').forEach(b => b.onclick = () => { const was = b.getAttribute('aria-expanded') == 'true'; close(); if (!was) { b.nextElementSibling.hidden = false; b.setAttribute('aria-expanded', true) } shade() });
$('#burger').onclick = () => { close(); menu(!hd.classList.contains('open')) };
/* the header is clear glass; its text follows whatever is behind it */
let sky = 0; const shade = () => { hd.classList.toggle('on', scrollY > 40); if (hd.classList.contains('open')) return;
  const under = [...document.querySelectorAll('main .page:not([hidden])>*,main>section,main>div:not(.page),footer')].find(e => { const r = e.getBoundingClientRect(); return r.height && r.top <= 40 && r.bottom > 40 });
  hd.classList.toggle('dk', under?.id == 'story' ? sky : under?.dataset.tone == 'dark') };
addEventListener('scroll', shade, { passive: true });
document.addEventListener('click', e => { if (!e.target.closest('header nav,#burger') || e.target.closest('header a')) { close(); if (e.target.closest('a')) menu(false); shade() } });
addEventListener('keydown', e => { if (e.key == 'Escape') { close(); menu(false); shade() } });
/* use case filter */
$('.chips')?.addEventListener('click', e => { const k = e.target.dataset.k; if (k === undefined) return;
  $$('.chips button').forEach(b => b.setAttribute('aria-pressed', b == e.target)); e.target.closest('.in').querySelectorAll('.case').forEach(c => c.hidden = k && c.dataset.ind != k) });
/* the story on the home page: the camera follows the scroll around one tree */
const tale = $('#story'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const startStory = () => {
  const cv = $('#grove'), scene = $('.scene'), chaps = $$('.chap'), says = $$('.chap .say'), dots = $$('.dots li'), pics = ['field', 'roots', 'limbs', 'crown', 'night'];
  let W = null, dpr = 1, cur = 0, seen = true, t0 = 0, last = 0, sum = 0, n = 0, yaw = 0, aim = 0, stop = calm, held = -1;
  const small = () => scene.clientWidth < 701;
  const spots = () => chaps.map(c => c.offsetTop + c.offsetHeight / 2 - innerHeight / 2);
  const goal = () => { const s = spots(), y = scrollY - tale.offsetTop; if (y <= s[0]) return 0; for (let i = 0; i < 4; i++) if (y < s[i + 1]) return i + (y - s[i]) / (s[i + 1] - s[i]); return 4 };
  const words = p => { const i = Math.round(p); says.forEach((e, j) => { const d = Math.abs(p - j); e.style.opacity = Math.max(0, Math.min(1, 1.9 - d * 4)); e.style.visibility = d > .48 ? 'hidden' : '' }); if (held != i) { held = i; dots.forEach((e, j) => e.classList.toggle('on', j == i)); tale.dataset.at = i; const dark = small() ? i == 3 || i == 4 : i > 2; if (dark != sky) sky = dark; shade() } };
  try { W = grove(cv, { low: small() }) } catch (e) { cv.remove() }
  if (!W) { const f = () => { const p = goal(); words(p); scene.style.backgroundImage = `url(assets/img/view-${pics[Math.round(p)]}.jpg)` }; f(); addEventListener('scroll', f, { passive: true }); return { spots } }
  /* it grows on the first visit; coming back, the tree is already there */
  let grown = false; try { grown = sessionStorage.grown; sessionStorage.grown = 1 } catch (e) {}
  const draw = t => { const k = stop || grown ? 1 : Math.min(1, (t - t0) / 3600), g = 1 - Math.pow(1 - k, 3), p = goal(); cur = stop ? Math.round(p) : Math.abs(p - cur) < .0005 ? p : cur + (p - cur) * .09; yaw += (aim - yaw) * .04; words(p); W.render(cur, stop ? 8 : 8 + t / 1000, .04 + .96 * g, yaw) };
  const size = () => { const w = scene.clientWidth, h = scene.clientHeight; if (!w) return; W.size(w, h, dpr, small()); draw(performance.now()) };
  dpr = Math.min(devicePixelRatio || 1, small() ? 1.75 : 1.5); t0 = performance.now(); const storyRO = new ResizeObserver(size); storyRO.observe(scene); size(); cv.classList.add('on');
  const storyIO = new IntersectionObserver(e => { seen = e[0].isIntersecting; last = 0 }); storyIO.observe(scene);
  if (stop) { addEventListener('scroll', () => draw(0), { passive: true }); return { spots } }
  addEventListener('pointermove', e => aim = (e.clientX / innerWidth - .5) * .22, { passive: true });
  const loop = t => { if (stop) return; requestAnimationFrame(loop); if (!seen || document.hidden || !scene.clientWidth) { last = 0; return }
    if (last) { sum += t - last; if (++n == 30) { const a = sum / n; n = sum = 0; if (a > 26 && dpr > .6) { dpr = Math.max(.6, dpr * .75); size() } else if (a > 160) { stop = true; addEventListener('scroll', () => draw(0), { passive: true }); size() } } } last = t; draw(t) };
  requestAnimationFrame(loop); return { spots };
};
/* sound: nothing is loaded or played until someone presses Play */
const startSound = view => {
  const btn = $('#play'), mute = $('#mute'), cap = $('#caption'), lines = $$('.chap').map(c => c.dataset.say); let music, voice, on = false, step = 0, wait = 0, glide = 0;
  const label = t => btn.lastElementChild.textContent = t;
  const fade = (to, ms) => { if (!music) return; const from = music.volume, a = performance.now(); clearInterval(fade.id); fade.id = setInterval(() => { const k = Math.min(1, (performance.now() - a) / ms); music.volume = from + (to - from) * k; if (k == 1) { clearInterval(fade.id); if (!to) music.pause() } }, 40) };
  const travel = i => { cancelAnimationFrame(glide); const a = scrollY, b = $('#story').offsetTop + view.spots()[i], t = performance.now(), ms = calm ? 1 : 2600; const f = now => { const k = Math.min(1, (now - t) / ms), e = k * k * (3 - 2 * k); scrollTo({ top: a + (b - a) * e, behavior: 'instant' }); if (k < 1 && on) glide = requestAnimationFrame(f) }; glide = requestAnimationFrame(f) };
  const end = keep => { on = false; clearTimeout(wait); cancelAnimationFrame(glide); voice?.pause(); cap.textContent = ''; btn.setAttribute('aria-pressed', false); label('Play the story'); if (!keep) { fade(0, 900); mute.hidden = true } };
  const tell = i => { step = i; travel(i); cap.textContent = lines[i]; voice.src = `assets/audio/story-${i + 1}.mp3`; wait = setTimeout(() => voice.play().catch(() => end()), i ? 1100 : 500) };
  btn.onclick = () => { if (on) return end(); on = true; btn.setAttribute('aria-pressed', true); label('Stop'); music ||= Object.assign(new Audio('assets/audio/music.mp3'), { loop: true, volume: 0 }); music.play().then(() => fade(.34, 2500), () => {}); mute.hidden = false; mute.textContent = 'Sound off';
    if (!voice) { voice = new Audio(); voice.onended = () => { if (!on) return; if (step < 4) wait = setTimeout(() => on && tell(step + 1), 900); else wait = setTimeout(() => end(true), 1800) } } voice.muted = music.muted = false; tell(0) };
  mute.onclick = () => { const m = !music.muted; music.muted = m; if (voice) voice.muted = m; mute.textContent = m ? 'Sound on' : 'Sound off' };
  /* the visitor's own scrolling always wins */
  for (const k of ['wheel', 'touchmove']) addEventListener(k, () => on && end(true), { passive: true }); addEventListener('keydown', e => { if (on && /Arrow|Page|Home|End|Escape/.test(e.key)) end(e.key != 'Escape') });
  document.addEventListener('visibilitychange', () => { if (document.hidden && music && !music.paused) { end(); music.pause() } }); addEventListener('hashchange', () => music && end());
};
/* the mark grows again when it is pressed */
$('#logo').addEventListener('click', e => { const l = e.currentTarget; l.classList.remove('grow'); void l.offsetWidth; l.classList.add('grow'); if (tale?.offsetParent) { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' }) } });
/* the time in Vizag */
const tick = () => $$('.clock').forEach(e => e.textContent = new Date().toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' })); tick(); setInterval(tick, 20000);
$('#print')?.addEventListener('click', () => print());
$('#brief')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)); location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent('A job for you' + (d.firm ? ' from ' + d.firm : ''))}&body=${encodeURIComponent(d.job + '\n\n' + d.who)}` });
$$('.coast').forEach(c => coast(c, calm));
/* start the interactive parts when their page is on screen */
const boot = () => { if (tale?.offsetParent && !boot.w) { boot.w = 1; setTimeout(() => startSound(startStory()), 30) } if ($('#stage')?.offsetParent && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else { boot(); shade() }
}
