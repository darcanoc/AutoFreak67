import { makeCar } from './_base.js';
export default makeCar({ id: 'giulia', name: 'ALFA ROMEO GIULIA QUADRIFOGLIO', hookT: 'Quadri-<br><span style="color:var(--y)">foglio</span>', accent: '#5fd08a',
  L: 4.639, W: 1.873, H: 1.426, WB: 2.820, fo: 0.86, tf: [245, 35, 19], tr: [285, 30, 19], layout: 'front', sedan: true,
  hoodLen: 1.15, cowlY: 0.98, hoodY: 0.88, noseY: 0.56, tailTopY: 1.03, tailY: 0.86, backLen: 0.55, roofLen: 1.15, cabinW: 0.84,
  body: { fenderF: 0.05, fenderR: 0.05, nTop: 4.0, noseW: 0.82, crease: { y: 0.45, amt: 0.012 } },
  colors: { paint: '#1f5d3a', metal: 0.55, caliper: '#e1b000', rim: 'dark', spring: '#e1b000' },
  head: 'hook', headW: 0.42, headH: 0.12, grille: 'shield', grilleW: 0.34, grilleH: 0.36, grilleY: 0.50, tail: 'slim', tailW: 0.44, tailH: 0.11,
  extraDecals: [{ side: 'front', y: 0.40, z: 0.50, pair: true, w: 0.42, h: 0.18, art: [{ p: [[0.0, 0.2], [1.0, 0.0], [0.92, 1.0], [0.05, 0.85]], r: 0.06, fill: '#060608', mesh: 'hex', meshSize: 0.05 }] }],
  tips: [[0.30, 0.52, 0.045], [0.30, 0.40, 0.045], [0.30, -0.52, 0.045], [0.30, -0.40, 0.045]], hoodVents: [[1.40, 0.28]],
  engine: { type: 'V', bank: 90, cyl: 6, turbos: 2 }, drive: 'RWD',
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '2.9 V6', l: ['<b>520 PS</b> · <b>600 Nm</b>', 'Biturbo'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '8-Gang', l: ['<b>Automatik</b>'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'Hinterrad', l: ['Limousine mit <b>Heckantrieb</b>'] },
  ],
  stats: [{ to: 520, unit: 'PS', lab: 'Leistung' }, { to: 600, unit: 'Nm', lab: 'Drehmoment' }, { to: 307, unit: 'km/h', lab: 'Spitze' }, { to: 4, pre: '&lt;', unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":850,"max":7200,"lump":0.12,"bright":1.25,"turbo":1}, "seed":119, "key":0, "prog":2, "bpm":124' });
