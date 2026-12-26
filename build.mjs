// node build.mjs  ->  docs/ (the website, ready for GitHub Pages) and preview/ (all pages in one file)
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { name, tagline, url, place, email, linkedin } from './site.config.mjs';
import { LOGO, VIEW } from './src/art.mjs';
import { pages } from './src/pages.mjs';
import { icon } from './src/icons.mjs';
import { tour, next, read } from './src/tour.mjs';
// page names that read better in an address
const file = { home: 'index', salestablet: 'sales-tablet', roomarea: 'room-area-calculator', flooring: 'flooring-calculator', worktime: 'task-time-calculator' };
const real = (p, s) => (file[p] || p) + '.html' + (s ? `#${p}-${s}` : ''), one = (p, s) => '#' + p + (s ? '-' + s : '');
const mark = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="${VIEW}"><path fill="currentColor" d="${LOGO}"/></symbol><linearGradient id="brandfill" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#1f6f96"/><stop offset=".55" stop-color="#3c9a60"/><stop offset="1" stop-color="#8fd3a4"/></linearGradient><symbol id="gmark" viewBox="${VIEW}"><path fill="url(#brandfill)" d="${LOGO}"/></symbol></svg>`;
const caret = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.500l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
// a new address for each build, so browsers never mix old styles or icons with new pages
const stamp = Date.now().toString(36);
// the guided presentation of a page: a button, the player and what is said
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`, thin = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const present = (k, P) => !tour[k] ? '' : `<div id="tour"><button id="present" aria-label="Present this page: a voice explains each section">${svg('M7 4.500v15l12-7.500z')}<span>Present this page</span></button>
<section id="player" aria-label="Guided presentation" hidden><i></i><button class="go" aria-label="Pause the presentation">${svg('M7 5h3.500v14H7zM13.500 5H17v14h-3.500z')}</button><div><span><b></b><small></small></span><p></p></div><a class="btn a then" href="#" hidden>Continue</a><button class="back" aria-label="Previous section">${thin('M14.500 5.500L8 12l6.500 6.500')}</button><button class="on" aria-label="Next section">${thin('M9.500 5.500L16 12l-6.500 6.500')}</button><button class="off" aria-label="End the presentation">${thin('M6.500 6.500l11 11M17.500 6.500l-11 11')}</button></section>
<script type="application/json">${JSON.stringify({ page: k, v: stamp, next: next[k] && [real(next[k]), P.list.find(x => x[0] == next[k])[1]], steps: tour[k].map(([at, title, t]) => { const [say, marks] = read(t); return { at, title, say, do: marks } }) }).replace(/</g, '\\u003c')}</script></div>`;
const shell = (L, P, title, desc, body, file, preview, k) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
${preview ? `<meta name="claude:search" content="Draft multi-page company website for ${name}, an AI company with products, tools and services. Sky blue and green design with animated outline drawings. Pages cover products with an interactive 3D apartment, a room area calculator, services, industries, use cases, the design system and contact. Corporate site, agency landing page.">\n` : ''}${url ? '' : '<meta name="robots" content="noindex">'}<meta name="description" content="${desc}"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${url ? `<link rel="canonical" href="${url}/${file == 'index.html' ? '' : file}"><meta property="og:image" content="${url}/assets/img/share.jpg">` : ''}
<link rel="icon" href="assets/img/favicon.svg?v=${stamp}" type="image/svg+xml"><link rel="icon" href="assets/img/favicon-48.png?v=${stamp}" sizes="48x48" type="image/png"><link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png?v=${stamp}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..600&display=swap">
<link rel="stylesheet" href="assets/demo.css"><link rel="stylesheet" href="assets/style.css">${/id="intro"/.test(body) && !preview ? `<script>try{if(!sessionStorage.opened&&document.referrer.indexOf(location.origin)&&!location.hash&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('opening');setTimeout(function(){document.documentElement.classList.remove('opening')},2500)}}catch(e){}</script>` : ''}</head>
<body${preview ? ' data-preview="1"' : ''}>${mark}
<header><div class="bar"><a class="logo" href="${L('home')}"><svg aria-hidden="true"><use href="#gmark"/></svg>${name}</a>
<nav aria-label="Main">${P.nav.map(([t, p, sub]) => sub ? `<div><button aria-expanded="false">${t}${caret}</button><div class="mega" hidden><a class="all" href="${L(p)}">All ${t.toLowerCase()}</a>${sub.map(s => `<a href="${s[1]}">${icon(s[3])}${s[0]}${s[4] ? `<em>${s[4]}</em>` : ''}</a>`).join('')}</div></div>` : `<a href="${L(p)}">${t}</a>`).join('')}<a class="only" href="${L('contact')}">Book a consultation</a></nav>
<a class="btn a" href="${L('contact')}">Book a consultation</a><button id="burger" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 26 18"><path d="M1 2h24M1 9h24M1 16h24" stroke="currentColor" stroke-width="2.500"/></svg></button></div></header>
<main>${body}</main>
<footer><div class="in"><div class="brandside"><a class="logo" href="${L('home')}"><svg aria-hidden="true"><use href="#gmark"/></svg>${name}</a><span class="social"><a href="${email ? 'mailto:' + email : L('contact')}" aria-label="Email">${icon('mail')}</a><a href="${linkedin || L('contact')}"${linkedin ? ' target="_blank" rel="noopener"' : ''} aria-label="LinkedIn (opens in a new tab)">${icon('linkedin')}</a></span></div><nav aria-label="Footer">${P.foot.map(c => `<div><b>${c[0]}</b>${c[1].map(x => `<a href="${x[1]}">${x[0]}</a>`).join('')}</div>`).join('')}</nav><p class="low">© ${new Date().getFullYear()} ${name}<span class="made">Made in ${place.short} <svg class="heart" viewBox="0 0 24 24" role="img" aria-label="with love"><path d="M12 20.500S3.500 15.300 3.500 9.300A4.500 4.500 0 0 1 12 7.200a4.500 4.500 0 0 1 8.500 2.100c0 6-8.500 11.200-8.500 11.200z" fill="currentColor"/></svg></span></p></div></footer>
${k ? present(k, P) : ''}
<div id="guide"><button id="ask" aria-label="Open the site assistant" title="Site assistant. Drag to move." aria-expanded="false" aria-controls="guide-box">${icon('spark')}</button><section id="guide-box" aria-label="Site assistant" hidden></section><script type="application/json">${JSON.stringify(P.guide).replace(/</g, '\\u003c')}</script></div>
${/id="stage"/.test(body) ? '<script src="assets/three.min.js"></script>' : ''}${/id="glyphs"/.test(body) ? '<script src="assets/flow.js"></script>' : ''}${/id="stage"/.test(body) ? '<script src="assets/demo.js"></script>' : ''}${/class="live|id="intro"/.test(body) ? '<script src="assets/lines.js"></script>' : ''}${/id="list"|id="floorcalc"|id="workcalc"/.test(body) ? '<script src="assets/calc.js"></script>' : ''}<script src="assets/site.js"></script>${k && tour[k] ? '<script src="assets/tour.js"></script>' : ''}
</body></html>`;
for (const d of ['docs', 'preview']) { mkdirSync(d, { recursive: true }); cpSync('src/assets', d + '/assets', { recursive: true }) }
const fresh = h => h.replace(/("assets\/[\w.]+\.(?:css|js))"/g, `$1?v=${stamp}"`);
const R = pages(real), O = pages(one);
for (const [k, t, d, b] of R.list) { const f = real(k); writeFileSync('docs/' + f, fresh(shell(real, R, t ? `${t} | ${name}` : `${name} | ${tagline.replace(/\.$/, '')}`, d, b, f, false, k))) }
writeFileSync('docs/.nojekyll', '');
// the old address of the task time calculator
writeFileSync('docs/repeat-work-calculator.html', '<!DOCTYPE html><meta charset="utf-8"><title>Task Time Calculator</title><meta http-equiv="refresh" content="0;url=task-time-calculator.html"><a href="task-time-calculator.html">Task Time Calculator</a>');
if (url) writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${R.list.map(p => `<url><loc>${url}/${p[0] == 'home' ? '' : real(p[0])}</loc></url>`).join('')}</urlset>`);
writeFileSync('preview/index.html', shell(one, O, name + ' company website', O.list[0][2], O.list.map(p => `<div class="page" id="${p[0]}-page"${p[0] == 'home' ? '' : ' hidden'}>${p[3]}</div>`).join('\n'), 'index.html', true));
console.log('Built', R.list.length, 'pages');
