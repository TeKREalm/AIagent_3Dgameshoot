import * as THREE from 'three';
import { ActiveSmoke, MapBox, MapDefinition, MapRamp, Vec3 } from '../types';
import { getMapMaterial } from './textures';

export interface AABB {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  blocksBullets: boolean;
  blocksVision: boolean;
  collidable: boolean;
}

export interface BuiltMap {
  def: MapDefinition;
  group: THREE.Group;
  aabbs: AABB[];
  ramps: MapRamp[];
  resolveMovement: (
    pos: Vec3,
    vel: Vec3,
    radius: number,
    height: number,
    dt: number
  ) => { grounded: boolean };
  raycast: (
    origin: Vec3,
    dir: Vec3,
    maxDist: number,
    mode: 'bullet' | 'vision'
  ) => { hit: boolean; dist: number; point: Vec3; normal: Vec3 };
  isVisionBlockedBySmoke: (from: Vec3, to: Vec3, smokes: ActiveSmoke[]) => boolean;
}

export function getRampHeightAt(ramp: MapRamp, x: number, z: number): number | null {
  const halfW = ramp.w / 2;
  const halfD = ramp.d / 2;
  const minX = ramp.x - halfW;
  const maxX = ramp.x + halfW;
  const minZ = ramp.z - halfD;
  const maxZ = ramp.z + halfD;
  if (x < minX || x > maxX || z < minZ || z > maxZ) return null;

  let t = 0;
  switch (ramp.dir) {
    case 'N': // going up towards -Z
      t = (maxZ - z) / ramp.d;
      break;
    case 'S': // going up towards +Z
      t = (z - minZ) / ramp.d;
      break;
    case 'E': // going up towards +X
      t = (x - minX) / ramp.w;
      break;
    case 'W': // going up towards -X
      t = (maxX - x) / ramp.w;
      break;
  }
  t = Math.max(0, Math.min(1, t));
  return ramp.yStart + (ramp.yEnd - ramp.yStart) * t;
}

function rayIntersectAABB(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  box: AABB,
  maxDist: number
): { dist: number; normal: Vec3 } | null {
  let tmin = 0;
  let tmax = maxDist;
  let nx = 0;
  let ny = 0;
  let nz = 0;

  // X slab
  if (Math.abs(dx) < 1e-8) {
    if (ox < box.minX || ox > box.maxX) return null;
  } else {
    const inv = 1 / dx;
    let t1 = (box.minX - ox) * inv;
    let t2 = (box.maxX - ox) * inv;
    let nSign = -1;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
      nSign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      nx = nSign;
      ny = 0;
      nz = 0;
    }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }

  // Y slab
  if (Math.abs(dy) < 1e-8) {
    if (oy < box.minY || oy > box.maxY) return null;
  } else {
    const inv = 1 / dy;
    let t1 = (box.minY - oy) * inv;
    let t2 = (box.maxY - oy) * inv;
    let nSign = -1;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
      nSign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      nx = 0;
      ny = nSign;
      nz = 0;
    }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }

  // Z slab
  if (Math.abs(dz) < 1e-8) {
    if (oz < box.minZ || oz > box.maxZ) return null;
  } else {
    const inv = 1 / dz;
    let t1 = (box.minZ - oz) * inv;
    let t2 = (box.maxZ - oz) * inv;
    let nSign = -1;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
      nSign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      nx = 0;
      ny = 0;
      nz = nSign;
    }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }

  if (tmin < 0 || tmin > maxDist) return null;
  return { dist: tmin, normal: { x: nx, y: ny, z: nz } };
}

export function buildMap(def: MapDefinition): BuiltMap {
  const group = new THREE.Group();
  const aabbs: AABB[] = [];

  // Lighting
  const hemi = new THREE.HemisphereLight(def.ambientColor, 0x262a33, def.ambientIntensity);
  group.add(hemi);

  const sun = new THREE.DirectionalLight(def.sunColor, def.sunIntensity);
  sun.position.set(35, 65, 28);
  sun.castShadow = false; // keep 60+ FPS across all laptops
  group.add(sun);

  const fillLight = new THREE.DirectionalLight(0xa5c4ff, 0.35);
  fillLight.position.set(-40, 28, -30);
  group.add(fillLight);

  // Build Boxes
  for (const b of def.boxes) {
    const geom = new THREE.BoxGeometry(b.w, b.h, b.d);
    const mat = getMapMaterial(b.mat, b.transparent ?? false, b.opacity ?? 1);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(b.x, b.y + b.h / 2, b.z);
    group.add(mesh);

    const collidable = b.collidable ?? true;
    const blocksBullets = b.blocksBullets ?? true;
    const blocksVision = b.blocksVision ?? !b.transparent;

    if (collidable || blocksBullets || blocksVision) {
      aabbs.push({
        minX: b.x - b.w / 2,
        maxX: b.x + b.w / 2,
        minY: b.y,
        maxY: b.y + b.h,
        minZ: b.z - b.d / 2,
        maxZ: b.z + b.d / 2,
        blocksBullets,
        blocksVision,
        collidable,
      });
    }
  }

  // Build Ramps (stepped / sloped visual + thin slab collision for bullets)
  for (const r of def.ramps) {
    const steps = Math.max(8, Math.ceil(Math.abs(r.yEnd - r.yStart) * 3.5));
    const mat = getMapMaterial(r.mat);
    const rampGroup = new THREE.Group();
    const dy = r.yEnd - r.yStart;
    const thickness = 0.25;

    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1) / steps;
      const tm = (t0 + t1) * 0.5;
      const yStep = r.yStart + dy * tm;
      let sw = r.w;
      let sd = r.d;
      let sx = r.x;
      let sz = r.z;

      if (r.dir === 'N') {
        sd = r.d / steps + 0.04;
        sz = r.z + r.d / 2 - r.d * tm;
      } else if (r.dir === 'S') {
        sd = r.d / steps + 0.04;
        sz = r.z - r.d / 2 + r.d * tm;
      } else if (r.dir === 'E') {
        sw = r.w / steps + 0.04;
        sx = r.x - r.w / 2 + r.w * tm;
      } else {
        sw = r.w / steps + 0.04;
        sx = r.x + r.w / 2 - r.w * tm;
      }

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(sw, thickness, sd), mat);
      mesh.position.set(sx, yStep - thickness / 2, sz);
      rampGroup.add(mesh);

      // Add light bullet-blocking slabs every 2 steps so bullets don't shoot through stairs
      if (i % 2 === 0) {
        aabbs.push({
          minX: sx - sw / 2,
          maxX: sx + sw / 2,
          minY: yStep - 0.5,
          maxY: yStep - 0.02,
          minZ: sz - sd / 2,
          maxZ: sz + sd / 2,
          blocksBullets: true,
          blocksVision: true,
          collidable: false,
        });
      }
    }
    group.add(rampGroup);
  }

  // Build Bushes (non-collidable crouch cover)
  for (const bush of def.bushes) {
    const bMat = new THREE.MeshStandardMaterial({
      color: bush.color ?? 0x2f6b29,
      roughness: 0.92,
      transparent: true,
      opacity: 0.88,
    });
    const geom = new THREE.DodecahedronGeometry(bush.radius, 1);
    const mesh = new THREE.Mesh(geom, bMat);
    mesh.scale.set(1, bush.height / (bush.radius * 2), 1);
    mesh.position.set(bush.x, bush.y + bush.height * 0.45, bush.z);
    group.add(mesh);
  }

  // Cash Stash floor pads (visual hint for strategic cash points)
  const padGeo = new THREE.CylinderGeometry(0.85, 0.95, 0.06, 16);
  const padMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0x78350f,
    roughness: 0.4,
    metalness: 0.5,
  });
  for (const st of def.cashStashes) {
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.set(st.x, st.y + 0.03, st.z);
    group.add(pad);
  }

  const resolveMovement = (
    pos: Vec3,
    vel: Vec3,
    radius: number,
    height: number,
    dt: number
  ): { grounded: boolean } => {
    const GRAVITY = -22.5;
    vel.y += GRAVITY * dt;

    // 1. Move X & resolve X collisions (allow step-up <= 0.45m)
    pos.x += vel.x * dt;
    for (const box of aabbs) {
      if (!box.collidable) continue;
      if (pos.y + height <= box.minY + 0.05 || pos.y >= box.maxY - 0.46) continue;
      if (pos.z + radius <= box.minZ || pos.z - radius >= box.maxZ) continue;
      if (pos.x + radius > box.minX && pos.x - radius < box.maxX) {
        if (vel.x > 0) pos.x = box.minX - radius;
        else if (vel.x < 0) pos.x = box.maxX + radius;
        else {
          const pushL = Math.abs(pos.x + radius - box.minX);
          const pushR = Math.abs(box.maxX - (pos.x - radius));
          pos.x = pushL < pushR ? box.minX - radius : box.maxX + radius;
        }
        vel.x = 0;
      }
    }

    // 2. Move Z & resolve Z collisions
    pos.z += vel.z * dt;
    for (const box of aabbs) {
      if (!box.collidable) continue;
      if (pos.y + height <= box.minY + 0.05 || pos.y >= box.maxY - 0.46) continue;
      if (pos.x + radius <= box.minX || pos.x - radius >= box.maxX) continue;
      if (pos.z + radius > box.minZ && pos.z - radius < box.maxZ) {
        if (vel.z > 0) pos.z = box.minZ - radius;
        else if (vel.z < 0) pos.z = box.maxZ + radius;
        else {
          const pushN = Math.abs(pos.z + radius - box.minZ);
          const pushS = Math.abs(box.maxZ - (pos.z - radius));
          pos.z = pushN < pushS ? box.minZ - radius : box.maxZ + radius;
        }
        vel.z = 0;
      }
    }

    // 3. Clamp to world bounds
    pos.x = Math.max(def.bounds.minX + radius, Math.min(def.bounds.maxX - radius, pos.x));
    pos.z = Math.max(def.bounds.minZ + radius, Math.min(def.bounds.maxZ - radius, pos.z));

    // 4. Move Y & resolve floor / ceiling / ramps
    const prevY = pos.y;
    pos.y += vel.y * dt;
    let grounded = false;

    // Check Ramps first
    let bestRampY = -Infinity;
    for (const ramp of def.ramps) {
      const ry = getRampHeightAt(ramp, pos.x, pos.z);
      if (ry !== null) {
        // Attach to ramp if feet are near or slightly above/below slope
        if (prevY >= ry - 0.7 && pos.y <= ry + 0.35 && vel.y <= 3.0) {
          if (ry > bestRampY) bestRampY = ry;
        }
      }
    }
    if (bestRampY > -Infinity) {
      pos.y = bestRampY;
      if (vel.y < 0) vel.y = 0;
      grounded = true;
    }

    // Check Boxes vertical (floors & ceilings & step-up)
    for (const box of aabbs) {
      if (!box.collidable) continue;
      if (pos.x + radius <= box.minX + 0.02 || pos.x - radius >= box.maxX - 0.02) continue;
      if (pos.z + radius <= box.minZ + 0.02 || pos.z - radius >= box.maxZ - 0.02) continue;

      // Landing on top or stepping up low obstacle
      if (vel.y <= 0 && prevY >= box.maxY - 0.48 && pos.y <= box.maxY) {
        pos.y = box.maxY;
        vel.y = 0;
        grounded = true;
      } else if (vel.y > 0 && prevY + height <= box.minY + 0.15 && pos.y + height > box.minY) {
        // Hitting ceiling
        pos.y = box.minY - height;
        vel.y = 0;
      }
    }

    // Safety floor catch
    if (pos.y < -15) {
      pos.y = 0.5;
      vel.y = 0;
      grounded = true;
    }

    return { grounded };
  };

  const raycast = (
    origin: Vec3,
    dir: Vec3,
    maxDist: number,
    mode: 'bullet' | 'vision'
  ): { hit: boolean; dist: number; point: Vec3; normal: Vec3 } => {
    let bestDist = maxDist;
    let hit = false;
    let bestNormal: Vec3 = { x: 0, y: 1, z: 0 };

    for (const box of aabbs) {
      if (mode === 'bullet' && !box.blocksBullets) continue;
      if (mode === 'vision' && !box.blocksVision) continue;
      const res = rayIntersectAABB(
        origin.x,
        origin.y,
        origin.z,
        dir.x,
        dir.y,
        dir.z,
        box,
        bestDist
      );
      if (res && res.dist < bestDist) {
        bestDist = res.dist;
        bestNormal = res.normal;
        hit = true;
      }
    }

    return {
      hit,
      dist: bestDist,
      point: {
        x: origin.x + dir.x * bestDist,
        y: origin.y + dir.y * bestDist,
        z: origin.z + dir.z * bestDist,
      },
      normal: bestNormal,
    };
  };

  const isVisionBlockedBySmoke = (from: Vec3, to: Vec3, smokes: ActiveSmoke[]): boolean => {
    if (smokes.length === 0) return false;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dz = to.z - from.z;
    const lenSq = dx * dx + dy * dy + dz * dz;
    if (lenSq < 1e-6) return false;

    for (const s of smokes) {
      const t = Math.max(
        0,
        Math.min(1, ((s.x - from.x) * dx + (s.y + 1.2 - from.y) * dy + (s.z - from.z) * dz) / lenSq)
      );
      const px = from.x + dx * t - s.x;
      const py = from.y + dy * t - (s.y + 1.2);
      const pz = from.z + dz * t - s.z;
      const r = s.radius * 0.85;
      if (px * px + py * py + pz * pz <= r * r) return true;
    }
    return false;
  };

  return {
    def,
    group,
    aabbs,
    ramps: def.ramps,
    resolveMovement,
    raycast,
    isVisionBlockedBySmoke,
  };
}

// Helper for map definitions to create perimeter walls cleanly
export function addPerimeterWalls(
  boxes: MapBox[],
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  yBase: number,
  height: number,
  mat: string,
  thickness = 1.2
) {
  const w = maxX - minX;
  const d = maxZ - minZ;
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  boxes.push(
    { x: cx, y: yBase, z: minZ - thickness / 2, w: w + thickness * 2, h: height, d: thickness, mat },
    { x: cx, y: yBase, z: maxZ + thickness / 2, w: w + thickness * 2, h: height, d: thickness, mat },
    { x: minX - thickness / 2, y: yBase, z: cz, w: thickness, h: height, d, mat },
    { x: maxX + thickness / 2, y: yBase, z: cz, w: thickness, h: height, d, mat }
  );
}
