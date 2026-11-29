import { makeCar } from './_base.js';
export default makeCar({ id: 'sl63', name: 'MERCEDES-AMG SL 63', hookT: 'Offen<br><span style="color:var(--y)">585 PS</span>', accent: '#6fa8ff',
  L: 4.705, W: 1.915, H: 1.359, WB: 2.700, fo: 0.90, tf: [265, 40, 20], tr: [295, 35, 20], layout: 'front',
  hoodLen: 1.20, cowlY: 0.95, hoodY: 0.84, noseY: 0.54, tailTopY: 1.00, roofLen: 0.70, backLen: 0.75, roofColor: 'black',
  body: { fenderF: 0.04, fenderR: 0.06, nTop: 3.8, noseW: 0.82 },
  colors: { paint: '#24408e', metal: 0.55, caliper: '#d0141b', rim: 'dark', spring: '#d0141b' },
  head: 'slim', headW: 0.42, headH: 0.12, grille: 'oval', grilleW: 0.70, grilleH: 0.30, tail: 'slim', tailW: 0.42, tailH: 0.10,
  tips: [[0.32, 0.52, 0.045], [0.32, 0.40, 0.045], [0.32, -0.52, 0.045], [0.32, -0.40, 0.045]],
  engine: { type: 'V', bank: 90, cyl: 8, turbos: 2, hotV: true }, drive: 'AWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '4.0 V8', l: ['<b>585 PS</b> · <b>800 Nm</b>', 'Biturbo'] },
    { part: 'turbo', n: '02 · TURBOS', h: 'Heißes V', l: ['2 Twin-Scroll-Turbos', 'sitzen <b>im V</b>'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '9-Gang', l: ['<b>AMG SPEEDSHIFT MCT</b>'] },
    { part: 'drive', n: '04 · ANTRIEB', h: '4MATIC+', l: ['<b>Allrad</b> im Roadster'] },
  ],
  stats: [{ to: 585, unit: 'PS', lab: 'Leistung' }, { to: 800, unit: 'Nm', lab: 'Drehmoment' }, { to: 315, unit: 'km/h', lab: 'Spitze' }, { to: 3.6, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":750,"max":7000,"lump":0.42,"bright":1.0,"turbo":1}, "seed":108, "key":1, "prog":1, "bpm":120' });
