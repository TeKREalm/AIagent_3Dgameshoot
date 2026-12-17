import Peer, { DataConnection } from 'peerjs';
import { GameMode, MapChoice } from '../types';

export interface OpenRoomEntry {
  roomCode: string;
  hostPeerId?: string;
  hostName: string;
  mapChoice: MapChoice;
  redCount: number;
  blueCount: number;
  humanCount: number;
  maxPlayers: number;
  gameMode: GameMode;
  inMatch: boolean;
  updatedAt: number;
}

type DirMessage =
  | { type: 'DIR_QUERY' }
  | { type: 'DIR_PUBLISH'; entry: OpenRoomEntry }
  | { type: 'DIR_REMOVE'; roomCode: string }
  | { type: 'DIR_LIST'; rooms: OpenRoomEntry[] };

const STORAGE_KEY = 'sg3d_open_rooms_v1';
const CHANNEL_NAME = 'sg3d_room_directory_v1';
const GLOBAL_DIR_PEER_ID = 'sg3d-global-lobby-dir-v1';
const ROOM_TTL_MS = 25000;

/**
 * 零後端已開房間目錄：
 * 1. 本機同瀏覽器跨分頁即時同步（BroadcastChannel + localStorage）
 * 2. 跨裝置全球線上 P2P 目錄節點（自動競選 sg3d-global-lobby-dir-v1）
 */
export class RoomDirectory {
  private rooms = new Map<string, OpenRoomEntry>();
  private myHostedRoom: OpenRoomEntry | null = null;
  private bc: BroadcastChannel | null = null;
  private onUpdate: (rooms: OpenRoomEntry[]) => void;

  private dirPeer: Peer | null = null;
  private isDirectoryServer = false;
  private serverConn: DataConnection | null = null;
  private subscriberConns = new Set<DataConnection>();
  private refreshTimer: number | null = null;

  constructor(onUpdate: (rooms: OpenRoomEntry[]) => void) {
    this.onUpdate = onUpdate;
    this.loadFromStorage();

    // 1. Cross-tab BroadcastChannel
    if (typeof BroadcastChannel !== 'undefined') {
      this.bc = new BroadcastChannel(CHANNEL_NAME);
      this.bc.onmessage = (e) => {
        const msg = e.data as DirMessage;
        if (!msg) return;
        if (msg.type === 'DIR_PUBLISH') {
          this.upsertRoom(msg.entry);
        } else if (msg.type === 'DIR_REMOVE') {
          this.rooms.delete(msg.roomCode);
          this.emit();
        } else if (msg.type === 'DIR_QUERY' && this.myHostedRoom) {
          this.bc?.postMessage({ type: 'DIR_PUBLISH', entry: this.myHostedRoom } satisfies DirMessage);
        }
      };
    }

    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) {
        this.loadFromStorage();
      }
    });

    window.addEventListener('beforeunload', () => {
      if (this.myHostedRoom) {
        this.unpublish(this.myHostedRoom.roomCode);
      }
    });

    // 2. Connect to decentralized global directory in background
    this.connectGlobalDirectory();

    // 3. Periodic cleanup & re-publish
    this.refreshTimer = window.setInterval(() => {
      this.pruneStale();
      if (this.myHostedRoom) {
        this.myHostedRoom.updatedAt = Date.now();
        this.publish(this.myHostedRoom);
      }
    }, 6500);
  }

  public getRooms(): OpenRoomEntry[] {
    this.pruneStale(false);
    return [...this.rooms.values()].sort((a, b) => b.updatedAt - a.updatedAt);
  }

  public refresh() {
    this.loadFromStorage();
    this.bc?.postMessage({ type: 'DIR_QUERY' } satisfies DirMessage);
    if (this.serverConn?.open) {
      this.serverConn.send({ type: 'DIR_QUERY' } satisfies DirMessage);
    } else if (!this.isDirectoryServer && (!this.dirPeer || this.dirPeer.destroyed)) {
      this.connectGlobalDirectory();
    }
    this.emit();
  }

  public publish(entry: OpenRoomEntry) {
    const stamped: OpenRoomEntry = { ...entry, updatedAt: Date.now() };
    this.myHostedRoom = stamped;
    this.upsertRoom(stamped, true);
    this.bc?.postMessage({ type: 'DIR_PUBLISH', entry: stamped } satisfies DirMessage);

    if (this.isDirectoryServer) {
      this.broadcastDirListToSubscribers();
    } else if (this.serverConn?.open) {
      this.serverConn.send({ type: 'DIR_PUBLISH', entry: stamped } satisfies DirMessage);
    }
  }

  public unpublish(roomCode: string) {
    if (this.myHostedRoom?.roomCode === roomCode) {
      this.myHostedRoom = null;
    }
    this.rooms.delete(roomCode);
    this.saveToStorage();
    this.bc?.postMessage({ type: 'DIR_REMOVE', roomCode } satisfies DirMessage);

    if (this.isDirectoryServer) {
      this.broadcastDirListToSubscribers();
    } else if (this.serverConn?.open) {
      this.serverConn.send({ type: 'DIR_REMOVE', roomCode } satisfies DirMessage);
    }
    this.emit();
  }

  private upsertRoom(entry: OpenRoomEntry, save = false) {
    this.rooms.set(entry.roomCode, entry);
    if (save) this.saveToStorage();
    this.emit();
  }

  private pruneStale(emitIfChanged = true) {
    const now = Date.now();
    let changed = false;
    for (const [code, entry] of this.rooms.entries()) {
      if (now - entry.updatedAt > ROOM_TTL_MS) {
        this.rooms.delete(code);
        changed = true;
      }
    }
    if (changed) {
      this.saveToStorage();
      if (emitIfChanged) this.emit();
    }
  }

  private loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const list = JSON.parse(raw) as OpenRoomEntry[];
      const now = Date.now();
      for (const item of list) {
        if (item && item.roomCode && now - item.updatedAt <= ROOM_TTL_MS) {
          this.rooms.set(item.roomCode, item);
        }
      }
      this.emit();
    } catch {
      // ignore storage errors
    }
  }

  private saveToStorage() {
    try {
      const list = [...this.rooms.values()];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore quota errors
    }
  }

  private connectGlobalDirectory() {
    if (this.dirPeer && !this.dirPeer.destroyed) return;
    const clientId = `sg3d-dir-c-${Math.random().toString(36).slice(2, 10)}`;
    const p = new Peer(clientId, { debug: 0, pingInterval: 8000 });
    this.dirPeer = p;

    p.on('open', () => {
      const conn = p.connect(GLOBAL_DIR_PEER_ID, { reliable: true });
      this.serverConn = conn;

      conn.on('open', () => {
        conn.send({ type: 'DIR_QUERY' } satisfies DirMessage);
        if (this.myHostedRoom) {
          conn.send({ type: 'DIR_PUBLISH', entry: this.myHostedRoom } satisfies DirMessage);
        }
      });

      conn.on('data', (raw) => {
        const msg = raw as DirMessage;
        if (msg?.type === 'DIR_LIST' && Array.isArray(msg.rooms)) {
          const now = Date.now();
          for (const r of msg.rooms) {
            if (r && r.roomCode && now - r.updatedAt <= ROOM_TTL_MS) {
              this.rooms.set(r.roomCode, r);
            }
          }
          this.emit();
        }
      });

      conn.on('close', () => {
        this.serverConn = null;
      });
    });

    p.on('error', (err) => {
      if (err.type === 'peer-unavailable') {
        // No global directory host currently online -> volunteer to become it!
        try {
          p.destroy();
        } catch {}
        this.dirPeer = null;
        this.becomeGlobalDirectoryServer();
      }
    });
  }

  private becomeGlobalDirectoryServer() {
    if (this.isDirectoryServer) return;
    const serverPeer = new Peer(GLOBAL_DIR_PEER_ID, { debug: 0, pingInterval: 8000 });
    this.dirPeer = serverPeer;

    serverPeer.on('open', () => {
      this.isDirectoryServer = true;
    });

    serverPeer.on('connection', (conn) => {
      this.subscriberConns.add(conn);
      conn.on('open', () => {
        conn.send({ type: 'DIR_LIST', rooms: this.getRooms() } satisfies DirMessage);
      });
      conn.on('data', (raw) => {
        const msg = raw as DirMessage;
        if (!msg) return;
        if (msg.type === 'DIR_QUERY') {
          conn.send({ type: 'DIR_LIST', rooms: this.getRooms() } satisfies DirMessage);
        } else if (msg.type === 'DIR_PUBLISH') {
          this.rooms.set(msg.entry.roomCode, { ...msg.entry, updatedAt: Date.now() });
          this.emit();
          this.broadcastDirListToSubscribers();
        } else if (msg.type === 'DIR_REMOVE') {
          this.rooms.delete(msg.roomCode);
          this.emit();
          this.broadcastDirListToSubscribers();
        }
      });
      conn.on('close', () => {
        this.subscriberConns.delete(conn);
      });
    });

    serverPeer.on('error', () => {
      // Another client claimed GLOBAL_DIR_PEER_ID simultaneously; silently stay passive
      this.isDirectoryServer = false;
    });
  }

  private broadcastDirListToSubscribers() {
    const rooms = this.getRooms();
    for (const c of this.subscriberConns) {
      if (c.open) {
        c.send({ type: 'DIR_LIST', rooms } satisfies DirMessage);
      }
    }
  }

  private emit() {
    this.onUpdate(this.getRooms());
  }
}
