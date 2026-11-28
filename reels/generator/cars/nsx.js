import { ell, rect, dots } from '../art.js';
const XF = 2.27, XR = -2.265, WF = 1.27, WR = WF - 2.63;
export default {
  id: 'nsx', hook: { k: 'ACURA NSX TYPE S', t: 'V6 +<br><span style="color:var(--y)">3 E-Motoren</span>' }, ui: { accent: '#4d9bff' },
  dim: { XF, XR, WF, WR, RF: 0.340, RR: 0.346, WZF: 0.82, WZR: 0.81, TWF: 0.245, TWR: 0.305, RIMF: 0.254, RIMR: 0.254, DISCF: 0.20, DISCR: 0.19 },
  body: { XF, XR, W: 1.940, sill: 0.13, noseY: 0.44, noseTopY: 0.62, hoodY: 0.70, cowlX: 0.64, cowlY: 0.84, deckPts: [[-0.4, 0.90], [-1.0, 0.94], [-1.7, 0.95]], tailTopY: 0.96, tailY: 0.78, fenderF: 0.05, fenderR: 0.05, hoodDip: 0.02, noseW: 0.78, rf: 0.10, rr: 0.06, waistW: 0.94, crease: { y: 0.40, amt: 0.01 } },
  cabin: { ROOF: [[-1.65, 0.96], [-1.25, 1.06], [-0.85, 1.16], [-0.45, 1.21], [-0.15, 1.215], [0.15, 1.18], [0.42, 1.03], [0.64, 0.87], [0.72, 0.83]], GWB: [[-1.65, 0.45], [-1.1, 0.65], [-0.4, 0.72], [0.2, 0.71], [0.55, 0.63], [0.72, 0.55]],
    ws: { x0: 0.15, x1: 0.70, th: 0.45 }, side: { x0: -0.55, x1: 0.50, top: 0.90, rearTaper: 0.28 }, rear: { x0: -1.55, x1: -0.95, th: 0.64 }, roof: { x0: -0.78, x1: 0.13, th: 1.0, color: 'black' }, sail: { x0: -1.65, x1: -0.53, th: 0.86 }, base: 'black' },
  colors: { paint: '#1f4f8f', metal: 0.55, rough: 0.28, caliper: '#d0141b', rim: 'dark', spring: '#d0141b' }, spokes: 10,
  decals: [
    { side: 'front', y: 0.58, z: 0.68, pair: true, w: 0.42, h: 0.14, glowColor: '#eaf4ff', art: [{ p: [[0.0, 0.75], [0.20, 0.10], [1.0, 0.05], [0.92, 0.55], [0.30, 0.95]], r: 0.03, fill: '#05060a' }, ...dots([[0.32, 0.40], [0.45, 0.36], [0.58, 0.33], [0.71, 0.30], [0.84, 0.27]], 0.028, '#dff0ff'), { line: [[0.10, 0.75], [0.35, 0.65], [0.90, 0.50]], lw: 0.02, glow: '#e8f4ff' }] },
    { side: 'front', y: 0.40, z: 0, w: 0.42, h: 0.12, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.85, 1], [0.15, 1]], r: 0.06, fill: '#06070a', mesh: 'hex', meshSize: 0.04 }] },
    { side: 'front', y: 0.28, z: 0.56, pair: true, w: 0.46, h: 0.24, art: [{ p: [[0.0, 0.05], [0.8, 0.0], [1.0, 0.6], [0.7, 1.0], [0.05, 0.9]], r: 0.05, fill: '#060608', mesh: 'hex', meshSize: 0.05 }] },
    { side: 'rear', y: 0.86, z: 0, w: 1.70, h: 0.07, glowColor: '#ff2a14', art: [{ p: rect(0.0, 0.1, 1, 0.9), r: 0.02, fill: '#0b0204' }, { line: [[0.02, 0.5], [0.98, 0.5]], lw: 0.01, glow: '#ff2a14' }] },
    { side: 'rear', y: 0.32, z: 0, w: 1.55, h: 0.22, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.9, 1], [0.1, 1]], r: 0.03, fill: '#08080a', mesh: 'vslats', meshSize: 0.05 }] },
  ],
  sideDecals: [{ poly: [[-0.98, 0.42], [-0.48, 0.62], [-0.48, 0.80], [-0.98, 0.70]], style: { fill: '#060608', mesh: 'slats', meshSize: 0.06 } }],
  mirror: { x: 0.48, y: 0.93, z: 0.89 }, mirrorColor: 'black',
  engine: { layout: 'mid', type: 'V', bank: 75, cyl: 6, x: -0.82, y: 0.40, turbos: 2, hybrid: { rear: true, front: 2, battery: { pos: [-0.10, 0.26, 0], size: [0.30, 0.20, 0.80] } } },
  trans: { x: -1.62, len: 0.40, y: 0.36 }, drive: 'AWD',
  radiators: [[[1.92, 0.34, 0.62], [0.04, 0.24, 0.34]], [[1.92, 0.34, -0.62], [0.04, 0.24, 0.34]], [[1.98, 0.34, 0], [0.04, 0.22, 0.5]]],
  exhaust: { tips: [[0.36, 0.05, 0.035], [0.36, -0.05, 0.035], [0.36, 0.15, 0.035], [0.36, -0.15, 0.035]], mufY: 0.36 }, seatX: -0.05,
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '3.5 V6', l: ['Biturbo im <b>Mittelmotor</b>', 'Zusammen mit E-Motoren: <b>608 PS</b>'] },
    { part: 'hybrid', n: '02 · HYBRID', h: '3 E-Motoren', l: ['<b>2 vorne</b> – je einer pro Vorderrad', '<b>1 hinten</b> direkt am V6'] },
    { part: 'trans', n: '03 · GETRIEBE', h: '9-Gang DCT', l: ['<b>Doppelkupplung</b>', 'Hinter dem Motor'] },
    { part: 'drive', extra: 'hybrid', n: '04 · ANTRIEB', h: 'SH-AWD', l: ['<b>Allrad</b>: vorne elektrisch', 'hinten Verbrenner + E-Motor'] },
  ],
  stats: [{ to: 608, unit: 'PS', lab: 'System (600 hp)' }, { to: 667, unit: 'Nm', lab: 'Drehmoment' }, { to: 307, unit: 'km/h', lab: 'Spitze' }, { to: 3, pre: '&lt;', unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":900,"max":7500,"lump":0.12,"bright":1.2,"turbo":1,"hybrid":1}, "seed":81, "key":4, "prog":0, "bpm":126',
};
