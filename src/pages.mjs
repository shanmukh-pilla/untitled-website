import { icon, names } from './icons.mjs';
import { name, email, linkedin, place, homecanvas, clients } from '../site.config.mjs';
// L(page, section) writes a link that works in the real site and in the one-page preview.
export const pages = L => {
const services = [
 ['assistants','AI assistants','Answer calls, chats and emails in your own words, book the job, and hand over to a person when needed.','Messages arrive faster than you can answer, or after closing time.',['An assistant that knows your services and rules','Bookings and requests written into your system','A clear handover when it does not know'],'One phone line or one inbox'],
 ['automation','Follow-up and automation','Every enquiry gets a reply, every quote gets a reminder, and nobody copies data by hand.','Leads go cold because the next step depends on someone remembering.',['Enquiries sorted and answered in your words','Your existing tools connected to each other','A person approving anything that matters'],'One form, inbox or spreadsheet'],
 ['property3d','3D property experiences','Turn plans into 3D homes buyers can explore on a screen or a tablet.','You sell or let homes from drawings and photos, and buyers cannot picture them.',['3D models made from your floor plans','Flooring and furniture options buyers can try','A version for the web or a sales tablet'],'One apartment from one of your plans'],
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
const ic = { assistants: 'chat', automation: 'loop', property3d: 'cube', apps: 'window', support: 'care', marketing: 'growth', realestate: 'building', property: 'key', home: 'home', firms: 'ledger', retail: 'bag' };
const products = [
 ['homecanvas', 'HomeCanvas', 'Turn a floor plan into a 3D home', 'cube', 'Early version'],
 ['salestablet', 'Sales tablet', 'Show every apartment in the sales office', 'tablet', 'Planned']];
const tools = [
 ['roomarea', 'Room area calculator', 'Add up a floor plan, room by room', 'ruler'],
 ['flooring', 'Flooring calculator', 'Find out how many packs to order', 'tiles'],
 ['worktime', 'Repeat work calculator', 'See the hours a small job takes in a year', 'clock']];
const nm = Object.fromEntries(services.map(s => [s[0], s[1]]));
const go = (href, t, c = '') => `<a class="btn ${c}" href="${href}">${t}</a>`;
const arrow = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const head = (h, p) => `<section class="phead"><div class="in"><h1>${h}</h1><p>${p}</p></div></section>`;
const cta = (h, p) => `<section class="cta"><div class="in"><h2>${h}</h2><div><p>${p}</p>${go(L('contact'), 'Contact us', 'a')}</div></div></section>`;
const flow = c => `<article class="case" data-ind="${c[1]}"><div><h3>${c[0]}</h3><a href="${L('industries', c[1])}">${c[2]}</a></div><ol>${c[3].map((s, i) => `<li${s[0] == '*' ? ' class="you"' : ''}><b>${s[0] == '*' ? 'A person decides' : s[0] == '>' ? 'The result' : i ? 'Software does' : 'It starts when'}</b>${s.replace(/^[*>]/, '')}</li>`).join('')}</ol></article>`;

const nav = [
 ['Products', 'products', products.map(x => [x[1], L(x[0]), x[2], x[3], x[4]])],
 ['Tools', 'tools', tools.map(x => [x[1], L(x[0]), x[2], x[3]])],
 ['Services', 'services', services.map(s => [s[1], L('services', s[0]), '', ic[s[0]]])],
 ['Industries', 'industries', industries.map(i => [i[1], L('industries', i[0]), '', ic[i[0]]])],
 ['Use cases', 'usecases'], ['About', 'about']];

const steps = [['Talk', 'You describe one job that takes too much time.'], ['Pilot', 'We build a small working version for an agreed price.'], ['Build', 'If it helps, we extend it in short steps.'], ['Run', 'We keep it working and report what it changes.']];
const grow = `<ol class="grow">${steps.map((s, i) => `<li><img src="assets/img/tree-${i + 1}.webp" alt="" width="600" height="600" loading="lazy"><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>`;
const out = (href, t, c = '') => `<a class="btn ${c}" href="${href}" target="_blank" rel="noopener">${t}</a>`;
const hc = (f, alt) => [`assets/img/hc/${f}.webp`, alt];
// a set of pictures that changes by itself, or when someone picks a name
const flip = (label, list, cls = '') => `<div class="flip ${cls}" role="group" aria-label="${label}"><div class="pics">${list.map((x, i) => `<img src="${x[1][0]}" alt="${x[1][1]}" width="1600" height="1000"${i ? ' loading="lazy"' : ' class="on"'}>`).join('')}</div><div class="seg">${list.map((x, i) => `<button aria-pressed="${!i}">${x[0]}</button>`).join('')}</div></div>`;
const three = list => `<div class="three">${list.map(t => `<div class="rv">${icon(t[0], 'lg')}<h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('')}</div>`;
const toolCards = skip => `<div class="cards">${tools.filter(t => t[0] != skip).map(t => `<a class="card rv" href="${L(t[0])}">${icon(t[3], 'lg')}<h3>${t[1]}</h3><p>${t[2]}.</p><span class="more">Open ${arrow}</span></a>`).join('')}</div>`;
const faq = list => `<div class="faq">${list.map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div>`;
const row = clients.map(c => `<li><img src="assets/img/clients/${c[1]}" alt="${c[0]}"></li>`).join('');
const trusted = `<section class="trust"><p>Trusted by teams in construction, energy, training and risk</p><div class="roll"><ul>${row}</ul><ul aria-hidden="true">${row.replace(/alt="[^"]*"/g, 'alt=""')}</ul></div></section>`;
const terms = [['loop', 'Works with what you have', 'We connect to the tools your team already uses before we suggest replacing any.'], ['person', 'People approve what matters', 'Software prepares the work. A person signs off the step that carries the risk.'], ['key', 'You own the result', 'The plan for custom work is that accounts and code belong to you, agreed in writing.']];
// the story on the home page: words, and seconds of recorded voice (src/assets/audio/story-N.mp3)
const story = [['Every business is a living thing. This is the story of how one grows.', 4.4], ['It begins as a seed, a long way up. It falls through the clouds, and finds good ground.', 5.4],
 ['It starts below the surface, with calls, emails, forms and spreadsheets. The quiet work that holds everything up.', 7.1], ['We begin with one job. One assistant, or one small app, built to carry real work.', 5.2],
 ['When it helps, it branches out, into products, services and tools the whole team can use.', 5.4], [`And when the day ends, it keeps working, so people can do the part that needs people.<small>Proudly built in ${place.short}.</small>`, 6.4]];
const playIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3.500v13l11-6.500z" fill="currentColor"/></svg>';
const home = `
<section class="hero" id="hero"><canvas id="tree" aria-hidden="true"></canvas><div class="in"><div class="say"><h1>AI and software for growing businesses</h1><p>We build AI products, assistants and 3D tools. Start with one small job and grow from there.</p><div class="acts">${go(L('contact'), 'Contact us', 'a')}<button class="btn ghost" id="play">${playIcon}<span>Play the story</span></button></div></div></div>
 <p class="tale" id="tale" aria-live="polite"></p><div class="fruit" id="fruit" hidden>${[['products', 'Products', 'cube'], ['tools', 'Tools', 'ruler'], ['services', 'Services', 'chat']].map(x => `<a href="${L(x[0])}">${icon(x[2])}${x[1]}</a>`).join('')}</div>
 <div class="player" id="player" hidden><ol aria-hidden="true">${story.map(() => '<li><i></i></li>').join('')}</ol><button id="mute">Sound off</button><button id="stop">Close</button></div></section>
<script type="application/json" id="lines">${JSON.stringify(story)}</script>
${trusted}
<section class="band flush"><div class="in"><div class="top"><h2>HomeCanvas. See the home before it is built.</h2><div><p>Our first product turns a floor plan into a 3D home. Buyers follow the sunlight, try finishes and furniture, then walk through the rooms.</p><a class="more" href="${L('homecanvas')}">See HomeCanvas ${arrow}</a></div></div>
 ${flip('HomeCanvas views', [['3D', hc('tile', 'The same home in 3D')], ['Sunlight', hc('sun-evening', 'The same home with evening sun')], ['Finishes', hc('blue', 'The same home with walnut floors and blue walls')], ['Plan', hc('plan', 'The same home as a flat plan')]])}</div></section>
<section class="band flush"><div class="in split"><h2>What we do</h2><div class="rows">${services.slice(0, 4).map(s => `<a href="${L('services', s[0])}"><h3>${icon(ic[s[0]])}${s[1]}</h3><p>${s[2]}</p>${arrow}</a>`).join('')}</div></div></section>
<section class="band mist"><div class="in"><h2>Start small, then grow</h2>${grow}</div></section>
<section class="band"><div class="in"><div class="top"><h2>Free tools</h2><p>Small calculators that do one job each. They run in your browser, with no account.</p></div>${toolCards()}</div></section>
<section class="band flush"><div class="in"><h2>AI on your terms</h2>${three(terms)}</div></section>
${cta('Which job would you hand over first?', 'Two or three sentences are enough to begin.')}`;
const questions = [['Do we need to know anything about AI?', 'No. Tell us about the work: who does it, how often, and where it goes wrong. If a simple form or script is the better answer, we will say so.'],
 ['Will the software make decisions on its own?', 'Only where you allow it. In our use cases, a person approves the step that carries the risk.'],
 ['Can you work with the systems we already have?', 'That is the usual starting point. We check what your current tools allow before we suggest replacing any of them.'],
 ['Who owns what you build for us?', 'We agree that in writing before work starts. For custom websites and apps, the plan is that accounts and code belong to you.']];

const hero = (tag, h, p, acts) => `<section class="phead lead"><div class="in"><span class="tag">${tag}</span><h1>${h}</h1><p>${p}</p><div class="acts">${acts}</div></div></section>`;
const feat = (id, ic, h, p, list, pic, turn) => `<section class="feat${turn ? ' turn' : ''}" id="homecanvas-${id}"><div class="in"><div class="rv">${icon(ic, 'lg')}<h2>${h}</h2><p>${p}</p><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></div>${pic}</div></section>`;
const homecanvasP = hero(`HomeCanvas by ${name}. Early version`, 'See the home before it is built', 'Upload a floor plan. Walk through the finished home, choose the floors, and watch the sun move across the rooms.', out(homecanvas + 'studio', 'Open the sample home', 'a') + out(homecanvas, 'Use your own plan', 'ghost')) + `
<section class="stagehand"><div class="in">${flip('Ways to see the home', [['Plan', hc('plan', 'A two-bedroom home as a flat plan in HomeCanvas')], ['3D', hc('oak', 'The same home in 3D with oak floors')], ['Room', hc('room', 'The living room on its own, furnished')], ['Walk', hc('walk', 'Standing in the living room at eye level')]])}</div></section>
<nav class="sub" aria-label="HomeCanvas"><div class="in"><b>HomeCanvas</b>${[['how', 'How it works'], ['sunlight', 'Sunlight'], ['finishes', 'Finishes'], ['walk', 'Walk through'], ['try', 'Try it'], ['questions', 'Questions']].map(x => `<a href="${L('homecanvas', x[0])}">${x[1]}</a>`).join('')}${out(homecanvas, 'Open', 'a')}</div></nav>
<section class="band" id="homecanvas-how"><div class="in"><h2>From drawing to home in three steps</h2>${three([['upload', 'Upload the plan', 'A PDF, PNG or JPG of the floor plan is enough.'], ['ruler', 'Confirm the measurements', 'HomeCanvas reads the drawing. You check the sizes before it builds.'], ['cube', 'Open the home', 'Walls, doors and windows stand up as a 3D model you can turn.']])}</div></section>
${feat('sunlight', 'sun', 'Know which rooms get the sun', 'Set the city, the day and the hour. The light moves the way it will in the real home.', ['Any hour, on any day of the year', 'A list of rooms with direct sun', 'Play a whole day from sunrise to sunset'], flip('Sunlight through the day', [['8 AM', hc('sun-morning', 'Morning sun in the bedroom')], ['1 PM', hc('sun-noon', 'Midday sun, almost overhead')], ['6 PM', hc('sun-evening', 'Low evening sun crossing the living room')]]))}
${feat('finishes', 'tiles', 'Try the finishes first', 'Change the floor or the wall colour, in one room or the whole home. Upload a photo of a real tile and use that.', ['Tile, wood and marble floors', 'Wall colours for a room or a single wall', 'Furniture at real sizes, placed where you want it'], flip('Finishes', [['Tile', hc('tile', 'Beige ceramic tile')], ['Oak', hc('oak', 'Oak wood floor')], ['Walnut', hc('walnut', 'Walnut wood floor')], ['Blue walls', hc('blue', 'Walnut floor with misty blue walls')]]), 1)}
${feat('walk', 'walk', 'Walk through it', 'Stand in the living room at eye level. Doors open as you reach them.', ['Set the eye height you want', 'Move with the keys or the on-screen stick', 'Save the home and share it'], `<div class="pic"><img src="assets/img/hc/walk.webp" alt="The living room at eye level in HomeCanvas, with a small map" width="1600" height="1000" loading="lazy"></div>`)}
<section class="feature" id="homecanvas-try"><div class="in"><div class="top"><h2>Try it here</h2><p>A small sample apartment. Change the floors and furniture, move the sun, then step inside.</p></div>
 <div id="stage" tabindex="0" role="application" aria-label="3D model of a sample apartment. Drag or use the arrow keys to look around."><div id="flat"></div><div id="rooms" hidden></div></div>
 <div class="dock"><fieldset><legend>View</legend><div class="seg" id="view"><button data-v="plan">Plan</button><button data-v="model">3D</button><button data-v="inside">Inside</button></div></fieldset>
 <fieldset><legend>Flooring: <span class="fname"></span></legend><div class="sw floors"></div></fieldset><fieldset><legend>Furniture: <span id="sname"></span></legend><div class="sw" id="sets"></div></fieldset><fieldset class="sunset"><legend>Sun: <span id="hour"></span></legend><input type="range" id="sun" min="7" max="18" step=".25" value="13" aria-label="Time of day"></fieldset></div>
 <p class="demo">Drag to look around. This sample apartment was drawn for this page.</p></div></section>
<section class="band"><div class="in"><h2>Made for the people around a sale</h2>${three([['building', 'Developers', 'Sell from the plan while the building is still a drawing.'], ['key', 'Agents', 'Answer "will our sofa fit?" in the meeting.'], ['home', 'Buyers', 'Choose floors and colours before the builder needs to know.']])}</div></section>
<section class="band flush" id="homecanvas-questions"><div class="in split"><h2>Questions</h2>${faq([['Where does my floor plan go?', 'It stays in your browser. You do not need an account to use HomeCanvas.'], ['Which files can I use?', 'A floor plan as a PDF, PNG or JPG. You confirm the measurements before the model is built.'], ['Is it finished?', 'No, this is an early version. The features on this page work today, and we are still improving how plans are read.'], ['Can I use it in a sales office?', 'Yes, on any computer with a browser. A version made for a tablet in the sales office is planned.']])}</div></section>
<section class="band mist"><div class="in split"><div><span class="tag">Planned</span><h2>Next: the sales tablet</h2></div><div><p class="big-p">The whole building in the buyer's hands. Tap an apartment, then open it in 3D.</p><a class="more" href="${L('salestablet')}">See the concept ${arrow}</a></div></div></section>
${cta('Have a plan you would like to see in 3D?', 'Tell us about the building and who you are selling to.')}`;

const tabletP = hero(`Sales tablet by ${name}. Planned`, 'The whole building, in one hand', 'For the sales office. A buyer taps an apartment, sees the plan, and tries the floors with the salesperson beside them.', go(L('salestablet', 'concept'), 'Try the concept', 'a') + go(L('homecanvas'), 'See HomeCanvas', 'ghost')) + `
<section class="stagehand" id="salestablet-concept"><div class="in"><div class="tablet"><div class="screen"><div id="tower"></div><div class="info"><div><h4 id="uname"></h4><p id="umeta"></p></div><div id="uplan"></div><div class="foot"><fieldset><legend>Flooring: <span class="fname"></span></legend><div class="sw floors"></div></fieldset><a class="btn" id="open3d" href="${L('homecanvas', 'try')}">Open in 3D</a></div></div></div></div>
 <p class="note">Design concept with a sample building. Tap any apartment to try it.</p></div></section>
<section class="band"><div class="in"><h2>What we plan to build</h2>${three([['building', 'Every apartment', 'Pick a floor and a position, and see what is still available.'], ['tiles', 'Every finish', 'Show the floors and colours the developer really offers.'], ['share', 'The same home, later', 'Send the buyer the home they chose, to open again in the evening.']])}</div></section>
${cta('Selling a building soon?', 'We are looking for a first sales office to shape this with.')}`;

const productsP = head('Products', 'Software we make and run ourselves. We start with real estate, where a drawing has to sell a home that nobody can visit yet.') + `
<div class="band"><div class="in shelf">${products.map((x, i) => `<a class="bigcard rv" href="${L(x[0])}"><div><span class="tag">${x[4]}</span><h2>${x[1]}</h2><p>${['Upload a floor plan, walk through the finished home, choose the floors and follow the sun.', 'Tap an apartment, see its plan, and open it in 3D beside the buyer.'][i]}</p><span class="more">See ${x[1]} ${arrow}</span></div><img src="assets/img/${['hc/oak', 'tablet'][i]}.webp" alt="" width="1600" height="1000" loading="lazy"></a>`).join('')}</div></div>
<section class="band mist"><div class="in"><div class="top"><h2>Need a quick number?</h2><p>Our free tools do one small job each.</p></div>${toolCards()}</div></section>
${cta('Have a plan you would like to see in 3D?', 'Tell us about the building and who you are selling to.')}`;

const toolsP = head('Free tools', 'Each one does a single job, here in your browser. No account, and nothing you type leaves the page.') + `<div class="band"><div class="in">${toolCards()}</div></div>
${cta('Is there a small job you do by hand every week?', 'It might be our next tool. Tell us what it is.')}`;
const toolPage = (k, p, body, how, extra) => head(tools.find(t => t[0] == k)[1], p).replace('<h1>', '<span class="tag">Free tool</span><h1>') + `<section class="band mist"><div class="in">${body}</div></section>
<section class="band"><div class="in"><h2>How it works</h2>${three(how)}</div></section>${extra}<section class="band flush"><div class="in"><h2>Other tools</h2>${toolCards(k)}</div></section>`;
const roomP = toolPage('roomarea', 'Type in each room to get the total floor area in square metres and square feet.', `
 <div class="calc"><div><div class="seg" id="unit" role="group" aria-label="Units"><button data-u="m">Metres</button><button data-u="ft">Feet</button></div>
 <div class="rm cap" aria-hidden="true"><span>Room</span><span>Width</span><span>Length</span><span></span></div><div id="list"></div><button class="btn" id="add">Add a room</button></div>
 <div class="sum"><div><div id="shapes" aria-hidden="true"></div><p class="demo">Rooms drawn to the same scale, starting with our sample apartment.</p></div><div aria-live="polite"><div class="big" id="total"></div><p id="total2"></p></div></div></div>`,
 [['ruler', 'Measure wall to wall', 'Use the longest width and length of each room.'], ['tiles', 'Split odd shapes', 'Enter an L-shaped room as two rooms.'], ['ledger', 'Read both units', 'The total shows in square metres and square feet.']],
 `<section class="band flush"><div class="in split"><h2>See those rooms in 3D</h2><div><p class="big-p">HomeCanvas turns the same floor plan into a home you can walk through.</p><a class="more" href="${L('homecanvas')}">See HomeCanvas ${arrow}</a></div></div></section>`);
const field = (id, t, v, unit) => `<label>${t}<span class="unit-in"><input id="${id}" inputmode="decimal" value="${v}">${unit ? `<i>${unit}</i>` : ''}</span></label>`;
const floorP = toolPage('flooring', 'Enter the floor area and the size of a pack to see how many packs to order.', `
 <div class="calc" id="floorcalc"><div class="fields">${field('fa', 'Floor area', 42, 'm²')}${field('fp', 'One pack covers', 2.2, 'm²')}${field('fw', 'Extra for cuts and breakage', 10, '%')}${field('fc', 'Price of one pack, if you know it', '', '')}</div>
 <div class="sum"><div id="packs" aria-hidden="true"></div><div aria-live="polite"><div class="big" id="fr"></div><p class="res" id="fr2"></p></div></div></div>`,
 [['ruler', 'Start with the area', 'Use the room area calculator if you only have widths and lengths.'], ['tiles', 'Add some extra', 'Many fitters allow about 10%, and more for diagonal patterns. Ask yours.'], ['bag', 'Round up to full packs', 'Shops sell whole packs, so the answer is always rounded up.']], '');
const workP = toolPage('worktime', 'Pick one small job your team repeats. See how many hours it takes in a year.', `
 <div class="calc" id="workcalc"><div class="fields">${field('wm', 'Minutes each time', 12, 'min')}${field('wt', 'Times a week, per person', 15, '')}${field('wp', 'People who do it', 3, '')}${field('ww', 'Working weeks in a year', 46, '')}</div>
 <div class="sum"><div id="days" aria-hidden="true"></div><div aria-live="polite"><div class="big" id="wr"></div><p class="res" id="wr2"></p></div></div></div>`,
 [['clock', 'Time it once', 'Measure the job on a normal day, including the interruptions.'], ['person', 'Count everyone', 'Small jobs look small because each person sees only their share.'], ['seed', 'Start with the biggest', 'The job with the most hours is often the best one to hand over first.']],
 `<section class="band flush"><div class="in split"><h2>Want some of it back?</h2><div><p class="big-p">We build assistants and automations that take over jobs like this, with a person approving what matters.</p><a class="more" href="${L('services', 'automation')}">See follow-up and automation ${arrow}</a></div></div></section>`);

const servicesP = head('Services', 'Pick the closest match. We will tell you if something simpler would do.') +
 `<div class="band"><div class="in">${services.map(s => `<section class="svc" id="services-${s[0]}"><h2>${icon(ic[s[0]], 'lg')}${s[1]}</h2><div><p class="big-p">${s[2]}</p><ul>${s[4].map(x => `<li>${x}</li>`).join('')}</ul><p>Start with ${s[5][0].toLowerCase() + s[5].slice(1)}.</p></div></section>`).join('')}</div></div>${cta('Not sure which one you need?', 'Describe the problem and we will suggest a starting point.')}`;

const industriesP = head('Industries', 'Every project starts with how your day works, not with our software.') +
 `<div class="band"><div class="in">${industries.map(s => `<section class="svc" id="industries-${s[0]}"><h2>${icon(ic[s[0]], 'lg')}${s[1]}</h2><div><p class="big-p">${s[4]}</p><ul>${s[3].map(x => `<li>${x}</li>`).join('')}</ul><p class="links">${s[5].map(x => `<a href="${L('services', x[0])}">${x[1]}</a>`).join('')}</p></div></section>`).join('')}</div></div>${cta('Your industry is not here?', 'The first conversation is the same. Tell us what a normal week looks like.')}`;

const usecases = head('Use cases', 'Six jobs we can build for. These show how the work would flow. They are examples, not client results.') +
 `<section class="band"><div class="in"><div class="chips" role="group" aria-label="Filter by industry"><button aria-pressed="true" data-k="">All</button>${industries.map(i => `<button aria-pressed="false" data-k="${i[0]}">${i[1]}</button>`).join('')}</div>${cases.map(flow).join('')}</div></section>${cta('See your own job in here?', 'Tell us where yours is different.')}`;

const brand = head('Design system', `One set of rules for ${name}, so every product, page and post looks like family.`) + `
<div class="band"><div class="in">
<section class="svc"><h2>The tree</h2><div><p class="big-p">One tree under an open sky. It shows how we work: start small, grow from there.</p><p>Use it once on a page, and leave space around it.</p></div></section>
<section class="svc"><h2>Mark</h2><div class="marks"><div class="m3"><svg><use href="#mark"/></svg><b>${name}</b></div><div class="m2"><svg><use href="#mark"/></svg><b>${name}</b></div></div></section>
<section class="svc"><h2>Colours</h2><div class="cols">${[['Sky', '#CFE6F3', '#14332A', 'Openings and quiet panels'], ['White', '#FFFFFF', '#14332A', 'Most of every page'], ['Leaf', '#3C8A57', '#fff', 'The mark and small accents'], ['Forest', '#14332A', '#fff', 'Text and buttons']].map(c => `<div style="background:${c[1]};color:${c[2]}"><b>${c[0]}</b><span>${c[1]}</span><span>${c[3]}</span></div>`).join('')}</div></section>
<section class="svc"><h2>Type</h2><div><p class="ty">Host Grotesk</p><p>One typeface. Regular for headlines and reading, medium for names and buttons.</p></div></section>
<section class="svc"><h2>Icons</h2><div><p class="big-p">Thin round lines and one solid dot in leaf green.</p><div class="icons">${names.map(k => icon(k, 'lg')).join('')}</div></div></section>
<section class="svc"><h2>Client logos</h2><div><p class="big-p">Black and white, in one quiet moving row.</p></div></section>
<section class="svc"><h2>Product names</h2><div><p class="lock"><svg><use href="#mark"/></svg><b>HomeCanvas</b><span>by ${name}</span></p><p>Each product has its own plain name and says who made it. These are working names.</p></div></section></div></div>`;

const contact = head('Contact', 'Tell us the job you want done. You do not need a specification.') + `
<div class="band"><div class="in"><div class="ways">${[['mail', 'Email', email, email && 'mailto:' + email, 'Address coming soon'], ['linkedin', 'LinkedIn', name, linkedin, 'Page coming soon'], ['pin', place.city, place.region, '', '']].map(x => `<${x[3] ? `a href="${x[3]}"` : 'div'} class="way">${icon(x[0], 'lg')}<h2>${x[1]}</h2><p>${x[3] || !x[4] ? x[2] : x[4]}</p></${x[3] ? 'a' : 'div'}>`).join('')}</div>
${email ? `<section class="svc"><h2>Write to us</h2><div><form id="brief" data-to="${email}"><label>Your name<input name="who" required autocomplete="name"></label><label>Company<input name="firm" autocomplete="organization"></label><label>The job<textarea name="job" rows="5" required></textarea></label><button class="btn a">Write the email</button></form></div></section>
` : ''}<section class="svc"><h2>Useful to include</h2><div><ul><li>What someone does today, and how often</li><li>Where it is slow, costly or easy to get wrong</li><li>Which systems it touches</li><li>When it needs to work</li></ul><p><a href="${L('brochure')}">Read the company brochure</a> first, if you like.</p></div></section>
<section class="svc"><h2>Common questions</h2>${faq(questions)}</section></div></div>`;

const about = head('About', 'We make AI products, and use the same skills to help other companies.') + `
<div class="band"><div class="in"><section class="svc"><h2>Who we are</h2><div><p class="big-p">${name} is a software company in ${place.city}, India. We work with businesses there and abroad.</p></div></section>
<section class="svc"><h2>How we think</h2><div class="rows">${[['seed', 'Start with one job', 'A small piece that works says more than a long plan.'], ['person', 'Keep a person in charge', 'Software prepares the work. People approve what matters.'], ['chat', 'Say it plainly', 'If you need a dictionary to buy it, we wrote it badly.']].map(x => `<div><h3>${icon(x[0])}${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div></section>
<section class="svc"><h2>What we make</h2><div><p class="big-p">Products first, starting with HomeCanvas for people who buy and sell homes. Then assistants, automations, websites and apps for the companies we work with.</p><p class="links"><a href="${L('products')}">Products</a><a href="${L('services')}">Services</a><a href="${L('brochure')}">Company brochure</a></p></div></section></div></div>${trusted}${cta('Tell us what slows you down', 'We will say what we would try first.')}`;

const brochure = head('Company brochure', 'Everything we offer on a few pages. Show it in a meeting, or save it as a PDF.') + `
<div class="band sheet"><div class="in"><p class="noprint"><button class="btn a" id="print">Save as PDF or print</button></p>
<section class="svc"><h2>In one sentence</h2><div><p class="big-p">${name} builds AI products, assistants and 3D tools that take routine work off a growing team.</p></div></section>
<section class="svc"><h2>Products</h2><div class="rows">${[['HomeCanvas', 'Early version. Turns a floor plan into a 3D home with sunlight, finishes and furniture. For developers, agents and home buyers.'], ['Sales tablet', 'Planned. The same homes in the sales office, on a tablet.']].map(x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></section>
<section class="svc"><h2>Free tools</h2><div class="rows">${tools.map(x => `<div><h3>${x[1]}</h3><p>${x[2]}.</p></div>`).join('')}</div></section>
<section class="svc"><h2>Services</h2><div class="offer">${services.map(s => `<div><h3>${icon(ic[s[0]])}${s[1]}</h3><p>${s[2]}</p><dl><dt>Good for you if</dt><dd>${s[3]}</dd><dt>Where we start</dt><dd>${s[5]}</dd></dl></div>`).join('')}</div></section>
<section class="svc"><h2>Industries</h2><div class="rows">${industries.map(i => `<div><h3>${i[1]}</h3><p>${i[4]}</p></div>`).join('')}</div></section>
<section class="svc"><h2>Clients</h2><div><p class="big-p">${clients.map(c => c[0]).join(', ')}</p></div></section>
<section class="svc"><h2>How we work</h2><div class="rows">${steps.map(x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></section>
<section class="svc"><h2>Contact</h2><div><p class="big-p">${name}, ${place.city}, ${place.region}</p>${email ? `<p>${email}</p>` : ''}</div></section></div></div>`;

return { nav, arrow, list: [
 ['home', '', 'AI assistants, follow-up automation, 3D property tools, websites and apps for growing businesses.', home],
 ['products', 'Products', 'Software we make ourselves, starting with HomeCanvas for homes that are not built yet.', productsP],
 ['homecanvas', 'HomeCanvas', 'Turn a floor plan into a 3D home. Follow the sunlight, try floors and wall colours, and walk through the rooms.', homecanvasP],
 ['salestablet', 'Sales tablet', 'A planned tablet app for sales offices: tap an apartment, see its plan, open it in 3D.', tabletP],
 ['tools', 'Free tools', 'Free calculators for room area, flooring packs and the hours a repeated job takes in a year.', toolsP],
 ['roomarea', 'Room area calculator', 'Free calculator: total floor area in square metres and square feet, room by room.', roomP],
 ['flooring', 'Flooring calculator', 'Free calculator: how many packs of flooring to order, with extra for cuts.', floorP],
 ['worktime', 'Repeat work calculator', 'Free calculator: how many hours a small repeated job takes in a year.', workP],
 ['services', 'Services', 'AI assistants, follow-up automation, 3D property experiences, websites and apps, application support and digital marketing.', servicesP],
 ['industries', 'Industries', 'Software and AI services for real estate, property management, home services, accounting and online retail.', industriesP],
 ['usecases', 'Use cases', 'Step-by-step examples of AI at work, with a person approving the step that matters.', usecases],
 ['about', 'About', `${name} is a software company in ${place.city}, India, making AI products and tools.`, about],
 ['brochure', 'Company brochure', 'Products, services, industries and how we work, on a few printable pages.', brochure],
 ['brand', 'Design system', 'The tree, mark, colours, type and naming rules.', brand],
 ['contact', 'Contact', 'Tell us the job you want done.', contact]] };
};
