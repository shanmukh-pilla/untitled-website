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
/* the tree on the home page: it grows once, then moves a little in the wind */
const hero = $('#hero');
const startTree = () => {
  const cv = $('#tree'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let W = null, dpr = 1, seen = true, t0 = 0, last = 0, sum = 0, n = 0, yaw = 0, aim = 0, stop = calm;
  const small = () => hero.clientWidth < 701;
  try { W = tree(cv, { low: small() }) } catch (e) { cv.remove(); hero.classList.add('still'); return }
  const draw = t => { const k = stop ? 1 : Math.min(1, (t - t0) / 3200), g = 1 - Math.pow(1 - k, 3); yaw += (aim - yaw) * .04; W.render(.04 + .96 * g, stop ? 3 : t / 1000, yaw) };
  const size = () => { const w = hero.clientWidth, h = hero.clientHeight; if (!w) return; const narrow = small(); W.size(w, h, dpr, narrow ? { place: .5, fill: Math.min((h * .91 - $('.say').offsetHeight - 136) / h / 1.07, w * .86 / h), foot: .09 } : { place: w < 1100 ? .75 : .71, fill: Math.min((h * .87 - 96) / h / 1.07, w * .47 / h), foot: .13 }); if (stop) draw(0) };
  dpr = Math.min(devicePixelRatio || 1, 2); const treeRO = new ResizeObserver(size); treeRO.observe(hero); size();
  const treeIO = new IntersectionObserver(e => { seen = e[0].isIntersecting; last = 0 }); treeIO.observe(hero);
  if (!calm) addEventListener('pointermove', e => aim = (e.clientX / innerWidth - .5) * .25, { passive: true });
  const loop = t => { if (stop) return; requestAnimationFrame(loop); if (!seen || document.hidden || !hero.clientWidth) { last = 0; return }
    t0 ||= t; if (last) { sum += t - last; if (++n == 30) { const a = sum / n; n = sum = 0; if (a > 30 && dpr > 1) { dpr = Math.max(1, dpr * .7); size() } else if (a > 120) { stop = true; size() } } } last = t; draw(t) };
  draw(0); cv.classList.add('on'); if (!stop) requestAnimationFrame(loop);
};
$('#print')?.addEventListener('click', () => print());
$('#brief')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)); location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent('A job for you' + (d.firm ? ' from ' + d.firm : ''))}&body=${encodeURIComponent(d.job + '\n\n' + d.who)}` });
/* start the interactive parts when their page is on screen */
const boot = () => { if (hero?.offsetParent && !boot.w) { boot.w = 1; setTimeout(startTree, 30) } if ($('#stage')?.offsetParent && !boot.a) { boot.a = 1; startDemo() } if ($('#list')?.offsetParent && !boot.b) { boot.b = 1; startCalc() } };
/* one-page preview: show the page named in the address */
if (document.body.dataset.preview) {
  const show = first => { const h = location.hash.slice(1) || 'home', k = h.split('-')[0], page = document.getElementById(k + '-page') || $('#home-page');
    $$('main>.page').forEach(p => p.hidden = p != page); boot(); const t = h.includes('-') && document.getElementById(h);
    if (t) t.scrollIntoView({ behavior: 'instant' }); else if (!first || h != 'home') scrollTo({ top: 0, behavior: 'instant' }); shade() };
  addEventListener('hashchange', () => show()); show(true);
} else { boot(); shade() }
}
