import { name, email, linkedin } from '../site.config.mjs';
// L(page, section) writes a link that works in the real site and in the one-page preview.
export const pages = L => {
const esc = s => s;
const services = [
 ['property3d','3D property experiences','Turn plans into 3D homes buyers can explore on a screen, a tablet or in VR.','You sell or let homes from drawings and photos, and buyers cannot picture them.',['3D models made from your floor plans','Flooring and furniture options buyers can try','A version for the web, a sales tablet or a headset'],'One apartment from one of your plans','rose'],
 ['automation','AI automation','Hand repeat work to software: sorting requests, moving data, chasing replies.','Your team copies the same information between systems every day.',['A map of the steps people repeat','Your existing tools connected to each other','A person approving anything that matters'],'One task that eats the most hours','gold'],
 ['assistants','AI assistants','Answer calls, chats and emails in your own words, then hand over to a person.','Messages arrive faster than you can answer, or after closing time.',['An assistant that knows your services and rules','Bookings and requests written into your system','A clear handover when it does not know'],'Your twenty most common questions','teal'],
 ['apps','Websites and apps','Design and build for web, mobile and desktop, from first sketch to launch.','You have an idea, or an old system people avoid using.',['A clickable design before any code','Working software in short, visible steps','Accounts and code that belong to you'],'One screen that shows the main job','rose'],
 ['support','Application support','Fixes, updates and day-to-day care for software you already run.','Something breaks and nobody has time to own it.',['A first check of what you have','Bugs fixed and updates kept current','A plain monthly note of what changed'],'A review of the app and its open issues','gold'],
 ['marketing','Digital marketing','Landing pages, content, search and social, planned around the buyers you want.','The product is good and too few people know it exists.',['Pages that explain the offer in one read','Content and search work on real buyer questions','Tracking that shows which channel brings enquiries'],'One offer, one audience, one page','teal']];
const industries = [
 ['realestate','Real estate','Developers, agents and sales offices',['Buyers struggle to read a floor plan','Show homes are costly, and come late','Each change of finish needs a new render'],'A 3D version of every apartment type, with finishes a buyer can switch while the salesperson is beside them.',[['property3d','3D property experiences'],['marketing','Digital marketing']],'rose'],
 ['property','Property management','Managers of rented homes and buildings',['Tenant messages arrive by phone, email and chat','Repair requests lack the details a contractor needs','Owners ask for updates by hand'],'One inbox that sorts each request, asks for the missing details and drafts the job for a contractor.',[['automation','AI automation'],['assistants','AI assistants']],'teal'],
 ['home','Home services','Plumbing, heating, cooling and electrical firms',['Calls go unanswered while the crew is on a job','Quotes go out late, and nobody follows up','Schedules change all day'],'An assistant that answers, collects the job details, offers a time and follows up on open quotes.',[['assistants','AI assistants'],['automation','AI automation']],'gold'],
 ['firms','Accounting and advisory','Accountants, bookkeepers and consultants',['Clients send documents late or in pieces','Staff type the same figures twice','Deadlines live in someone\'s head'],'A document chaser that knows what is missing, reminds the client and files what comes back.',[['automation','AI automation'],['apps','Websites and apps']],'rose'],
 ['retail','Online retail','Shops selling through their own site or a marketplace',['The same delivery and return questions, all day','Product pages written in a hurry','Orders, stock and support in separate tools'],'Support that can look up an order, start a return within your rules and pass the hard cases to a person.',[['assistants','AI assistants'],['support','Application support']],'teal']];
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
const head = (h, p, tone, extra = '') => `<section class="phead ${tone}"><div class="in"><h1>${h}</h1><p>${p}</p>${extra}</div></section>`;
const cta = (h, p) => `<section class="cta"><div class="in"><h2>${h}</h2><p>${p}</p>${go(L('contact'), 'Start a conversation', 'a')}</div></section>`;
const flow = c => `<article class="case" data-ind="${c[1]}"><div><h3>${c[0]}</h3><a href="${L('industries', c[1])}">${c[2]}</a></div><ol>${c[3].map((s, i) => `<li${s[0] == '*' ? ' class="you"' : ''}><b>${s[0] == '*' ? 'A person decides' : s[0] == '>' ? 'The result' : i ? 'Software does' : 'It starts when'}</b>${s.replace(/^[*>]/, '')}</li>`).join('')}</ol></article>`;

const nav = [
 ['Products', 'products', [['Plan to 3D', L('products','plan'), 'A floor plan becomes a 3D home'], ['Sales tablet', L('products','tablet'), 'Planned, for real estate teams'], ['Room area calculator', L('tools'), 'A free tool, ready to use']]],
 ['Services', 'services', services.map((s, i) => [s[1], L('services', s[0]), ['Homes buyers can explore', 'Repeat work, handed to software', 'For calls, chats and emails', 'From first sketch to launch', 'Fixes, updates and care', 'Pages, content and search'][i]])],
 ['Industries', 'industries', industries.map(i => [i[1], L('industries', i[0]), i[2]])],
 ['Use cases', 'usecases']];

const home = `
<section class="hero"><canvas id="flower" aria-hidden="true"></canvas><div class="in">
 <h1>AI products, tools and services that take work off your hands</h1>
 <p>${name} is a software company. We build our own products, share small tools, and make what you need when nothing off the shelf fits.</p>
 <div class="row">${go(L('contact'), 'Start a conversation', 'a')}${go(L('products'), 'See the products', 'b')}</div></div></section>
<section class="band"><div class="in">
 <h2 class="wide">One company, three ways to work with us</h2>
 <div class="ways">
  <a href="${L('products')}" class="rose"><i></i><h3>Products ${arrow}</h3><p>Software for a whole job, from start to finish. You subscribe and use it.</p></a>
  <a href="${L('tools')}" class="gold"><i></i><h3>Tools ${arrow}</h3><p>Small software that does one thing well. Open it and get your answer.</p></a>
  <a href="${L('services')}" class="teal"><i></i><h3>Services ${arrow}</h3><p>You bring the problem. We design, build and look after the answer.</p></a>
 </div></div></section>
<section class="feature"><div class="in"><div><span class="tag">Early version</span><h2>Plan to 3D</h2>
 <p>Buyers struggle to read a floor plan. Upload one, get a 3D model, and let them look around the home on a screen or in VR.</p>${go(L('products','plan'), 'Try the sample apartment', 'a')}</div>
 <a href="${L('products','plan')}" tabindex="-1" aria-hidden="true"><img src="assets/img/apartment.webp" alt="" width="1100" height="760"></a></div></section>
<section class="band"><div class="in split"><div class="stick"><h2>What we can do for you</h2><p>Six services. Each one starts with a small first piece you can judge before you commit to more.</p></div>
 <div class="list">${services.map(s => `<a href="${L('services', s[0])}" class="${s[6]}"><i></i><span><h3>${s[1]}</h3><p>${s[2]}</p></span>${arrow}</a>`).join('')}</div></div></section>
<section class="inds"><div class="in"><h2>Built around how your industry works</h2>
 <div class="scroller" tabindex="0" aria-label="Industries">${industries.map(i => `<a href="${L('industries', i[0])}" class="${i[6]}"><h3>${i[1]}</h3><p>${i[4]}</p>${arrow}</a>`).join('')}</div></div></section>
<section class="band"><div class="in"><h2 class="wide">What it looks like in practice</h2>${cases.slice(0, 3).map(flow).join('')}
 <p class="after"><a class="more" href="${L('usecases')}">See all use cases ${arrow}</a></p></div></section>
<section class="band panel"><div class="in split"><div class="stick"><h2>Start small, then decide</h2><p>You see working software before you agree to anything large.</p></div>
 <ol class="path"><li><h3>Talk</h3><p>You describe the job. We ask what a good result looks like and what must never go wrong.</p></li><li><h3>Pilot</h3><p>We build one small, working piece, with the scope and price agreed in writing first.</p></li><li><h3>Build</h3><p>If the pilot helps, we extend it in short steps you can see and test.</p></li><li><h3>Run</h3><p>We keep it working, measure what it changes and tell you when to stop.</p></li></ol></div></section>
<section class="band"><div class="in split"><div class="stick"><h2>Questions people ask first</h2></div><div class="faq">
 ${[['Do we need to know anything about AI?', 'No. Tell us about the work: who does it, how often, and where it goes wrong. We will say whether AI helps, and when a simple form or script is the better answer.'],
 ['What is the difference between a product, a tool and a service?', 'A product handles a whole job and you subscribe to it. A tool does one small thing. A service is work we do for you, built around your situation.'],
 ['Will the software make decisions on its own?', 'Only where you allow it. In our use cases, a person approves the step that carries the risk.'],
 ['Can you work with the systems we already have?', 'That is the usual starting point. We check what your current tools allow before we suggest replacing any of them.'],
 ['Who owns what you build for us?', 'We agree that in writing before work starts. For custom websites and apps, the plan is that accounts and code belong to you.']].map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></div></section>
${cta('Tell us the job you would hand over first', 'Two or three sentences are enough to begin.')}`;

const products = head('Products that handle a whole job', 'We start with real estate, where a drawing has to sell a home that nobody can visit yet.', 'rose') + `
<section class="feature demo-band" id="products-plan"><div class="in"><div class="intro"><span class="tag">Early version</span><h2>Plan to 3D</h2><p>Upload a property plan and get a 3D model to open on a screen or in VR. Try it with this sample apartment: change the floors and furniture, then step inside.</p></div>
 <div id="stage" tabindex="0" role="application" aria-label="3D model of a sample apartment. Drag or use the arrow keys to look around."><div id="flat"></div><div id="rooms" hidden></div></div>
 <div class="dock"><fieldset><legend>View</legend><div class="seg" id="view"><button data-v="plan">Plan</button><button data-v="model">3D</button><button data-v="inside">Inside</button></div></fieldset>
 <fieldset><legend>Flooring: <span class="fname"></span></legend><div class="sw floors"></div></fieldset><fieldset><legend>Furniture: <span id="sname"></span></legend><div class="sw" id="sets"></div></fieldset></div>
 <p class="demo">Drag to look around. This sample apartment was drawn for this page.</p></div></section>
<section class="band"><div class="in"><ol class="path across"><li><h3>Upload the plan</h3><p>Start with the property plan you already have.</p></li><li><h3>Get the 3D model</h3><p>The converter turns the flat drawing into a model you can turn around.</p></li><li><h3>Look around</h3><p>Open it on a screen, or step into it with a VR headset.</p></li></ol></div></section>
<section class="band panel" id="products-tablet"><div class="in"><div class="top"><div><span class="tag">Planned</span><h2>Sales tablet</h2></div><p>The next version is for the sales office. A buyer taps an apartment, sees it in 3D, and tries different flooring and furniture with the salesperson beside them.</p></div>
 <div class="tablet"><div class="screen"><div id="tower"></div><div class="info"><div><h4 id="uname"></h4><p id="umeta"></p></div><div id="uplan"></div><div class="foot"><fieldset><legend>Flooring: <span class="fname"></span></legend><div class="sw floors"></div></fieldset><button class="btn" id="open3d">Open in 3D</button></div></div></div></div>
 <p class="note">Design concept with a sample building. Tap any apartment to try it.</p></div></section>
${cta('Have a plan you would like to see in 3D?', 'Tell us about the building and who you are selling to.')}`;

const tools = head('Small tools, free to use', 'Each one does a single job, here in your browser. More will follow as we build them for our own work.', 'gold') + `
<section class="band goldfield"><div class="in"><div class="top"><h2>Room area calculator</h2><p>Type in each room to get the total floor area in square metres and square feet. Nothing you type leaves your browser.</p></div>
 <div class="calc"><div><div class="seg" id="unit" role="group" aria-label="Units"><button data-u="m">Metres</button><button data-u="ft">Feet</button></div>
 <div class="rm cap" aria-hidden="true"><span>Room</span><span>Width</span><span>Length</span><span></span></div><div id="list"></div><button class="btn" id="add">Add a room</button></div>
 <div class="sum"><div><div id="shapes" aria-hidden="true"></div><p class="demo">Rooms drawn to the same scale, starting with our sample apartment.</p></div><div aria-live="polite"><div class="big" id="total"></div><p id="total2"></p></div></div></div></div></section>
${cta('Is there a small job you do by hand every week?', 'It might be our next tool. Tell us what it is.')}`;

const servicesP = head('Services for work that needs its own answer', 'Pick the closest match. We will tell you if something simpler would do.', 'teal', `<nav class="jump" aria-label="Services">${services.map(s => `<a href="${L('services', s[0])}">${s[1]}</a>`).join('')}</nav>`) +
 `<div class="band"><div class="in">${services.map(s => `<section class="svc ${s[6]}" id="services-${s[0]}"><i></i><div><h2>${s[1]}</h2><p class="big-p">${s[2]}</p><p><b>Good for you if</b> ${s[3][0].toLowerCase() + s[3].slice(1)}</p></div><div><h3>What you get</h3><ul>${s[4].map(x => `<li>${x}</li>`).join('')}</ul><h3>Where we start</h3><p>${s[5]}</p></div></section>`).join('')}</div></div>${cta('Not sure which one you need?', 'Describe the problem and we will suggest a starting point.')}`;

const industriesP = head('Industries we are building for', 'We know software better than we know your business, so every project starts with how your day works.', 'rose', `<nav class="jump" aria-label="Industries">${industries.map(s => `<a href="${L('industries', s[0])}">${s[1]}</a>`).join('')}</nav>`) +
 `<div class="band"><div class="in">${industries.map(s => `<section class="svc ${s[6]}" id="industries-${s[0]}"><i></i><div><h2>${s[1]}</h2><p class="note">${s[2]}</p><p class="big-p">${s[4]}</p></div><div><h3>Problems we can help with</h3><ul>${s[3].map(x => `<li>${x}</li>`).join('')}</ul><h3>Services that fit</h3><p class="links">${s[5].map(x => `<a href="${L('services', x[0])}">${x[1]}</a>`).join('')}</p></div></section>`).join('')}</div></div>${cta('Your industry is not here?', 'The first conversation is the same. Tell us what a normal week looks like.')}`;

const usecases = head('Use cases, step by step', 'Six jobs we can build for. These show how the work would flow. They are examples, not client results.', 'gold') +
 `<section class="band"><div class="in"><div class="chips" role="group" aria-label="Filter by industry"><button aria-pressed="true" data-k="">All</button>${industries.map(i => `<button aria-pressed="false" data-k="${i[0]}">${i[1]}</button>`).join('')}</div>${cases.map(flow).join('')}</div></section>${cta('See your own job in here?', 'Tell us where yours is different.')}`;

const brand = head('The design system', `One set of rules for ${name}, so every product, page and post looks like family.`, 'teal') + `
<section class="band"><div class="in"><div class="top"><h2>The idea: a five-petal flower</h2><p>The hibiscus is a flower offered to Ganesha, who is honoured at the start of new things. Its petals overlap and share one centre, like products that share one company.</p></div>
 <div class="marks"><div class="m1"><svg><use href="#mark"/></svg></div><div class="m2"><svg><use href="#mark"/></svg><b>${name}</b></div><div class="m3"><svg><use href="#mark"/></svg><b>${name}</b></div></div></div></section>
<section class="cols" aria-label="Colours">${[['Hibiscus','#CC1832','#fff','Main colour'],['Night','#22040B','#fff','Dark grounds'],['Pollen','#FFB41F','#22040B','Main buttons and tools'],['Peacock','#0B6478','#fff','Services and accents'],['Petal','#FCEEF0','#22040B','Quiet panels'],['White','#FFFFFF','#22040B','Reading']].map(c => `<div style="background:${c[1]};color:${c[2]}"><b>${c[0]}</b><span>${c[1]}</span><span>${c[3]}</span></div>`).join('')}</section>
<section class="band"><div class="in split"><div class="stick"><h2>Type</h2><p>Anek Latin, by the Indian type foundry Ek Type. One family stretches from narrow to wide, so headlines and small labels stay related.</p></div>
 <div class="spec"><p style="font-size:clamp(44px,7vw,92px);font-weight:600;font-stretch:90%;line-height:1">Headline</p><p style="font-size:32px;font-weight:600;line-height:1.15">Section title, short and factual</p><p style="font-size:18px">Body text at 18 pixels, in full sentences, with no more than about 65 characters on a line.</p><p style="font-size:15px;font-weight:550">Labels in sentence case, never all capitals</p></div></div></section>
<section class="band panel"><div class="in"><div class="top"><h2>Pictures</h2><p>The flower is drawn by code, so we can crop, recolour and animate it without buying images. Each area has one colour.</p></div>
 <div class="ways flat"><div class="rose"><i></i><h3>Hibiscus: products</h3></div><div class="gold"><i></i><h3>Pollen: tools</h3></div><div class="teal"><i></i><h3>Peacock: services</h3></div></div></div></section>
<section class="band"><div class="in split"><div class="stick"><h2>Naming products</h2><p>The company has one name. Each product gets its own, and says who made it.</p></div>
 <div class="spec"><p class="lock"><svg><use href="#mark"/></svg><b>Plan to 3D</b><span>by ${name}</span></p><p class="lock"><svg style="color:var(--teal)"><use href="#mark"/></svg><b>Sales tablet</b><span>by ${name}</span></p><p>These are working names. A new product keeps the mark, the type and the layout, and takes one petal colour.</p></div></div></section>
<section class="band panel"><div class="in"><h2 class="wide">Parts</h2><div class="row parts">${go('#', 'Main button', 'a').replace('href="#"', 'role="img"')}<span class="btn c">Second button</span><span class="tag">Early version</span><span class="tag">Planned</span><a class="more" href="${L('services')}">Text link ${arrow}</a></div></div></section>`;

const contact = head('Start a conversation', 'Tell us the job you want done. You do not need a specification.', 'rose') + `
<section class="band"><div class="in split"><div class="stick"><h2>How to reach us</h2>${email ? `<p><a class="more" href="mailto:${email}">${email}</a></p>` : '<p>Our contact address will be here when the site launches.</p>'}${linkedin ? `<p><a class="more" href="${linkedin}">LinkedIn ${arrow}</a></p>` : ''}</div>
 <div><h3 class="q">Useful things to include</h3><ol class="path"><li><h3>The job</h3><p>What someone does today, and how often.</p></li><li><h3>The trouble</h3><p>Where it is slow, costly or easy to get wrong.</p></li><li><h3>The tools</h3><p>Which systems it touches. A link or a floor plan helps.</p></li><li><h3>The deadline</h3><p>When it needs to work, and what happens if it does not.</p></li></ol></div></div></section>`;

return { nav, arrow, list: [
 ['home', '', 'AI products, tools and services that take work off your hands: 3D property software, AI automation, assistants, apps and support.', home],
 ['products', 'Products', 'Plan to 3D turns a floor plan into a 3D home buyers can explore. Try the sample apartment.', products],
 ['tools', 'Free tools', 'Free room area calculator: total floor area in square metres and square feet.', tools],
 ['services', 'Services', 'AI automation, AI assistants, 3D property experiences, websites and apps, application support and digital marketing.', servicesP],
 ['industries', 'Industries', 'Software and AI services for real estate, property management, home services, accounting and online retail.', industriesP],
 ['usecases', 'Use cases', 'Step-by-step examples of AI at work, with a person approving the step that matters.', usecases],
 ['brand', 'Design system', 'Colours, type, pictures and naming rules.', brand],
 ['contact', 'Contact', 'Tell us the job you want done.', contact]] };
};
