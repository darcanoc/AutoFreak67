import { makeCar } from './_base.js';
export default makeCar({ id: 'rcf', name: 'LEXUS RC F', hookT: 'V8<br><span style="color:var(--y)">Sauger</span>', accent: '#5aa0ff',
  L: 4.710, W: 1.845, H: 1.390, WB: 2.730, fo: 0.90, tf: [255, 35, 19], tr: [275, 35, 19], layout: 'front',
  hoodLen: 1.15, cowlY: 0.96, hoodY: 0.86, noseY: 0.56, tailTopY: 1.02, tailY: 0.86, roofLen: 0.85, backLen: 0.70,
  body: { fenderF: 0.04, fenderR: 0.05, nTop: 4.2, noseW: 0.84 },
  colors: { paint: '#1559c4', metal: 0.55, caliper: '#ff7a1a', rim: 'dark', spring: '#ff7a1a' },
  head: 'L', headW: 0.40, headH: 0.18, grille: 'spindle', grilleW: 0.86, grilleH: 0.40, sideIntakes: false, tail: 'L', tailW: 0.46, tailH: 0.16,
  tips: [[0.36, 0.55, 0.04], [0.27, 0.55, 0.04], [0.36, -0.55, 0.04], [0.27, -0.55, 0.04]], hoodVents: [[1.40, 0.30]],
  engine: { type: 'V', bank: 90, cyl: 8 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '5.0 V8', l: ['<b>464 PS</b> · <b>520 Nm</b>', '<b>Saugmotor</b>, Leistung bei 7.100 U/min'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '8-Gang', l: ['<b>Sports Direct Shift</b>', 'Automatik'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>'] },
    { part: 'exhaust', n: '04 · AUSPUFF', h: '4 Endrohre', l: ['Je zwei <b>übereinander</b>'], cam: { dir: [-0.85, 0.25, 0.47], dist: 5.5 } },
  ],
  stats: [{ to: 464, unit: 'PS', lab: 'Leistung' }, { to: 520, unit: 'Nm', lab: 'Drehmoment' }, { to: 270, unit: 'km/h', lab: 'Spitze' }, { to: 4.5, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":700,"max":7300,"lump":0.40,"bright":1.1}, "seed":111, "key":2, "prog":2, "bpm":122' });
