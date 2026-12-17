import * as THREE from 'three';
import { ECONOMY, calcLossReward, clampCash } from './config/economy';
import { GEARS, MAX_GRENADES, MAX_MEDKITS, STARTER_PRESETS, WEAPONS } from './config/weapons';
import { AvatarRenderer } from './engine/AvatarRenderer';
import { BotAI } from './engine/BotAI';
import { CashSystem } from './engine/CashSystem';
import { CombatCallbacks, CombatSystem, getActiveWeaponId } from './engine/CombatSystem';
import { PlayerController } from './engine/PlayerController';
import { sound } from './engine/SoundSystem';
import { ViewModel } from './engine/ViewModel';
import { getMapDefinition, resolveMapChoice } from './maps';
import { BuiltMap, buildMap } from './maps/MapBuilder';
import { RoomManager, SnapshotPayload } from './net/RoomManager';
import {
  AnyWeaponId,
  GearId,
  KillFeedEntry,
  MapId,
  MatchState,
  PlayerState,
  Team,
} from './types';
import { HudUI } from './ui/HudUI';
import { LobbyUI } from './ui/LobbyUI';
import { ShopUI } from './ui/ShopUI';

class TacticalShooterGame {
  private canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;

  private viewModel = new ViewModel();
  private avatarRenderer: AvatarRenderer;
  private combat: CombatSystem;
  private cashSystem: CashSystem;
  private botAI = new BotAI();

  private room: RoomManager;
  private lobbyUI: LobbyUI;
  private shopUI: ShopUI;
  private hudUI = new HudUI();
  private controller: PlayerController;

  private currentMap: BuiltMap;
  private lastPlayedMapId: MapId | null = null;
  private previewMapId: MapId = 'mall';
  private orbitAngle = 0;

  private players = new Map<string, PlayerState>();
  private killFeed: KillFeedEntry[] = [];
  private match: MatchState = {
    phase: 'lobby',
    mapId: 'mall',
    roundNumber: 1,
    redScore: 0,
    blueScore: 0,
    redLossStreak: 0,
    blueLossStreak: 0,
    phaseEndsAt: 0,
    winnerTeam: null,
    bannerText: '',
    bannerSub: '',
  };

  private lastFrameTime = performance.now();
  private lastNetSyncTime = 0;
  private lastPoseSendTime = 0;
  private spectateTargetId: string | null = null;
  private wasLocalAlive = true;

  constructor() {
    // 1. Three.js setup
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.camera = new THREE.PerspectiveCamera(78, window.innerWidth / window.innerHeight, 0.1, 260);
    this.camera.add(this.viewModel.root);
    this.scene.add(this.camera);

    this.avatarRenderer = new AvatarRenderer(this.scene);
    this.combat = new CombatSystem(this.scene);
    this.cashSystem = new CashSystem(this.scene);

    // Load initial preview map
    this.currentMap = this.loadMap('mall');

    // 2. Network / Room Manager
    this.room = new RoomManager({
      onStatus: (text) => this.lobbyUI?.setStatus(text),
      onRoomUpdated: () => {
        this.lobbyUI?.render();
        this.lobbyUI?.renderOpenRooms(this.room.getOpenRooms());
        this.syncLobbyPreviewMap();
      },
      onDirectoryUpdated: (rooms) => {
        this.lobbyUI?.renderOpenRooms(rooms);
      },
      onHostMigrated: (newHostName, iAmNowHost) => {
        this.showToast(
          iAmNowHost
            ? `原房主已離開 — 你已依進房順序自動成為新房主！`
            : `原房主已離開 — 房主權限已移交給 ${newHostName}`
        );
        if (iAmNowHost && this.match.phase !== 'lobby') {
          this.ensureTeamBotFill();
        }
        this.lobbyUI?.render();
      },
      onMatchStart: (mapId) => {
        this.startMatchLocal(mapId);
      },
      onBackToLobby: () => {
        this.returnToLobbyLocal();
      },
      onSnapshotReceived: (snap) => {
        this.applySnapshot(snap);
      },
      onClientPose: (msg) => {
        const p = this.players.get(msg.id);
        if (!p || p.isBot || !p.alive) return;
        p.x = msg.x;
        p.y = msg.y;
        p.z = msg.z;
        p.vx = msg.vx;
        p.vy = msg.vy;
        p.vz = msg.vz;
        p.yaw = msg.yaw;
        p.pitch = msg.pitch;
        p.crouch = msg.crouch;
        p.activeSlot = msg.activeSlot;
        p.activeGrenadeIdx = msg.activeGrenadeIdx;
      },
      onClientAttack: (msg) => {
        const p = this.players.get(msg.id);
        if (!p || !p.alive) return;
        if (this.match.phase !== 'live') return;
        this.combat.performAttack(
          p,
          this.players,
          this.currentMap,
          this.room.localId,
          msg.isScoped,
          msg.isMoving,
          this.makeCombatCallbacks(),
          true
        );
      },
      onClientReload: (id) => {
        const p = this.players.get(id);
        if (p) this.combat.startReload(p, getActiveWeaponId(p), false);
      },
      onClientMedkit: (id) => {
        const p = this.players.get(id);
        if (p) this.tryStartMedkit(p);
      },
      onClientBuy: (id, itemType, itemId) => {
        const p = this.players.get(id);
        if (!p) return;
        if (itemType === 'weapon') this.applyBuyWeapon(p, itemId as AnyWeaponId);
        else if (itemType === 'gear') this.applyBuyGear(p, itemId as GearId);
        else if (itemType === 'preset') this.applyBuyPreset(p, itemId);
      },
    });

    // 3. UI modules
    this.lobbyUI = new LobbyUI(this.room, {
      onStartMatch: () => {
        sound.unlock();
        const chosenMapId = resolveMapChoice(this.room.config.mapChoice, this.lastPlayedMapId);
        this.lastPlayedMapId = chosenMapId;
        this.room.broadcastStartMatch(chosenMapId);
        this.startMatchLocal(chosenMapId);
      },
      onShowToast: (msg) => this.showToast(msg),
    });

    this.shopUI = new ShopUI({
      onBuyWeapon: (id) => this.handleLocalBuy('weapon', id),
      onBuyGear: (id) => this.handleLocalBuy('gear', id),
      onBuyPreset: (presetId) => this.handleLocalBuy('preset', presetId),
      onClose: () => {
        this.controller.shopOpen = false;
        const local = this.players.get(this.room.localId);
        if (this.match.phase !== 'lobby' && local?.alive) {
          this.controller.requestLock();
        }
      },
    });

    // 4. First-person controller
    this.controller = new PlayerController(this.canvas, {
      onAttackTriggered: (isScoped, isMoving) => this.handleLocalAttack(isScoped, isMoving),
      onReload: () => this.handleLocalReload(),
      onToggleShop: () => this.toggleShop(),
      onScoreboardChange: (open) => this.hudUI.setScoreboardOpen(open),
      onUseMedkit: () => this.handleLocalMedkit(),
      onSlotChange: () => {},
      onSpectateNext: () => this.cycleSpectateTarget(),
      onPointerLockChange: (locked) => {
        const local = this.players.get(this.room.localId);
        const isAlive = local ? local.alive : true;
        if (this.match.phase !== 'lobby' && !this.shopUI.isOpen && isAlive) {
          this.hudUI.setLockOverlayVisible(!locked);
        } else if (!isAlive) {
          this.hudUI.setLockOverlayVisible(false);
        }
      },
    });

    this.bindHudButtons();
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    this.syncLobbyPreviewMap();
    requestAnimationFrame(() => this.loop());
  }

  private bindHudButtons() {
    document.getElementById('btn-resume-play')!.addEventListener('click', () => {
      sound.unlock();
      this.hudUI.setLockOverlayVisible(false);
      this.controller.requestLock();
    });

    document.getElementById('btn-shop-from-pause')!.addEventListener('click', () => {
      this.hudUI.setLockOverlayVisible(false);
      this.openShop();
    });

    document.getElementById('btn-open-shop-hud')!.addEventListener('click', () => {
      this.openShop();
    });

    const leaveAction = () => {
      if (this.room.isHost && this.room.mode === 'online') {
        this.room.broadcastBackToLobby();
      }
      this.returnToLobbyLocal();
    };
    document.getElementById('btn-back-lobby-pause')!.addEventListener('click', leaveAction);
    document.getElementById('btn-leave-match')!.addEventListener('click', leaveAction);

    const muteBtn = document.getElementById('btn-mute-audio')!;
    muteBtn.addEventListener('click', () => {
      sound.muted = !sound.muted;
      muteBtn.textContent = sound.muted ? '🔇' : '🔊';
    });

    document.getElementById('btn-spectate-next')!.addEventListener('click', () => {
      this.cycleSpectateTarget();
    });
  }

  private getLivingTeammates(local: PlayerState): PlayerState[] {
    return [...this.players.values()]
      .filter((p) => p.alive && p.team === local.team && p.id !== local.id)
      .sort((a, b) => a.joinOrder - b.joinOrder || a.id.localeCompare(b.id));
  }

  private cycleSpectateTarget() {
    const local = this.players.get(this.room.localId);
    if (!local || local.alive) return;
    const mates = this.getLivingTeammates(local);
    if (mates.length === 0) {
      this.spectateTargetId = null;
      this.showToast('目前沒有其他存活隊友可觀戰');
      return;
    }
    const curIdx = mates.findIndex((m) => m.id === this.spectateTargetId);
    const next = mates[(curIdx + 1) % mates.length];
    this.spectateTargetId = next.id;
    this.showToast(`切換觀戰：${next.isBot ? '[AI] ' : ''}${next.name}`);
  }

  private syncLobbyPreviewMap() {
    if (!this.room || this.match.phase !== 'lobby') return;
    const choice = this.room.config.mapChoice;
    const target: MapId = choice === 'random' ? this.previewMapId : choice;
    if (target !== this.currentMap.def.id) {
      this.previewMapId = target;
      this.currentMap = this.loadMap(target);
    }
  }

  private loadMap(mapId: MapId): BuiltMap {
    if (this.currentMap) {
      this.scene.remove(this.currentMap.group);
    }
    const def = getMapDefinition(mapId);
    const built = buildMap(def);
    this.scene.add(built.group);
    this.scene.background = new THREE.Color(def.skyColor);
    this.scene.fog = new THREE.Fog(def.fogColor, def.fogNear, def.fogFar);
    return built;
  }

  private createPlayerState(
    id: string,
    name: string,
    team: Team,
    isBot: boolean,
    joinOrder: number
  ): PlayerState {
    return {
      id,
      name,
      team,
      isBot,
      joinOrder,
      alive: true,
      hp: 100,
      maxHp: 100,
      armor: 0,
      maxArmor: 100,
      hasHelmet: false,
      shieldHp: 0,
      maxShieldHp: 220,
      cash: clampCash(this.room.config.startCash), // 預設 $5,000，可自訂 0 ~ 9,999,999!
      kills: 0,
      deaths: 0,
      assists: 0,
      streak: 0,
      x: 0,
      y: 0.1,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: team === 'red' ? 0 : Math.PI,
      pitch: 0,
      crouch: false,
      activeSlot: 3,
      primaryId: null,
      secondaryId: null,
      meleeId: 'rusty_knife',
      grenades: [],
      activeGrenadeIdx: 0,
      medkits: 0,
      ammo: {},
      reloadingUntil: 0,
      nextFireAt: 0,
      healUntil: 0,
      flashUntil: 0,
      flashDuration: 0,
      flashIntensity: 0,
      spawnProtectedUntil: 0,
      respawnAt: 0,
      damageTakenFrom: {},
      lastHitTime: 0,
    };
  }

  private startMatchLocal(mapId: MapId) {
    this.currentMap = this.loadMap(mapId);
    this.combat.clearAllEffects();
    this.cashSystem.clear();
    this.avatarRenderer.clear();
    this.botAI.resetAll();
    this.killFeed = [];
    this.players.clear();

    // Build human + AI roster matching asymmetric config (redCount vs blueCount)
    for (const m of this.room.members) {
      this.players.set(m.id, this.createPlayerState(m.id, m.name, m.team, false, m.joinOrder));
    }
    this.ensureTeamBotFill();

    const now = performance.now() / 1000;
    this.match = {
      phase: this.room.config.gameMode === 'round' ? 'buy' : 'live',
      mapId,
      roundNumber: 1,
      redScore: 0,
      blueScore: 0,
      redLossStreak: 0,
      blueLossStreak: 0,
      phaseEndsAt:
        this.room.config.gameMode === 'round'
          ? now + ECONOMY.BUY_PHASE_SEC
          : now + 600,
      winnerTeam: null,
      bannerText: `地圖：${this.currentMap.def.name}`,
      bannerSub: `起始資金 $${this.room.config.startCash.toLocaleString()} — 請購買裝備或使用一鍵開局配裝！`,
    };

    this.placePlayersAtSpawns(true);
    this.cashSystem.initStashes(this.currentMap.def.cashStashes);

    if (this.room.isHost) {
      for (const p of this.players.values()) {
        if (p.isBot) this.botAI.buyForBot(p);
      }
    }

    this.lobbyUI.hide();
    this.hudUI.show();
    this.controller.inMatch = true;
    this.controller.isDead = false;
    this.wasLocalAlive = true;
    this.spectateTargetId = null;
    this.controller.resetCameraState(this.camera);

    // 立即將第一人稱鏡頭對齊出生點正前方（避免任何殘留的大廳環繞鏡頭角度）
    const localPlayer = this.players.get(this.room.localId);
    if (localPlayer) {
      this.camera.position.set(localPlayer.x, localPlayer.y + 1.56, localPlayer.z);
      this.camera.rotation.set(0, localPlayer.yaw, 0, 'YXZ');
    }

    // Auto-open Shop at Round 1 start so players immediately buy with starting cash!
    this.openShop();
    this.showToast(`已進入「${this.currentMap.def.name}」，開局 $${this.room.config.startCash.toLocaleString()} 裝備選購中！`);
  }

  private ensureTeamBotFill() {
    const cfg = this.room.config;
    const fillTeam = (team: Team, limit: number) => {
      const current = [...this.players.values()].filter((p) => p.team === team);
      const missing = limit - current.length;
      for (let i = 0; i < missing; i++) {
        const idx = current.length + i + 1;
        const botId = `bot_${team}_${idx}_${Math.random().toString(36).slice(2, 5)}`;
        const botName = `${team === 'red' ? '紅隊' : '藍隊'}AI-${idx}`;
        const bot = this.createPlayerState(botId, botName, team, true, 99 + idx);
        this.players.set(botId, bot);
      }
    };
    fillTeam('red', cfg.redCount);
    fillTeam('blue', cfg.blueCount);
  }

  private placePlayersAtSpawns(resetLoadoutForDead: boolean) {
    const redSpawns = this.currentMap.def.spawns.red;
    const blueSpawns = this.currentMap.def.spawns.blue;
    let rIdx = 0;
    let bIdx = 0;
    const now = performance.now() / 1000;

    for (const p of this.players.values()) {
      const sp = p.team === 'red' ? redSpawns[rIdx++ % redSpawns.length] : blueSpawns[bIdx++ % blueSpawns.length];
      const wasDead = !p.alive;

      p.alive = true;
      p.hp = p.maxHp;
      p.x = sp.x;
      p.y = sp.y;
      p.z = sp.z;
      p.vx = 0;
      p.vy = 0;
      p.vz = 0;
      p.yaw = p.team === 'red' ? 0 : Math.PI;
      p.pitch = 0;
      p.crouch = false;
      p.reloadingUntil = 0;
      p.healUntil = 0;
      p.flashUntil = 0;
      p.flashDuration = 0;
      p.flashIntensity = 0;
      p.damageTakenFrom = {};
      p.spawnProtectedUntil = this.room.config.gameMode === 'deathmatch' ? now + ECONOMY.DM_SPAWN_PROTECT_SEC : 0;

      if (resetLoadoutForDead && wasDead) {
        p.primaryId = null;
        p.secondaryId = null;
        p.meleeId = 'rusty_knife';
        p.armor = 0;
        p.hasHelmet = false;
        p.shieldHp = 0;
        p.grenades = [];
        p.activeGrenadeIdx = 0;
        p.activeSlot = 3;
      } else {
        // Refill magazines for survivors!
        if (p.primaryId) {
          const s = WEAPONS[p.primaryId];
          p.ammo[p.primaryId] = { mag: s.magSize, reserve: s.reserveAmmo };
        }
        if (p.secondaryId) {
          const s = WEAPONS[p.secondaryId];
          p.ammo[p.secondaryId] = { mag: s.magSize, reserve: s.reserveAmmo };
        }
        if (p.meleeId === 'riot_shield') {
          p.shieldHp = WEAPONS.riot_shield.shieldMaxHp ?? 220;
        }
      }
    }
  }

  private returnToLobbyLocal() {
    this.match.phase = 'lobby';
    this.controller.inMatch = false;
    this.controller.isDead = false;
    this.controller.shopOpen = false;
    this.wasLocalAlive = true;
    this.spectateTargetId = null;
    this.controller.releaseLock();
    this.shopUI.close();
    this.hudUI.hide();
    this.hudUI.setLockOverlayVisible(false);
    this.combat.clearAllEffects();
    this.cashSystem.clear();
    this.avatarRenderer.clear();
    this.lobbyUI.show();
    this.syncLobbyPreviewMap();
  }

  // ===== Shop & Buying =====
  private toggleShop() {
    if (this.shopUI.isOpen) {
      this.shopUI.close();
    } else {
      this.openShop();
    }
  }

  private openShop() {
    const local = this.players.get(this.room.localId);
    if (!local || !local.alive) {
      this.showToast('陣亡中無法購買武器，請等待下回合或復活');
      return;
    }
    this.controller.shopOpen = true;
    this.controller.releaseLock();
    this.hudUI.setLockOverlayVisible(false);
    this.shopUI.open(local);
  }

  private handleLocalBuy(itemType: 'weapon' | 'gear' | 'preset', itemId: string) {
    const local = this.players.get(this.room.localId);
    if (!local || !local.alive) return;

    if (this.room.isHost) {
      let ok = false;
      if (itemType === 'weapon') ok = this.applyBuyWeapon(local, itemId as AnyWeaponId);
      else if (itemType === 'gear') ok = this.applyBuyGear(local, itemId as GearId);
      else if (itemType === 'preset') ok = this.applyBuyPreset(local, itemId);
      if (ok) {
        sound.playReload();
        this.shopUI.render(local);
      }
    } else {
      this.room.sendToHost({ type: 'CLIENT_BUY', id: this.room.localId, itemType, itemId });
      // Local optimistic preview (overwritten by host snapshot in 50ms)
      if (itemType === 'weapon') this.applyBuyWeapon(local, itemId as AnyWeaponId);
      else if (itemType === 'gear') this.applyBuyGear(local, itemId as GearId);
      else if (itemType === 'preset') this.applyBuyPreset(local, itemId);
      sound.playReload();
      this.shopUI.render(local);
    }
  }

  private applyBuyWeapon(p: PlayerState, id: AnyWeaponId): boolean {
    const spec = WEAPONS[id];
    if (!spec || p.cash < spec.price) return false;

    if (spec.slot === 4) {
      if (p.grenades.length >= MAX_GRENADES) return false;
      p.cash = clampCash(p.cash - spec.price);
      p.grenades.push(id as PlayerState['grenades'][number]);
      return true;
    }

    p.cash = clampCash(p.cash - spec.price);
    if (spec.slot === 1) {
      p.primaryId = id as PlayerState['primaryId'];
      p.ammo[id] = { mag: spec.magSize, reserve: spec.reserveAmmo };
      p.activeSlot = 1;
    } else if (spec.slot === 2) {
      p.secondaryId = id as PlayerState['secondaryId'];
      p.ammo[id] = { mag: spec.magSize, reserve: spec.reserveAmmo };
      if (!p.primaryId) p.activeSlot = 2;
    } else if (spec.slot === 3) {
      p.meleeId = id as PlayerState['meleeId'];
      if (id === 'riot_shield') {
        p.maxShieldHp = spec.shieldMaxHp ?? 220;
        p.shieldHp = p.maxShieldHp;
      }
    }
    return true;
  }

  private applyBuyGear(p: PlayerState, id: GearId): boolean {
    const g = GEARS[id];
    if (!g || p.cash < g.price) return false;

    if (id === 'ammo_pack') {
      const ownedGuns = [p.primaryId, p.secondaryId].filter((x): x is NonNullable<typeof x> => x !== null);
      if (ownedGuns.length === 0) return false;
      let refilledAny = false;
      for (const wid of ownedGuns) {
        const spec = WEAPONS[wid];
        const maxRes = Math.max(spec.reserveAmmo + spec.magSize, Math.ceil(spec.reserveAmmo * 1.5));
        const cur = p.ammo[wid] ?? { mag: spec.magSize, reserve: 0 };
        if (cur.reserve < maxRes) {
          const addAmt = Math.max(spec.magSize * 2, Math.ceil(spec.reserveAmmo * 0.6));
          cur.reserve = Math.min(maxRes, cur.reserve + addAmt);
          p.ammo[wid] = cur;
          refilledAny = true;
        }
      }
      if (!refilledAny) return false;
      p.cash = clampCash(p.cash - g.price);
      return true;
    }
    if (id === 'kevlar') {
      if (p.armor >= 50) return false;
      p.cash = clampCash(p.cash - g.price);
      p.armor = Math.max(p.armor, 50);
      return true;
    }
    if (id === 'helmet_set') {
      if (p.armor >= 100 && p.hasHelmet) return false;
      p.cash = clampCash(p.cash - g.price);
      p.armor = 100;
      p.hasHelmet = true;
      return true;
    }
    if (id === 'medkit') {
      if (p.medkits >= MAX_MEDKITS) return false;
      p.cash = clampCash(p.cash - g.price);
      p.medkits += 1;
      return true;
    }
    return false;
  }

  private applyBuyPreset(p: PlayerState, presetId: string): boolean {
    const preset = STARTER_PRESETS.find((x) => x.id === presetId);
    if (!preset || p.cash < preset.cost) return false;
    if (preset.items.primary) this.applyBuyWeapon(p, preset.items.primary);
    if (preset.items.secondary) this.applyBuyWeapon(p, preset.items.secondary);
    if (preset.items.melee) this.applyBuyWeapon(p, preset.items.melee);
    if (preset.items.grenades) {
      for (const g of preset.items.grenades) this.applyBuyWeapon(p, g);
    }
    if (preset.items.gear) {
      for (const gear of preset.items.gear) this.applyBuyGear(p, gear);
    }
    p.activeSlot = p.primaryId ? 1 : p.secondaryId ? 2 : 3;
    return true;
  }

  // ===== Local Combat Actions =====
  private handleLocalAttack(isScoped: boolean, isMoving: boolean) {
    const local = this.players.get(this.room.localId);
    if (!local || !local.alive || this.match.phase !== 'live') return;

    const wId = getActiveWeaponId(local);
    const isMelee = wId ? WEAPONS[wId].kind === 'melee' || WEAPONS[wId].kind === 'shield' : false;

    const res = this.combat.performAttack(
      local,
      this.players,
      this.currentMap,
      this.room.localId,
      isScoped,
      isMoving,
      this.makeCombatCallbacks(),
      this.room.isHost
    );

    if (res.fired) {
      this.viewModel.triggerFire(isMelee);
      this.controller.applyRecoil(res.recoilPitch, res.recoilYaw);
      if (!this.room.isHost) {
        this.room.sendToHost({
          type: 'CLIENT_ATTACK',
          id: this.room.localId,
          isScoped,
          isMoving,
        });
      }
    }
  }

  private handleLocalReload() {
    const local = this.players.get(this.room.localId);
    if (!local || !local.alive) return;
    this.combat.startReload(local, getActiveWeaponId(local), true);
    if (!this.room.isHost) {
      this.room.sendToHost({ type: 'CLIENT_RELOAD', id: this.room.localId });
    }
  }

  private handleLocalMedkit() {
    const local = this.players.get(this.room.localId);
    if (!local || !local.alive) return;
    if (this.tryStartMedkit(local)) {
      this.showToast('正在使用急救包（2.5秒，移動會中斷）');
      if (!this.room.isHost) {
        this.room.sendToHost({ type: 'CLIENT_MEDKIT', id: this.room.localId });
      }
    }
  }

  private tryStartMedkit(p: PlayerState): boolean {
    const now = performance.now() / 1000;
    if (p.medkits <= 0 || p.hp >= p.maxHp || p.healUntil > now) return false;
    p.healUntil = now + ECONOMY.MEDKIT_USE_SEC;
    return true;
  }

  private makeCombatCallbacks(): CombatCallbacks {
    return {
      onKill: (entry, victim, dropPos, dropAmount) => {
        this.killFeed.push(entry);
        if (this.killFeed.length > 20) this.killFeed.shift();

        // Spawn glowing 3D cash drop at victim's position!
        this.cashSystem.spawnDrop(dropPos, dropAmount, false, -1);

        if (this.room.config.gameMode === 'deathmatch') {
          victim.respawnAt = performance.now() / 1000 + ECONOMY.DM_RESPAWN_SEC;
          if (entry.killerTeam === 'red') this.match.redScore += 1;
          else this.match.blueScore += 1;
        }
      },
      onLocalHitConfirm: (headshot, killed, blockedByShield) => {
        sound.playHitMarker(headshot || killed);
        this.hudUI.triggerHitMarker(headshot, blockedByShield);
      },
      onLocalDamaged: (attackerPos) => {
        this.hudUI.triggerDamaged(attackerPos);
      },
      onLocalFlash: (intensity) => {
        this.hudUI.triggerFlash(intensity);
      },
    };
  }

  // ===== Match Rules (Authority Host) =====
  private updateMatchRules() {
    if (!this.room.isHost || this.match.phase === 'lobby') return;
    const now = performance.now() / 1000;
    const cfg = this.room.config;

    if (cfg.gameMode === 'deathmatch') {
      // Respawn dead players after 3.5s
      for (const p of this.players.values()) {
        if (!p.alive && p.respawnAt > 0 && now >= p.respawnAt) {
          const spawns = this.currentMap.def.spawns[p.team];
          const sp = spawns[Math.floor(Math.random() * spawns.length)];
          p.alive = true;
          p.hp = p.maxHp;
          p.x = sp.x;
          p.y = sp.y;
          p.z = sp.z;
          p.vx = 0;
          p.vy = 0;
          p.vz = 0;
          p.respawnAt = 0;
          p.spawnProtectedUntil = now + ECONOMY.DM_SPAWN_PROTECT_SEC;
          if (p.isBot) this.botAI.buyForBot(p);
          else {
            if (p.primaryId) {
              const s = WEAPONS[p.primaryId];
              p.ammo[p.primaryId] = { mag: s.magSize, reserve: s.reserveAmmo };
            }
            if (p.secondaryId) {
              const s = WEAPONS[p.secondaryId];
              p.ammo[p.secondaryId] = { mag: s.magSize, reserve: s.reserveAmmo };
            }
          }
        }
      }

      if (this.match.phase === 'live') {
        if (this.match.bannerText && now > this.match.phaseEndsAt - 595) {
          this.match.bannerText = '';
          this.match.bannerSub = '';
        }
        if (this.match.redScore >= cfg.targetKills || this.match.blueScore >= cfg.targetKills) {
          const winner: Team = this.match.redScore >= cfg.targetKills ? 'red' : 'blue';
          this.enterMatchEnd(winner);
        }
      } else if (this.match.phase === 'match_end' && now >= this.match.phaseEndsAt) {
        if (this.room.mode === 'online') this.room.broadcastBackToLobby();
        this.returnToLobbyLocal();
      }
      return;
    }

    // Round Mode
    if (this.match.phase === 'buy') {
      if (now >= this.match.phaseEndsAt) {
        this.match.phase = 'live';
        this.match.phaseEndsAt = now + ECONOMY.ROUND_DURATION_SEC;
        this.match.bannerText = '';
        this.match.bannerSub = '';
      }
    } else if (this.match.phase === 'live') {
      const redAlive = [...this.players.values()].filter((p) => p.team === 'red' && p.alive);
      const blueAlive = [...this.players.values()].filter((p) => p.team === 'blue' && p.alive);

      let roundWinner: Team | null = null;
      if (redAlive.length === 0 && blueAlive.length > 0) roundWinner = 'blue';
      else if (blueAlive.length === 0 && redAlive.length > 0) roundWinner = 'red';
      else if (redAlive.length === 0 && blueAlive.length === 0) roundWinner = 'blue';
      else if (now >= this.match.phaseEndsAt) {
        const redHp = redAlive.reduce((s, p) => s + p.hp, 0);
        const blueHp = blueAlive.reduce((s, p) => s + p.hp, 0);
        roundWinner = redHp >= blueHp ? 'red' : 'blue';
      }

      if (roundWinner) {
        this.concludeRound(roundWinner);
      }
    } else if (this.match.phase === 'round_end') {
      if (now >= this.match.phaseEndsAt) {
        if (this.match.redScore >= cfg.targetRounds) {
          this.enterMatchEnd('red');
        } else if (this.match.blueScore >= cfg.targetRounds) {
          this.enterMatchEnd('blue');
        } else {
          // Start Next Round
          this.match.roundNumber += 1;
          this.match.phase = 'buy';
          this.match.phaseEndsAt = now + ECONOMY.BUY_PHASE_SEC;
          this.match.bannerText = `第 ${this.match.roundNumber} 回合準備`;
          this.match.bannerSub = '按 [B] 開啟武器商店選購裝備（存活者保留槍枝與護甲）';
          this.combat.clearAllEffects();
          this.placePlayersAtSpawns(true);
          this.cashSystem.initStashes(this.currentMap.def.cashStashes);
          for (const p of this.players.values()) {
            if (p.isBot) this.botAI.buyForBot(p);
          }
        }
      }
    } else if (this.match.phase === 'match_end') {
      if (now >= this.match.phaseEndsAt) {
        if (this.room.mode === 'online') this.room.broadcastBackToLobby();
        this.returnToLobbyLocal();
      }
    }
  }

  private concludeRound(winner: Team) {
    const now = performance.now() / 1000;
    if (winner === 'red') {
      this.match.redScore += 1;
      this.match.redLossStreak = 0;
      this.match.blueLossStreak += 1;
    } else {
      this.match.blueScore += 1;
      this.match.blueLossStreak = 0;
      this.match.redLossStreak += 1;
    }

    const lossRewardRed = calcLossReward(this.match.redLossStreak);
    const lossRewardBlue = calcLossReward(this.match.blueLossStreak);

    for (const p of this.players.values()) {
      const bonus =
        p.team === winner
          ? ECONOMY.ROUND_WIN_REWARD
          : p.team === 'red'
          ? lossRewardRed
          : lossRewardBlue;
      p.cash = clampCash(p.cash + bonus);
    }

    const local = this.players.get(this.room.localId);
    if (local) {
      sound.playRoundBanner(local.team === winner);
    }

    this.match.phase = 'round_end';
    this.match.phaseEndsAt = now + ECONOMY.ROUND_END_SEC;
    this.match.bannerText = winner === 'red' ? '紅隊 ALPHA 回合勝利！' : '藍隊 BRAVO 回合勝利！';
    this.match.bannerSub = `勝方 +$${ECONOMY.ROUND_WIN_REWARD.toLocaleString()} · 敗方保底補償 +$${(
      winner === 'red' ? lossRewardBlue : lossRewardRed
    ).toLocaleString()}`;
  }

  private enterMatchEnd(winner: Team) {
    const now = performance.now() / 1000;
    this.match.phase = 'match_end';
    this.match.winnerTeam = winner;
    this.match.phaseEndsAt = now + 6.5;
    this.match.bannerText = winner === 'red' ? '🏆 紅隊 ALPHA 奪得全場勝利！' : '🏆 藍隊 BRAVO 奪得全場勝利！';
    this.match.bannerSub = `最終比分 ${this.match.redScore} : ${this.match.blueScore} — 即將返回大廳...`;

    const local = this.players.get(this.room.localId);
    if (local) sound.playRoundBanner(local.team === winner);
  }

  // ===== Network Sync =====
  private applySnapshot(snap: SnapshotPayload) {
    this.match = { ...snap.match };
    this.killFeed = snap.killFeed;
    this.cashSystem.syncFromSnapshot(snap.cashPickups);

    const seen = new Set<string>();
    for (const incoming of snap.players) {
      seen.add(incoming.id);
      if (incoming.id === this.room.localId) {
        const existing = this.players.get(incoming.id);
        if (!existing) {
          this.players.set(incoming.id, { ...incoming });
        } else {
          // Keep smooth local position unless round reset or respawned
          const teleported = Math.hypot(existing.x - incoming.x, existing.z - incoming.z) > 10 || (!existing.alive && incoming.alive);
          if (teleported) {
            existing.x = incoming.x;
            existing.y = incoming.y;
            existing.z = incoming.z;
          }
          if (incoming.cash > existing.cash) {
            this.hudUI.showCashGain(incoming.cash - existing.cash);
          }
          existing.alive = incoming.alive;
          existing.hp = incoming.hp;
          existing.armor = incoming.armor;
          existing.hasHelmet = incoming.hasHelmet;
          existing.shieldHp = incoming.shieldHp;
          existing.cash = incoming.cash;
          existing.kills = incoming.kills;
          existing.deaths = incoming.deaths;
          existing.assists = incoming.assists;
          existing.primaryId = incoming.primaryId;
          existing.secondaryId = incoming.secondaryId;
          existing.meleeId = incoming.meleeId;
          existing.grenades = incoming.grenades;
          existing.medkits = incoming.medkits;
          existing.ammo = incoming.ammo;
          if (incoming.flashUntil > existing.flashUntil) {
            existing.flashUntil = incoming.flashUntil;
            existing.flashDuration = incoming.flashDuration;
            existing.flashIntensity = incoming.flashIntensity;
          }
          if (this.shopUI.isOpen) this.shopUI.render(existing);
        }
      } else {
        this.players.set(incoming.id, { ...incoming });
      }
    }
    for (const id of [...this.players.keys()]) {
      if (!seen.has(id)) this.players.delete(id);
    }
  }

  private showToast(msg: string) {
    const wrap = document.getElementById('toast-container')!;
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    wrap.appendChild(div);
    window.setTimeout(() => div.remove(), 3400);
  }

  // ===== Main Loop =====
  private loop() {
    requestAnimationFrame(() => this.loop());

    const nowMs = performance.now();
    const dt = Math.min(0.05, (nowMs - this.lastFrameTime) / 1000);
    this.lastFrameTime = nowMs;

    if (this.match.phase === 'lobby') {
      // Gentle scenic 3D map orbit behind Lobby!
      this.orbitAngle += dt * 0.14;
      const r = 36;
      this.camera.position.set(Math.cos(this.orbitAngle) * r, 22, Math.sin(this.orbitAngle) * r);
      this.camera.lookAt(0, 2, 0);
      this.viewModel.root.visible = false;
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const local = this.players.get(this.room.localId);
    if (!local) return;

    const canMove = this.match.phase === 'live' || this.match.phase === 'round_end';
    const canShoot = this.match.phase === 'live';

    this.combat.finishReloadIfReady(local);

    const { isMoving } = this.controller.update(local, this.camera, this.currentMap, dt, canMove, canShoot);

    // 偵測陣亡／復活狀態切換：陣亡立即釋放游標鎖定、不跳暫停遮罩；復活時恢復視角與控制
    if (this.wasLocalAlive && !local.alive) {
      this.wasLocalAlive = false;
      this.controller.isDead = true;
      if (this.shopUI.isOpen) this.shopUI.close();
      this.controller.releaseLock();
      this.hudUI.setLockOverlayVisible(false);
    } else if (!this.wasLocalAlive && local.alive) {
      this.wasLocalAlive = true;
      this.controller.isDead = false;
      this.spectateTargetId = null;
      this.controller.resetCameraState(this.camera);
      this.camera.position.set(local.x, local.y + 1.56, local.z);
      this.camera.rotation.set(0, local.yaw, 0, 'YXZ');
      if (!this.controller.pointerLocked && !this.shopUI.isOpen) {
        this.hudUI.setLockOverlayVisible(true);
      }
    }

    // 陣亡觀戰鏡頭：有存活隊友時跟隨觀戰（空白鍵切換），無存活隊友時環繞俯瞰
    let spectateTarget: PlayerState | null = null;
    let spectateIdx = 0;
    let spectateCount = 0;
    if (!local.alive) {
      const mates = this.getLivingTeammates(local);
      spectateCount = mates.length;
      if (mates.length > 0) {
        let idx = mates.findIndex((m) => m.id === this.spectateTargetId);
        if (idx === -1) {
          idx = 0;
          this.spectateTargetId = mates[0].id;
        }
        spectateIdx = idx;
        spectateTarget = mates[idx];

        const eyeH = spectateTarget.crouch ? 1.05 : 1.56;
        const eyePos = { x: spectateTarget.x, y: spectateTarget.y + eyeH, z: spectateTarget.z };
        const fwd = this.combat.yawPitchToDir(spectateTarget.yaw, spectateTarget.pitch * 0.65);
        const rawBackX = Math.sin(spectateTarget.yaw);
        const rawBackY = 0.3;
        const rawBackZ = Math.cos(spectateTarget.yaw);
        const bLen = Math.hypot(rawBackX, rawBackY, rawBackZ) || 1;
        const backDir = { x: rawBackX / bLen, y: rawBackY / bLen, z: rawBackZ / bLen };
        const wallCheck = this.currentMap.raycast(eyePos, backDir, 3.1, 'vision');
        const camDist = wallCheck.hit ? Math.max(0.45, wallCheck.dist - 0.35) : 2.9;

        this.camera.up.set(0, 1, 0);
        this.camera.position.set(
          eyePos.x + backDir.x * camDist,
          eyePos.y + backDir.y * camDist,
          eyePos.z + backDir.z * camDist
        );
        this.camera.lookAt(
          eyePos.x + fwd.x * 14,
          eyePos.y + fwd.y * 14,
          eyePos.z + fwd.z * 14
        );
      } else {
        this.spectateTargetId = null;
        this.orbitAngle += dt * 0.25;
        this.camera.up.set(0, 1, 0);
        this.camera.position.set(
          local.x + Math.cos(this.orbitAngle) * 14,
          local.y + 11,
          local.z + Math.sin(this.orbitAngle) * 14
        );
        this.camera.lookAt(local.x, local.y + 1, local.z);
      }
    }

    // Update first-person 3D weapon viewmodel
    this.viewModel.setWeapon(local.alive ? getActiveWeaponId(local) : null);
    this.viewModel.update(
      dt,
      isMoving,
      local.reloadingUntil > nowMs / 1000,
      this.controller.scopeLevel > 0 || !local.alive
    );

    // Update Combat (grenades, smoke, fire, tracers)
    const callbacks = this.makeCombatCallbacks();
    this.combat.update(dt, this.currentMap, this.players, this.room.localId, callbacks, this.room.isHost);

    // Update Cash Pickups & Stashes
    this.cashSystem.update(
      dt,
      this.currentMap.def.cashStashes,
      this.players,
      this.room.localId,
      this.room.isHost,
      this.match.phase === 'live',
      (collector, amount) => {
        if (collector.id === this.room.localId) {
          this.hudUI.showCashGain(amount);
          this.showToast(`撿取現金 +$${amount.toLocaleString()}！`);
        }
      }
    );

    // Host Authority: Update Bots & Match State
    if (this.room.isHost) {
      this.botAI.updateBots(
        dt,
        this.players,
        this.currentMap,
        this.cashSystem.pickups,
        this.combat.smokes,
        this.combat,
        this.room.config.difficulty,
        this.room.localId,
        canMove,
        canShoot,
        callbacks
      );
      this.updateMatchRules();

      // Broadcast 20Hz snapshot in online mode
      if (this.room.mode === 'online' && nowMs - this.lastNetSyncTime >= 50) {
        this.lastNetSyncTime = nowMs;
        this.room.broadcastSnapshot({
          match: this.match,
          players: [...this.players.values()],
          cashPickups: this.cashSystem.pickups,
          killFeed: this.killFeed.slice(-6),
        });
      }
    } else if (this.room.mode === 'online' && nowMs - this.lastPoseSendTime >= 40) {
      // Guest sends pose 25Hz to Host
      this.lastPoseSendTime = nowMs;
      this.room.sendToHost({
        type: 'CLIENT_POSE',
        id: local.id,
        x: local.x,
        y: local.y,
        z: local.z,
        vx: local.vx,
        vy: local.vy,
        vz: local.vz,
        yaw: local.yaw,
        pitch: local.pitch,
        crouch: local.crouch,
        activeSlot: local.activeSlot,
        activeGrenadeIdx: local.activeGrenadeIdx,
      });
    }

    // Sync 3D soldier avatars
    this.avatarRenderer.sync(this.players, this.room.localId, local.team, dt);

    // Update HUD
    const fineTuneBar = document.getElementById('finetune-bar');
    if (fineTuneBar) {
      fineTuneBar.classList.toggle('hidden', !this.controller.middleMouseDown || !local.alive);
    }

    this.hudUI.update(
      dt,
      local,
      this.players,
      this.match,
      this.currentMap,
      this.cashSystem.pickups,
      this.killFeed,
      this.controller.scopeLevel > 0,
      this.room.hostId,
      spectateTarget,
      spectateIdx,
      spectateCount
    );

    this.renderer.render(this.scene, this.camera);
  }
}

new TacticalShooterGame();
