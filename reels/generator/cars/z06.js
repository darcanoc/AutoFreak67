import { ell, rect, dots } from '../art.js';
const XF = 2.34, XR = -2.345, WF = 1.29, WR = WF - 2.722;
export default {
  id: 'z06', hook: { k: 'CHEVROLET CORVETTE Z06', t: 'Flat-Plane<br><span style="color:var(--y)">V8</span>' }, ui: { accent: '#4aa3ff' },
  dim: { XF, XR, WF, WR, RF: 0.337, RR: 0.353, WZF: 0.84, WZR: 0.85, TWF: 0.275, TWR: 0.345, RIMF: 0.254, RIMR: 0.267, DISCF: 0.20, DISCR: 0.19 },
  body: { XF, XR, W: 2.025, sill: 0.13, noseY: 0.44, noseTopY: 0.62, hoodY: 0.72, cowlX: 0.62, cowlY: 0.86, deckPts: [[-0.3, 0.93], [-1.0, 0.97], [-1.9, 0.98]], tailTopY: 0.98, tailY: 0.76, fenderF: 0.05, fenderR: 0.06, hoodDip: 0.02, noseW: 0.80, rf: 0.08, rr: 0.05, nTop: 4.6, hipW: 1.0, waistW: 0.93, crease: { y: 0.42, amt: 0.014 } },
  cabin: { ROOF: [[-1.85, 0.98], [-1.4, 1.06], [-0.9, 1.16], [-0.45, 1.22], [-0.15, 1.229], [0.15, 1.19], [0.42, 1.05], [0.62, 0.89], [0.70, 0.85]], GWB: [[-1.85, 0.45], [-1.2, 0.64], [-0.5, 0.72], [0.2, 0.72], [0.55, 0.64], [0.70, 0.55]],
    ws: { x0: 0.15, x1: 0.68, th: 0.45 }, side: { x0: -0.55, x1: 0.50, top: 0.90, rearTaper: 0.28 }, rear: { x0: -1.75, x1: -1.05, th: 0.66 }, roof: { x0: -0.78, x1: 0.16, th: 1.0, color: 'black' }, sail: { x0: -1.85, x1: -0.53, th: 0.84 }, base: 'black' },
  colors: { paint: '#1f6fd0', caliper: '#e1b000', rim: 'dark', spring: '#e1b000' }, spokes: 10,
  decals: [
    { side: 'front', y: 0.60, z: 0.70, pair: true, w: 0.46, h: 0.13, glowColor: '#eaf4ff', art: [{ p: [[0.0, 0.70], [0.25, 0.15], [1.0, 0.05], [0.92, 0.55], [0.30, 0.95]], r: 0.02, fill: '#05060a' }, { line: [[0.10, 0.68], [0.30, 0.25], [0.95, 0.15]], lw: 0.03, glow: '#e8f4ff' }] },
    { side: 'front', y: 0.32, z: 0, w: 0.95, h: 0.22, art: [{ p: [[0.0, 0.05], [1.0, 0.05], [0.88, 0.95], [0.12, 0.95]], r: 0.04, fill: '#060608', mesh: 'hex', meshSize: 0.03 }] },
    { side: 'front', y: 0.34, z: 0.74, pair: true, w: 0.26, h: 0.24, art: [{ p: [[0.1, 0.0], [0.95, 0.15], [0.9, 1.0], [0.1, 0.85]], r: 0.06, fill: '#060608', mesh: 'hex', meshSize: 0.06 }] },
    { side: 'rear', y: 0.82, z: 0.58, pair: true, w: 0.56, h: 0.12, glowColor: '#ff2a14', art: [{ p: [[0.0, 0.1], [1, 0.25], [0.9, 0.9], [0.05, 0.8]], r: 0.03, fill: '#08080a' }, { p: [[0.08, 0.25], [0.45, 0.30], [0.42, 0.55], [0.08, 0.50]], glow: '#ff2a14', fill: '#ff2a18' }, { p: [[0.52, 0.32], [0.90, 0.38], [0.85, 0.62], [0.50, 0.57]], glow: '#ff2a14', fill: '#ff2a18' }] },
    { side: 'rear', y: 0.36, z: 0, w: 1.60, h: 0.26, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.9, 1], [0.1, 1]], r: 0.03, fill: '#08080a', mesh: 'hex', meshSize: 0.04 }] },
  ],
  sideDecals: [{ poly: [[-1.05, 0.40], [-0.45, 0.62], [-0.42, 0.84], [-1.05, 0.72]], style: { fill: '#060608', mesh: 'slats', meshSize: 0.06 } }],
  wing: { x: -2.24, y: 0.985, h: 0.0, chord: 0.18, span: 1.50, angle: 0.15, type: 'below', color: 'black' },
  mirror: { x: 0.48, y: 0.97, z: 0.92 }, mirrorColor: 'black',
  engine: { layout: 'mid', type: 'V', bank: 90, cyl: 8, x: -0.82, y: 0.40, turbos: 0, flatPlane: true },
  trans: { x: -1.70, len: 0.40, y: 0.36 }, drive: 'RWD',
  radiators: [[[2.02, 0.34, 0], [0.04, 0.24, 0.80]], [[1.90, 0.34, 0.70], [0.04, 0.24, 0.26]], [[1.90, 0.34, -0.70], [0.04, 0.24, 0.26]]],
  exhaust: { tips: [[0.40, 0.06, 0.042], [0.40, -0.06, 0.042], [0.40, 0.17, 0.042], [0.40, -0.17, 0.042]], mufY: 0.38 }, seatX: -0.05,
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '5.5 V8', l: ['<b>670 hp</b> (≈ 679 PS) · <b>623 Nm</b>', 'Saugmotor bis <b>8.600 U/min</b>'] },
    { part: 'crank', ghost: true, n: '02 · KURBELWELLE', h: 'Flat-Plane', l: ['Hubzapfen im <b>180°</b>-Winkel', 'Wie bei Rennmotoren: dreht höher'], cam: { dist: 5.2 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang DCT', l: ['<b>Doppelkupplung</b>', 'Hinter dem Motor'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Mittelmotor', l: ['Motor sitzt <b>hinter dir</b>', 'Hinterradantrieb'] },
  ],
  stats: [{ to: 679, unit: 'PS', lab: 'Leistung (670 hp)' }, { to: 623, unit: 'Nm', lab: 'Drehmoment' }, { to: 8600, unit: 'U/min', lab: 'Drehzahlgrenze' }, { to: 3, pre: '&lt;', unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":1000,"max":8600,"lump":0.06,"bright":1.45}, "seed":31, "key":-2, "prog":1, "bpm":124',
};
