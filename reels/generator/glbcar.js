// Loads a real (licensed) GLB car model and plugs it into the x-ray reel pipeline.
// The procedural generator still provides drivetrain internals (turbos, gearbox, shafts ...),
// while the GLB provides body, glass, lights, interior, wheels and (if present) the engine.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildCar as buildGen } from './gen.js';

export async function buildGlbCar(cfg) {
  const G = cfg.glb;
  const gltf = await new GLTFLoader().loadAsync(G.url);
  const root = gltf.scene;
  const holder = new THREE.Group(); holder.add(root);
  root.rotation.y = G.rotY ?? 0;
  holder.updateMatrixWorld(true);
  let bb = new THREE.Box3().setFromObject(holder);
  const s = G.length / (bb.max.x - bb.min.x);
  holder.scale.setScalar(s); holder.updateMatrixWorld(true);
  bb = new THREE.Box3().setFromObject(holder);
  holder.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
  holder.updateMatrixWorld(true);

  // classify meshes
  const isWheel = m => G.wheelRe.test(m.name) || G.wheelRe.test(m.material?.name || '');
  const isEngine = m => G.engineRe && (G.engineRe.test(m.name) || G.engineRe.test(m.material?.name || ''));
  const isHidden = m => G.hideRe && (G.hideRe.test(m.name) || G.hideRe.test(m.material?.name || ''));
  const isCaliper = m => G.caliperRe && (G.caliperRe.test(m.name) || G.caliperRe.test(m.material?.name || ''));
  const meshes = []; root.traverse(o => { if (o.isMesh) meshes.push(o); });
  const wheelBox = new THREE.Box3(), engineBox = new THREE.Box3();
  for (const m of meshes) {
    if (isHidden(m)) { m.visible = false; continue; }
    m.castShadow = true; m.receiveShadow = true;
    if (isWheel(m)) wheelBox.union(new THREE.Box3().setFromObject(m));
    if (isEngine(m)) engineBox.union(new THREE.Box3().setFromObject(m));
  }
  // align the procedural chassis with the real wheel positions
  const r = (wheelBox.max.y - wheelBox.min.y) / 2;
  const D = cfg.dim;
  D.XF = bb.max.x - bb.min.x > 0 ? G.length / 2 : D.XF; D.XR = -G.length / 2;
  D.WF = wheelBox.max.x - r; D.WR = wheelBox.min.x + r; D.RF = D.RR = r;
  D.WZF = D.WZR = wheelBox.max.z - 0.13;
  if (!engineBox.isEmpty()) {
    const ec = engineBox.getCenter(new THREE.Vector3());
    cfg.engine.x ??= ec.x; cfg.engine.y ??= Math.max(0.35, engineBox.min.y + 0.15);
  }
  cfg.exhaust = null;
  const C = buildGen(cfg);

  // strip everything procedural that the real model replaces
  const drop = new Set([...C.clipSolid, ...C.clipXray]);
  for (const w of C.wheels) drop.add(w.parent);
  if (!engineBox.isEmpty() && G.engineRe) for (const n of ['engine', 'crank']) for (const m of C.parts[n] || []) drop.add(m);
  for (const o of drop) o.parent && o.parent.remove(o);
  C.car.children.filter(o => o.isMesh && o.material?.isMeshBasicMaterial).forEach(o => C.car.remove(o));

  C.car.add(holder);
  const parts = { ...C.parts };
  for (const n of ['wheels', 'brakes', 'rearWheels']) parts[n] = [];
  if (!engineBox.isEmpty() && G.engineRe) { parts.engine = []; parts.crank = []; }
  const clipSolid = [], clipXray = [];
  for (const m of meshes) {
    if (!m.visible) continue;
    if (isWheel(m)) { (isCaliper(m) ? parts.brakes : parts.wheels).push(m); if (new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).x < 0) parts.rearWheels.push(m); continue; }
    if (isEngine(m)) { parts.engine.push(m); continue; }
    clipSolid.push(m);
    // ghost shell for the x-ray look: only reasonably large outer-skin meshes
    const tri = (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3;
    if (tri >= (G.xrayMinTris ?? 300) && !(G.interiorRe && G.interiorRe.test(m.name))) {
      const x = new THREE.Mesh(m.geometry, C.xrayMat); x.matrixAutoUpdate = false; x.matrix.copy(m.matrix);
      m.parent.add(x); clipXray.push(x);
    }
  }
  return { ...C, parts, clipSolid, clipXray, wheels: [], steerRear: () => {} };
}
