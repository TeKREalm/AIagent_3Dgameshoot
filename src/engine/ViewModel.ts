import * as THREE from 'three';
import { WEAPONS } from '../config/weapons';
import { AnyWeaponId } from '../types';

/**
 * 第一人稱 3D 武器與手持盾牌模型（掛載在 Camera 下方）
 */
export class ViewModel {
  public readonly root = new THREE.Group();
  private weaponGroup = new THREE.Group();
  private currentId: AnyWeaponId | null = null;
  private recoilOffset = 0;
  private swingAnim = 0;
  private bobPhase = 0;
  private muzzleLight = new THREE.PointLight(0xffb74d, 0, 7);

  constructor() {
    this.root.add(this.weaponGroup);
    this.muzzleLight.position.set(0.22, -0.1, -0.8);
    this.root.add(this.muzzleLight);
  }

  public setWeapon(id: AnyWeaponId | null) {
    if (id === this.currentId) return;
    this.currentId = id;
    this.weaponGroup.clear();
    if (!id) return;

    const spec = WEAPONS[id];
    const bodyMat = new THREE.MeshStandardMaterial({
      color: spec.color,
      roughness: 0.4,
      metalness: 0.6,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.55,
      metalness: 0.4,
    });
    const gloveMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.85,
    });

    if (spec.kind === 'shield') {
      // Ballistic Shield held in front-left + viewport visor!
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.06), bodyMat);
      shield.position.set(-0.08, -0.18, -0.58);
      const visor = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.16, 0.07),
        new THREE.MeshStandardMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.35,
          roughness: 0.1,
        })
      );
      visor.position.set(-0.08, 0.08, -0.58);
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 0.06, 0.07),
        new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.5 })
      );
      trim.position.set(-0.08, -0.05, -0.58);
      this.weaponGroup.add(shield, visor, trim);
      return;
    }

    if (spec.kind === 'melee') {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.04), darkMat);
      handle.position.set(0.24, -0.24, -0.42);
      const bladeLen = id === 'machete' ? 0.44 : 0.26;
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, bladeLen, 0.055),
        new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.25, metalness: 0.85 })
      );
      blade.position.set(0.24, -0.24 + bladeLen * 0.5 + 0.06, -0.44);
      blade.rotation.x = -0.35;
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.12), gloveMat);
      hand.position.set(0.24, -0.27, -0.38);
      this.weaponGroup.add(handle, blade, hand);
      return;
    }

    if (spec.kind === 'grenade') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), bodyMat);
      body.scale.set(0.85, 1.15, 0.85);
      body.position.set(0.22, -0.2, -0.44);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.04, 8), darkMat);
      cap.position.set(0.22, -0.12, -0.44);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.12), gloveMat);
      hand.position.set(0.24, -0.24, -0.39);
      this.weaponGroup.add(body, cap, hand);
      return;
    }

    // Firearms (Pistol / SMG / Shotgun / Rifle / LMG / Sniper)
    const isLong = spec.slot === 1;
    const len = spec.kind === 'sniper' ? 0.78 : spec.kind === 'lmg' ? 0.66 : isLong ? 0.56 : 0.26;
    const receiverW = spec.kind === 'lmg' ? 0.095 : isLong ? 0.068 : 0.048;
    const receiverH = spec.kind === 'lmg' ? 0.11 : isLong ? 0.08 : 0.065;

    const receiver = new THREE.Mesh(new THREE.BoxGeometry(receiverW, receiverH, len * 0.62), bodyMat);
    receiver.position.set(0.24, -0.2, -0.46);

    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.016, len * 0.55, 8),
      darkMat
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0.24, -0.185, -0.46 - len * 0.42);

    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.12, 0.05), darkMat);
    grip.position.set(0.24, -0.28, -0.36);
    grip.rotation.x = 0.22;

    this.weaponGroup.add(receiver, barrel, grip);

    if (spec.kind === 'sniper') {
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.24, 10), darkMat);
      scope.rotation.x = Math.PI / 2;
      scope.position.set(0.24, -0.125, -0.48);
      this.weaponGroup.add(scope);
    } else if (spec.kind === 'lmg') {
      const boxMag = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.12, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.6 })
      );
      boxMag.position.set(0.24, -0.28, -0.5);
      this.weaponGroup.add(boxMag);
    } else if (isLong) {
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.14, 0.065), darkMat);
      mag.position.set(0.24, -0.28, -0.52);
      mag.rotation.x = -0.18;
      this.weaponGroup.add(mag);
    }

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.11), gloveMat);
    hand.position.set(0.24, -0.29, -0.35);
    this.weaponGroup.add(hand);
  }

  public triggerFire(isMelee = false) {
    if (isMelee) {
      this.swingAnim = 1.0;
    } else {
      this.recoilOffset = Math.min(0.14, this.recoilOffset + 0.065);
      this.muzzleLight.intensity = 3.5;
    }
  }

  public update(dt: number, isMoving: boolean, isReloading: boolean, isScoped: boolean) {
    this.root.visible = !isScoped;

    this.recoilOffset = Math.max(0, this.recoilOffset - dt * 0.55);
    this.swingAnim = Math.max(0, this.swingAnim - dt * 4.5);
    this.muzzleLight.intensity = Math.max(0, this.muzzleLight.intensity - dt * 42);

    if (isMoving) this.bobPhase += dt * 10;
    else this.bobPhase += dt * 1.5;

    const bobX = isMoving ? Math.cos(this.bobPhase) * 0.012 : 0;
    const bobY = isMoving ? Math.abs(Math.sin(this.bobPhase)) * 0.014 : Math.sin(this.bobPhase) * 0.003;

    const reloadDip = isReloading ? -0.16 : 0;
    const reloadTilt = isReloading ? 0.55 : 0;

    const swingZ = Math.sin(this.swingAnim * Math.PI) * -0.18;
    const swingRot = Math.sin(this.swingAnim * Math.PI) * -0.9;

    this.weaponGroup.position.set(bobX, bobY + reloadDip, this.recoilOffset + swingZ);
    this.weaponGroup.rotation.set(this.recoilOffset * 1.6 + swingRot, 0, reloadTilt);
  }
}
