import { makeCar } from './_base.js';
export default makeCar({ id: 'hellcat', name: 'DODGE CHALLENGER SRT HELLCAT', hookT: '727 PS<br><span style="color:var(--y)">Kompressor</span>', accent: '#c084ff',
  L: 5.025, W: 1.923, H: 1.449, WB: 2.946, fo: 0.98, tf: [275, 40, 20], tr: [275, 40, 20], layout: 'front',
  hoodLen: 1.25, cowlY: 1.02, hoodY: 0.96, noseY: 0.70, noseTopY: 0.92, tailTopY: 1.04, tailY: 0.84, roofLen: 0.95, backLen: 0.65, cabinW: 0.82,
  body: { fenderF: 0.02, fenderR: 0.03, nTop: 5.2, nBot: 6, tumble: 0.05, noseW: 0.92, rf: 0.06, rr: 0.06, crease: { y: 0.50, amt: 0.014 } },
  colors: { paint: '#4b1f75', metal: 0.5, caliper: '#d0141b', rim: 'black', spring: '#d0141b' },
  head: 'round2', headY: 0.80, headZ: 0.70, headW: 0.32, headH: 0.16, grille: 'wide', grilleW: 0.90, grilleH: 0.16, grilleY: 0.80, sideIntakes: false, tail: 'bar', tailH: 0.10,
  extraDecals: [{ side: 'front', y: 0.50, z: 0, w: 1.40, h: 0.14, art: [{ p: [[0, 0], [1, 0], [0.94, 1], [0.06, 1]], r: 0.04, fill: '#060608', mesh: 'hex', meshSize: 0.03 }] }],
  tips: [[0.30, 0.56, 0.055], [0.30, -0.56, 0.055]], hoodVents: [[1.55, 0.28]],
  engine: { type: 'V', bank: 90, cyl: 8, supercharger: true, scColor: '#c22a1f', y: 0.46 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '6.2 HEMI V8', l: ['<b>717 hp</b> (≈ 727 PS)', '<b>656 lb-ft</b> (≈ 889 Nm)'] },
    { part: 'charger', n: '02 · KOMPRESSOR', h: 'Supercharger', l: ['Sitzt oben <b>auf dem V8</b>', 'Presst Luft in die Zylinder'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>Automatik</b>', 'oder 6-Gang Handschaltung'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Klassisches <b>Muscle Car</b>'] },
  ],
  stats: [{ to: 727, unit: 'PS', lab: '717 hp' }, { to: 889, unit: 'Nm', lab: '656 lb-ft' }, { to: 6.2, dec: 1, unit: 'L', lab: 'Hubraum' }, { to: 3.6, dec: 1, pre: '~', unit: 's', lab: '0–60 mph' }],
  music: '"sound":{"cyl":8,"idle":700,"max":6200,"lump":0.48,"bright":0.95}, "seed":109, "key":-4, "prog":0, "bpm":116' });
