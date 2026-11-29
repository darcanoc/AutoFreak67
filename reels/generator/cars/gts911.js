import { makeCar } from './_base.js';
export default makeCar({ id: 'gts911', name: 'PORSCHE 911 CARRERA GTS', hookT: 'E-Turbo<br><span style="color:var(--y)">im 911</span>', accent: '#7fd6a0',
  L: 4.553, W: 1.852, H: 1.297, WB: 2.450, fo: 0.98, tf: [245, 35, 20], tr: [315, 30, 21], layout: 'rear',
  cowlX: 0.60, cowlY: 0.86, hoodY: 0.72, noseY: 0.46, tailTopY: 0.97, wsLen: 0.62, roofLen: 0.55, backLen: 1.20, noRearGlass: false,
  body: { fenderF: 0.08, fenderR: 0.06, hoodDip: 0.05, nTop: 3.8, noseW: 0.80, rr: 0.10 },
  colors: { paint: '#3d5a4a', metal: 0.5, caliper: '#d0141b', rim: 'dark', spring: '#d0141b' },
  head: 'round', headY: 0.66, headZ: 0.66, headW: 0.30, headH: 0.26, grille: 'wide', grilleW: 0.70, grilleH: 0.14, grilleY: 0.30, tail: 'bar', tailH: 0.06,
  tips: [[0.30, 0.10, 0.05], [0.30, -0.10, 0.05]],
  engine: { type: 'flat', cyl: 6, turbos: 1, hybrid: { rear: false, battery: { pos: [1.35, 0.40, 0], size: [0.40, 0.18, 0.6] } } },
  trans: { len: 0.45 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '3.6 Boxer', l: ['<b>541 PS</b> Systemleistung', 'Sitzt <b>hinter</b> der Hinterachse'] },
    { part: 'turbo', n: '02 · E-TURBO', h: 'T-Hybrid', l: ['E-Motor sitzt <b>im Turbolader</b>', 'Zwischen Verdichter- und Turbinenrad'], cam: { dist: 5.0 } },
    { part: 'hybrid', n: '03 · BATTERIE', h: '400 Volt', l: ['Hochvolt-Batterie', 'Fährt <b>nicht</b> rein elektrisch'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Heckmotor', l: ['Hinterradantrieb'] },
  ],
  stats: [{ to: 541, unit: 'PS', lab: 'Systemleistung' }, { to: 3.6, dec: 1, unit: 'L', lab: 'Hubraum' }, { to: 312, unit: 'km/h', lab: 'Spitze' }, { to: 3.0, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":900,"max":7500,"lump":0.10,"bright":1.3,"turbo":1}, "seed":106, "key":2, "prog":1, "bpm":124' });
