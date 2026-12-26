// The guided presentation of each page. tools/tour.py records the voice: src/assets/tour/<page>-<n>.mp3. Record again after changing a text.
// step: [part of the page, title, spoken text]. In the text, {x} highlights x at that word and {!x} presses it, as a presenter would.
export const next = { home: 'products', products: 'homecanvas', homecanvas: 'salestablet', salestablet: 'tools', tools: 'services', roomarea: 'flooring', flooring: 'worktime', worktime: 'services', services: 'industries', industries: 'usecases', usecases: 'about', about: 'contact', brochure: 'contact', brand: 'contact' };
const li = (s, n) => `${s}:nth-child(${n})`;
export const welcome = 'Welcome to Untitled.';
export const tour = {
 home: [
  ['#hero', 'Introduction', 'We develop AI products, solutions and tools that work with the systems your teams already use, and keep your people in control. Let me take you through the page.'],
  ['.trust', 'Our clients', 'This is a selection of our clients, across construction, technology, training and events.'],
  ['.promise', 'Where we focus', `Our work brings three capabilities together. {${li('.caps>*', 1)}}Conversational AI understands each request and responds to it. {${li('.caps>*', 2)}}Process automation keeps your systems up to date. {${li('.caps>*', 3)}}And spatial computing turns a floor plan into a home that people can explore.`],
  ['#home-products', 'Our products', `{${li('.pcard', 1)}}HomeCanvas transforms a floor plan into an interactive 3D home, and an early version is available today. {${li('.pcard', 2)}}Sales tablet, our next product, will present an entire development on one screen. {.agents}And our AI agents receive calls, emails, quotes and forms, and prepare the work for your approval.`],
  ['#home-tools', 'Planning tools', 'We also offer free planning tools. You can calculate room areas, flooring quantities, and the time a recurring task takes each year. No registration is required.'],
  ['.govern', 'Governance and control', `Control is part of the design. {${li('.govern li', 1)}}Our solutions connect to the systems you already have. {${li('.govern li', 2)}}Your team approves every decision that carries risk. {${li('.govern li', 3)}}And ownership is agreed in the contract before work begins.`],
  ['#home-solutions', 'Solutions', 'Our six solutions improve how a business communicates, operates and grows, from AI agents and workflow automation to software engineering and growth marketing.'],
  ['.steps', 'How we work', `Every engagement follows four stages. {${li('.steps li', 1)}}We study your processes, {${li('.steps li', 2)}}design the system, {${li('.steps li', 3)}}develop and test it with your team, {${li('.steps li', 4)}}and continue to improve it once it is in daily use.`],
  ['.cta', 'Next step', 'To see where AI fits in your business, you can book a consultation at any time. Next, let us look at our products.']],
 products: [
  ['.phead', 'Products', 'These are the products we design, develop and own.'],
  [li('.bigcard', 1), 'HomeCanvas', 'HomeCanvas turns a two-dimensional floor plan into an interactive 3D home. You can select the finishes, arrange the furniture and see how daylight moves through each room.'],
  [li('.bigcard', 2), 'Sales tablet', 'Sales tablet is planned for residential developers. It will show every apartment in a building, with its floor plan, finishes and availability.'],
  ['.mist', 'Planning tools', 'Alongside our products, three free calculators support measurement, purchasing and planning.'],
  ['.cta', 'Next step', 'If you are preparing a new development, share your plans with us and we will advise on the most suitable product. Let us take a closer look at HomeCanvas.']],
 homecanvas: [
  ['.first', 'HomeCanvas', 'This is HomeCanvas. It begins with a simple floor plan, {!.first .seg button:nth-child(2)}raises it into a 3D model, {!.first .seg button:nth-child(4)}and then lets you walk through the home as if it were already built.'],
  ['#homecanvas-how', 'Three steps', `There are three steps. {${li('#homecanvas-how .three>div', 1)}}Import the floor plan. {${li('#homecanvas-how .three>div', 2)}}Confirm the dimensions. {${li('#homecanvas-how .three>div', 3)}}HomeCanvas then generates the walls, doors and windows in 3D.`],
  ['#homecanvas-features', 'Core capabilities', 'From there, you can change wall colours and flooring, place furniture at true scale, adjust the light, and even describe a change in your own words. The finished design can be saved and shared.'],
  ['#homecanvas-sunlight', 'Daylight', 'Daylight simulation shows how the sun reaches every room. {!#homecanvas-sunlight .seg button:nth-child(1)}In the morning, {!#homecanvas-sunlight .seg button:nth-child(2)}at midday, {!#homecanvas-sunlight .seg button:nth-child(3)}and in the late afternoon.'],
  ['#homecanvas-finishes', 'Finishes', 'You can also stand inside the room and compare materials. {!#homecanvas-finishes [data-set=floor] button:nth-child(3)}Here is walnut flooring, {!#homecanvas-finishes [data-set=wall] button:nth-child(3)}with mint walls, {!#homecanvas-finishes [data-set=floor] button:nth-child(4)}and now marble.'],
  ['#homecanvas-walk', 'Walkthrough', 'The walkthrough moves through the home at eye level. Doors open as you approach, and a small map shows where you are.'],
  ['#homecanvas-try', 'Live demo', 'This is a live 3D model of a sample apartment. {!#view [data-v=model]}You can rotate it, change the materials and move the sun. {!#view [data-v=inside]}You can also step inside and look around. Please try it whenever you are ready.'],
  ['#homecanvas-questions', 'Your data', 'Your floor plan is processed in your own browser, and no account is required.'],
  ['.cta', 'Next step', 'HomeCanvas is open to everyone as an early version. Launch it with your own plan, or begin with the sample project. Next, our Sales tablet.']],
 salestablet: [
  ['.first', 'Sales tablet', 'Sales tablet is our next product, a digital sales suite for residential developments. What you see here is an interactive concept.'],
  ['.slate', 'Interactive concept', 'Begin with the building, {!.slate>.live .seg button:nth-child(2)}select a level, {!.slate>.live .seg button:nth-child(3)}choose an apartment and see whether it is available, {!.slate>.live .seg button:nth-child(4)}and then step inside to present the finishes to the buyer.'],
  ['#salestablet-features', 'Planned capabilities', `It is planned with three capabilities. {${li('#salestablet-features .three>div', 1)}}Unit availability by level and orientation. {${li('#salestablet-features .three>div', 2)}}Finishes from the developer’s own specification. {${li('#salestablet-features .three>div', 3)}}And a follow-up the buyer can review after the meeting.`],
  ['.cta', 'Early access', 'If you would like to be considered for the first release, request early access. Next, our planning tools.']],
 tools: [
  ['.phead', 'Planning tools', 'These are our free planning tools. They work in the browser, and your data never leaves your device.'],
  ['.cards', 'Three calculators', `{${li('.cards .card', 1)}}The Room Area Calculator gives you the total floor area of a property. {${li('.cards .card', 2)}}The Flooring Calculator estimates the packs, the wastage and the cost. {${li('.cards .card', 3)}}And the Task Time Calculator shows how many hours a recurring task requires each year.`],
  ['.cta', 'Next step', 'If your team repeats a different calculation, suggest it and we will consider it for a future release. Next, our solutions.']],
 services: [
  ['.phead', 'Solutions', 'We offer six solutions. Each one starts with a real business process and ends with your team in control.'],
  ['#services-assistants', 'AI agents', 'AI agents answer calls, chats and emails at any hour. They record the details, and your team confirms the result.'],
  ['#services-automation', 'Workflow automation', 'Workflow automation completes the routine steps between your systems, such as following up on a quotation once your team has approved the message.'],
  ['#services-property3d', '3D property visualisation', '3D property visualisation presents a home before it is built, so buyers can explore it and decide with confidence.'],
  ['#services-apps', 'Software engineering', 'Software engineering covers web, mobile and desktop applications, designed around the way you operate.'],
  ['#services-support', 'Application management', 'Application management keeps your existing software monitored, updated and reliable.'],
  ['#services-marketing', 'Growth marketing', 'And growth marketing brings qualified enquiries, with results reported by channel.'],
  ['.cta', 'Next step', 'To discuss your requirements, book a consultation. Next, let us see how this applies to each industry.']],
 industries: [
  ['.phead', 'Industries', 'Every industry has its own challenges. These are the five we focus on.'],
  ['#industries-realestate', 'Real estate', 'In real estate development, interactive 3D models help buyers understand a home before construction.'],
  ['#industries-property', 'Property management', 'In property management, tenant requests from every channel are collected in one place and prepared for the contractor.'],
  ['#industries-home', 'Field services', 'In field services, a voice agent answers while your crews are on site, and proposes an appointment.'],
  ['#industries-firms', 'Accounting and advisory', 'In accounting and advisory, missing documents are identified and requested from the client automatically.'],
  ['#industries-retail', 'E-commerce and retail', 'And in retail, a support agent answers questions about orders and processes returns within your policy.'],
  ['.cta', 'Next step', 'If you work in another industry, the same principles often apply. Next, some practical examples.']],
 usecases: [
  ['.phead', 'Use cases', 'Use cases show how our solutions operate in practice. They are examples, not client results.'],
  ['.case', 'How to read them', 'Each workflow begins with a request. The automated steps follow, and the points where a person approves are clearly marked.'],
  ['.chips', 'Filter by industry', 'You can also view the examples for one industry. {!.chips [data-k=home]}Here is field services, with calls answered after hours and quotations followed up. {!.chips [data-k=""]}And here is the complete list again.'],
  ['.cta', 'Next step', 'Describe one of your own processes, and we will outline a workflow for it. Next, a little about the company.']],
 about: [
  ['.phead', 'About Untitled', 'Untitled is an AI-native product company, working from Visakhapatnam on the east coast of India.'],
  ['.promise', 'AI in everything we build', `AI is where our work begins. {${li('.caps>*', 1)}}It interprets floor plans in our products, {${li('.caps>*', 2)}}responds to enquiries in our solutions, {${li('.caps>*', 3)}}and supports our own engineering.`],
  ['.rows', 'Our principles', 'We work by three principles. Outcomes come before technology. Your team retains authority over important decisions. And scope and cost are documented before development begins.'],
  ['.flush', 'Our ambition', 'Our ambition is to give every business, of any size, the capability that only the largest organisations have today.'],
  ['.cta', 'Next step', 'We welcome conversations about projects and partnerships. Finally, let me show you how to reach us.']],
 contact: [
  ['.phead', 'Book a consultation', 'To prepare for a consultation, consider your objective, your current process, the systems you use, and your timeline. {.desk}You can reach us through the contact details shown here.'],
  ['.faq', 'Common questions', 'You will also find answers to common questions here. {!.faq details:nth-child(2) summary}For example, the software works only within the limits you define, and important steps can require your approval.'],
  ['.phead', 'Thank you', 'That completes the presentation. Thank you for your time. We look forward to hearing about your business.']],
 roomarea: [['.toolview', 'Room Area Calculator', 'Enter the width and length of each room. The calculator draws the rooms to scale and gives you the total area in metric and imperial units.'], ['#roomarea-how', 'Method', 'Measure from wall to wall, and enter an L-shaped room as two rectangles.']],
 flooring: [['.toolview', 'Flooring Calculator', 'Enter the floor area and the coverage of each pack. The calculator adds the wastage and gives you the number of packs to order.'], ['#flooring-how', 'Method', 'An allowance of about ten percent is common for straight layouts. Please confirm the figure with your installer.']],
 worktime: [['.toolview', 'Task Time Calculator', 'Enter how long a task takes, how often it is repeated, and how many people perform it. The result is the time it requires each year.'], ['#worktime-how', 'Method', 'The tasks that require the most hours are often the best candidates for automation.']],
 brochure: [['.phead', 'Company profile', 'This page is our company profile. It brings together our products, solutions, industries and way of working, and you can print it or save it as a PDF.']],
 brand: [
  ['.phead', 'Design system', 'This is our design system, the visual standard for everything we publish.'],
  ['#brand-logo', 'The logo', 'The logo is formed by two leaves that rise from a common base and create the letter U. The taller leaf represents the client’s business, and the second represents our technology.'],
  ['#brand-gradient', 'Gradient and outline', 'The gradient runs from blue to green. The outline version is reserved for animation, video and product interfaces.'],
  ['#brand-files', 'Logo files', 'Every version of the logo can be downloaded here.']] };
// the words without the marks, and each mark with its place in the text (0 to 1)
export const read = t => { let out = '', marks = []; t.split(/(\{[^}]*\})/).forEach(p => { if (p[0] == '{') marks.push([out.length, p.slice(1, -1)]); else out += p }); return [out, marks.map(m => [+(m[0] / out.length).toFixed(3), m[1]])] };
