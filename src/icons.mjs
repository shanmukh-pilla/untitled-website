// One icon family: thin round lines on a 24 grid, and one solid dot, like the dot a muggu is drawn around.
const set = {
 chat: ['M4 5h16v11.500h-9L6.500 20v-3.500H4z', 12, 10.8], loop: ['M5 9.500a7.500 7.500 0 0 1 13.200-2.600M18.500 3v4.200h-4.200M19 14.500a7.500 7.500 0 0 1-13.200 2.600M5.500 21v-4.200h4.200', 12, 12],
 cube: ['M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', 12, 7.6], window: ['M3.500 5h17v14.500h-17zM3.500 9.500h17M7.500 13.500h5M7.500 16.200h3', 16.5, 14.8],
 care: ['M12 20.500S4 15.500 4 9.700A4.100 4.100 0 0 1 12 8a4.100 4.100 0 0 1 8 1.700c0 5.800-8 10.800-8 10.800z', 12, 12.6], growth: ['M4 20h16M5 15.500l4.500-5 3.500 3 4.500-6', 18.7, 5.8],
 building: ['M5 20.500V4h9v16.500M14 10h5v10.500M3 20.500h18M8 8h3M8 11.500h3', 9.5, 15.6], key: ['M12.500 8a4.500 4.500 0 1 1-9 0 4.500 4.500 0 0 1 9 0zM11.200 11.200L20 20M16.300 16.300l2.700-2.700', 8, 8],
 home: ['M3.500 11.500L12 4l8.500 7.500M6 9.500v11h12v-11', 12, 14.6], ledger: ['M6 3.500h12v17H6zM9 8h6M9 11.500h6', 9.8, 15.8], bag: ['M5 8h14l1 12.500H4zM9 8V6.500a3 3 0 0 1 6 0V8', 12, 14],
 tablet: ['M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 15h14M12 3v5M12 11.500V15', 12, 18], ruler: ['M3.500 16L16 3.500l4.500 4.500L8 20.500zM7 12.500l2 2M10 9.500l2 2M13 6.500l2 2', 18.6, 18.6],
 upload: ['M12 14V4M8 8l4-4 4 4M4 14.500v6h16v-6', 12, 17.3], sun: ['M16.500 12a4.500 4.500 0 1 1-9 0 4.500 4.500 0 0 1 9 0zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400', 12, 12],
 sofa: ['M5 11V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2M3 13a2 2 0 0 1 4 0v2.500h10V13a2 2 0 0 1 4 0v6H3z', 12, 12], door: ['M6 20.500V3.500h12v17M3 20.500h18', 14.8, 12.5], lock: ['M5 10.500h14v10H5zM8 10.500V8a4 4 0 0 1 8 0v2.500', 12, 15.5],
 talk: ['M4 5h16v11.500h-9L6.500 20v-3.500H4z', 12, 10.8], person: ['M4.500 20.500c.6-4.200 3.500-6.500 7.500-6.500s6.900 2.300 7.500 6.500M15.800 8a3.800 3.800 0 1 1-7.600 0 3.800 3.800 0 0 1 7.600 0z', 12, 17.8], seed: ['M12 20.500V11M12 13c-4.500 0-7-2.300-7-6.500 4.500 0 7 2.300 7 6.500zM12 11c0-3.800 2.300-6 6.500-6 0 3.800-2.300 6-6.500 6z', 17, 17.5],
 mail: ['M3.500 5.500h17v13.500h-17zM3.500 7.500l8.500 6 8.500-6', 12, 16.6], linkedin: ['M6 3.500h12A2.500 2.500 0 0 1 20.500 6v12a2.500 2.500 0 0 1-2.500 2.500H6A2.500 2.500 0 0 1 3.500 18V6A2.500 2.500 0 0 1 6 3.500zM7.800 11v6M11.500 17v-6M11.500 13.600a2.500 2.500 0 0 1 5 0V17', 7.8, 7.8], pin: ['M12 21.500s7-6.300 7-11.700a7 7 0 0 0-14 0c0 5.400 7 11.700 7 11.700z', 12, 9.800], page: ['M6 3.500h8.500L18 7v13.500H6zM9 11h6M9 14h6', 9.8, 7.4] };
export const icon = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${set[k][0]}"/><circle cx="${set[k][1]}" cy="${set[k][2]}" r="1.500"/></svg>`;
export const names = Object.keys(set).filter(k => k != 'talk');

// A muggu: the line drawing made on doorsteps in Andhra every morning, one line looped around a grid of dots.
// w and h count the dots. The pattern is symmetrical and the same every time for the same seed.
export const muggu = (w, h, seed = 3, c = '') => {
  const D = [[1, 0], [0, 1], [-1, 0], [0, -1]], U = 20, hash = (a, b, k) => { const x = Math.sin(a * 12.9898 + b * 78.233 + k * 37.7 + seed * 4.1) * 43758.5; return x - Math.floor(x) };
  const open = (x, y, k) => { const X = x + D[k][0], Y = y + D[k][1]; if (X < 0 || Y < 0 || X >= w || Y >= h) return false; let mx = x + X, my = y + Y; const fx = Math.min(mx, 2 * (w - 1) - mx), fy = Math.min(my, 2 * (h - 1) - my); return hash(fx, fy, k % 2 && w != h ? 1 : 0) > .3 };
  let d = '', dots = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const cx = (x + .5) * U, cy = (y + .5) * U; dots += `<circle cx="${cx}" cy="${cy}" r="1.500"/>`;
    for (let k = 0; k < 4; k++) { const a = D[k], b = D[(k + 1) % 4], oa = open(x, y, k), ob = open(x, y, (k + 1) % 4), ra = oa ? 10 : 7, rb = ob ? 10 : 7, q = Math.SQRT1_2, ta = oa ? [(b[0] - a[0]) * q, (b[1] - a[1]) * q] : b, tb = ob ? [(b[0] - a[0]) * q, (b[1] - a[1]) * q] : [-a[0], -a[1]], n = v => +v.toFixed(2), P = [cx + a[0] * ra, cy + a[1] * ra], Q = [cx + b[0] * rb, cy + b[1] * rb], l = Math.hypot(P[0] - Q[0], P[1] - Q[1]) * .4;
      d += `M${n(P[0])} ${n(P[1])}C${n(P[0] + ta[0] * l)} ${n(P[1] + ta[1] * l)} ${n(Q[0] - tb[0] * l)} ${n(Q[1] - tb[1] * l)} ${n(Q[0])} ${n(Q[1])}` } }
  return `<svg class="muggu ${c}" viewBox="0 0 ${w * U} ${h * U}" aria-hidden="true"><path d="${d}" pathLength="1"/>${dots}</svg>` };
