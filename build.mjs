// node build.mjs  ->  docs/ (the website, ready for GitHub Pages) and preview/ (all pages in one file)
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { name, url, place } from './site.config.mjs';
import { pages } from './src/pages.mjs';
import { icon, muggu } from './src/icons.mjs';
const real = (p, s) => (p == 'home' ? 'index' : p) + '.html' + (s ? `#${p}-${s}` : ''), one = (p, s) => '#' + p + (s ? '-' + s : '');
// the mark: a wide crown on a branching trunk
const crown = [[-23, -7, 15], [23, -7, 15], [-12, -23, 15.5], [13, -23, 15.5], [0, -9, 17]], limbs = 'M0 34C0 20 0 10 0-20M0 14C-1 6-8 2-15-5M0 8C1 0 8-3 15-11';
const art = (id, live) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100"><rect x="-50" y="-50" width="100" height="100" fill="#fff"/><path class="limb" d="${limbs}" fill="none" stroke="#000" stroke-width="4.600" stroke-linecap="round" pathLength="1"/></mask><g fill="currentColor"><g mask="url(#${id})">${crown.map((c, i) => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"${live ? ` style="--i:${i};transform-origin:0 8px"` : ''}/>`).join('')}</g><path class="stem" d="M-3 7C-3 24-4 33-13 41H13C4 33 3 24 3 7Z"/></g>`;
const mark = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="-42 -42 84 86">${art('mk')}</symbol></svg>`;
writeFileSync('src/assets/img/mark.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-42 -42 84 86" color="#2f8a55">${art('mk')}</svg>`);
const caret = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.500l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const shell = (L, P, title, desc, body, file, preview) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
${preview ? `<meta name="claude:search" content="Draft multi-page company website for ${name}, a software company with AI products, tools and services. The home page tells a story with one animated 3D tree, from roots to night, with optional music and voice. Pages cover products with an interactive 3D apartment, a room area calculator, services, industries, use cases, the design system and contact. Corporate site, agency landing page.">\n` : ''}${url ? '' : '<meta name="robots" content="noindex">'}<meta name="description" content="${desc}"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${url ? `<link rel="canonical" href="${url}/${file == 'index.html' ? '' : file}"><meta property="og:image" content="${url}/assets/img/view-field.jpg">` : ''}
<link rel="icon" href="assets/img/mark.svg"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..600&display=swap"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Telugu:wght@400&display=swap">
<link rel="stylesheet" href="assets/demo.css"><link rel="stylesheet" href="assets/style.css"></head>
<body${preview ? ' data-preview="1"' : ''}>${mark}
<header><div class="bar"><a class="logo" id="logo" href="${L('home')}"><svg viewBox="-42 -42 84 86" aria-hidden="true">${art('mk-live', true)}</svg><span>${name}</span></a>
<nav aria-label="Main">${P.nav.map(([t, p, sub]) => sub ? `<div><button aria-expanded="false">${t}${caret}</button><div class="mega" hidden><a href="${L(p)}">All ${t.toLowerCase()}</a>${sub.map(s => `<a href="${s[1]}">${s[0]}</a>`).join('')}</div></div>` : `<a href="${L(p)}">${t}</a>`).join('')}<a class="only" href="${L('contact')}">Contact</a></nav>
<a class="btn a" href="${L('contact')}">Contact us</a><button id="burger" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 26 18"><path d="M1 2h24M1 9h24M1 16h24" stroke="currentColor" stroke-width="2.500"/></svg></button></div></header>
<main>${body}</main>
<footer data-tone="dark"><canvas class="coast" data-kind="night" aria-hidden="true"></canvas><div class="in">${muggu(40, 2, 6, 'strip')}<p class="built">Proudly built in ${place.short}</p><p class="now">It is <span class="clock"></span> by the Bay of Bengal.</p>
<div class="fg">${P.nav.filter(n => n[2]).map(n => `<div><h2>${n[0]}</h2>${n[2].map(x => `<a href="${x[1]}">${x[0]}</a>`).join('')}</div>`).join('')}<div><h2>Company</h2>${[['About', 'about'], ['Use cases', 'usecases'], ['Brochure', 'brochure'], ['Design system', 'brand'], ['Contact', 'contact']].map(x => `<a href="${L(x[1])}">${x[0]}</a>`).join('')}</div></div><div class="end"><span class="logo"><svg aria-hidden="true"><use href="#mark"/></svg>${name}</span><span class="te" lang="te">విశాఖపట్నం</span><span class="social"><a href="${L('contact')}" aria-label="Email" title="Email">${icon('mail')}</a><a href="${L('contact')}" aria-label="LinkedIn" title="LinkedIn">${icon('linkedin')}</a><a href="${L('contact')}" aria-label="${place.city}, India" title="${place.city}, India">${icon('pin')}</a></span></div></div></footer>
${/id="stage"|id="story"/.test(body) ? '<script src="assets/three.min.js"></script>' : ''}${/id="story"/.test(body) ? '<script src="assets/grove.js"></script>' : ''}${/id="stage"/.test(body) ? '<script src="assets/demo.js"></script>' : ''}${/id="list"/.test(body) ? '<script src="assets/calc.js"></script>' : ''}<script src="assets/coast.js"></script><script src="assets/site.js"></script>
</body></html>`;
for (const d of ['docs', 'preview']) { mkdirSync(d, { recursive: true }); cpSync('src/assets', d + '/assets', { recursive: true }) }
// a new address for each build, so browsers never mix old styles with new pages
const stamp = Date.now().toString(36), fresh = h => h.replace(/("assets\/[\w.]+\.(?:css|js))"/g, `$1?v=${stamp}"`);
const R = pages(real), O = pages(one);
for (const [k, t, d, b] of R.list) { const f = real(k); writeFileSync('docs/' + f, fresh(shell(real, R, t ? `${t} | ${name}` : `${name}: AI and software for growing businesses`, d, b, f))) }
writeFileSync('docs/.nojekyll', '');
if (url) writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${R.list.map(p => `<url><loc>${url}/${p[0] == 'home' ? '' : real(p[0])}</loc></url>`).join('')}</urlset>`);
writeFileSync('preview/index.html', shell(one, O, name + ' company website', O.list[0][2], O.list.map(p => `<div class="page" id="${p[0]}-page"${p[0] == 'home' ? '' : ' hidden'}>${p[3]}</div>`).join('\n'), 'index.html', true));
console.log('Built', R.list.length, 'pages');
