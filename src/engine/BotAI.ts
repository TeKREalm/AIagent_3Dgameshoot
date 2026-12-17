import { clampCash } from '../config/economy';
import { GEARS, MAX_GRENADES, WEAPONS } from '../config/weapons';
import { BuiltMap } from '../maps/MapBuilder';
import {
  ActiveSmoke,
  CashPickup,
  Difficulty,
  GrenadeId,
  PlayerState,
  PrimaryWeaponId,
  SecondaryWeaponId,
  Vec3,
  Waypoint,
} from '../types';
import { CombatCallbacks, CombatSystem, getActiveWeaponId } from './CombatSystem';

interface BotBrain {
  path: number[];
  pathIdx: number;
  strafeDir: number;
  strafeSwitchAt: number;
  replanAt: number;
  reactionReadyAt: number;
  seenTargetId: string | null;
  grenadeCooldownAt: number;
}

const DIFF_CONFIG: Record<
  Difficulty,
  { reactionSec: number; aimJitter: number; fireChance: number; grenadeChance: number; speedMult: number }
> = {
  easy: { reactionSec: 0.62, aimJitter: 0.11, fireChance: 0.55, grenadeChance: 0.08, speedMult: 0.85 },
  normal: { reactionSec: 0.34, aimJitter: 0.055, fireChance: 0.82, grenadeChance: 0.18, speedMult: 0.96 },
  hard: { reactionSec: 0.16, aimJitter: 0.025, fireChance: 0.96, grenadeChance: 0.32, speedMult: 1.04 },
};

export class BotAI {
  private brains = new Map<string, BotBrain>();

  public resetAll() {
    this.brains.clear();
  }

  public buyForBot(bot: PlayerState) {
    // Ensure bot always buys sensible loadout from its current cash (starting $5,000!)
    // 1. Upgrade knife on early cash
    if (bot.meleeId === 'rusty_knife' && bot.cash >= WEAPONS.combat_knife.price) {
      bot.cash = clampCash(bot.cash - WEAPONS.combat_knife.price);
      bot.meleeId = 'combat_knife';
    }

    // 2. Buy primary weapon if affordable
    if (!bot.primaryId) {
      const candidates: PrimaryWeaponId[] = [];
      if (bot.cash >= WEAPONS.awm.price && Math.random() < 0.22) candidates.push('awm');
      if (bot.cash >= WEAPONS.m249.price && Math.random() < 0.18) candidates.push('m249');
      if (bot.cash >= WEAPONS.ak47.price) candidates.push('ak47');
      if (bot.cash >= WEAPONS.m4a1.price) candidates.push('m4a1');
      if (bot.cash >= WEAPONS.scout.price && Math.random() < 0.25) candidates.push('scout');
      if (bot.cash >= WEAPONS.aa12.price && Math.random() < 0.25) candidates.push('aa12');
      if (bot.cash >= WEAPONS.mp5.price) candidates.push('mp5');
      if (bot.cash >= WEAPONS.m870.price && Math.random() < 0.35) candidates.push('m870');

      if (candidates.length > 0) {
        const pick = candidates[Math.floor(Math.random() * Math.min(3, candidates.length))];
        bot.cash = clampCash(bot.cash - WEAPONS[pick].price);
        bot.primaryId = pick;
        bot.ammo[pick] = { mag: WEAPONS[pick].magSize, reserve: WEAPONS[pick].reserveAmmo };
      }
    }

    // 3. Buy pistol if no primary & no pistol (on starting $5,000 -> buys G19 or Deagle!)
    if (!bot.secondaryId) {
      let pistol: SecondaryWeaponId | null = null;
      if (!bot.primaryId && bot.cash >= WEAPONS.deagle.price && Math.random() < 0.35) {
        pistol = 'deagle';
      } else if (!bot.primaryId && bot.cash >= WEAPONS.m93.price && Math.random() < 0.35) {
        pistol = 'm93';
      } else if (bot.cash >= WEAPONS.g19.price) {
        pistol = 'g19';
      }
      if (pistol) {
        bot.cash = clampCash(bot.cash - WEAPONS[pistol].price);
        bot.secondaryId = pistol;
        bot.ammo[pistol] = { mag: WEAPONS[pistol].magSize, reserve: WEAPONS[pistol].reserveAmmo };
      }
    }

    // 4. Buy armor if affordable
    if (bot.armor < 50) {
      if (bot.cash >= GEARS.helmet_set.price) {
        bot.cash = clampCash(bot.cash - GEARS.helmet_set.price);
        bot.armor = 100;
        bot.hasHelmet = true;
      } else if (bot.cash >= GEARS.kevlar.price) {
        bot.cash = clampCash(bot.cash - GEARS.kevlar.price);
        bot.armor = 50;
      }
    }

    // 5. Buy a grenade if spare cash
    if (bot.grenades.length < MAX_GRENADES && bot.cash >= 1200) {
      const gPool: GrenadeId[] = ['he', 'flash', 'smoke', 'molotov'];
      const gPick = gPool[Math.floor(Math.random() * gPool.length)];
      if (bot.cash >= WEAPONS[gPick].price) {
        bot.cash = clampCash(bot.cash - WEAPONS[gPick].price);
        bot.grenades.push(gPick);
      }
    }

    // Equip best weapon
    bot.activeSlot = bot.primaryId ? 1 : bot.secondaryId ? 2 : 3;
    // Refill ammo on existing weapons at new round
    if (bot.primaryId) {
      const s = WEAPONS[bot.primaryId];
      bot.ammo[bot.primaryId] = { mag: s.magSize, reserve: s.reserveAmmo };
    }
    if (bot.secondaryId) {
      const s = WEAPONS[bot.secondaryId];
      bot.ammo[bot.secondaryId] = { mag: s.magSize, reserve: s.reserveAmmo };
    }
  }

  public updateBots(
    dt: number,
    players: Map<string, PlayerState>,
    map: BuiltMap,
    cashPickups: CashPickup[],
    smokes: ActiveSmoke[],
    combat: CombatSystem,
    difficulty: Difficulty,
    localId: string,
    canMove: boolean,
    canShoot: boolean,
    callbacks: CombatCallbacks
  ) {
    const now = performance.now() / 1000;
    const cfg = DIFF_CONFIG[difficulty];

    for (const bot of players.values()) {
      if (!bot.isBot || !bot.alive) continue;

      combat.finishReloadIfReady(bot);

      let brain = this.brains.get(bot.id);
      if (!brain) {
        brain = {
          path: [],
          pathIdx: 0,
          strafeDir: Math.random() > 0.5 ? 1 : -1,
          strafeSwitchAt: now + 1.2,
          replanAt: 0,
          reactionReadyAt: 0,
          seenTargetId: null,
          grenadeCooldownAt: now + 4,
        };
        this.brains.set(bot.id, brain);
      }

      if (!canMove) {
        const pos = { x: bot.x, y: bot.y, z: bot.z };
        const vel = { x: 0, y: bot.vy, z: 0 };
        map.resolveMovement(pos, vel, 0.42, 1.75, dt);
        bot.y = pos.y;
        bot.vy = vel.y;
        continue;
      }

      const isBlinded = now < bot.flashUntil && bot.flashIntensity >= 0.45;

      // 1. Scan for visible enemies (respecting walls & smoke clouds!)
      let target: PlayerState | null = null;
      let targetDist = Infinity;
      if (!isBlinded) {
        const eye: Vec3 = { x: bot.x, y: bot.y + 1.5, z: bot.z };
        for (const other of players.values()) {
          if (!other.alive || other.team === bot.team) continue;
          const oEye: Vec3 = { x: other.x, y: other.y + (other.crouch ? 1.0 : 1.48), z: other.z };
          const dx = oEye.x - eye.x;
          const dy = oEye.y - eye.y;
          const dz = oEye.z - eye.z;
          const dist = Math.hypot(dx, dy, dz);
          if (dist > 75 || dist >= targetDist) continue;

          // Check walls
          const dir = { x: dx / (dist || 1), y: dy / (dist || 1), z: dz / (dist || 1) };
          const wallHit = map.raycast(eye, dir, dist, 'vision');
          if (wallHit.hit && wallHit.dist < dist - 0.5) continue;

          // Check smoke occlusion!
          if (map.isVisionBlockedBySmoke(eye, oEye, smokes)) continue;

          target = other;
          targetDist = dist;
        }
      }

      // Equip best available firearm or melee
      if (bot.activeSlot === 4 && bot.grenades.length === 0) {
        bot.activeSlot = bot.primaryId ? 1 : bot.secondaryId ? 2 : 3;
      } else if (bot.activeSlot !== 4) {
        const wId = getActiveWeaponId(bot);
        const ammo = wId ? bot.ammo[wId] : null;
        if (bot.primaryId && bot.ammo[bot.primaryId] && (bot.ammo[bot.primaryId].mag > 0 || bot.ammo[bot.primaryId].reserve > 0)) {
          bot.activeSlot = 1;
        } else if (bot.secondaryId && bot.ammo[bot.secondaryId] && (bot.ammo[bot.secondaryId].mag > 0 || bot.ammo[bot.secondaryId].reserve > 0)) {
          bot.activeSlot = 2;
        } else if (!ammo || (ammo.mag <= 0 && ammo.reserve <= 0)) {
          bot.activeSlot = 3;
        }
      }

      const activeId = getActiveWeaponId(bot);
      const spec = activeId ? WEAPONS[activeId] : WEAPONS.rusty_knife;
      const moveSpeed = 5.0 * spec.moveSpeedMult * cfg.speedMult;

      let moveDirX = 0;
      let moveDirZ = 0;

      if (isBlinded) {
        // Blinded by flashbang: stumble and fire wildly!
        bot.yaw += dt * 3.5 * brain.strafeDir;
        moveDirX = Math.sin(bot.yaw) * 0.4;
        moveDirZ = Math.cos(bot.yaw) * 0.4;
        if (canShoot && Math.random() < 0.08) {
          combat.performAttack(bot, players, map, localId, false, true, callbacks, true);
        }
      } else if (target) {
        // Combat engagement!
        if (brain.seenTargetId !== target.id) {
          brain.seenTargetId = target.id;
          brain.reactionReadyAt = now + cfg.reactionSec;
        }

        const dx = target.x - bot.x;
        const dy = target.y + (target.crouch ? 0.95 : 1.35) - (bot.y + 1.5);
        const dz = target.z - bot.z;
        const horizDist = Math.hypot(dx, dz) || 1;
        const desiredYaw = Math.atan2(-dx, -dz);
        const desiredPitch = Math.atan2(dy, horizDist);

        // Smooth aim tracking with difficulty jitter
        const jitterX = (Math.random() - 0.5) * cfg.aimJitter;
        const jitterY = (Math.random() - 0.5) * cfg.aimJitter * 0.7;
        bot.yaw = lerpAngle(bot.yaw, desiredYaw + jitterX, Math.min(1, dt * 11));
        bot.pitch = bot.pitch + (desiredPitch + jitterY - bot.pitch) * Math.min(1, dt * 11);

        // Tactical strafe or close distance for melee/shotgun
        if (now > brain.strafeSwitchAt) {
          brain.strafeDir *= -1;
          brain.strafeSwitchAt = now + 0.9 + Math.random() * 1.1;
        }
        const perpX = -dz / horizDist;
        const perpZ = dx / horizDist;

        if (spec.kind === 'melee' || spec.kind === 'shield' || (spec.kind === 'shotgun' && horizDist > 11)) {
          // Rush closer
          moveDirX = dx / horizDist + perpX * brain.strafeDir * 0.35;
          moveDirZ = dz / horizDist + perpZ * brain.strafeDir * 0.35;
        } else if (horizDist < 7 && spec.kind === 'sniper') {
          // Back up slightly
          moveDirX = -dx / horizDist + perpX * brain.strafeDir * 0.6;
          moveDirZ = -dz / horizDist + perpZ * brain.strafeDir * 0.6;
        } else {
          // Strafe sideways
          moveDirX = perpX * brain.strafeDir * 0.75;
          moveDirZ = perpZ * brain.strafeDir * 0.75;
        }

        // Occasionally throw a grenade at medium range
        if (
          canShoot &&
          bot.grenades.length > 0 &&
          now >= brain.grenadeCooldownAt &&
          horizDist > 9 &&
          horizDist < 24 &&
          Math.random() < cfg.grenadeChance * dt * 2
        ) {
          bot.activeSlot = 4;
          bot.activeGrenadeIdx = 0;
          combat.performAttack(bot, players, map, localId, false, true, callbacks, true);
          brain.grenadeCooldownAt = now + 8;
        } else if (canShoot && now >= brain.reactionReadyAt && Math.random() < cfg.fireChance) {
          if (spec.kind !== 'melee' && spec.kind !== 'shield' || horizDist <= spec.range + 0.4) {
            combat.performAttack(bot, players, map, localId, spec.kind === 'sniper', true, callbacks, true);
          }
        }
      } else {
        // Patrol / Hunt Cash / Navigate Waypoint Graph
        brain.seenTargetId = null;

        // Check if nearby cash pickup is easy to grab
        let goalPos: Vec3 | null = null;
        let nearCashDist = 14;
        for (const c of cashPickups) {
          const d = Math.hypot(c.x - bot.x, c.z - bot.z);
          if (d < nearCashDist && Math.abs(c.y - bot.y) < 1.6) {
            nearCashDist = d;
            goalPos = { x: c.x, y: c.y, z: c.z };
          }
        }

        if (!goalPos) {
          const wps = map.def.waypoints;
          if (brain.path.length === 0 || brain.pathIdx >= brain.path.length || now > brain.replanAt) {
            brain.path = this.planPath(bot, players, wps);
            brain.pathIdx = 0;
            brain.replanAt = now + 6 + Math.random() * 4;
          }
          if (brain.path.length > 0) {
            const wp = wps[brain.path[brain.pathIdx]];
            if (wp) {
              const dWp = Math.hypot(wp.x - bot.x, wp.z - bot.z);
              const dyWp = Math.abs(wp.y - bot.y);
              if (dWp < 2.2 && dyWp < 2.2) {
                brain.pathIdx += 1;
              }
              const nextWp = wps[brain.path[Math.min(brain.pathIdx, brain.path.length - 1)]];
              if (nextWp) goalPos = { x: nextWp.x, y: nextWp.y, z: nextWp.z };
            }
          }
        }

        if (goalPos) {
          const dx = goalPos.x - bot.x;
          const dz = goalPos.z - bot.z;
          const dist = Math.hypot(dx, dz) || 1;
          moveDirX = dx / dist;
          moveDirZ = dz / dist;
          const desiredYaw = Math.atan2(-moveDirX, -moveDirZ);
          bot.yaw = lerpAngle(bot.yaw, desiredYaw, Math.min(1, dt * 6));
          bot.pitch *= 0.9;
        }
      }

      // Normalize move vector & resolve collision
      const mLen = Math.hypot(moveDirX, moveDirZ);
      if (mLen > 0.01) {
        moveDirX /= mLen;
        moveDirZ /= mLen;
      }

      bot.vx += (moveDirX * moveSpeed - bot.vx) * Math.min(1, dt * 10);
      bot.vz += (moveDirZ * moveSpeed - bot.vz) * Math.min(1, dt * 10);

      const pos = { x: bot.x, y: bot.y, z: bot.z };
      const vel = { x: bot.vx, y: bot.vy, z: bot.vz };
      map.resolveMovement(pos, vel, 0.42, 1.75, dt);
      bot.x = pos.x;
      bot.y = pos.y;
      bot.z = pos.z;
      bot.vx = vel.x;
      bot.vy = vel.y;
      bot.vz = vel.z;
    }
  }

  private planPath(bot: PlayerState, players: Map<string, PlayerState>, wps: Waypoint[]): number[] {
    if (wps.length === 0) return [];
    const startId = this.findNearestWaypoint(bot, wps);

    // Choose destination: 55% toward a living enemy's nearest waypoint, 45% strategic mid/cash/high point
    let goalId = wps[Math.floor(Math.random() * wps.length)].id;
    const enemies = [...players.values()].filter((p) => p.alive && p.team !== bot.team);
    if (enemies.length > 0 && Math.random() < 0.6) {
      const chosen = enemies[Math.floor(Math.random() * enemies.length)];
      goalId = this.findNearestWaypoint(chosen, wps);
    } else {
      const interesting = wps.filter((w) => w.tag === 'mid' || w.tag === 'cash' || w.tag === 'high');
      if (interesting.length > 0) {
        goalId = interesting[Math.floor(Math.random() * interesting.length)].id;
      }
    }

    if (startId === goalId) return [goalId];

    // BFS shortest path over waypoint graph
    const queue: number[] = [startId];
    const prev = new Map<number, number>();
    const visited = new Set<number>([startId]);

    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (curr === goalId) break;
      const wp = wps[curr];
      if (!wp) continue;
      for (const nxt of wp.links) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          prev.set(nxt, curr);
          queue.push(nxt);
        }
      }
    }

    if (!visited.has(goalId)) return [startId];
    const path: number[] = [];
    let cur: number | undefined = goalId;
    while (cur !== undefined) {
      path.unshift(cur);
      cur = prev.get(cur);
    }
    return path;
  }

  private findNearestWaypoint(pos: Vec3, wps: Waypoint[]): number {
    let bestId = 0;
    let bestScore = Infinity;
    for (const w of wps) {
      // Weight vertical floor difference strongly so bots stay on their floor until reaching ramps
      const score = Math.hypot(w.x - pos.x, w.z - pos.z) + Math.abs(w.y - pos.y) * 4.5;
      if (score < bestScore) {
        bestScore = score;
        bestId = w.id;
      }
    }
    return bestId;
  }
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}
