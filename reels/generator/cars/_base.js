// makeCar(): builds a full generator config from a compact description.
import { head, grille, tail, diffuser, sideIntake } from '../art.js';

const tireR = (w, ar, rim) => (rim * 25.4 + 2 * w * ar / 100) / 2000; // e.g. 245,35,20 -> radius in m

export function makeCar(o) {
  const L = o.L, W = o.W, H = o.H, WB = o.WB;
  const XF = L / 2, XR = -L / 2, WF = XF - o.fo, WR = WF - WB;
  const RF = tireR(...o.tf), RR = tireR(...o.tr);
  const RIMF = o.tf[2] * 0.0127, RIMR = o.tr[2] * 0.0127;
  const lay = o.layout; // front | mid | rear
  const B = o.body || {};
  // ---- key heights
  const cowlX = o.cowlX ?? (lay === 'front' ? WF - (o.hoodLen ?? 1.05) : WF - 0.62);
  const cowlY = o.cowlY ?? H * 0.67;
  const hoodY = o.hoodY ?? cowlY - 0.12;
  const noseY = o.noseY ?? hoodY - 0.28;
  const tailTopY = o.tailTopY ?? cowlY + 0.05;
  const tailY = o.tailY ?? tailTopY - 0.20;
  // ---- cabin geometry
  const wsLen = o.wsLen ?? (lay === 'front' ? 0.62 : 0.55);
  const roofLen = o.roofLen ?? (o.sedan ? 1.15 : 0.80);
  const backLen = o.backLen ?? (lay === 'mid' ? 0.95 : o.sedan ? 0.70 : 0.85);
  const roofFront = cowlX - wsLen, roofRear = roofFront - roofLen, rearEnd = roofRear - backLen;
  const deckY = o.deckY ?? tailTopY + 0.01;
  const ROOF = [[rearEnd, deckY], [rearEnd + backLen * 0.40, H - (H - deckY) * 0.48], [roofRear, H - 0.025], [(roofRear + roofFront) / 2, H], [roofFront, H - 0.035], [cowlX - wsLen * 0.45, cowlY + (H - cowlY) * 0.60], [cowlX, cowlY], [cowlX + 0.08, cowlY - 0.04]];
  const hb = W / 2 * (o.cabinW ?? 0.80);
  const GWB = [[rearEnd, hb * 0.66], [roofRear, hb * 0.98], [(roofRear + roofFront) / 2, hb], [roofFront, hb * 0.98], [cowlX, hb * 0.86], [cowlX + 0.08, hb * 0.75]];
  const sideX0 = o.sideX0 ?? (lay === 'mid' ? roofRear + 0.05 : o.sedan ? rearEnd + backLen * 0.55 : roofRear - backLen * 0.30);
  const cabin = {
    ROOF, GWB, ws: { x0: roofFront + 0.05, x1: cowlX - 0.02, th: 0.45 },
    side: { x0: sideX0, x1: cowlX - 0.12, top: 0.90, rearTaper: o.sedan ? 0.15 : 0.30, bPillar: o.sedan ? (sideX0 + cowlX) / 2 - 0.05 : null },
    rear: o.noRearGlass ? null : { x0: rearEnd + 0.08, x1: roofRear - 0.02, th: o.sedan ? 0.62 : 0.64, louver: !!o.louver },
    roof: { x0: roofRear + 0.02, x1: roofFront - 0.03, th: 1.0, color: o.roofColor || 'body' },
    sail: lay === 'mid' ? { x0: rearEnd, x1: sideX0 + 0.03, th: 0.86, color: o.sailColor } : null,
    base: 'black', drop: 0.10,
  };
  if (o.roofPart) cabin.roofPart = o.roofPart;
  const body = { XF, XR, W, sill: o.sill ?? 0.14, noseY, noseTopY: o.noseTopY ?? hoodY - 0.08, hoodY, cowlX, cowlY,
    deckPts: [[(roofRear + roofFront) / 2, cowlY + 0.04], [rearEnd, deckY - 0.01]], tailTopY, deckEndY: tailTopY, tailY,
    fenderF: 0.05, fenderR: 0.05, noseW: 0.80, rf: 0.10, rr: 0.07, nTop: 4.2, crease: { y: 0.42, amt: 0.012 }, ...B };
  // ---- drivetrain placement
  const E = { ...o.engine, layout: lay };
  const engL = 0.095 * (E.type === 'none' ? 2 : E.cyl / (E.type === 'inline' ? 1 : 2)) + 0.20;
  E.x ??= lay === 'front' ? WF - 0.20 - engL / 2 : lay === 'mid' ? WR + 0.30 + engL / 2 : WR - 0.30 - engL / 2 + 0.1;
  E.y ??= lay === 'front' ? hoodY - 0.36 : 0.40;
  let trans = o.trans === null ? undefined : { len: 0.45, y: 0.36, ...(o.trans || {}) };
  if (trans && trans.x == null) trans.x = trans.transaxle ? WR - 0.10 : lay === 'front' ? E.x - engL / 2 - 0.40 : lay === 'mid' ? WR - 0.25 : WR + 0.30;
  // ---- decals
  const decals = [];
  const hz = W / 2 * (o.headZ ?? 0.68);
  decals.push({ side: 'front', y: o.headY ?? hoodY - 0.06, z: hz, pair: true, w: o.headW ?? 0.40, h: o.headH ?? 0.14, glowColor: '#eaf4ff', art: (head[o.head] || head.slim)() });
  if (o.drl) decals.push({ side: 'front', y: (o.headY ?? hoodY - 0.06) - 0.06, z: hz - 0.05, pair: true, w: 0.20, h: 0.05, glowColor: o.drl, art: [{ line: [[0.05, 0.5], [0.95, 0.4]], lw: 0.06, glow: o.drl, fill: o.drl }] });
  const gy = o.grilleY ?? (noseY + 0.10) / 2 + 0.06;
  decals.push({ side: 'front', y: gy, z: 0, w: o.grilleW ?? 0.85, h: o.grilleH ?? 0.24, depth: 0.8, art: (grille[o.grille] || grille.trapez)() });
  if (o.sideIntakes !== false) decals.push({ side: 'front', y: o.intakeY ?? 0.30, z: W / 2 * 0.70, pair: true, w: 0.30, h: 0.18, art: grille.intake() });
  decals.push({ side: 'front', y: (o.sill ?? 0.14) + 0.06, z: 0, w: W * 0.82, h: 0.06, art: [{ p: [[0, 0.1], [1, 0.1], [1, 0.9], [0, 0.9]], r: 0.02, fill: '#0a0a0c' }] });
  const ty = o.tailLightY ?? tailTopY - 0.12;
  if (o.tail === 'bar' || o.tail === 'pixel') decals.push({ side: 'rear', y: ty, z: 0, w: W * 0.88, h: o.tailH ?? 0.07, glowColor: '#ff2a14', art: tail[o.tail]() });
  else decals.push({ side: 'rear', y: ty, z: W / 2 * (o.tailZ ?? 0.64), pair: true, w: o.tailW ?? 0.44, h: o.tailH ?? 0.13, glowColor: '#ff2a14', art: (tail[o.tail] || tail.slim)() });
  decals.push({ side: 'rear', y: o.diffY ?? 0.30, z: 0, w: W * 0.78, h: 0.18, art: diffuser() });
  for (const v of o.hoodVents || []) decals.push({ side: 'top', x: v[0], z: v[1], pair: true, w: 0.34, h: 0.12, art: [{ p: [[0.0, 0.5], [1.0, 0.1], [1.0, 0.9]], fill: '#07080a' }] });
  const sideDecals = [];
  if (o.sideIntake ?? lay === 'mid') sideDecals.push({ poly: [[WR + 0.42, 0.42], [WR + 0.90, 0.64], [WR + 0.90, 0.80], [WR + 0.42, 0.70]], style: sideIntake() });
  if (o.sideBlade) sideDecals.push({ poly: [[WR + 0.45, 0.30], [WR + 0.95, 0.30], [WR + 0.90, 0.86], [WR + 0.50, 0.86]], style: { fill: o.sideBlade } });
  if (o.fenderVent) sideDecals.push({ poly: [[WF - 0.60, 0.55], [WF - 0.42, 0.58], [WF - 0.43, 0.70], [WF - 0.60, 0.68]], style: { fill: '#060608', mesh: 'slats', meshSize: 0.18, meshColor: '#b9bdc4' } });
  // ---- radiators
  const radiators = lay === 'front' ? [[[XF - 0.28, 0.40, 0], [0.04, 0.30, W * 0.46]]] : [[[XF - 0.40, 0.34, W * 0.32], [0.04, 0.24, 0.34]], [[XF - 0.40, 0.34, -W * 0.32], [0.04, 0.24, 0.34]]];
  return {
    id: o.id, hook: { k: o.name, t: o.hookT }, ui: { accent: o.accent },
    dim: { XF, XR, WF, WR, RF, RR, WZF: W / 2 - o.tf[0] / 1000 / 2 - 0.03, WZR: W / 2 - o.tr[0] / 1000 / 2 - 0.03, TWF: o.tf[0] / 1000, TWR: o.tr[0] / 1000, RIMF, RIMR, DISCF: RIMF - 0.06, DISCR: RIMR - 0.07 },
    body, cabin, colors: o.colors, spokes: o.spokes ?? 10, twinSpokes: o.twinSpokes, centerLock: o.centerLock,
    decals: [...decals, ...(o.extraDecals || [])], sideDecals: [...sideDecals, ...(o.extraSide || [])],
    wing: o.wing, mirrorColor: o.mirrorColor, skirt: o.skirt,
    engine: E, trans, drive: o.drive, radiators,
    exhaust: o.tips ? { tips: o.tips, mufY: o.mufY ?? 0.30 } : null,
    seatX: o.seatX ?? cowlX - 0.72, shifter: o.shifter,
    chapters: o.chapters, stats: o.stats, music: o.music,
  };
}
