import { makeCar } from './_base.js';
export default makeCar({ id: 'evora', name: 'LOTUS EVORA GT', hookT: 'Toyota-V6<br><span style="color:var(--y)">im Lotus</span>', accent: '#ffd23a',
  L: 4.394, W: 1.848, H: 1.229, WB: 2.575, fo: 0.93, tf: [245, 35, 19], tr: [295, 30, 20], layout: 'mid',
  cowlY: 0.86, hoodY: 0.70, noseY: 0.44, tailTopY: 0.98, body: { fenderF: 0.06, fenderR: 0.06, hoodDip: 0.03, nTop: 4.0, noseW: 0.78 },
  colors: { paint: '#c4c8cc', metal: 0.6, caliper: '#e1b000', rim: 'black', spring: '#e1b000' },
  head: 'slim', headW: 0.40, grille: 'wide', grilleW: 0.85, grilleH: 0.16, tail: 'round', tailW: 0.30, tailH: 0.12, tailZ: 0.62,
  tips: [[0.36, 0.10, 0.05], [0.36, -0.10, 0.05]],
  engine: { type: 'V', bank: 60, cyl: 6, supercharger: true, scColor: '#1a1a1c', y: 0.36 }, trans: { len: 0.38 }, drive: 'RWD', shifter: { x: -0.10, y: 0.50 },
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '3.5 V6', l: ['<b>416 hp</b> (≈ 422 PS)', 'Basis von <b>Toyota</b>'] },
    { part: 'charger', n: '02 · KOMPRESSOR', h: 'Aufgeladen', l: ['Mechanischer <b>Kompressor</b>'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '6-Gang', l: ['<b>Handschaltung</b>'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Mittelmotor', l: ['Hinterradantrieb'] },
  ],
  stats: [{ to: 422, unit: 'PS', lab: '416 hp' }, { to: 430, unit: 'Nm', lab: '317 lb-ft' }, { to: 303, unit: 'km/h', lab: '188 mph' }, { to: 3.8, dec: 1, unit: 's', lab: '0–60 mph' }],
  music: '"sound":{"cyl":6,"idle":900,"max":7000,"lump":0.10,"bright":1.2}, "seed":116, "key":1, "prog":2, "bpm":122' });
