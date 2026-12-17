import Peer, { DataConnection } from 'peerjs';
import { ECONOMY, clampCash } from '../config/economy';
import {
  CashPickup,
  KillFeedEntry,
  MatchState,
  PlayerState,
  RoomConfig,
  RoomMember,
  Team,
} from '../types';
import { OpenRoomEntry, RoomDirectory } from './RoomDirectory';

export interface SnapshotPayload {
  match: MatchState;
  players: PlayerState[];
  cashPickups: CashPickup[];
  killFeed: KillFeedEntry[];
}

export type NetMessage =
  | { type: 'HELLO'; member: { id: string; name: string; team: Team } }
  | {
      type: 'ROOM_STATE';
      hostId: string;
      roomCode: string;
      members: RoomMember[];
      config: RoomConfig;
      inMatch: boolean;
    }
  | { type: 'CONFIG_UPDATE'; config: RoomConfig }
  | { type: 'TEAM_CHANGE'; memberId: string; team: Team }
  | { type: 'START_MATCH'; config: RoomConfig; mapId: MatchState['mapId']; members: RoomMember[] }
  | { type: 'BACK_TO_LOBBY' }
  | { type: 'HOST_MIGRATED'; newHostId: string; members: RoomMember[]; config: RoomConfig }
  | { type: 'HEARTBEAT'; hostId: string; ts: number }
  | {
      type: 'CLIENT_POSE';
      id: string;
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      yaw: number;
      pitch: number;
      crouch: boolean;
      activeSlot: PlayerState['activeSlot'];
      activeGrenadeIdx: number;
    }
  | { type: 'CLIENT_ATTACK'; id: string; isScoped: boolean; isMoving: boolean }
  | { type: 'CLIENT_RELOAD'; id: string }
  | { type: 'CLIENT_MEDKIT'; id: string }
  | { type: 'CLIENT_BUY'; id: string; itemType: 'weapon' | 'gear' | 'preset'; itemId: string }
  | { type: 'SNAPSHOT'; data: SnapshotPayload };

export interface RoomCallbacks {
  onStatus: (text: string) => void;
  onRoomUpdated: () => void;
  onDirectoryUpdated: (rooms: OpenRoomEntry[]) => void;
  onHostMigrated: (newHostName: string, iAmNowHost: boolean) => void;
  onMatchStart: (mapId: MatchState['mapId']) => void;
  onBackToLobby: () => void;
  onSnapshotReceived: (snap: SnapshotPayload) => void;
  onClientPose: (msg: Extract<NetMessage, { type: 'CLIENT_POSE' }>) => void;
  onClientAttack: (msg: Extract<NetMessage, { type: 'CLIENT_ATTACK' }>) => void;
  onClientReload: (id: string) => void;
  onClientMedkit: (id: string) => void;
  onClientBuy: (id: string, itemType: 'weapon' | 'gear' | 'preset', itemId: string) => void;
}

const PEER_PREFIX = 'sg3d-room-';

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `SG-${code}`;
}

function generateLocalId(): string {
  return `p_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * 支援：
 * 1. 離線單人 1v電腦模式（零網路依賴）
 * 2. WebRTC P2P Mesh 線上房號開房（免架設伺服器、GitHub Pages 直連）
 * 3. 依 joinOrder 自動房主移交（開房第 1 人為房主，離開後自動移交給最早進來的存活真人）
 */
export class RoomManager {
  public mode: 'offline' | 'online' = 'offline';
  public roomCode = '';
  public localId = generateLocalId();
  public localName = '戰術特工';
  public hostId = '';
  public members: RoomMember[] = [];
  public config: RoomConfig = {
    redCount: 1,
    blueCount: 3,
    mapChoice: 'random',
    gameMode: 'round',
    targetRounds: 5,
    targetKills: 25,
    difficulty: 'normal',
    startCash: ECONOMY.START_CASH,
  };
  public inMatch = false;

  private peer: Peer | null = null;
  private conns = new Map<string, DataConnection>();
  private nextJoinOrder = 1;
  private lastHostHeartbeat = 0;
  private heartbeatTimer: number | null = null;
  private connectTimeout: number | null = null;
  private callbacks: RoomCallbacks;
  public readonly directory: RoomDirectory;

  constructor(callbacks: RoomCallbacks) {
    this.callbacks = callbacks;
    this.directory = new RoomDirectory((rooms) => this.callbacks.onDirectoryUpdated(rooms));
    this.initOfflineRoom('戰術特工', true);
  }

  public refreshOpenRooms() {
    this.directory.refresh();
  }

  public getOpenRooms(): OpenRoomEntry[] {
    return this.directory.getRooms();
  }

  private syncDirectoryListing() {
    if (this.mode === 'online' && this.isHost && this.roomCode && this.roomCode !== 'OFFLINE') {
      const host = this.members.find((m) => m.id === this.hostId);
      this.directory.publish({
        roomCode: this.roomCode,
        hostPeerId: this.localId,
        hostName: host?.name ?? this.localName,
        mapChoice: this.config.mapChoice,
        redCount: this.config.redCount,
        blueCount: this.config.blueCount,
        humanCount: this.members.length,
        maxPlayers: this.config.redCount + this.config.blueCount,
        gameMode: this.config.gameMode,
        inMatch: this.inMatch,
        updatedAt: Date.now(),
      });
    }
  }

  public get isHost(): boolean {
    return this.mode === 'offline' || this.hostId === this.localId;
  }

  public getLocalMember(): RoomMember | undefined {
    return this.members.find((m) => m.id === this.localId);
  }

  public initOfflineRoom(playerName: string, silent = false) {
    this.disconnectOnline();
    this.mode = 'offline';
    this.roomCode = 'OFFLINE';
    this.localName = playerName.trim() || '玩家1';
    this.localId = 'local_player';
    this.hostId = this.localId;
    this.nextJoinOrder = 2;
    this.members = [
      {
        id: this.localId,
        name: this.localName,
        team: 'red',
        joinOrder: 1,
        joinedAt: Date.now(),
      },
    ];
    if (!silent) {
      this.callbacks.onStatus('單機離線模式（可自由設定 1v電腦 ～ 5v5）');
      this.callbacks.onRoomUpdated();
    }
  }

  public createOnlineRoom(playerName: string) {
    this.disconnectOnline();
    this.mode = 'online';
    this.localName = playerName.trim() || '房主';
    this.roomCode = generateRoomCode();
    const peerId = `${PEER_PREFIX}${this.roomCode}`;

    this.callbacks.onStatus(`⏳ 正在建立線上房間 ${this.roomCode}（連線 P2P 信令伺服器中）...`);
    this.peer = new Peer(peerId, { debug: 0, pingInterval: 5000 });

    this.connectTimeout = window.setTimeout(() => {
      if (!this.peer || this.peer.open) return;
      this.callbacks.onStatus(
        '⚠️ 無法連上公共 P2P 信令伺服器（可能受防火牆或網路限制），請重試或使用單機 1v電腦模式'
      );
    }, 10000);

    this.peer.on('open', (id) => {
      if (this.connectTimeout !== null) {
        window.clearTimeout(this.connectTimeout);
        this.connectTimeout = null;
      }
      this.localId = id;
      this.hostId = id;
      this.nextJoinOrder = 2;
      this.members = [
        {
          id,
          name: this.localName,
          team: 'red',
          joinOrder: 1,
          joinedAt: Date.now(),
        },
      ];
      this.startHeartbeatLoop();
      this.syncDirectoryListing();
      this.callbacks.onStatus(`✅ 已開房：${this.roomCode}（你是房主，房間已同步至已開房間列表）`);
      this.callbacks.onRoomUpdated();
    });

    this.peer.on('connection', (conn) => {
      this.attachConnection(conn);
    });

    this.peer.on('error', (err) => {
      if (this.connectTimeout !== null) {
        window.clearTimeout(this.connectTimeout);
        this.connectTimeout = null;
      }
      this.callbacks.onStatus(`連線提示：${err.type || err.message}（若無法連上信令伺服器，可改用單機 1v電腦模式）`);
    });
  }

  public joinOnlineRoom(roomCodeInput: string, playerName: string, overrideHostPeerId?: string) {
    const cleanCode = roomCodeInput.trim().toUpperCase();
    if (!cleanCode) return;

    this.disconnectOnline();
    this.mode = 'online';
    this.localName = playerName.trim() || `特工${Math.floor(10 + Math.random() * 89)}`;
    this.roomCode = cleanCode.startsWith('SG-') ? cleanCode : `SG-${cleanCode}`;
    const targetHostPeerId = overrideHostPeerId || `${PEER_PREFIX}${this.roomCode}`;
    const myPeerId = `sg3d-p-${Math.random().toString(36).slice(2, 10)}`;

    this.callbacks.onStatus(`⏳ 正在加入房間 ${this.roomCode}...`);
    this.peer = new Peer(myPeerId, { debug: 0, pingInterval: 5000 });

    this.connectTimeout = window.setTimeout(() => {
      if (this.conns.size === 0) {
        this.callbacks.onStatus(`⚠️ 加入房間 ${this.roomCode} 逾時，請確認房號正確且房主在線上`);
      }
    }, 10000);

    this.peer.on('open', (id) => {
      this.localId = id;
      const conn = this.peer!.connect(targetHostPeerId, { reliable: true });
      this.attachConnection(conn);
      conn.on('open', () => {
        if (this.connectTimeout !== null) {
          window.clearTimeout(this.connectTimeout);
          this.connectTimeout = null;
        }
        this.lastHostHeartbeat = performance.now();
        this.startHeartbeatLoop();
        conn.send({
          type: 'HELLO',
          member: { id: this.localId, name: this.localName, team: 'blue' },
        } satisfies NetMessage);
        this.callbacks.onStatus(`✅ 已加入房間 ${this.roomCode}`);
      });
    });

    this.peer.on('connection', (conn) => {
      this.attachConnection(conn);
    });

    this.peer.on('error', (err) => {
      if (this.connectTimeout !== null) {
        window.clearTimeout(this.connectTimeout);
        this.connectTimeout = null;
      }
      this.callbacks.onStatus(`加入失敗：${err.type === 'peer-unavailable' ? '找不到該房號或房主已離線' : err.message}`);
    });
  }

  public disconnectOnline() {
    if (this.mode === 'online' && this.isHost && this.roomCode && this.roomCode !== 'OFFLINE') {
      this.directory?.unpublish(this.roomCode);
    }
    if (this.connectTimeout !== null) {
      window.clearTimeout(this.connectTimeout);
      this.connectTimeout = null;
    }
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    for (const c of this.conns.values()) {
      try {
        c.close();
      } catch {}
    }
    this.conns.clear();
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {}
      this.peer = null;
    }
    this.inMatch = false;
  }

  private attachConnection(conn: DataConnection) {
    conn.on('open', () => {
      this.conns.set(conn.peer, conn);
    });

    conn.on('data', (raw) => {
      const msg = raw as NetMessage;
      this.handleMessage(conn.peer, msg);
    });

    conn.on('close', () => {
      this.conns.delete(conn.peer);
      this.handlePeerDisconnected(conn.peer);
    });

    conn.on('error', () => {
      this.conns.delete(conn.peer);
      this.handlePeerDisconnected(conn.peer);
    });
  }

  private handleMessage(senderId: string, msg: NetMessage) {
    switch (msg.type) {
      case 'HELLO': {
        if (!this.isHost) return;
        // Assign monotonic joinOrder and auto-balance team within team limits
        const existing = this.members.find((m) => m.id === msg.member.id);
        if (!existing) {
          const redHumans = this.members.filter((m) => m.team === 'red').length;
          const blueHumans = this.members.filter((m) => m.team === 'blue').length;
          let chosenTeam: Team = msg.member.team;
          if (chosenTeam === 'blue' && blueHumans >= this.config.blueCount && redHumans < this.config.redCount) {
            chosenTeam = 'red';
          } else if (chosenTeam === 'red' && redHumans >= this.config.redCount && blueHumans < this.config.blueCount) {
            chosenTeam = 'blue';
          }
          // Expand team slot if room is full up to 5
          if (chosenTeam === 'red' && redHumans >= this.config.redCount && this.config.redCount < 5) {
            this.config.redCount = redHumans + 1;
          } else if (chosenTeam === 'blue' && blueHumans >= this.config.blueCount && this.config.blueCount < 5) {
            this.config.blueCount = blueHumans + 1;
          }

          this.members.push({
            id: msg.member.id,
            name: msg.member.name,
            team: chosenTeam,
            joinOrder: this.nextJoinOrder++,
            joinedAt: Date.now(),
          });
          this.members.sort((a, b) => a.joinOrder - b.joinOrder);
        }
        this.broadcastRoomState();
        this.callbacks.onRoomUpdated();
        break;
      }

      case 'ROOM_STATE': {
        this.hostId = msg.hostId;
        this.roomCode = msg.roomCode;
        this.members = [...msg.members].sort((a, b) => a.joinOrder - b.joinOrder);
        this.nextJoinOrder = Math.max(...this.members.map((m) => m.joinOrder), 0) + 1;
        this.config = { ...msg.config };
        this.inMatch = msg.inMatch;
        this.lastHostHeartbeat = performance.now();

        // Establish full P2P mesh connections to all other peers so Host Migration works seamlessly!
        if (this.peer) {
          for (const m of this.members) {
            if (m.id !== this.localId && !this.conns.has(m.id)) {
              const c = this.peer.connect(m.id, { reliable: true });
              this.attachConnection(c);
            }
          }
        }
        this.callbacks.onRoomUpdated();
        break;
      }

      case 'CONFIG_UPDATE': {
        if (senderId === this.hostId) {
          this.config = { ...msg.config };
          this.callbacks.onRoomUpdated();
        }
        break;
      }

      case 'TEAM_CHANGE': {
        if (this.isHost) {
          this.applyTeamChange(msg.memberId, msg.team);
          this.broadcastRoomState();
          this.callbacks.onRoomUpdated();
        }
        break;
      }

      case 'HEARTBEAT': {
        if (msg.hostId === this.hostId) {
          this.lastHostHeartbeat = performance.now();
        }
        break;
      }

      case 'HOST_MIGRATED': {
        this.hostId = msg.newHostId;
        this.members = [...msg.members].sort((a, b) => a.joinOrder - b.joinOrder);
        this.config = { ...msg.config };
        this.lastHostHeartbeat = performance.now();
        const newHost = this.members.find((m) => m.id === msg.newHostId);
        this.callbacks.onHostMigrated(newHost?.name ?? '新房主', this.isHost);
        this.callbacks.onRoomUpdated();
        break;
      }

      case 'START_MATCH': {
        this.config = { ...msg.config };
        this.members = [...msg.members].sort((a, b) => a.joinOrder - b.joinOrder);
        this.inMatch = true;
        this.callbacks.onMatchStart(msg.mapId);
        break;
      }

      case 'BACK_TO_LOBBY': {
        this.inMatch = false;
        this.callbacks.onBackToLobby();
        break;
      }

      case 'SNAPSHOT': {
        if (!this.isHost) {
          this.lastHostHeartbeat = performance.now();
          this.callbacks.onSnapshotReceived(msg.data);
        }
        break;
      }

      case 'CLIENT_POSE':
        if (this.isHost) this.callbacks.onClientPose(msg);
        break;

      case 'CLIENT_ATTACK':
        if (this.isHost) this.callbacks.onClientAttack(msg);
        break;

      case 'CLIENT_RELOAD':
        if (this.isHost) this.callbacks.onClientReload(msg.id);
        break;

      case 'CLIENT_MEDKIT':
        if (this.isHost) this.callbacks.onClientMedkit(msg.id);
        break;

      case 'CLIENT_BUY':
        if (this.isHost) this.callbacks.onClientBuy(msg.id, msg.itemType, msg.itemId);
        break;
    }
  }

  private handlePeerDisconnected(peerId: string) {
    const idx = this.members.findIndex((m) => m.id === peerId);
    if (idx === -1) return;

    const wasHost = peerId === this.hostId;
    this.members.splice(idx, 1);
    this.members.sort((a, b) => a.joinOrder - b.joinOrder);

    if (wasHost && this.members.length > 0) {
      // Deterministic Host Migration: earliest joined surviving human!
      const nextHost = this.members[0];
      this.hostId = nextHost.id;
      this.lastHostHeartbeat = performance.now();

      if (this.hostId === this.localId) {
        this.syncDirectoryListing();
        this.broadcast({
          type: 'HOST_MIGRATED',
          newHostId: this.localId,
          members: this.members,
          config: this.config,
        });
      }
      this.callbacks.onHostMigrated(nextHost.name, this.hostId === this.localId);
    } else if (this.isHost) {
      this.broadcastRoomState();
    }

    this.callbacks.onRoomUpdated();
  }

  private startHeartbeatLoop() {
    if (this.heartbeatTimer !== null) window.clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = window.setInterval(() => {
      if (this.mode !== 'online') return;
      if (this.isHost) {
        this.broadcast({ type: 'HEARTBEAT', hostId: this.localId, ts: Date.now() });
      } else if (this.hostId && performance.now() - this.lastHostHeartbeat > 3500) {
        // Host timed out -> trigger host migration!
        this.handlePeerDisconnected(this.hostId);
      }
    }, 1000);
  }

  public updateConfig(patch: Partial<RoomConfig>) {
    if (!this.isHost) return;
    this.config = { ...this.config, ...patch };
    // Clamp team counts 1..5 and startCash 0..9999999
    this.config.redCount = Math.max(1, Math.min(5, this.config.redCount));
    this.config.blueCount = Math.max(1, Math.min(5, this.config.blueCount));
    this.config.startCash = clampCash(this.config.startCash);

    if (this.mode === 'online') {
      this.broadcast({ type: 'CONFIG_UPDATE', config: this.config });
      this.syncDirectoryListing();
    }
    this.callbacks.onRoomUpdated();
  }

  public requestTeamSwitch(team: Team) {
    if (this.isHost) {
      this.applyTeamChange(this.localId, team);
      if (this.mode === 'online') this.broadcastRoomState();
      this.callbacks.onRoomUpdated();
    } else {
      this.sendToHost({ type: 'TEAM_CHANGE', memberId: this.localId, team });
    }
  }

  private applyTeamChange(memberId: string, team: Team) {
    const m = this.members.find((x) => x.id === memberId);
    if (!m) return;
    const targetLimit = team === 'red' ? this.config.redCount : this.config.blueCount;
    const currentCount = this.members.filter((x) => x.team === team && x.id !== memberId).length;
    if (currentCount < targetLimit) {
      m.team = team;
    }
  }

  public broadcastRoomState() {
    if (this.mode !== 'online' || !this.isHost) return;
    this.syncDirectoryListing();
    this.broadcast({
      type: 'ROOM_STATE',
      hostId: this.hostId,
      roomCode: this.roomCode,
      members: this.members,
      config: this.config,
      inMatch: this.inMatch,
    });
  }

  public broadcastStartMatch(mapId: MatchState['mapId']) {
    this.inMatch = true;
    if (this.mode === 'online' && this.isHost) {
      this.syncDirectoryListing();
      this.broadcast({
        type: 'START_MATCH',
        config: this.config,
        mapId,
        members: this.members,
      });
    }
  }

  public broadcastBackToLobby() {
    this.inMatch = false;
    if (this.mode === 'online' && this.isHost) {
      this.syncDirectoryListing();
      this.broadcast({ type: 'BACK_TO_LOBBY' });
    }
  }

  public broadcastSnapshot(data: SnapshotPayload) {
    if (this.mode !== 'online' || !this.isHost) return;
    this.broadcast({ type: 'SNAPSHOT', data });
  }

  public sendToHost(msg: NetMessage) {
    if (this.mode !== 'online' || this.isHost) return;
    const conn = this.conns.get(this.hostId);
    if (conn && conn.open) {
      conn.send(msg);
    }
  }

  private broadcast(msg: NetMessage) {
    for (const conn of this.conns.values()) {
      if (conn.open) {
        conn.send(msg);
      }
    }
  }
}
