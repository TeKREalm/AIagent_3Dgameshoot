import * as THREE from 'three';
import { ECONOMY, clampCash } from '../config/economy';
import { CashPickup, PlayerState, Vec3 } from '../types';
import { sound } from './SoundSystem';

export class CashSystem {
  private scene: THREE.Scene;
  public pickups: CashPickup[] = [];
  private meshes = new Map<string, THREE.Group>();
  private stashTimers: number[] = [];
  private idSeq = 1;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public clear() {
    for (const grp of this.meshes.values()) {
      this.scene.remove(grp);
    }
    this.meshes.clear();
    this.pickups = [];
    this.stashTimers = [];
  }

  public initStashes(stashPositions: Vec3[]) {
    this.clear();
    // Stagger initial spawn slightly so cash appears early in the round!
    this.stashTimers = stashPositions.map((_, idx) => 8 + idx * 4);
  }

  public spawnDrop(pos: Vec3, amount: number, isStash = false, stashIndex = -1): CashPickup {
    const pickup: CashPickup = {
      id: `cash_${this.idSeq++}`,
      x: pos.x,
      y: pos.y,
      z: pos.z,
      amount: Math.round(amount),
      isStash,
      stashIndex,
      createdAt: performance.now() / 1000,
    };
    this.pickups.push(pickup);
    this.createVisual(pickup);
    return pickup;
  }

  public syncFromSnapshot(snapshotPickups: CashPickup[]) {
    const keepIds = new Set(snapshotPickups.map((p) => p.id));
    for (const [id, grp] of this.meshes.entries()) {
      if (!keepIds.has(id)) {
        this.scene.remove(grp);
        this.meshes.delete(id);
      }
    }
    this.pickups = snapshotPickups.map((p) => ({ ...p }));
    for (const p of this.pickups) {
      if (!this.meshes.has(p.id)) {
        this.createVisual(p);
      }
    }
  }

  private createVisual(p: CashPickup) {
    const grp = new THREE.Group();
    grp.position.set(p.x, p.y + 0.35, p.z);

    // Stacked green dollar bills
    const billMat = new THREE.MeshStandardMaterial({
      color: p.isStash ? 0xfacc15 : 0x22c55e,
      emissive: p.isStash ? 0x854d0e : 0x14532d,
      roughness: 0.35,
      metalness: 0.25,
    });
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.4 });

    const stack = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.24, 0.3), billMat);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.32), bandMat);

    // Glowing ground halo ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.58, 16),
      new THREE.MeshBasicMaterial({
        color: p.isStash ? 0xfacc15 : 0x4ade80,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.3;

    grp.add(stack, band, ring);
    this.scene.add(grp);
    this.meshes.set(p.id, grp);
  }

  public update(
    dt: number,
    stashPositions: Vec3[],
    players: Map<string, PlayerState>,
    localId: string,
    isAuthority: boolean,
    isLivePhase: boolean,
    onPickedUp?: (player: PlayerState, amount: number) => void
  ) {
    const now = performance.now() / 1000;

    // 1. Animate all floating cash meshes
    for (const p of this.pickups) {
      const grp = this.meshes.get(p.id);
      if (grp) {
        grp.rotation.y += dt * 2.2;
        grp.position.y = p.y + 0.38 + Math.sin(now * 3.5 + p.x) * 0.09;
      }
    }

    if (!isAuthority || !isLivePhase) return;

    // 2. Periodic map cash stash spawns
    for (let i = 0; i < stashPositions.length; i++) {
      const alreadyExists = this.pickups.some((c) => c.isStash && c.stashIndex === i);
      if (alreadyExists) continue;
      this.stashTimers[i] -= dt;
      if (this.stashTimers[i] <= 0) {
        const amount =
          Math.round(
            (ECONOMY.STASH_MIN + Math.random() * (ECONOMY.STASH_MAX - ECONOMY.STASH_MIN)) / 50
          ) * 50;
        this.spawnDrop(stashPositions[i], amount, true, i);
        this.stashTimers[i] = ECONOMY.STASH_INTERVAL_SEC;
      }
    }

    // 3. Pickup detection
    const r = ECONOMY.CASH_PICKUP_RADIUS;
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const c = this.pickups[i];
      let collector: PlayerState | null = null;
      for (const p of players.values()) {
        if (!p.alive) continue;
        const distXZ = Math.hypot(p.x - c.x, p.z - c.z);
        const distY = Math.abs(p.y - c.y);
        if (distXZ <= r && distY <= 1.8) {
          collector = p;
          break;
        }
      }

      if (collector) {
        collector.cash = clampCash(collector.cash + c.amount);
        if (collector.id === localId) {
          sound.playCashPickup();
        }
        onPickedUp?.(collector, c.amount);

        const grp = this.meshes.get(c.id);
        if (grp) {
          this.scene.remove(grp);
          this.meshes.delete(c.id);
        }
        this.pickups.splice(i, 1);
      }
    }
  }
}
