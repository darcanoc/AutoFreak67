import { makeCar } from './_base.js';
export default makeCar({ id: 'ioniq5n', name: 'HYUNDAI IONIQ 5 N', hookT: '650 PS<br><span style="color:var(--y)">elektrisch</span>', accent: '#6fd0ff',
  L: 4.715, W: 1.940, H: 1.585, WB: 3.000, fo: 0.85, tf: [275, 35, 21], tr: [275, 35, 21], layout: 'front', sedan: true,
  cowlX: 1.15, cowlY: 1.05, hoodY: 0.98, noseY: 0.68, noseTopY: 0.90, tailTopY: 1.20, tailY: 0.92, wsLen: 0.75, roofLen: 1.75, backLen: 0.30, cabinW: 0.86, deckY: 1.15,
  body: { fenderF: 0.04, fenderR: 0.04, nTop: 5.5, nBot: 6, tumble: 0.06, noseW: 0.90, rf: 0.07, rr: 0.05, sill: 0.17, crease: { y: 0.30, amt: 0.016 } },
  colors: { paint: '#6b8fb3', metal: 0.2, rough: 0.55, matte: true, caliper: '#d0141b', rim: 'black', spring: '#d0141b' },
  head: 'pixel', headY: 0.88, headZ: 0.70, headW: 0.42, headH: 0.08, grille: 'wide', grilleW: 1.20, grilleH: 0.22, grilleY: 0.40, sideIntakes: false, tail: 'pixel', tailH: 0.08, tailLightY: 1.05,
  engine: { type: 'none', x: 0.2, y: 0.30, hybrid: { frontSingle: true, rearSingle: true, battery: { pos: [-0.1, 0.24, 0], size: [2.2, 0.12, 1.4] } } },
  trans: null, drive: 'AWD',
  chapters: [
    { part: 'motor', anchor: [1.51, 0.52, 0.1], n: '01 · MOTOREN', h: '2 E-Motoren', l: ['Einer <b>vorne</b>, einer <b>hinten</b>', 'Bis zu <b>650 PS</b> · <b>770 Nm</b>'] },
    { part: 'battery', n: '02 · AKKU', h: '84 kWh', l: ['Batterie liegt <b>im Boden</b>', '= tiefer Schwerpunkt'] },
    { part: 'motor', n: '03 · BOOST', h: 'N Grin Boost', l: ['<b>650 PS</b> für 10 Sekunden', 'Sonst 609 PS'], cam: { dir: [0.05, 0.55, 0.83], dist: 8.5 } },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Allrad', l: ['Beide Achsen <b>elektrisch</b>'] },
  ],
  stats: [{ to: 650, unit: 'PS', lab: 'mit Boost' }, { to: 770, unit: 'Nm', lab: 'Drehmoment' }, { to: 260, unit: 'km/h', lab: 'Spitze' }, { to: 3.4, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"ev":1,"idle":500,"max":9000}, "seed":114, "key":4, "prog":1, "bpm":128' });
