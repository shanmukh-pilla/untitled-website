// Drawings used on more than one page.
// The logo: two leaves from one base, on a 96 by 96 grid. Every curve is a quarter circle with radius 40; the channel between them is 8.
export const LOGO = 'M44 94C20 94 4 78 4 54V4C28 4 44 20 44 44ZM52 94V64C52 40 68 24 92 24V54C92 78 76 94 52 94Z';
export const VIEW = '3 3 90 92';
export const sketch = `<svg class="sketch" viewBox="-44 -14 184 126" role="img" aria-label="Construction drawing of the logo: two leaves, each 40 units wide, with a channel of 8 units between them">
<g class="guide"><path d="M-14 4H110M-14 24H110M-14 94H110M4-8V106M44-8V106M52-8V106M92-8V106"/><circle cx="44" cy="54" r="40"/><circle cx="4" cy="44" r="40"/><circle cx="52" cy="54" r="40"/><circle cx="92" cy="64" r="40"/></g><path class="solid" d="${LOGO}"/><path class="line" d="${LOGO}"/>
<g class="gap"><path d="M44 4H52V94H44Z"/></g><g class="dim"><path d="M116 4V94M114 4h4M114 94h4M-20 4V24M-22 4h4M-22 24h4M4 102H44M4 100v4M44 100v4M52 102H92M52 100v4M92 100v4"/><text x="120" y="51">90</text><text x="-31" y="16">20</text><text x="21" y="109">40</text><text x="69" y="109">40</text><text x="46.500" y="109">8</text></g></svg>`;
// HomeCanvas: a home in one open line, and the line turns in to make the door. One colour, no box around it.
export const homeMark = '<svg class="pmark" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 27H6.500V13.500L16 5l9.500 8.500V27H19v-9.500h-6"/></svg>';
// Visakhapatnam in thin lines: Kailasagiri and its ropeway, the beach, the submarine museum, the tree, the port, and Dolphin's Nose with its lighthouse
const cabin = (x, y) => `<path d="M${x} ${y}v12M${x - 11} ${y + 12}h22v15h-22zM${x - 11} ${y + 19}h22"/>`;
const palm = (x, y, h, l) => `<path d="M${x} ${y}q${l * 5}-${h * .5} ${l * 12}-${h}"/><path d="M${x + l * 12} ${y - h}q-15-9-25 4M${x + l * 12} ${y - h}q-8-17-22-14M${x + l * 12} ${y - h}q4-17 18-15M${x + l * 12} ${y - h}q15-8 25 5M${x + l * 12} ${y - h}q-2 9-9 14M${x + l * 12} ${y - h}q5 8 11 12"/>`;
const crane = (x, y) => `<path d="M${x} ${y}V${y - 92}M${x + 34} ${y}V${y - 92}M${x} ${y - 46}H${x + 34}M${x} ${y - 46}L${x + 34} ${y - 92}M${x - 62} ${y - 92}H${x + 62}M${x + 12} ${y - 92}V${y - 122}L${x - 62} ${y - 92}M${x + 12} ${y - 122}L${x + 62} ${y - 92}M${x - 40} ${y - 92}V${y - 60}M${x - 47} ${y - 60}h14v9h-14z"/>`;
const leafy = [[0, -150, 40], [-42, -128, 32], [42, -126, 33], [-24, -170, 28], [26, -172, 29]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('');
export const vizag = `<svg class="vizag" viewBox="96 96 1320 300" aria-hidden="true"><g pathLength="1">
<path d="M0 262C60 214 108 176 168 158c40-12 76 10 116 34 48 30 88 72 158 118"/><path d="M0 306c70-34 128-56 190-52 70 6 120 40 178 62"/><path d="M52 244c20-8 34-10 52-8M196 196c16 2 28 8 40 18M120 214c14-6 30-6 44-2M250 262c18 4 30 10 44 20"/>
<path d="M150 160v-20h36v18M144 140h48l-10-13h-28z"/><path d="M176 134Q330 206 508 296"/>${cabin(282, 184)}${cabin(396, 239)}<path d="M508 330v-34M500 330h16M500 296h16"/>
${palm(560, 332, 62, 1)}${palm(604, 334, 46, -1)}
<path d="M650 318c2-15 16-22 38-22h176c26 0 42 10 50 22-10 9-26 13-50 13H688c-22 0-36-4-38-13z"/><path d="M744 296v-26q0-5 6-5h38q8 0 9 7l3 24M758 265v-22M768 265v-30M768 240h9M914 318l18-15v28zM690 331v10M756 331v10M826 331v10M884 331v10M678 312h196"/>
<g transform="translate(1022 334)"><path d="M-104 8C-60-10-30-13 0-13s64 5 110 21"/><path d="M-5-12V-108M5-12V-108M-5-76L-27-100M-1-83L-21-105M5-88L28-114M2-96L22-119"/><path d="M0-206a70 66 0 0 1 58 34 44 44 0 0 1 14 62 42 42 0 0 1-44 24 48 48 0 0 1-56 0 42 42 0 0 1-44-24 44 44 0 0 1 14-62 70 66 0 0 1 58-34z"/><path d="M-40-158q14-16 34-10M10-178q18-2 28 12M-52-118q10 12 24 8M26-104q16 2 24-10M-12-138q12-8 24 0"/></g>
${crane(1160, 338)}<path d="M1128 338h112l-12 24h-86zM1146 338v-13h18v13M1166 338v-13h18v13M1186 338v-22h26v22"/>
<path d="M1252 352c8-60 34-104 78-122 34-13 70-12 110-15"/><path d="M1276 346c10-34 26-62 52-80M1320 350c4-26 16-50 36-66M1380 352c2-24 10-44 24-60"/><path d="M1352 226l5-58h20l5 57M1353 168h28v-7h-28zM1357 161v-16h20v16M1354 145h26l-13-12zM1355 198h24M1353 212h28"/><path d="M1352 152l-46-12M1352 156l-46 6M1382 152l46-12M1382 156l46 6"/>
<path d="M448 366h52l-8 14h-38zM474 366v-38M474 330l22 30h-22"/>
<path d="M0 352q22-8 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0 44 0M640 356q22-8 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0 44 0 44 0 44 0M1244 366q20-7 40 0t40 0 40 0 40 0 40 0M60 380q22-8 44 0t44 0 44 0M560 384q22-8 44 0t44 0 44 0 44 0 44 0M980 388q22-8 44 0t44 0 44 0 44 0 44 0"/></g></svg>`;
