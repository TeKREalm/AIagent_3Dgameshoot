import * as THREE from 'three';
import { ECONOMY } from '../config/economy';
import { WEAPONS } from '../config/weapons';
import { BuiltMap } from '../maps/MapBuilder';
import { PlayerState, WeaponSlot } from '../types';
import { getActiveWeaponId } from './CombatSystem';

export interface PlayerInputCallbacks {
  onAttackTriggered: (isScoped: boolean, isMoving: boolean) => void;
  onReload: () => void;
  onToggleShop: () => void;
  onScoreboardChange: (open: boolean) => void;
  onUseMedkit: () => void;
  onSlotChange: (slot: WeaponSlot) => void;
  onPointerLockChange: (locked: boolean) => void;
  onSpectateNext: () => void;
}

export class PlayerController {
  public keys = new Set<string>();
  public mouseDown = false;
  public middleMouseDown = false;
  public pointerLocked = false;
  public scopeLevel = 0; // 0 = hip, 1 = zoom1, 2 = zoom2
  public sensitivity = 0.0022;
  public fineTuneSensitivity = 0.00075; // 滑鼠中鍵精細微調靈敏度
  private middleDragMoved = 0;
  private lastMiddleX = 0;
  private lastMiddleY = 0;
  private grounded = false;
  private lastSlot: WeaponSlot = 3;

  private canvas: HTMLCanvasElement;
  private callbacks: PlayerInputCallbacks;
  public shopOpen = false;
  public inMatch = false;
  public isDead = false;

  constructor(canvas: HTMLCanvasElement, callbacks: PlayerInputCallbacks) {
    this.canvas = canvas;
    this.callbacks = callbacks;
    this.bindEvents();
  }

  private bindEvents() {
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.canvas;
      if (!this.pointerLocked) {
        this.mouseDown = false;
      }
      this.callbacks.onPointerLockChange(this.pointerLocked);
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.inMatch || this.shopOpen) return;
      // 按住滑鼠中鍵：無論是否鎖定游標皆可進行高精細視角微調！
      if (this.middleMouseDown) {
        const moveX = this.pointerLocked ? e.movementX : e.clientX - this.lastMiddleX;
        const moveY = this.pointerLocked ? e.movementY : e.clientY - this.lastMiddleY;
        this.lastMiddleX = e.clientX;
        this.lastMiddleY = e.clientY;
        this.middleDragMoved += Math.abs(moveX) + Math.abs(moveY);
        this.pendingYawDelta -= moveX * this.fineTuneSensitivity;
        this.pendingPitchDelta -= moveY * this.fineTuneSensitivity;
        return;
      }
      if (!this.pointerLocked) return;
      const mult = this.scopeLevel === 2 ? 0.32 : this.scopeLevel === 1 ? 0.55 : 1.0;
      this.pendingYawDelta -= e.movementX * this.sensitivity * mult;
      this.pendingPitchDelta -= e.movementY * this.sensitivity * mult;
    });

    window.addEventListener('mousedown', (e) => {
      if (!this.inMatch || this.shopOpen) return;
      if (e.button === 1) {
        e.preventDefault(); // 防止瀏覽器中鍵自動捲動圖示
        this.middleMouseDown = true;
        this.middleDragMoved = 0;
        this.lastMiddleX = e.clientX;
        this.lastMiddleY = e.clientY;
        return;
      }
      if (!this.pointerLocked) return;
      if (e.button === 0) {
        this.mouseDown = true;
        this.justClickedLeft = true;
      } else if (e.button === 2) {
        this.justClickedRight = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseDown = false;
      if (e.button === 1) {
        if (this.middleMouseDown && this.middleDragMoved < 5 && this.inMatch && !this.shopOpen) {
          // 單擊滑鼠中鍵：快速水平回正視角（正視前方）
          this.requestCenterPitch = true;
        }
        this.middleMouseDown = false;
      }
    });

    window.addEventListener('auxclick', (e) => {
      if (this.inMatch && e.button === 1) e.preventDefault();
    });

    window.addEventListener('contextmenu', (e) => {
      if (this.inMatch) e.preventDefault();
    });

    window.addEventListener('keydown', (e) => {
      if (!this.inMatch) return;
      if (e.code === 'Tab') {
        e.preventDefault();
        this.callbacks.onScoreboardChange(true);
        return;
      }
      if (e.code === 'KeyB') {
        e.preventDefault();
        this.callbacks.onToggleShop();
        return;
      }
      if (this.shopOpen) return;

      // 陣亡時按空白鍵切換觀戰下一位存活隊友
      if (this.isDead && e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) this.callbacks.onSpectateNext();
        return;
      }

      this.keys.add(e.code);

      if (e.code === 'Digit1') this.requestSlot = 1;
      else if (e.code === 'Digit2') this.requestSlot = 2;
      else if (e.code === 'Digit3') this.requestSlot = 3;
      else if (e.code === 'Digit4' || e.code === 'KeyG') this.requestSlot = 4;
      else if (e.code === 'KeyQ') this.requestQuickSwitch = true;
      else if (e.code === 'KeyR') this.callbacks.onReload();
      else if (e.code === 'KeyH') this.callbacks.onUseMedkit();
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'Tab') {
        this.callbacks.onScoreboardChange(false);
      }
    });

    window.addEventListener('wheel', (e) => {
      if (!this.inMatch || this.shopOpen || !this.pointerLocked) return;
      this.wheelDelta += Math.sign(e.deltaY);
    });
  }

  private pendingYawDelta = 0;
  private pendingPitchDelta = 0;
  private justClickedLeft = false;
  private justClickedRight = false;
  private requestCenterPitch = false;
  private requestSlot: WeaponSlot | null = null;
  private requestQuickSwitch = false;
  private wheelDelta = 0;

  public resetCameraState(camera: THREE.PerspectiveCamera) {
    this.pendingYawDelta = 0;
    this.pendingPitchDelta = 0;
    this.middleMouseDown = false;
    this.scopeLevel = 0;
    camera.up.set(0, 1, 0);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(0, 0, 0, 'YXZ');
  }

  public requestLock() {
    if (document.pointerLockElement !== this.canvas) {
      this.canvas.requestPointerLock?.();
    }
  }

  public releaseLock() {
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
  }

  public applyRecoil(pitchDelta: number, yawDelta: number) {
    this.pendingPitchDelta += pitchDelta;
    this.pendingYawDelta += yawDelta;
  }

  public resetScope() {
    this.scopeLevel = 0;
  }

  public update(
    player: PlayerState,
    camera: THREE.PerspectiveCamera,
    map: BuiltMap,
    dt: number,
    canMove: boolean,
    canShoot: boolean
  ): { isMoving: boolean } {
    // 1. Apply look rotation
    if (this.requestCenterPitch) {
      player.pitch = 0;
      this.requestCenterPitch = false;
    }
    if (this.pendingYawDelta !== 0 || this.pendingPitchDelta !== 0) {
      player.yaw += this.pendingYawDelta;
      player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch + this.pendingPitchDelta));
      this.pendingYawDelta = 0;
      this.pendingPitchDelta = 0;
    }

    // 2. Slot switching
    if (this.requestSlot !== null) {
      this.switchSlot(player, this.requestSlot);
      this.requestSlot = null;
    } else if (this.requestQuickSwitch) {
      this.switchSlot(player, this.lastSlot);
      this.requestQuickSwitch = false;
    } else if (this.wheelDelta !== 0) {
      const order: WeaponSlot[] = [1, 2, 3, 4];
      const idx = order.indexOf(player.activeSlot);
      for (let step = 1; step <= 4; step++) {
        const next = order[(idx + (this.wheelDelta > 0 ? step : -step) + 4) % 4];
        if (this.hasSlotWeapon(player, next)) {
          this.switchSlot(player, next);
          break;
        }
      }
      this.wheelDelta = 0;
    }

    const activeId = getActiveWeaponId(player);
    const activeSpec = activeId ? WEAPONS[activeId] : null;

    // 3. Right-click sniper scope toggle
    if (this.justClickedRight) {
      this.justClickedRight = false;
      if (activeSpec?.scopeZooms && activeSpec.scopeZooms.length > 0) {
        this.scopeLevel = (this.scopeLevel + 1) % (activeSpec.scopeZooms.length + 1);
      } else {
        this.scopeLevel = 0;
      }
    }
    if (!activeSpec?.scopeZooms) {
      this.scopeLevel = 0;
    }

    // Update camera FOV for scope zoom
    const targetFov =
      this.scopeLevel === 0 || !activeSpec?.scopeZooms
        ? 78
        : 78 / activeSpec.scopeZooms[this.scopeLevel - 1];
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 18);
    camera.updateProjectionMatrix();

    // 4. Movement physics
    let isMoving = false;
    if (player.alive) {
      player.crouch = this.keys.has('ControlLeft') || this.keys.has('KeyC');
      const walking = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

      let moveX = 0;
      let moveZ = 0;
      if (canMove && !this.shopOpen) {
        if (this.keys.has('KeyW')) moveZ -= 1;
        if (this.keys.has('KeyS')) moveZ += 1;
        if (this.keys.has('KeyA')) moveX -= 1;
        if (this.keys.has('KeyD')) moveX += 1;
      }

      const len = Math.hypot(moveX, moveZ);
      if (len > 0) {
        moveX /= len;
        moveZ /= len;
        isMoving = true;
        // Moving interrupts medkit healing
        if (player.healUntil > 0) player.healUntil = 0;
      }

      const baseSpeed = 5.4 * (activeSpec?.moveSpeedMult ?? 1.0);
      const speedMult = player.crouch ? 0.54 : walking ? 0.62 : this.scopeLevel > 0 ? 0.55 : 1.0;
      const speed = baseSpeed * speedMult;

      const sin = Math.sin(player.yaw);
      const cos = Math.cos(player.yaw);
      const desiredVx = (moveX * cos + moveZ * sin) * speed;
      const desiredVz = (-moveX * sin + moveZ * cos) * speed;

      const accel = this.grounded ? 16 : 5;
      player.vx += (desiredVx - player.vx) * Math.min(1, dt * accel);
      player.vz += (desiredVz - player.vz) * Math.min(1, dt * accel);

      if (canMove && !this.shopOpen && this.grounded && this.keys.has('Space')) {
        player.vy = 8.1;
        this.grounded = false;
      }

      const pos = { x: player.x, y: player.y, z: player.z };
      const vel = { x: player.vx, y: player.vy, z: player.vz };
      const height = player.crouch ? 1.15 : 1.75;
      const res = map.resolveMovement(pos, vel, 0.42, height, dt);
      player.x = pos.x;
      player.y = pos.y;
      player.z = pos.z;
      player.vx = vel.x;
      player.vy = vel.y;
      player.vz = vel.z;
      this.grounded = res.grounded;

      // Medkit healing completion
      const now = performance.now() / 1000;
      if (player.healUntil > 0 && now >= player.healUntil) {
        player.healUntil = 0;
        if (player.medkits > 0 && player.hp < player.maxHp) {
          player.medkits -= 1;
          player.hp = Math.min(player.maxHp, player.hp + ECONOMY.MEDKIT_HEAL_HP);
        }
      }

      // 5. Attack trigger
      if (canShoot && !this.shopOpen && this.pointerLocked && activeSpec) {
        const wantFire = activeSpec.automatic ? this.mouseDown : this.justClickedLeft;
        if (wantFire) {
          this.callbacks.onAttackTriggered(this.scopeLevel > 0, isMoving);
        }
      }
      this.justClickedLeft = false;

      // 6. Camera placement (強制歸零 z 軸滾轉角，避免大廳/觀戰 lookAt 殘留導致視角歪斜！)
      const eyeH = player.crouch ? 1.05 : 1.56;
      camera.up.set(0, 1, 0);
      camera.position.set(player.x, player.y + eyeH, player.z);
      camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
    }

    return { isMoving };
  }

  private hasSlotWeapon(p: PlayerState, slot: WeaponSlot): boolean {
    if (slot === 1) return p.primaryId !== null;
    if (slot === 2) return p.secondaryId !== null;
    if (slot === 3) return true;
    if (slot === 4) return p.grenades.length > 0;
    return false;
  }

  private switchSlot(p: PlayerState, slot: WeaponSlot) {
    if (!this.hasSlotWeapon(p, slot)) return;
    if (slot === 4 && p.activeSlot === 4 && p.grenades.length > 1) {
      p.activeGrenadeIdx = (p.activeGrenadeIdx + 1) % p.grenades.length;
    } else if (slot !== p.activeSlot) {
      this.lastSlot = p.activeSlot;
      p.activeSlot = slot;
      p.reloadingUntil = 0;
      this.scopeLevel = 0;
    }
    this.callbacks.onSlotChange(p.activeSlot);
  }
}
