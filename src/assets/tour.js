/* The guided presentation: a voice explains the page section by section, while the page scrolls and shows what is being said. Then it continues to the next page. */
{
const $ = s => document.querySelector(s), box = $('#tour'), data = JSON.parse(box.querySelector('script').textContent), still = matchMedia('(prefers-reduced-motion:reduce)').matches, start = $('#present'), bar = $('#player'), voice = new Audio();
const say = bar.querySelector('p'), title = bar.querySelector('b'), count = bar.querySelector('small'), play = bar.querySelector('.go'), line = bar.querySelector('i'), done = bar.querySelector('.then');
const keep = v => { try { v ? sessionStorage.tour = 1 : sessionStorage.removeItem('tour') } catch (e) {} }, icon = { play: 'M7 4.500v15l12-7.500z', pause: 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' };
let on = false, n = 0, at = 0, moving = 0, free = false, wait = 0, told = null;
const face = () => { const p = voice.paused && !wait; play.querySelector('path').setAttribute('d', icon[p ? 'play' : 'pause']); play.setAttribute('aria-label', p ? 'Continue the presentation' : 'Pause the presentation') };
/* a calm scroll that stops as soon as the visitor scrolls */
const glide = y => { y = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, y)); const from = scrollY, d = y - from, id = ++moving; if (Math.abs(d) < 4) return; if (still) return scrollTo(0, y); const t0 = performance.now(), T = Math.min(2200, 900 + Math.abs(d) * .7); const f = t => { if (id != moving) return; const k = Math.min(1, (t - t0) / T), e = k < .5 ? 4 * k * k * k : 1 - (2 - 2 * k) ** 3 / 2; scrollTo({ top: from + d * e, behavior: 'instant' }); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) };
const room = () => { const top = Math.max(0, ($('.pbar') || $('header')).getBoundingClientRect().bottom) + 16; return [top, bar.getBoundingClientRect().top - 16] };
const bring = (e, gentle) => { if (free || !e) return; if (!gentle) e = e.querySelector(':scope > .in') || e; const r = e.getBoundingClientRect(), [a, b] = room(); if (gentle && r.top >= a && r.bottom <= b) return; const h = b - a; glide(scrollY + (r.height > h ? r.top - a : r.top - a - (h - r.height) / 2)) };
const light = e => { told?.classList.remove('spoken'); told = e; e?.classList.add('spoken') };
const act = m => { const press = m[0] == '!', e = $(press ? m.slice(1) : m); if (!e) return; if (press) { bring(e, true); e.click() } else { light(e); bring(e, true) } };
/* the sentence that is being spoken */
const parts = t => { let k = 0; return t.match(/[^.?!]+[.?!]+\s*/g).map(x => { const v = [k / t.length, x.trim()]; k += x.length; return v }) };
let list = [];
const load = (i, run = true) => { clearTimeout(wait); wait = 0; n = i; at = 0; free = false; light(null); const s = data.steps[i]; list = parts(s.say); done.hidden = true; bar.classList.remove('end'); title.textContent = s.title; count.textContent = `${i + 1} of ${data.steps.length}`; say.textContent = list[0][1]; bar.querySelector('.back').disabled = !i; voice.src = `assets/tour/${data.page}-${i}.mp3?v=${data.v}`; bring($(s.at)); if (i + 1 < data.steps.length) { const a = new Audio(); a.preload = 'auto'; a.src = `assets/tour/${data.page}-${i + 1}.mp3?v=${data.v}` } if (run) talk(); face() };
const talk = () => voice.play().then(face).catch(e => { if (e.name == 'NotAllowedError') { face(); say.textContent = 'Press play to continue the presentation.' } });
const step = () => { if (!on || !voice.duration) return; const k = voice.currentTime / voice.duration, s = data.steps[n]; const now = list.filter(x => x[0] <= k + .012).at(-1); if (now && !voice.paused && say.textContent != now[1]) say.textContent = now[1]; while (at < s.do.length && s.do[at][0] <= k + .01) act(s.do[at++][1]); line.style.transform = `scaleX(${(n + k) / data.steps.length})` };
const loop = () => { if (!on) return; step(); requestAnimationFrame(loop) };
const finish = () => { light(null); if (!data.next) { stop(); return } bar.classList.add('end'); title.textContent = 'Next page'; say.textContent = data.next[1]; count.textContent = ''; done.hidden = false; done.href = data.next[0]; done.focus({ preventScroll: true }); wait = setTimeout(() => { location.href = data.next[0] }, 4200); face() };
voice.onended = () => { wait = setTimeout(() => { wait = 0; n + 1 < data.steps.length ? load(n + 1) : finish() }, 650); face() }; voice.onplay = voice.onpause = face;
voice.onerror = () => { if (on) { say.textContent = data.steps[n].say; wait = setTimeout(() => { n + 1 < data.steps.length ? load(n + 1) : finish() }, 6000) } };
const begin = () => { on = true; keep(true); bar.hidden = false; document.body.classList.add('touring'); requestAnimationFrame(loop) ; load(0) };
const stop = () => { on = false; keep(false); clearTimeout(wait); wait = 0; moving++; voice.pause(); light(null); bar.hidden = true; document.body.classList.remove('touring') };
start.onclick = () => { begin(); play.focus({ preventScroll: true }) };
play.onclick = () => { if (wait) { clearTimeout(wait); wait = 0; keep(false); return face() } if (bar.classList.contains('end')) return location.href = data.next[0]; if (voice.ended) return n + 1 < data.steps.length ? load(n + 1) : finish(); voice.paused ? (free = false, keep(true), talk()) : (keep(false), voice.pause()) };
bar.querySelector('.back').onclick = () => load(bar.classList.contains('end') ? n : Math.max(0, n - 1)); bar.querySelector('.on').onclick = () => { if (bar.classList.contains('end')) return location.href = data.next[0]; n + 1 < data.steps.length ? load(n + 1) : (voice.pause(), finish()) };
bar.querySelector('.off').onclick = () => { stop(); start.focus({ preventScroll: true }) };
for (const e of ['wheel', 'touchmove']) addEventListener(e, ev => { if (on && !bar.contains(ev.target)) { free = true; moving++ } }, { passive: true });
addEventListener('keydown', e => { if (on && e.key == 'Escape') stop() }); $('#play')?.addEventListener('click', () => on && stop());
/* a page opened while a presentation runs is presented too */
let going = false; try { going = !!sessionStorage.tour } catch (e) {} if (going) { scrollTo(0, 0); setTimeout(begin, 500) }
}
