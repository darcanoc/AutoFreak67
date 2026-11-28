import { ell, rect, dots } from '../art.js';
const XF = 2.30, XR = -2.265, WF = 1.27, WR = WF - 2.60;
export default {
  id: 'f296', hook: { k: 'FERRARI 296 GTB', t: '830 PS<br><span style="color:var(--y)">aus V6?</span>' }, ui: { accent: '#ff3b3b' },
  dim: { XF, XR, WF, WR, RF: 0.340, RR: 0.360, WZF: 0.82, WZR: 0.80, TWF: 0.245, TWR: 0.305, RIMF: 0.254, RIMR: 0.254, DISCF: 0.20, DISCR: 0.19 },
  body: { XF, XR, W: 1.958, sill: 0.13, noseY: 0.36, noseTopY: 0.56, hoodY: 0.66, frontBotY: 0.20, cowlX: 0.62, cowlY: 0.83, deckPts: [[-0.4, 0.90], [-1.0, 0.93], [-1.7, 0.93]], tailTopY: 0.92, tailY: 0.68, fenderF: 0.09, fenderR: 0.07, hoodDip: 0.05, noseW: 0.74, rf: 0.08, rr: 0.05, waistW: 0.93, nTop: 4.6, crease: { y: 0.42, amt: 0.012 } },
  cabin: { ROOF: [[-1.55, 0.93], [-1.2, 1.02], [-0.8, 1.12], [-0.45, 1.175], [-0.15, 1.187], [0.15, 1.15], [0.40, 1.02], [0.58, 0.88], [0.66, 0.83]], GWB: [[-1.55, 0.40], [-1.0, 0.62], [-0.4, 0.70], [0.2, 0.70], [0.5, 0.64], [0.66, 0.55]],
    ws: { x0: 0.12, x1: 0.64, th: 0.45 }, side: { x0: -0.55, x1: 0.48, top: 0.90, rearTaper: 0.25 }, rear: { x0: -1.45, x1: -0.85, th: 0.70 }, roof: { x0: -0.78, x1: 0.13, th: 1.0, color: 'body' }, sail: { x0: -1.55, x1: -0.53, th: 0.86 }, base: 'black' },
  colors: { paint: '#c4101c', caliper: '#f2c200', rim: 'dark', spring: '#f2c200', ceramic: true }, spokes: 10,
  decals: [
    { side: 'front', y: 0.53, z: 0.66, pair: true, w: 0.40, h: 0.14, glowColor: '#eaf4ff', art: [{ p: [[0.02, 0.55], [0.35, 0.10], [0.98, 0.05], [0.90, 0.60], [0.40, 0.92]], r: 0.06, fill: '#05060a' }, { line: [[0.12, 0.55], [0.40, 0.22], [0.92, 0.18]], lw: 0.035, glow: '#e8f4ff' }] },
    { side: 'front', y: 0.31, z: 0, w: 0.95, h: 0.13, depth: 0.8, art: [{ p: [[0.0, 0.1], [1.0, 0.1], [0.94, 0.95], [0.06, 0.95]], r: 0.05, fill: '#060608', mesh: 'hex', meshSize: 0.03 }] },
    { side: 'front', y: 0.33, z: 0.70, pair: true, w: 0.26, h: 0.20, art: [{ p: [[0.1, 0.05], [0.95, 0.2], [0.9, 0.95], [0.05, 0.9]], r: 0.1, fill: '#060608', mesh: 'hex', meshSize: 0.05 }] },
    { side: 'rear', y: 0.80, z: 0, w: 1.70, h: 0.12, glowColor: '#ff2a14', art: [{ p: rect(0.0, 0.15, 1, 0.85), r: 0.02, fill: '#08080a' }, { p: [[0.02, 0.35], [0.20, 0.30], [0.20, 0.55], [0.04, 0.6]], r: 0.02, glow: '#ff2a14', fill: '#ff2a18' }, { p: [[0.98, 0.35], [0.80, 0.30], [0.80, 0.55], [0.96, 0.6]], r: 0.02, glow: '#ff2a14', fill: '#ff2a18' }] },
    { side: 'rear', y: 0.30, z: 0, w: 1.55, h: 0.22, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.9, 1], [0.1, 1]], r: 0.03, fill: '#08080a', mesh: 'vslats', meshSize: 0.05 }] },
  ],
  sideDecals: [{ poly: [[-1.00, 0.44], [-0.52, 0.70], [-0.55, 0.82], [-1.00, 0.70]], style: { fill: '#060608', mesh: 'slats', meshSize: 0.06 } }],
  mirror: { x: 0.45, y: 0.94, z: 0.90 },
  engine: { layout: 'mid', type: 'V', bank: 120, cyl: 6, x: -0.80, y: 0.40, turbos: 2, hotV: true, hybrid: { rear: true, battery: { pos: [-0.05, 0.24, 0], size: [0.6, 0.09, 0.5] } } },
  trans: { x: -1.62, len: 0.40, y: 0.36 }, drive: 'RWD',
  radiators: [[[1.90, 0.34, 0.62], [0.04, 0.24, 0.34]], [[1.90, 0.34, -0.62], [0.04, 0.24, 0.34]]],
  exhaust: { tips: [[0.62, 0, 0.075]], mufY: 0.48 }, seatX: -0.05,
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '3.0 V6', l: ['<b>663 PS</b> allein vom Verbrenner', 'Zylinderbänke im <b>120°</b>-Winkel', '2 Turbos sitzen <b>im V</b>'] },
    { part: 'hybrid', n: '02 · HYBRID', h: 'E-Motor', l: ['<b>122 kW</b> E-Motor zwischen Motor & Getriebe', '<b>25 km</b> rein elektrisch'] },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang DCT', l: ['<b>Doppelkupplung</b>', 'Hinter dem Motor'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['<b>830 PS</b> Systemleistung', 'Nur an die <b>Hinterräder</b>'] },
  ],
  stats: [{ to: 830, unit: 'PS', lab: 'Systemleistung' }, { to: 740, unit: 'Nm', lab: 'Drehmoment' }, { to: 330, unit: 'km/h', lab: 'Spitze' }, { to: 2.9, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":1000,"max":8500,"lump":0.08,"bright":1.4,"turbo":1,"hybrid":1}, "seed":11, "key":0, "prog":2, "bpm":126',
};
