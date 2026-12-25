{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
/* menu */
const hd = $('header'), close = () => $$('.mega').forEach(m => { m.hidden = true; m.previousElementSibling.setAttribute('aria-expanded', false) });
const menu = on => { hd.classList.toggle('open', on); $('#burger').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : '' };
$$('header nav>div>button').forEach(b => b.onclick = () => { const was = b.getAttribute('aria-expanded') == 'true'; close(); if (!was) { b.nextElementSibling.hidden = false; b.setAttribute('aria-expanded', true) } shade() });
$('#burger').onclick = () => { close(); menu(!hd.classList.contains('open')) };
const shade = () => hd.classList.toggle('on', scrollY > 40 || $$('.mega').some(m => !m.hidden));
addEventListener('scroll', shade, { passive: true });
document.addEventListener('click', e => { if (!e.target.closest('header nav,#burger') || e.target.closest('header a')) { close(); if (e.target.closest('a')) menu(false); shade() } });
addEventListener('keydown', e => { if (e.key == 'Escape') { close(); menu(false); shade() } });
/* use case filter */
$('.chips')?.addEventListener('click', e => { const k = e.target.dataset.k; if (k === undefined) return;
  $$('.chips button').forEach(b => b.setAttribute('aria-pressed', b == e.target)); e.target.closest('.in').querySelectorAll('.case').forEach(c => c.hidden = k && c.dataset.ind != k) });
/* live flower on the home page; the still picture stays underneath if WebGL is missing */
const cv = $('#flower');
if (cv) {
  let f = null; try { f = flower(cv) } catch (e) { console.warn(e) }
  if (!f) cv.remove(); else {
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches; let vis = true, last = 0, slow = 0, n = 0;
    const view = () => cv.width / cv.height > 1.15 ? { at: [.76, .4], size: .84, turn: .25 } : { at: [.68, .68], size: .8, turn: .25 };
    const size = () => { const k = Math.min(devicePixelRatio || 1, 1.5) * Math.min(1, 1500 / (cv.clientWidth || 1)); cv.width = Math.max(2, cv.clientWidth * k); cv.height = Math.max(2, cv.clientHeight * k); f.draw(4 + performance.now() / 1000, view()) };
    const flowerRO = new ResizeObserver(size); flowerRO.observe(cv);
    const flowerIO = new IntersectionObserver(e => { vis = e[0].isIntersecting }); flowerIO.observe(cv);
    const tick = t => { if (vis && !document.hidden && t - last > 33) { if (last && n++ < 20 && t - last > 90) slow++; last = t; f.draw(4 + t / 1000, view()) } if (slow < 8) requestAnimationFrame(tick) };
    if (!still) requestAnimationFrame(tick);
  }
}
/* start the interactive parts when their page is on screen */
const boot = () => { if ($('#stage')?.offsetParent && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else boot();
}
