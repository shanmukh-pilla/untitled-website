import { name, email, linkedin } from '../site.config.mjs';
// L(page, section) writes a link that works in the real site and in the one-page preview.
export const pages = L => {
const services = [
 ['assistants','AI assistants','Answer calls, chats and emails in your own words, book the job, and hand over to a person when needed.','Messages arrive faster than you can answer, or after closing time.',['An assistant that knows your services and rules','Bookings and requests written into your system','A clear handover when it does not know'],'One phone line or one inbox'],
 ['automation','Follow-up and automation','Every enquiry gets a reply, every quote gets a reminder, and nobody copies data by hand.','Leads go cold because the next step depends on someone remembering.',['Enquiries sorted and answered in your words','Your existing tools connected to each other','A person approving anything that matters'],'One form, inbox or spreadsheet'],
 ['property3d','3D property experiences','Turn plans into 3D homes buyers can explore on a screen, a tablet or in VR.','You sell or let homes from drawings and photos, and buyers cannot picture them.',['3D models made from your floor plans','Flooring and furniture options buyers can try','A version for the web, a sales tablet or a headset'],'One apartment from one of your plans'],
 ['apps','Websites and apps','Design and build for web, mobile and desktop, from first sketch to launch.','You have an idea, or an old system people avoid using.',['A clickable design before any code','Working software in short, visible steps','Accounts and code that belong to you'],'One screen that shows the main job'],
 ['support','Application support','Fixes, updates and day-to-day care for software you already run.','Something breaks and nobody has time to own it.',['A first check of what you have','Bugs fixed and updates kept current','A plain monthly note of what changed'],'A review of the app and its open issues'],
 ['marketing','Digital marketing','Landing pages, content, search and social, planned around the buyers you want.','The product is good and too few people know it exists.',['Pages that explain the offer in one read','Content and search work on real buyer questions','Tracking that shows which channel brings enquiries'],'One offer, one audience, one page']];
const industries = [
 ['realestate','Real estate','Developers, agents and sales offices',['Buyers struggle to read a floor plan','Show homes are costly, and come late','Each change of finish needs a new render'],'A 3D version of every apartment type, with finishes a buyer can switch while the salesperson is beside them.',[['property3d','3D property experiences'],['marketing','Digital marketing']]],
 ['property','Property management','Managers of rented homes and buildings',['Tenant messages arrive by phone, email and chat','Repair requests lack the details a contractor needs','Owners ask for updates by hand'],'One inbox that sorts each request, asks for the missing details and drafts the job for a contractor.',[['automation','Follow-up and automation'],['assistants','AI assistants']]],
 ['home','Home services','Plumbing, heating, cooling and electrical firms',['Calls go unanswered while the crew is on a job','Quotes go out late, and nobody follows up','Schedules change all day'],'An assistant that answers, collects the job details, offers a time and follows up on open quotes.',[['assistants','AI assistants'],['automation','Follow-up and automation']]],
 ['firms','Accounting and advisory','Accountants, bookkeepers and consultants',['Clients send documents late or in pieces','Staff type the same figures twice','Deadlines live in someone\'s head'],'A document chaser that knows what is missing, reminds the client and files what comes back.',[['automation','Follow-up and automation'],['apps','Websites and apps']]],
 ['retail','Online retail','Shops selling through their own site or a marketplace',['The same delivery and return questions, all day','Product pages written in a hurry','Orders, stock and support in separate tools'],'Support that can look up an order, start a return within your rules and pass the hard cases to a person.',[['assistants','AI assistants'],['support','Application support']]]];
const cases = [
 ['Sell an apartment before it is built','realestate','Real estate',['A floor plan is uploaded','A 3D model is made','*An agent checks it against the plan','>The buyer tries floors and furniture on a tablet']],
 ['Turn a tenant message into a repair job','property','Property management',['A tenant writes that the tap is leaking','The assistant asks for a photo and access times','A job is drafted with the unit and the details','*A manager approves the contractor']],
 ['Catch the call you could not answer','home','Home services',['A call comes in while the crew is working','The assistant takes the address and the problem','A time is offered from your calendar','*The office confirms the visit']],
 ['Get missing documents without chasing','firms','Accounting and advisory',['A client file is missing something','The client gets a reminder that names each item','Files are read, renamed and sorted','*An accountant reviews before anything is filed']],
 ['Handle a return inside your rules','retail','Online retail',['A customer asks to send something back','The order is looked up and checked against your policy','A label and a reply are prepared','*Your team decides any exception']],
 ['Follow up on every open quote','home','Home services',['A quote is sent','It waits three days for an answer','A short message is drafted in your words','*You approve it, or let it send on its own']]];
const nm = Object.fromEntries(services.map(s => [s[0], s[1]]));
const go = (href, t, c = '') => `<a class="btn ${c}" href="${href}">${t}</a>`;
const arrow = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const head = (h, p) => `<section class="phead"><div class="in"><h1>${h}</h1><p>${p}</p></div></section>`;
const cta = (h, p) => `<section class="cta"><div class="in"><h2>${h}</h2><div><p>${p}</p>${go(L('contact'), 'Contact us', 'a')}</div></div></section>`;
const flow = c => `<article class="case" data-ind="${c[1]}"><div><h3>${c[0]}</h3><a href="${L('industries', c[1])}">${c[2]}</a></div><ol>${c[3].map((s, i) => `<li${s[0] == '*' ? ' class="you"' : ''}><b>${s[0] == '*' ? 'A person decides' : s[0] == '>' ? 'The result' : i ? 'Software does' : 'It starts when'}</b>${s.replace(/^[*>]/, '')}</li>`).join('')}</ol></article>`;

const nav = [
 ['Products', 'products', [['Plan to 3D', L('products', 'plan')], ['Sales tablet', L('products', 'tablet')], ['Room area calculator', L('tools')]]],
 ['Services', 'services', services.map(s => [s[1], L('services', s[0])])],
 ['Industries', 'industries', industries.map(i => [i[1], L('industries', i[0])])],
 ['Use cases', 'usecases']];

const steps = [['Talk', 'You describe one job that takes too much time.'], ['Pilot', 'We build a small working version for an agreed price.'], ['Build', 'If it helps, we extend it in short steps.'], ['Run', 'We keep it working and report what it changes.']];
const grow = `<ol class="grow">${steps.map((s, i) => `<li><img src="assets/img/tree-${i + 1}.webp" alt="" width="600" height="600" loading="lazy"><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>`;
const home = `
<section class="hero" id="hero"><canvas id="tree" aria-hidden="true"></canvas><div class="in"><div class="say"><h1>AI and software for growing businesses</h1><p>We build AI assistants, automations and 3D property tools. Start with one small job and grow from there.</p>${go(L('contact'), 'Contact us', 'a')}</div></div></section>
<section class="band"><div class="in split"><h2>What we do</h2><div class="rows">${services.slice(0, 4).map(s => `<a href="${L('services', s[0])}"><h3>${s[1]}</h3><p>${s[2]}</p>${arrow}</a>`).join('')}</div></div></section>
<section class="band mist"><div class="in"><h2>Start small, then grow</h2>${grow}</div></section>
<section class="band"><div class="in prod"><div><h2>Plan to 3D</h2><p>Our first product turns a floor plan into a home buyers can walk around. It is an early version, and you can try it with a sample apartment.</p><a class="more" href="${L('products', 'plan')}">Try the sample ${arrow}</a></div>
 <a class="frame" href="${L('products', 'plan')}" aria-label="Open the Plan to 3D sample"><img src="assets/img/apartment.webp" alt="3D model of a sample apartment" width="1100" height="760"></a></div></section>
${cta('Which job would you hand over first?', 'Two or three sentences are enough to begin.')}`;
const questions = [['Do we need to know anything about AI?', 'No. Tell us about the work: who does it, how often, and where it goes wrong. If a simple form or script is the better answer, we will say so.'],
 ['Will the software make decisions on its own?', 'Only where you allow it. In our use cases, a person approves the step that carries the risk.'],
 ['Can you work with the systems we already have?', 'That is the usual starting point. We check what your current tools allow before we suggest replacing any of them.'],
 ['Who owns what you build for us?', 'We agree that in writing before work starts. For custom websites and apps, the plan is that accounts and code belong to you.']];

const products = head('Products', 'We start with real estate, where a drawing has to sell a home that nobody can visit yet.') + `
<section class="feature" id="products-plan"><div class="in"><div class="top"><div><span class="tag">Early version</span><h2>Plan to 3D</h2></div><p>Upload a property plan and get a 3D model to open on a screen or in VR. Try it with this sample apartment: change the floors and furniture, then step inside.</p></div>
 <div id="stage" tabindex="0" role="application" aria-label="3D model of a sample apartment. Drag or use the arrow keys to look around."><div id="flat"></div><div id="rooms" hidden></div></div>
 <div class="dock"><fieldset><legend>View</legend><div class="seg" id="view"><button data-v="plan">Plan</button><button data-v="model">3D</button><button data-v="inside">Inside</button></div></fieldset>
 <fieldset><legend>Flooring: <span class="fname"></span></legend><div class="sw floors"></div></fieldset><fieldset><legend>Furniture: <span id="sname"></span></legend><div class="sw" id="sets"></div></fieldset></div>
 <p class="demo">Drag to look around. This sample apartment was drawn for this page.</p></div></section>
<section class="band"><div class="in"><ol class="path across"><li><h3>Upload the plan</h3><p>Start with the property plan you already have.</p></li><li><h3>Get the 3D model</h3><p>The converter turns the flat drawing into a model you can turn around.</p></li><li><h3>Look around</h3><p>Open it on a screen, or step into it with a VR headset.</p></li></ol></div></section>
<section class="band mist" id="products-tablet"><div class="in"><div class="top"><div><span class="tag">Planned</span><h2>Sales tablet</h2></div><p>The next version is for the sales office. A buyer taps an apartment, sees it in 3D, and tries different flooring and furniture with the salesperson beside them.</p></div>
 <div class="tablet"><div class="screen"><div id="tower"></div><div class="info"><div><h4 id="uname"></h4><p id="umeta"></p></div><div id="uplan"></div><div class="foot"><fieldset><legend>Flooring: <span class="fname"></span></legend><div class="sw floors"></div></fieldset><button class="btn" id="open3d">Open in 3D</button></div></div></div></div>
 <p class="note">Design concept with a sample building. Tap any apartment to try it.</p></div></section>
${cta('Have a plan you would like to see in 3D?', 'Tell us about the building and who you are selling to.')}`;

const tools = head('Free tools', 'Each one does a single job, here in your browser. More will follow as we build them for our own work.') + `
<section class="band mist"><div class="in"><div class="top"><h2>Room area calculator</h2><p>Type in each room to get the total floor area in square metres and square feet. Nothing you type leaves your browser.</p></div>
 <div class="calc"><div><div class="seg" id="unit" role="group" aria-label="Units"><button data-u="m">Metres</button><button data-u="ft">Feet</button></div>
 <div class="rm cap" aria-hidden="true"><span>Room</span><span>Width</span><span>Length</span><span></span></div><div id="list"></div><button class="btn" id="add">Add a room</button></div>
 <div class="sum"><div><div id="shapes" aria-hidden="true"></div><p class="demo">Rooms drawn to the same scale, starting with our sample apartment.</p></div><div aria-live="polite"><div class="big" id="total"></div><p id="total2"></p></div></div></div></div></section>
${cta('Is there a small job you do by hand every week?', 'It might be our next tool. Tell us what it is.')}`;

const servicesP = head('Services', 'Pick the closest match. We will tell you if something simpler would do.') +
 `<div class="band"><div class="in">${services.map(s => `<section class="svc" id="services-${s[0]}"><h2>${s[1]}</h2><div><p class="big-p">${s[2]}</p><ul>${s[4].map(x => `<li>${x}</li>`).join('')}</ul><p>Start with ${s[5][0].toLowerCase() + s[5].slice(1)}.</p></div></section>`).join('')}</div></div>${cta('Not sure which one you need?', 'Describe the problem and we will suggest a starting point.')}`;

const industriesP = head('Industries', 'Every project starts with how your day works, not with our software.') +
 `<div class="band"><div class="in">${industries.map(s => `<section class="svc" id="industries-${s[0]}"><h2>${s[1]}</h2><div><p class="big-p">${s[4]}</p><ul>${s[3].map(x => `<li>${x}</li>`).join('')}</ul><p class="links">${s[5].map(x => `<a href="${L('services', x[0])}">${x[1]}</a>`).join('')}</p></div></section>`).join('')}</div></div>${cta('Your industry is not here?', 'The first conversation is the same. Tell us what a normal week looks like.')}`;

const usecases = head('Use cases', 'Six jobs we can build for. These show how the work would flow. They are examples, not client results.') +
 `<section class="band"><div class="in"><div class="chips" role="group" aria-label="Filter by industry"><button aria-pressed="true" data-k="">All</button>${industries.map(i => `<button aria-pressed="false" data-k="${i[0]}">${i[1]}</button>`).join('')}</div>${cases.map(flow).join('')}</div></section>${cta('See your own job in here?', 'Tell us where yours is different.')}`;

const brand = head('Design system', `One set of rules for ${name}, so every product, page and post looks like family.`) + `
<div class="band"><div class="in">
<section class="svc"><h2>The tree</h2><div><p class="big-p">One tree under an open sky. It shows how we work: start small, grow from there.</p><p>Use it once on a page, and leave space around it.</p></div></section>
<section class="svc"><h2>Mark</h2><div class="marks"><div class="m3"><svg><use href="#mark"/></svg><b>${name}</b></div><div class="m2"><svg><use href="#mark"/></svg><b>${name}</b></div></div></section>
<section class="svc"><h2>Colours</h2><div class="cols">${[['Sky', '#CFE6F3', '#14332A', 'Openings and quiet panels'], ['White', '#FFFFFF', '#14332A', 'Most of every page'], ['Leaf', '#3C8A57', '#fff', 'The mark and small accents'], ['Forest', '#14332A', '#fff', 'Text and buttons']].map(c => `<div style="background:${c[1]};color:${c[2]}"><b>${c[0]}</b><span>${c[1]}</span><span>${c[3]}</span></div>`).join('')}</div></section>
<section class="svc"><h2>Type</h2><div><p class="ty">Host Grotesk</p><p>One typeface. Light for headlines, regular for reading, medium for names and buttons.</p></div></section>
<section class="svc"><h2>Product names</h2><div><p class="lock"><svg><use href="#mark"/></svg><b>Plan to 3D</b><span>by ${name}</span></p><p>Each product has its own plain name and says who made it. These are working names.</p></div></section></div></div>`;

const contact = head('Contact', 'Tell us the job you want done. You do not need a specification.') + `
<div class="band"><div class="in"><section class="svc"><h2>Write to us</h2><div>${email ? `<p class="big-p"><a href="mailto:${email}">${email}</a></p>` : '<p class="big-p">Our contact address will be here when the site launches.</p>'}${linkedin ? `<p><a href="${linkedin}">LinkedIn</a></p>` : ''}<ul><li>What someone does today, and how often</li><li>Where it is slow, costly or easy to get wrong</li><li>Which systems it touches</li><li>When it needs to work</li></ul></div></section>
<section class="svc"><h2>Common questions</h2><div class="faq">${questions.map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></section></div></div>`;

return { nav, arrow, list: [
 ['home', '', 'AI assistants, follow-up automation, 3D property tools, websites and apps for growing businesses.', home],
 ['products', 'Products', 'Plan to 3D turns a floor plan into a 3D home buyers can explore. Try the sample apartment.', products],
 ['tools', 'Free tools', 'Free room area calculator: total floor area in square metres and square feet.', tools],
 ['services', 'Services', 'AI assistants, follow-up automation, 3D property experiences, websites and apps, application support and digital marketing.', servicesP],
 ['industries', 'Industries', 'Software and AI services for real estate, property management, home services, accounting and online retail.', industriesP],
 ['usecases', 'Use cases', 'Step-by-step examples of AI at work, with a person approving the step that matters.', usecases],
 ['brand', 'Design system', 'The tree, mark, colours, type and naming rules.', brand],
 ['contact', 'Contact', 'Tell us the job you want done.', contact]] };
};
