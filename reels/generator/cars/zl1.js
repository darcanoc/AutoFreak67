import { makeCar } from './_base.js';
export default makeCar({ id: 'zl1', name: 'CHEVROLET CAMARO ZL1', hookT: '20.000<br><span style="color:var(--y)">U/min Lader</span>', accent: '#ffcf33',
  L: 4.783, W: 1.905, H: 1.345, WB: 2.811, fo: 0.95, tf: [285, 30, 20], tr: [305, 30, 20], layout: 'front',
  hoodLen: 1.25, cowlY: 0.98, hoodY: 0.90, noseY: 0.62, noseTopY: 0.84, tailTopY: 1.02, tailY: 0.84, roofLen: 0.80, backLen: 0.75, cabinW: 0.76,
  body: { fenderF: 0.03, fenderR: 0.05, nTop: 4.8, tumble: 0.06, noseW: 0.88, rf: 0.07, rr: 0.07, crease: { y: 0.48, amt: 0.014 } },
  colors: { paint: '#4f555c', metal: 0.4, caliper: '#d0141b', rim: 'black', spring: '#d0141b' },
  head: 'bar', headY: 0.78, headW: 0.42, headH: 0.10, grille: 'wide', grilleW: 0.80, grilleH: 0.14, grilleY: 0.78, tail: 'twin', tailW: 0.46, tailH: 0.10,
  extraDecals: [{ side: 'front', y: 0.48, z: 0, w: 1.30, h: 0.20, art: [{ p: [[0, 0], [1, 0], [0.92, 1], [0.08, 1]], r: 0.04, fill: '#060608', mesh: 'hex', meshSize: 0.03 }] }],
  tips: [[0.30, 0.50, 0.045], [0.30, 0.39, 0.045], [0.30, -0.50, 0.045], [0.30, -0.39, 0.045]], hoodVents: [[1.45, 0.0]],
  engine: { type: 'V', bank: 90, cyl: 8, supercharger: true, scColor: '#1a1a1c', y: 0.42 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '6.2 V8 LT4', l: ['<b>650 hp</b> (≈ 659 PS)', '<b>650 lb-ft</b> (≈ 881 Nm)'] },
    { part: 'charger', n: '02 · KOMPRESSOR', h: '1,7 Liter', l: ['Eaton-Kompressor', 'dreht bis <b>20.000 U/min</b>'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '10-Gang', l: ['<b>Automatik</b>', 'oder 6-Gang Handschaltung'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>'] },
  ],
  stats: [{ to: 659, unit: 'PS', lab: '650 hp' }, { to: 881, unit: 'Nm', lab: '650 lb-ft' }, { to: 6.2, dec: 1, unit: 'L', lab: 'Hubraum' }, { to: 3.5, dec: 1, unit: 's', lab: '0–60 mph' }],
  music: '"sound":{"cyl":8,"idle":720,"max":6500,"lump":0.46,"bright":1.0}, "seed":110, "key":0, "prog":1, "bpm":118' });
