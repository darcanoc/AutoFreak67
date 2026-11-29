// Procedural forest road. The car stays at the origin; the world scrolls past it (-x direction).
import * as THREE from 'three';

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

export function buildForest(scene, opts = {}) {
  const R = rng(opts.seed ?? 42);
  const TILE = 160; // repeat length of the scrolling world
  const g = new THREE.Group(); scene.add(g);

  // sky + fog: late-afternoon forest light
  const sky = new THREE.Color(opts.sky ?? '#a9bccb');
  scene.background = sky.clone(); scene.fog = new THREE.Fog(sky.clone(), 22, 95);

  const hemi = new THREE.HemisphereLight(0xcfe3ff, 0x2f3a22, 0.9); scene.add(hemi);

  // ground (grass / forest floor), road, shoulders
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x3d4a2a, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; ground.receiveShadow = true; g.add(ground);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(400, 7.2), new THREE.MeshStandardMaterial({ color: 0x2c2d30, roughness: 0.85 }));
  road.rotation.x = -Math.PI / 2; road.position.y = 0.0; road.receiveShadow = true; g.add(road);
  for (const z of [-3.75, 3.75]) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.9), new THREE.MeshStandardMaterial({ color: 0x5a523f, roughness: 1 })); sh.rotation.x = -Math.PI / 2; sh.position.set(0, 0.003, z); sh.receiveShadow = true; g.add(sh); }
  for (const z of [-3.35, 3.35]) { const ln = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.12), new THREE.MeshStandardMaterial({ color: 0xd9dcd6, roughness: 0.6 })); ln.rotation.x = -Math.PI / 2; ln.position.set(0, 0.004, z); g.add(ln); }

  // scrolling items: centre dashes, trees, rocks, ferns
  const movers = []; // {mesh: InstancedMesh, items:[{x0, y, z, s, ry}]}
  const dummy = new THREE.Object3D();
  function addInstanced(geo, mat, items, shadow = false) {
    const im = new THREE.InstancedMesh(geo, mat, items.length); im.castShadow = shadow; im.receiveShadow = true;
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); g.add(im); movers.push({ im, items }); return im;
  }
  const dashes = []; for (let x = -TILE / 2; x < TILE / 2; x += 6) dashes.push({ x0: x, y: 0.005, z: 0, s: [3, 1, 1], ry: 0 });
  addInstanced(new THREE.BoxGeometry(1, 0.002, 0.12), new THREE.MeshStandardMaterial({ color: 0xe8e8e0, roughness: 0.6 }), dashes);

  // tree placement: dense on the far side (background), sparse near side beyond the camera
  const trees = [];
  for (let i = 0; i < 520; i++) {
    const far = i < 430;
    const z = far ? -(6 + Math.pow(R(), 0.7) * 55) : 17 + R() * 40;
    trees.push({ x0: -TILE / 2 + R() * TILE, y: 0, z, s: 0.7 + R() * 0.9, ry: R() * 6.28, conifer: R() < 0.72 });
  }
  // a few trees on the near verge, far enough ahead/behind not to block the car
  const con = trees.filter(t => t.conifer), dec = trees.filter(t => !t.conifer);
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.26, 2.6, 7); trunkGeo.translate(0, 1.3, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 1 });
  addInstanced(trunkGeo, trunkMat, trees.map(t => ({ ...t })));
  // conifer: three stacked cones merged into one geometry
  const cones = [[2.2, 3.4, 2.2], [1.7, 3.0, 4.0], [1.15, 2.6, 5.6]].map(([r, h, y]) => { const c = new THREE.ConeGeometry(r, h, 9); c.translate(0, y, 0); return c; });
  const conGeo = mergeGeos(cones);
  addInstanced(conGeo, new THREE.MeshStandardMaterial({ color: 0x24402a, roughness: 0.95, flatShading: true }), con);
  const decGeo = new THREE.IcosahedronGeometry(2.2, 1); decGeo.translate(0, 4.2, 0);
  addInstanced(decGeo, new THREE.MeshStandardMaterial({ color: 0x4b6b2e, roughness: 0.95, flatShading: true }), dec);
  const rocks = []; for (let i = 0; i < 80; i++) rocks.push({ x0: -TILE / 2 + R() * TILE, y: 0, z: (R() < 0.5 ? -1 : 1) * (4.6 + R() * 8), s: 0.25 + R() * 0.6, ry: R() * 6.28 });
  addInstanced(new THREE.DodecahedronGeometry(0.6, 0), new THREE.MeshStandardMaterial({ color: 0x77736a, roughness: 1, flatShading: true }), rocks);
  const ferns = []; for (let i = 0; i < 260; i++) ferns.push({ x0: -TILE / 2 + R() * TILE, y: 0, z: (R() < 0.6 ? -1 : 1) * (4.4 + R() * 14), s: 0.4 + R() * 0.7, ry: R() * 6.28 });
  const fernGeo = new THREE.ConeGeometry(0.7, 0.6, 6); fernGeo.translate(0, 0.25, 0);
  addInstanced(fernGeo, new THREE.MeshStandardMaterial({ color: 0x3f5f2a, roughness: 1, flatShading: true }), ferns);

  function update(dist) {
    for (const { im, items } of movers) {
      items.forEach((it, i) => {
        let x = ((it.x0 - dist) % TILE + TILE * 1.5) % TILE - TILE / 2;
        const s = it.s; dummy.position.set(x, it.y, it.z); dummy.rotation.set(0, it.ry, 0);
        if (Array.isArray(s)) dummy.scale.set(...s); else dummy.scale.setScalar(s);
        dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
    }
  }
  update(0);
  return { group: g, update, hemi };
}

function mergeGeos(list) {
  const pos = [], nrm = [];
  for (const g0 of list) { const g = g0.toNonIndexed(); pos.push(...g.attributes.position.array); nrm.push(...g.attributes.normal.array); }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); return out;
}

// Group the wheel meshes of a GLB car into 4 spinning pivots (calipers stay fixed).
export function makeWheelPivots(carGroup, wheelMeshes, caliperMeshes) {
  const THREEv = THREE; carGroup.updateMatrixWorld(true);
  const groups = { FL: [], FR: [], RL: [], RR: [] };
  for (const m of wheelMeshes) {
    if (caliperMeshes.includes(m)) continue;
    const c = new THREEv.Box3().setFromObject(m).getCenter(new THREEv.Vector3());
    groups[(c.x > 0 ? 'F' : 'R') + (c.z > 0 ? 'L' : 'R')].push(m);
  }
  const pivots = [];
  for (const k in groups) {
    const ms = groups[k]; if (!ms.length) continue;
    const bb = new THREEv.Box3(); ms.forEach(m => bb.union(new THREEv.Box3().setFromObject(m)));
    const ctr = bb.getCenter(new THREEv.Vector3());
    const pivot = new THREEv.Group(); pivot.position.copy(ctr); carGroup.add(pivot); carGroup.updateMatrixWorld(true);
    for (const m of ms) pivot.attach(m);
    pivots.push(pivot);
  }
  return pivots;
}
