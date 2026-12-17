import * as THREE from 'three';
import { ECONOMY, calcDeathCashDrop, clampCash } from '../config/economy';
import { WEAPONS } from '../config/weapons';
import { BuiltMap } from '../maps/MapBuilder';
import {
  ActiveFire,
  ActiveGrenade,
  ActiveSmoke,
  AnyWeaponId,
  GrenadeId,
  KillFeedEntry,
  PlayerState,
  Vec3,
} from '../types';
import { sound } from './SoundSystem';

interface TracerEffect {
  line: THREE.Line;
  expiresAt: number;
}

interface BurstEffect {
  mesh: THREE.Mesh;
  createdAt: number;
  duration: number;
  maxScale: number;
}

export interface CombatCallbacks {
  onKill: (entry: KillFeedEntry, victim: PlayerState, dropPos: Vec3, dropAmount: number) => void;
  onLocalHitConfirm: (headshot: boolean, killed: boolean, blockedByShield: boolean) => void;
  onLocalDamaged: (attackerPos: Vec3, damage: number) => void;
  onLocalFlash: (intensity: number, duration: number) => void;
}

function getEyeHeight(p: PlayerState): number {
  return p.crouch ? 1.05 : 1.56;
}

export function getActiveWeaponId(p: PlayerState): AnyWeaponId | null {
  if (p.activeSlot === 1) return p.primaryId;
  if (p.activeSlot === 2) return p.secondaryId;
  if (p.activeSlot === 3) return p.meleeId;
  if (p.activeSlot === 4) return p.grenades[p.activeGrenadeIdx] ?? null;
  return null;
}

export class CombatSystem {
  private scene: THREE.Scene;
  private tracers: TracerEffect[] = [];
  private bursts: BurstEffect[] = [];

  public grenades: ActiveGrenade[] = [];
  private grenadeMeshes = new Map<string, THREE.Mesh>();

  public smokes: ActiveSmoke[] = [];
  private smokeMeshes = new Map<string, THREE.Group>();

  public fires: ActiveFire[] = [];
  private fireMeshes = new Map<string, THREE.Group>();

  private idSeq = 1;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public clearAllEffects() {
    for (const t of this.tracers) this.scene.remove(t.line);
    this.tracers = [];
    for (const b of this.bursts) this.scene.remove(b.mesh);
    this.bursts = [];
    for (const m of this.grenadeMeshes.values()) this.scene.remove(m);
    this.grenadeMeshes.clear();
    this.grenades = [];
    for (const m of this.smokeMeshes.values()) this.scene.remove(m);
    this.smokeMeshes.clear();
    this.smokes = [];
    for (const m of this.fireMeshes.values()) this.scene.remove(m);
    this.fireMeshes.clear();
    this.fires = [];
  }

  public addTracer(from: Vec3, to: Vec3, color = 0xffe082) {
    const geom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(from.x, from.y, from.z),
      new THREE.Vector3(to.x, to.y, to.z),
    ]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.78 });
    const line = new THREE.Line(geom, mat);
    this.scene.add(line);
    this.tracers.push({ line, expiresAt: performance.now() + 85 });
  }

  private spawnBurst(pos: Vec3, color: number, maxScale: number, durationMs: number) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 14, 10),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 })
    );
    mesh.position.set(pos.x, pos.y, pos.z);
    mesh.scale.setScalar(0.2);
    this.scene.add(mesh);
    this.bursts.push({
      mesh,
      createdAt: performance.now(),
      duration: durationMs,
      maxScale,
    });
  }

  public performAttack(
    shooter: PlayerState,
    players: Map<string, PlayerState>,
    map: BuiltMap,
    localId: string,
    isScoped: boolean,
    isMoving: boolean,
    callbacks: CombatCallbacks,
    isAuthority: boolean
  ): { fired: boolean; recoilPitch: number; recoilYaw: number } {
    const now = performance.now() / 1000;
    if (!shooter.alive || now < shooter.nextFireAt || now < shooter.reloadingUntil) {
      return { fired: false, recoilPitch: 0, recoilYaw: 0 };
    }

    const wId = getActiveWeaponId(shooter);
    if (!wId) return { fired: false, recoilPitch: 0, recoilYaw: 0 };
    const spec = WEAPONS[wId];

    // Cancel healing on attack
    shooter.healUntil = 0;

    // 1. Throw Grenade
    if (spec.kind === 'grenade') {
      const gId = wId as GrenadeId;
      shooter.nextFireAt = now + 0.75;
      shooter.grenades.splice(shooter.activeGrenadeIdx, 1);
      if (shooter.activeGrenadeIdx >= shooter.grenades.length) {
        shooter.activeGrenadeIdx = Math.max(0, shooter.grenades.length - 1);
      }
      if (shooter.grenades.length === 0) {
        shooter.activeSlot = shooter.primaryId ? 1 : shooter.secondaryId ? 2 : 3;
      }

      const dir = this.yawPitchToDir(shooter.yaw, shooter.pitch + 0.14);
      const throwSpeed = gId === 'molotov' ? 19 : 21;
      this.spawnGrenade({
        id: `g_${this.idSeq++}`,
        type: gId,
        ownerId: shooter.id,
        ownerTeam: shooter.team,
        x: shooter.x + dir.x * 0.6,
        y: shooter.y + getEyeHeight(shooter) - 0.1,
        z: shooter.z + dir.z * 0.6,
        vx: dir.x * throwSpeed + shooter.vx * 0.35,
        vy: dir.y * throwSpeed + 3.2,
        vz: dir.z * throwSpeed + shooter.vz * 0.35,
        fuseAt: now + (gId === 'flash' ? 1.5 : gId === 'molotov' ? 3.5 : 1.8),
        bounces: 0,
      });
      if (shooter.id === localId) sound.playMelee(false);
      return { fired: true, recoilPitch: 0.01, recoilYaw: 0 };
    }

    // 2. Melee / Shield Bash
    if (spec.kind === 'melee' || spec.kind === 'shield') {
      shooter.nextFireAt = now + 1 / spec.fireRate;
      const localP = players.get(localId);
      if (localP) {
        const dist = Math.hypot(shooter.x - localP.x, shooter.z - localP.z);
        if (dist < 14) sound.playMelee(spec.kind === 'shield');
      }

      if (isAuthority) {
        const eye: Vec3 = { x: shooter.x, y: shooter.y + getEyeHeight(shooter), z: shooter.z };
        const dir = this.yawPitchToDir(shooter.yaw, shooter.pitch);
        const hit = this.raycastPlayers(eye, dir, spec.range, shooter, players, map);
        if (hit) {
          // Check backstab!
          const victimForwardX = -Math.sin(hit.victim.yaw);
          const victimForwardZ = -Math.cos(hit.victim.yaw);
          const dot = dir.x * victimForwardX + dir.z * victimForwardZ;
          const isBackstab = dot > 0.45 && spec.backstabDamage !== undefined;
          let dmg = isBackstab ? spec.backstabDamage! : spec.damage;
          const isMachete = spec.id === 'machete';

          // Shield bash knockback
          if (spec.kind === 'shield') {
            hit.victim.vx += dir.x * 7.5;
            hit.victim.vz += dir.z * 7.5;
            hit.victim.vy += 2.5;
          }

          this.applyDamage(
            shooter,
            hit.victim,
            dmg,
            spec.id,
            false,
            isMachete ? 2.0 : 1.0,
            false,
            players,
            localId,
            callbacks
          );
        }
      }
      return { fired: true, recoilPitch: 0.015, recoilYaw: 0 };
    }

    // 3. Firearm
    const ammoState = shooter.ammo[wId];
    if (!ammoState || ammoState.mag <= 0) {
      this.startReload(shooter, wId, shooter.id === localId);
      return { fired: false, recoilPitch: 0, recoilYaw: 0 };
    }

    const shotsToFire = Math.min(ammoState.mag, spec.burstCount ?? 1);
    ammoState.mag -= shotsToFire;
    shooter.nextFireAt = now + 1 / spec.fireRate;

    // Sound with 3D attenuation
    const listener = players.get(localId);
    const listenDist = listener
      ? Math.hypot(shooter.x - listener.x, shooter.y - listener.y, shooter.z - listener.z)
      : 0;
    if (listenDist < 75) {
      sound.playGunshot(spec.kind, shooter.id === localId ? 0 : listenDist);
    }

    const eye: Vec3 = { x: shooter.x, y: shooter.y + getEyeHeight(shooter), z: shooter.z };
    let spread = isScoped && spec.spreadScope !== undefined ? spec.spreadScope : spec.spreadHip;
    if (isMoving && !isScoped) spread += spec.spreadMove;
    if (shooter.crouch) spread *= 0.65;
    if (now < shooter.flashUntil && shooter.flashIntensity >= 0.35) {
      spread += 0.14 * shooter.flashIntensity; // 依閃光強度影響準度
    }

    const totalRays = spec.pellets * shotsToFire;
    for (let i = 0; i < totalRays; i++) {
      const sx = (Math.random() - 0.5) * 2 * spread;
      const sy = (Math.random() - 0.5) * 2 * spread;
      const dir = this.yawPitchToDir(shooter.yaw + sx, shooter.pitch + sy);

      const mapHit = map.raycast(eye, dir, spec.range, 'bullet');
      const maxPlayerDist = mapHit.hit ? mapHit.dist : spec.range;
      const playerHit = this.raycastPlayers(eye, dir, maxPlayerDist, shooter, players, map);

      const endPoint = playerHit ? playerHit.point : mapHit.point;
      // Draw visual tracer slightly offset from eye
      const muzzle: Vec3 = {
        x: eye.x + dir.x * 0.65,
        y: eye.y - 0.12 + dir.y * 0.65,
        z: eye.z + dir.z * 0.65,
      };
      if (i % Math.max(1, Math.floor(spec.pellets / 3)) === 0) {
        this.addTracer(muzzle, endPoint, shooter.team === 'red' ? 0xffb74d : 0x7dd3fc);
      }

      if (playerHit && isAuthority) {
        // Distance damage falloff
        let dmg = spec.damage;
        if (playerHit.dist > spec.falloffStart) {
          const t = Math.min(1, (playerHit.dist - spec.falloffStart) / Math.max(1, spec.range - spec.falloffStart));
          dmg *= 1 - t * (spec.kind === 'shotgun' ? 0.72 : 0.35);
        }
        if (playerHit.zone === 'head') dmg *= spec.headshotMult;
        else if (playerHit.zone === 'limb') dmg *= 0.75;

        this.applyDamage(
          shooter,
          playerHit.victim,
          dmg,
          wId,
          playerHit.zone === 'head',
          1.0,
          false,
          players,
          localId,
          callbacks
        );
      }
    }

    // Auto-reload if magazine empty
    if (ammoState.mag <= 0 && ammoState.reserve > 0) {
      this.startReload(shooter, wId, shooter.id === localId);
    }

    const rYaw = (Math.random() - 0.5) * 2 * spec.recoilYaw;
    return { fired: true, recoilPitch: spec.recoilPitch, recoilYaw: rYaw };
  }

  public startReload(p: PlayerState, wId: AnyWeaponId | null, playAudio: boolean) {
    if (!wId) return;
    const spec = WEAPONS[wId];
    if (spec.magSize <= 1 || spec.reloadTime <= 0) return;
    const ammo = p.ammo[wId];
    if (!ammo || ammo.mag >= spec.magSize || ammo.reserve <= 0) return;
    const now = performance.now() / 1000;
    if (now < p.reloadingUntil) return;
    p.reloadingUntil = now + spec.reloadTime;
    if (playAudio) sound.playReload();
  }

  public finishReloadIfReady(p: PlayerState) {
    if (p.reloadingUntil <= 0) return;
    const now = performance.now() / 1000;
    if (now < p.reloadingUntil) return;
    p.reloadingUntil = 0;
    const wId = getActiveWeaponId(p);
    if (!wId) return;
    const spec = WEAPONS[wId];
    const ammo = p.ammo[wId];
    if (!ammo) return;
    const need = spec.magSize - ammo.mag;
    const take = Math.min(need, ammo.reserve);
    ammo.mag += take;
    ammo.reserve -= take;
  }

  private raycastPlayers(
    origin: Vec3,
    dir: Vec3,
    maxDist: number,
    shooter: PlayerState,
    players: Map<string, PlayerState>,
    _map: BuiltMap
  ): { victim: PlayerState; dist: number; point: Vec3; zone: 'head' | 'torso' | 'limb' } | null {
    let best: { victim: PlayerState; dist: number; point: Vec3; zone: 'head' | 'torso' | 'limb' } | null = null;

    for (const p of players.values()) {
      if (!p.alive || p.id === shooter.id || p.team === shooter.team) continue;

      const crouchOff = p.crouch ? -0.35 : 0;
      const headCenter: Vec3 = { x: p.x, y: p.y + 1.56 + crouchOff, z: p.z };
      const torsoCenter: Vec3 = { x: p.x, y: p.y + 1.05 + crouchOff, z: p.z };
      const legCenter: Vec3 = { x: p.x, y: p.y + 0.45, z: p.z };

      // Check Head sphere (r = 0.25)
      const hDist = this.raySphere(origin, dir, headCenter, 0.25, maxDist);
      if (hDist !== null && (!best || hDist < best.dist)) {
        best = {
          victim: p,
          dist: hDist,
          point: { x: origin.x + dir.x * hDist, y: origin.y + dir.y * hDist, z: origin.z + dir.z * hDist },
          zone: 'head',
        };
      }

      // Check Torso sphere (r = 0.40)
      const tDist = this.raySphere(origin, dir, torsoCenter, 0.4, maxDist);
      if (tDist !== null && (!best || tDist < best.dist)) {
        best = {
          victim: p,
          dist: tDist,
          point: { x: origin.x + dir.x * tDist, y: origin.y + dir.y * tDist, z: origin.z + dir.z * tDist },
          zone: 'torso',
        };
      }

      // Check Legs sphere (r = 0.34)
      const lDist = this.raySphere(origin, dir, legCenter, 0.34, maxDist);
      if (lDist !== null && (!best || lDist < best.dist)) {
        best = {
          victim: p,
          dist: lDist,
          point: { x: origin.x + dir.x * lDist, y: origin.y + dir.y * lDist, z: origin.z + dir.z * lDist },
          zone: 'limb',
        };
      }
    }
    return best;
  }

  private raySphere(origin: Vec3, dir: Vec3, center: Vec3, radius: number, maxDist: number): number | null {
    const ox = origin.x - center.x;
    const oy = origin.y - center.y;
    const oz = origin.z - center.z;
    const b = ox * dir.x + oy * dir.y + oz * dir.z;
    const c = ox * ox + oy * oy + oz * oz - radius * radius;
    const disc = b * b - c;
    if (disc < 0) return null;
    const t = -b - Math.sqrt(disc);
    if (t >= 0 && t <= maxDist) return t;
    return null;
  }

  public applyDamage(
    attacker: PlayerState | null,
    victim: PlayerState,
    rawDamage: number,
    weaponId: AnyWeaponId,
    headshot: boolean,
    shieldDurabilityMult: number,
    ignoreShield: boolean,
    players: Map<string, PlayerState>,
    localId: string,
    callbacks: CombatCallbacks
  ) {
    const now = performance.now() / 1000;
    if (!victim.alive || now < victim.spawnProtectedUntil) return;

    const spec = WEAPONS[weaponId];
    let dmg = rawDamage;
    let blockedByShield = false;

    // 1. Check Ballistic Shield frontal block (85% block when holding riot_shield & facing attacker)
    if (
      !ignoreShield &&
      attacker &&
      victim.activeSlot === 3 &&
      victim.meleeId === 'riot_shield' &&
      victim.shieldHp > 0
    ) {
      const toAttackerX = attacker.x - victim.x;
      const toAttackerZ = attacker.z - victim.z;
      const len = Math.hypot(toAttackerX, toAttackerZ) || 1;
      const vFwdX = -Math.sin(victim.yaw);
      const vFwdZ = -Math.cos(victim.yaw);
      const dot = (toAttackerX / len) * vFwdX + (toAttackerZ / len) * vFwdZ;
      if (dot > 0.35) {
        blockedByShield = true;
        const shieldDmg = Math.round(dmg * shieldDurabilityMult);
        victim.shieldHp = Math.max(0, victim.shieldHp - shieldDmg);
        dmg *= 1 - (WEAPONS.riot_shield.shieldDamageReduction ?? 0.85);
        if (victim.id === localId || attacker.id === localId) {
          sound.playShieldClang();
        }
      }
    }

    // 2. Armor & Helmet Mitigation
    if (headshot && victim.hasHelmet && victim.armor > 0) {
      dmg *= 0.7; // Helmet reduces headshot damage by 30%
    }
    if (victim.armor > 0) {
      const absorbRatio = 0.45 * (1 - spec.armorPen * 0.55);
      const absorbed = Math.min(victim.armor, dmg * absorbRatio);
      victim.armor = Math.max(0, Math.round(victim.armor - absorbed));
      dmg -= absorbed;
    }

    dmg = Math.max(1, Math.round(dmg));
    victim.hp = Math.max(0, victim.hp - dmg);
    victim.lastHitTime = now;

    if (attacker && attacker.id !== victim.id) {
      victim.damageTakenFrom[attacker.id] = (victim.damageTakenFrom[attacker.id] ?? 0) + dmg;
    }

    if (victim.id === localId && attacker) {
      callbacks.onLocalDamaged({ x: attacker.x, y: attacker.y, z: attacker.z }, dmg);
    }

    const killed = victim.hp <= 0;
    if (attacker && attacker.id === localId) {
      callbacks.onLocalHitConfirm(headshot, killed, blockedByShield);
    }

    if (killed) {
      victim.alive = false;
      victim.deaths += 1;
      victim.streak = 0;
      victim.healUntil = 0;
      victim.reloadingUntil = 0;

      // Economy: Killer reward + bonuses
      let totalReward = 0;
      if (attacker && attacker.id !== victim.id && attacker.team !== victim.team) {
        attacker.kills += 1;
        attacker.streak += 1;
        totalReward = ECONOMY.KILL_REWARD;
        if (headshot) totalReward += ECONOMY.HEADSHOT_BONUS;
        if (spec.killBonus) totalReward += spec.killBonus;
        if (attacker.streak >= ECONOMY.STREAK_MIN) totalReward += ECONOMY.STREAK_BONUS;
        attacker.cash = clampCash(attacker.cash + totalReward);
      }

      // Assists
      for (const [aid, dealt] of Object.entries(victim.damageTakenFrom)) {
        if (attacker && aid === attacker.id) continue;
        if (dealt >= ECONOMY.ASSIST_MIN_DAMAGE) {
          const asst = players.get(aid);
          if (asst && asst.team !== victim.team) {
            asst.assists += 1;
            asst.cash = clampCash(asst.cash + ECONOMY.ASSIST_REWARD);
          }
        }
      }
      victim.damageTakenFrom = {};

      // Death cash drop!
      const { dropAmount, victimLoss } = calcDeathCashDrop(victim.cash);
      victim.cash = clampCash(victim.cash - victimLoss);

      const entry: KillFeedEntry = {
        id: `kf_${this.idSeq++}`,
        killerName: attacker ? attacker.name : '環境傷害',
        killerTeam: attacker ? attacker.team : victim.team === 'red' ? 'blue' : 'red',
        victimName: victim.name,
        victimTeam: victim.team,
        weaponName: spec.shortName,
        headshot,
        reward: totalReward,
        time: now,
      };

      callbacks.onKill(entry, victim, { x: victim.x, y: victim.y + 0.15, z: victim.z }, dropAmount);
    }
  }

  public spawnGrenade(g: ActiveGrenade) {
    this.grenades.push(g);
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 10, 8),
      new THREE.MeshStandardMaterial({
        color: WEAPONS[g.type].color,
        emissive: g.type === 'molotov' ? 0xea580c : 0x111111,
        roughness: 0.4,
      })
    );
    mesh.position.set(g.x, g.y, g.z);
    this.scene.add(mesh);
    this.grenadeMeshes.set(g.id, mesh);
  }

  public update(
    dt: number,
    map: BuiltMap,
    players: Map<string, PlayerState>,
    localId: string,
    callbacks: CombatCallbacks,
    isAuthority: boolean
  ) {
    const nowMs = performance.now();
    const now = nowMs / 1000;

    // 1. Update tracers
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      if (nowMs >= this.tracers[i].expiresAt) {
        this.scene.remove(this.tracers[i].line);
        this.tracers[i].line.geometry.dispose();
        this.tracers.splice(i, 1);
      }
    }

    // 2. Update explosion bursts
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      const t = (nowMs - b.createdAt) / b.duration;
      if (t >= 1) {
        this.scene.remove(b.mesh);
        this.bursts.splice(i, 1);
      } else {
        b.mesh.scale.setScalar(0.2 + b.maxScale * t);
        (b.mesh.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - t);
      }
    }

    // 3. Update airborne grenades
    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const g = this.grenades[i];
      g.vy -= 21 * dt;
      const nx = g.x + g.vx * dt;
      const ny = g.y + g.vy * dt;
      const nz = g.z + g.vz * dt;

      // Raycast step against map for bounce
      const dx = nx - g.x;
      const dy = ny - g.y;
      const dz = nz - g.z;
      const stepLen = Math.hypot(dx, dy, dz);
      let bounced = false;
      if (stepLen > 0.001) {
        const hit = map.raycast(
          { x: g.x, y: g.y, z: g.z },
          { x: dx / stepLen, y: dy / stepLen, z: dz / stepLen },
          stepLen + 0.14,
          'bullet'
        );
        if (hit.hit) {
          bounced = true;
          g.bounces += 1;
          g.x = hit.point.x + hit.normal.x * 0.16;
          g.y = hit.point.y + hit.normal.y * 0.16;
          g.z = hit.point.z + hit.normal.z * 0.16;
          const dot = g.vx * hit.normal.x + g.vy * hit.normal.y + g.vz * hit.normal.z;
          g.vx = (g.vx - 2 * dot * hit.normal.x) * 0.52;
          g.vy = (g.vy - 2 * dot * hit.normal.y) * 0.48;
          g.vz = (g.vz - 2 * dot * hit.normal.z) * 0.52;

          // Molotov detonates on ground impact!
          if (g.type === 'molotov' && hit.normal.y > 0.5) {
            g.fuseAt = now;
          }
        }
      }
      if (!bounced) {
        g.x = nx;
        g.y = ny;
        g.z = nz;
      }

      const mesh = this.grenadeMeshes.get(g.id);
      if (mesh) {
        mesh.position.set(g.x, g.y, g.z);
        mesh.rotation.x += dt * 8;
        mesh.rotation.z += dt * 6;
      }

      if (now >= g.fuseAt) {
        this.detonateGrenade(g, map, players, localId, callbacks, isAuthority);
        if (mesh) {
          this.scene.remove(mesh);
          this.grenadeMeshes.delete(g.id);
        }
        this.grenades.splice(i, 1);
      }
    }

    // 4. Update Smokes
    for (let i = this.smokes.length - 1; i >= 0; i--) {
      const s = this.smokes[i];
      const grp = this.smokeMeshes.get(s.id);
      if (now >= s.expiresAt) {
        if (grp) {
          this.scene.remove(grp);
          this.smokeMeshes.delete(s.id);
        }
        this.smokes.splice(i, 1);
      } else if (grp) {
        const age = now - s.createdAt;
        const remain = s.expiresAt - now;
        const scale = age < 0.8 ? 0.25 + (age / 0.8) * 0.75 : remain < 2.0 ? Math.max(0.1, remain / 2.0) : 1;
        grp.scale.setScalar(scale);
        grp.rotation.y += dt * 0.25;
      }
    }

    // 5. Update Molotov Fires (24 DPS for 6s)
    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i];
      const grp = this.fireMeshes.get(f.id);
      if (now >= f.expiresAt) {
        if (grp) {
          this.scene.remove(grp);
          this.fireMeshes.delete(f.id);
        }
        this.fires.splice(i, 1);
        continue;
      }
      if (grp) {
        grp.rotation.y += dt * 2.5;
        const flicker = 0.88 + Math.sin(now * 24 + i) * 0.14;
        grp.scale.set(1, flicker, 1);
      }

      if (isAuthority && now >= f.nextTickAt) {
        f.nextTickAt = now + 0.5;
        const owner = players.get(f.ownerId) ?? null;
        for (const p of players.values()) {
          if (!p.alive) continue;
          const dist = Math.hypot(p.x - f.x, p.z - f.z);
          if (dist <= f.radius && Math.abs(p.y - f.y) < 1.8) {
            this.applyDamage(
              owner,
              p,
              12, // 24 DPS (12 per 0.5s)
              'molotov',
              false,
              0.5,
              true,
              players,
              localId,
              callbacks
            );
          }
        }
      }
    }
  }

  private detonateGrenade(
    g: ActiveGrenade,
    map: BuiltMap,
    players: Map<string, PlayerState>,
    localId: string,
    callbacks: CombatCallbacks,
    isAuthority: boolean
  ) {
    const now = performance.now() / 1000;
    const localP = players.get(localId);
    const listenDist = localP ? Math.hypot(g.x - localP.x, g.y - localP.y, g.z - localP.z) : 0;

    if (g.type === 'he') {
      sound.playExplosion(listenDist);
      this.spawnBurst({ x: g.x, y: g.y + 0.4, z: g.z }, 0xff6b2b, 5.2, 420);

      if (isAuthority) {
        const owner = players.get(g.ownerId) ?? null;
        const spec = WEAPONS.he;
        for (const p of players.values()) {
          if (!p.alive) continue;
          const dist = Math.hypot(p.x - g.x, p.y + 0.9 - g.y, p.z - g.z);
          if (dist <= spec.range) {
            // Check wall occlusion
            const dir = {
              x: (p.x - g.x) / (dist || 1),
              y: (p.y + 0.9 - g.y) / (dist || 1),
              z: (p.z - g.z) / (dist || 1),
            };
            const occ = map.raycast({ x: g.x, y: g.y + 0.2, z: g.z }, dir, dist, 'bullet');
            if (!occ.hit || occ.dist >= dist - 0.5) {
              const dmg = spec.damage * (1 - (dist / spec.range) * 0.78);
              this.applyDamage(owner, p, dmg, 'he', false, 1.5, true, players, localId, callbacks);
            }
          }
        }
      }
    } else if (g.type === 'flash') {
      sound.playExplosion(listenDist + 10);
      this.spawnBurst({ x: g.x, y: g.y + 0.3, z: g.z }, 0xffffff, 2.5, 250);

      const flashOrigin: Vec3 = { x: g.x, y: g.y + 0.2, z: g.z };

      for (const p of players.values()) {
        if (!p.alive) continue;
        const eye: Vec3 = { x: p.x, y: p.y + getEyeHeight(p), z: p.z };
        const dx = flashOrigin.x - eye.x;
        const dy = flashOrigin.y - eye.y;
        const dz = flashOrigin.z - eye.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist > 22) continue;

        const dir = { x: dx / (dist || 1), y: dy / (dist || 1), z: dz / (dist || 1) };

        // 1. 牆壁/不透明掩體遮蔽檢查：被遮住就完全看不到 → 絕對不反白！
        const occ = map.raycast(eye, dir, dist, 'vision');
        if (occ.hit && occ.dist < dist - 0.35) continue;

        // 2. 煙霧彈遮蔽檢查：隔著濃煙看不到爆點 → 完全不反白！
        if (map.isVisionBlockedBySmoke(eye, flashOrigin, this.smokes)) continue;

        // 3. 3D 視線夾角檢查（同時涵蓋左右轉頭 yaw 與低頭看地/抬頭 pitch）
        const look = this.yawPitchToDir(p.yaw, p.pitch);
        const dot = Math.max(-1, Math.min(1, look.x * dir.x + look.y * dir.y + look.z * dir.z));
        const angleDeg = (Math.acos(dot) * 180) / Math.PI;

        // 夾角 > 72°（背對、轉頭、大幅低頭看地上使爆點在視野外）→ 沒看到，完全不反白！
        if (angleDeg > 72) continue;

        let angleFactor = 0;
        if (angleDeg <= 28) {
          // 正面直視：全額致盲
          angleFactor = 1.0;
        } else if (angleDeg <= 52) {
          // 斜角邊緣：0.85 → 0.35 線性遞減
          const t = (angleDeg - 28) / (52 - 28);
          angleFactor = 0.85 - t * 0.5;
        } else {
          // 52°~72°（低頭看地上或側頭餘光掃到）：只淡淡反白 0.32 → 0.12
          const t = (angleDeg - 52) / (72 - 52);
          angleFactor = 0.32 - t * 0.2;
        }

        // 距離衰減（5m 內滿強度，5m~22m 平滑遞減至 0.25）
        const distFactor = dist <= 5 ? 1.0 : Math.max(0.25, 1 - ((dist - 5) / 17) * 0.75);
        const intensity = Math.min(1, angleFactor * distFactor);
        if (intensity < 0.08) continue;

        // 持續時間嚴格對應反白強度（餘光僅 0.4~0.9s，直視最高 3.5s）
        const duration =
          intensity <= 0.35
            ? 0.35 + intensity * 1.6
            : 0.7 + intensity * 2.8;

        const newUntil = now + duration;
        if (intensity >= p.flashIntensity || newUntil > p.flashUntil) {
          p.flashUntil = Math.max(p.flashUntil, newUntil);
          p.flashDuration = duration;
          p.flashIntensity = Math.max(now < p.flashUntil ? p.flashIntensity : 0, intensity);
        }

        if (p.id === localId) {
          if (intensity >= 0.35) sound.playFlashRing(intensity);
          callbacks.onLocalFlash(intensity, duration);
        }
      }
    } else if (g.type === 'smoke') {
      const s: ActiveSmoke = {
        id: `smk_${this.idSeq++}`,
        x: g.x,
        y: g.y,
        z: g.z,
        radius: 5.2,
        createdAt: now,
        expiresAt: now + 14,
      };
      this.smokes.push(s);
      this.createSmokeVisual(s);
    } else if (g.type === 'molotov') {
      sound.playExplosion(listenDist + 14);
      const f: ActiveFire = {
        id: `fire_${this.idSeq++}`,
        x: g.x,
        y: g.y,
        z: g.z,
        radius: 4.5,
        createdAt: now,
        expiresAt: now + 6,
        ownerId: g.ownerId,
        ownerTeam: g.ownerTeam,
        nextTickAt: now + 0.1,
      };
      this.fires.push(f);
      this.createFireVisual(f);
    }
  }

  private createSmokeVisual(s: ActiveSmoke) {
    const grp = new THREE.Group();
    grp.position.set(s.x, s.y + 1.4, s.z);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 1,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
    });
    const offsets = [
      [0, 0.4, 0, 2.8],
      [1.8, 0, 1.2, 2.3],
      [-1.7, 0.1, 1.3, 2.4],
      [1.4, 0.2, -1.6, 2.2],
      [-1.5, 0, -1.4, 2.3],
      [0, 1.8, 0, 2.2],
    ];
    for (const [ox, oy, oz, r] of offsets) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), mat);
      puff.position.set(ox, oy, oz);
      grp.add(puff);
    }
    this.scene.add(grp);
    this.smokeMeshes.set(s.id, grp);
  }

  private createFireVisual(f: ActiveFire) {
    const grp = new THREE.Group();
    grp.position.set(f.x, f.y + 0.05, f.z);
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(f.radius, f.radius, 0.12, 16),
      new THREE.MeshBasicMaterial({ color: 0xea580c, transparent: true, opacity: 0.62 })
    );
    grp.add(disc);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.85 });
    for (let k = 0; k < 10; k++) {
      const ang = (k / 10) * Math.PI * 2;
      const dist = Math.random() * (f.radius * 0.78);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.35 + Math.random() * 0.7, 6), flameMat);
      cone.position.set(Math.cos(ang) * dist, 0.65, Math.sin(ang) * dist);
      grp.add(cone);
    }
    this.scene.add(grp);
    this.fireMeshes.set(f.id, grp);
  }

  public yawPitchToDir(yaw: number, pitch: number): Vec3 {
    const cosP = Math.cos(pitch);
    return {
      x: -Math.sin(yaw) * cosP,
      y: Math.sin(pitch),
      z: -Math.cos(yaw) * cosP,
    };
  }
}
