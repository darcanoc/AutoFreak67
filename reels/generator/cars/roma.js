import { makeCar } from './_base.js';
export default makeCar({ id: 'roma', name: 'FERRARI ROMA', hookT: '620 PS<br><span style="color:var(--y)">vorne</span>', accent: '#ffd23a',
  L: 4.656, W: 1.974, H: 1.301, WB: 2.670, fo: 0.95, tf: [245, 35, 20], tr: [285, 35, 20], layout: 'front',
  hoodLen: 1.15, cowlY: 0.92, hoodY: 0.80, noseY: 0.50, tailTopY: 0.98, body: { fenderF: 0.05, fenderR: 0.07, hoodDip: 0.02, nTop: 3.8, noseW: 0.80 },
  colors: { paint: '#f2c20d', caliper: '#1a1a1c', rim: 'silver', spring: '#d0141b' },
  head: 'slim', headW: 0.44, headH: 0.10, grille: 'wide', grilleW: 0.95, grilleH: 0.26, sideIntakes: false, tail: 'twin', tailW: 0.42, tailH: 0.10,
  tips: [[0.33, 0.52, 0.045], [0.33, 0.40, 0.045], [0.33, -0.52, 0.045], [0.33, -0.40, 0.045]],
  engine: { type: 'V', bank: 90, cyl: 8, turbos: 2 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '3.9 V8', l: ['<b>620 PS</b> · <b>760 Nm</b>', 'Biturbo'] },
    { part: 'turbo', n: '02 · TURBOS', h: '1,2 bar', l: ['Zwei Turbolader', 'mit <b>1,2 bar</b> Ladedruck'], cam: { dist: 5.2 } },
    { part: 'engine', n: '03 · LAYOUT', h: 'Frontmittel', l: ['V8 sitzt <b>vorne längs</b>', 'hinter der Vorderachse'], cam: { dir: [0.05, 0.55, 0.83], dist: 8.5 } },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>'] },
  ],
  stats: [{ to: 620, unit: 'PS', lab: 'Leistung' }, { to: 760, unit: 'Nm', lab: 'Drehmoment' }, { to: 320, unit: 'km/h', lab: 'Spitze' }, { to: 3.4, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":800,"max":7500,"lump":0.10,"bright":1.3,"turbo":1}, "seed":102, "key":-2, "prog":2, "bpm":120' });
