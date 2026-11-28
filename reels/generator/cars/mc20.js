import { ell, rect, dots } from '../art.js';
const XF = 2.335, XR = -2.334, WF = 1.305, WR = WF - 2.70;
export default {
  id: 'mc20', hook: { k: 'MASERATI MC20', t: 'F1-Technik<br><span style="color:var(--y)">im V6</span>' }, ui: { accent: '#4d8dff' },
  dim: { XF, XR, WF, WR, RF: 0.340, RR: 0.346, WZF: 0.82, WZR: 0.81, TWF: 0.245, TWR: 0.305, RIMF: 0.254, RIMR: 0.254, DISCF: 0.20, DISCR: 0.19 },
  body: { XF, XR, W: 1.965, sill: 0.13, noseY: 0.44, noseTopY: 0.62, hoodY: 0.70, cowlX: 0.62, cowlY: 0.85, deckPts: [[-0.4, 0.91], [-1.0, 0.94], [-1.8, 0.95]], tailTopY: 0.95, tailY: 0.76, fenderF: 0.05, fenderR: 0.05, hoodDip: 0.02, noseW: 0.78, rf: 0.11, rr: 0.07, waistW: 0.95 },
  cabin: { ROOF: [[-1.75, 0.96], [-1.35, 1.05], [-0.9, 1.15], [-0.45, 1.21], [-0.15, 1.221], [0.15, 1.18], [0.42, 1.03], [0.62, 0.88], [0.70, 0.84]], GWB: [[-1.75, 0.45], [-1.1, 0.65], [-0.4, 0.72], [0.2, 0.71], [0.55, 0.63], [0.70, 0.55]],
    ws: { x0: 0.15, x1: 0.68, th: 0.45 }, side: { x0: -0.60, x1: 0.50, top: 0.90, rearTaper: 0.28 }, rear: { x0: -1.65, x1: -1.0, th: 0.62, louver: true }, roof: { x0: -0.82, x1: 0.13, th: 1.0, color: 'black' }, sail: { x0: -1.75, x1: -0.58, th: 0.86, color: 'black' }, base: 'black' },
  colors: { paint: '#eef0f2', tone2: '#111216', metal: 0.25, rough: 0.30, caliper: '#1e5bd6', rim: 'black', spring: '#1e5bd6' }, spokes: 10,
  decals: [
    { side: 'front', y: 0.36, z: 0, w: 0.62, h: 0.24, art: [{ p: [[0.1, 0.0], [0.9, 0.0], [1.0, 0.5], [0.85, 1.0], [0.15, 1.0], [0.0, 0.5]], r: 0.25, fill: '#06070a', mesh: 'vslats', meshSize: 0.03, stroke: '#9aa0a8', lw: 0.01 }] },
    { side: 'front', y: 0.58, z: 0.70, pair: true, w: 0.34, h: 0.16, glowColor: '#eaf4ff', art: [{ p: [[0.05, 0.85], [0.20, 0.10], [0.95, 0.05], [0.85, 0.45], [0.30, 0.95]], r: 0.05, fill: '#05060a' }, { line: [[0.18, 0.80], [0.28, 0.20], [0.90, 0.15]], lw: 0.035, glow: '#e8f4ff' }] },
    { side: 'front', y: 0.28, z: 0.66, pair: true, w: 0.36, h: 0.18, art: [{ p: [[0.1, 0.0], [1.0, 0.2], [0.9, 1.0], [0.0, 0.8]], r: 0.08, fill: '#060608', mesh: 'hex', meshSize: 0.06 }] },
    { side: 'rear', y: 0.82, z: 0.62, pair: true, w: 0.42, h: 0.14, glowColor: '#ff2a14', art: [{ p: [[0.0, 0.2], [1, 0.0], [0.9, 0.9], [0.05, 0.8]], r: 0.05, fill: '#08080a' }, { line: [[0.10, 0.55], [0.50, 0.30], [0.88, 0.25]], lw: 0.035, glow: '#ff2a14' }] },
    { side: 'rear', y: 0.30, z: 0, w: 1.55, h: 0.22, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.9, 1], [0.1, 1]], r: 0.03, fill: '#08080a', mesh: 'vslats', meshSize: 0.05 }] },
  ],
  sideDecals: [{ poly: [[-0.98, 0.50], [-0.60, 0.66], [-0.60, 0.80], [-0.98, 0.72]], style: { fill: '#060608', mesh: 'slats', meshSize: 0.07 } }],
  mirror: { x: 0.48, y: 0.94, z: 0.90 }, mirrorColor: 'black',
  engine: { layout: 'mid', type: 'V', bank: 90, cyl: 6, x: -0.80, y: 0.40, turbos: 2, prechamber: true },
  trans: { x: -1.62, len: 0.40, y: 0.36 }, drive: 'RWD',
  radiators: [[[1.92, 0.34, 0.62], [0.04, 0.24, 0.34]], [[1.92, 0.34, -0.62], [0.04, 0.24, 0.34]]],
  exhaust: { tips: [[0.36, 0.16, 0.05], [0.36, -0.16, 0.05]], mufY: 0.36 }, seatX: -0.05,
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '3.0 V6', l: ['<b>630 PS</b> · <b>730 Nm</b>', 'Biturbo, Name: <b>Nettuno</b>'] },
    { part: 'prechamber', n: '02 · ZÜNDUNG', h: 'Vorkammer', l: ['Verbrennung startet in einer <b>Vorkammer</b>', 'Technik aus der <b>Formel 1</b>'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang DCT', l: ['<b>Doppelkupplung</b>', 'Hinter dem Motor'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Mittelmotor', l: ['Motor <b>hinter den Sitzen</b>', 'Hinterradantrieb'] },
  ],
  stats: [{ to: 630, unit: 'PS', lab: 'Leistung' }, { to: 730, unit: 'Nm', lab: 'Drehmoment' }, { to: 325, unit: 'km/h', lab: 'Spitze' }, { to: 2.9, dec: 1, pre: '&lt;', unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":950,"max":8000,"lump":0.10,"bright":1.3,"turbo":1}, "seed":61, "key":2, "prog":1, "bpm":124',
};
