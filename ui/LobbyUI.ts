import { clampCash } from '../config/economy';
import { MAP_METADATA } from '../maps';
import { OpenRoomEntry } from '../net/RoomDirectory';
import { RoomManager } from '../net/RoomManager';
import { Difficulty, GameMode, MapChoice } from '../types';

export interface LobbyActions {
  onStartMatch: () => void;
  onShowToast: (msg: string) => void;
}

export class LobbyUI {
  private room: RoomManager;
  private actions: LobbyActions;

  private screen = document.getElementById('lobby-screen')!;
  private nameInput = document.getElementById('player-name-input') as HTMLInputElement;
  private roomCodeInput = document.getElementById('room-code-input') as HTMLInputElement;
  private statusText = document.getElementById('room-status-text')!;
  private copyBtn = document.getElementById('btn-copy-invite') as HTMLButtonElement;
  private hostBadge = document.getElementById('host-badge')!;
  private redCountVal = document.getElementById('red-count-val')!;
  private blueCountVal = document.getElementById('blue-count-val')!;
  private redRoster = document.getElementById('red-roster')!;
  private blueRoster = document.getElementById('blue-roster')!;
  private mapGrid = document.getElementById('map-grid')!;
  private mapDetailBox = document.getElementById('map-detail-box')!;
  private selMode = document.getElementById('sel-gamemode') as HTMLSelectElement;
  private selTarget = document.getElementById('sel-target') as HTMLSelectElement;
  private selDiff = document.getElementById('sel-difficulty') as HTMLSelectElement;
  private startCashInput = document.getElementById('input-start-cash') as HTMLInputElement;
  private startCashBadge = document.getElementById('lobby-start-cash-badge')!;
  private startBtn = document.getElementById('btn-start-match') as HTMLButtonElement;

  private redDec = document.getElementById('btn-red-dec') as HTMLButtonElement;
  private redInc = document.getElementById('btn-red-inc') as HTMLButtonElement;
  private blueDec = document.getElementById('btn-blue-dec') as HTMLButtonElement;
  private blueInc = document.getElementById('btn-blue-inc') as HTMLButtonElement;
  private openRoomsList = document.getElementById('open-rooms-list')!;
  private openRoomsCount = document.getElementById('open-rooms-count')!;

  constructor(room: RoomManager, actions: LobbyActions) {
    this.room = room;
    this.actions = actions;
    this.buildMapCards();
    this.bindEvents();
    this.checkUrlInvite();
    this.render();
    this.renderOpenRooms(this.room.getOpenRooms());
  }

  private checkUrlInvite() {
    const params = new URLSearchParams(window.location.search);
    const inviteRoom = params.get('room');
    if (inviteRoom) {
      this.roomCodeInput.value = inviteRoom.toUpperCase();
      this.actions.onShowToast(`偵測到邀請房號 ${inviteRoom.toUpperCase()}，請按「加入房間」！`);
    }
  }

  private bindEvents() {
    document.getElementById('btn-mode-offline')!.addEventListener('click', () => {
      this.room.initOfflineRoom(this.nameInput.value);
    });

    document.getElementById('btn-create-room')!.addEventListener('click', () => {
      this.room.createOnlineRoom(this.nameInput.value);
    });

    document.getElementById('btn-join-room')!.addEventListener('click', () => {
      if (!this.roomCodeInput.value.trim()) {
        this.actions.onShowToast('請先輸入房號（例如 SG-7492）');
        return;
      }
      this.room.joinOnlineRoom(this.roomCodeInput.value, this.nameInput.value);
    });

    document.getElementById('btn-refresh-rooms')!.addEventListener('click', () => {
      this.room.refreshOpenRooms();
      this.actions.onShowToast('已重新整理已開房間列表');
    });

    this.copyBtn.addEventListener('click', () => {
      const url = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(this.room.roomCode)}`;
      navigator.clipboard?.writeText(url).then(
        () => this.actions.onShowToast(`已複製邀請連結（房號 ${this.room.roomCode}）！`),
        () => this.actions.onShowToast(`房號：${this.room.roomCode}`)
      );
    });

    this.nameInput.addEventListener('change', () => {
      const n = this.nameInput.value.trim() || '玩家1';
      this.room.localName = n;
      const me = this.room.getLocalMember();
      if (me) {
        me.name = n;
        if (this.room.isHost) this.room.broadcastRoomState();
        this.render();
      }
    });

    // Team steppers
    this.redDec.addEventListener('click', () =>
      this.room.updateConfig({ redCount: this.room.config.redCount - 1 })
    );
    this.redInc.addEventListener('click', () =>
      this.room.updateConfig({ redCount: this.room.config.redCount + 1 })
    );
    this.blueDec.addEventListener('click', () =>
      this.room.updateConfig({ blueCount: this.room.config.blueCount - 1 })
    );
    this.blueInc.addEventListener('click', () =>
      this.room.updateConfig({ blueCount: this.room.config.blueCount + 1 })
    );

    // Quick asymmetric presets
    document.querySelectorAll('#team-presets .chip').forEach((el) => {
      el.addEventListener('click', () => {
        const r = Number((el as HTMLElement).dataset.r);
        const b = Number((el as HTMLElement).dataset.b);
        this.room.updateConfig({ redCount: r, blueCount: b });
      });
    });

    document.getElementById('btn-join-red')!.addEventListener('click', () => {
      this.room.requestTeamSwitch('red');
    });
    document.getElementById('btn-join-blue')!.addEventListener('click', () => {
      this.room.requestTeamSwitch('blue');
    });

    this.selMode.addEventListener('change', () => {
      this.room.updateConfig({ gameMode: this.selMode.value as GameMode });
    });
    this.selTarget.addEventListener('change', () => {
      const v = Number(this.selTarget.value);
      const killMap: Record<number, number> = { 3: 15, 5: 25, 7: 40 };
      this.room.updateConfig({ targetRounds: v, targetKills: killMap[v] ?? 25 });
    });
    this.selDiff.addEventListener('change', () => {
      this.room.updateConfig({ difficulty: this.selDiff.value as Difficulty });
    });

    const commitStartCash = (normalizeInput: boolean) => {
      const raw = this.startCashInput.value.trim();
      const parsed = raw === '' ? 0 : Number(raw);
      const clamped = clampCash(Number.isNaN(parsed) ? 5000 : parsed);
      if (normalizeInput) this.startCashInput.value = String(clamped);
      this.room.updateConfig({ startCash: clamped });
    };
    this.startCashInput.addEventListener('input', () => commitStartCash(false));
    this.startCashInput.addEventListener('change', () => commitStartCash(true));

    this.startBtn.addEventListener('click', () => {
      if (!this.room.isHost) return;
      this.actions.onStartMatch();
    });
  }

  private buildMapCards() {
    this.mapGrid.innerHTML = '';

    // 6 themed maps
    for (const m of MAP_METADATA) {
      const btn = document.createElement('button');
      btn.className = 'map-card';
      btn.dataset.mapId = m.id;
      btn.style.setProperty('--accent', m.accentColor);
      btn.innerHTML = `
        <div class="map-card-title">${m.name}</div>
        <div class="map-card-meta">${m.sizeLabel}</div>
      `;
      btn.addEventListener('click', () => {
        if (!this.room.isHost) return;
        this.room.updateConfig({ mapChoice: m.id });
      });
      this.mapGrid.appendChild(btn);
    }

    // 7th card: Random choice
    const randBtn = document.createElement('button');
    randBtn.className = 'map-card';
    randBtn.dataset.mapId = 'random';
    randBtn.style.setProperty('--accent', '#a855f7');
    randBtn.style.gridColumn = 'span 2';
    randBtn.innerHTML = `
      <div class="map-card-title">🎲 隨機選擇地圖</div>
      <div class="map-card-meta">由 6 張 CS 規格主題地圖中隨機抽選（不連抽同圖）</div>
    `;
    randBtn.addEventListener('click', () => {
      if (!this.room.isHost) return;
      this.room.updateConfig({ mapChoice: 'random' });
    });
    this.mapGrid.appendChild(randBtn);
  }

  public setStatus(text: string) {
    this.statusText.textContent = text;
  }

  public renderOpenRooms(rooms: OpenRoomEntry[]) {
    this.openRoomsCount.textContent = `${rooms.length} 間`;
    this.openRoomsList.innerHTML = '';

    if (rooms.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'open-rooms-empty';
      empty.innerHTML = `
        <span>目前沒有偵測到已開的線上房間（若朋友已開房，可按右側重新整理或直接輸入房號加入）</span>
        <button class="btn btn-accent btn-sm" id="btn-quick-host">立即開新房間</button>
      `;
      empty.querySelector('#btn-quick-host')!.addEventListener('click', () => {
        this.room.createOnlineRoom(this.nameInput.value);
      });
      this.openRoomsList.appendChild(empty);
      return;
    }

    for (const r of rooms) {
      const mapLabel =
        r.mapChoice === 'random'
          ? '🎲 隨機地圖'
          : MAP_METADATA.find((m) => m.id === r.mapChoice)?.name ?? r.mapChoice;
      const modeLabel = r.gameMode === 'round' ? '回合制' : '死鬥制';
      const isMine = this.room.mode === 'online' && this.room.roomCode === r.roomCode;

      const card = document.createElement('div');
      card.className = 'open-room-card';
      card.innerHTML = `
        <div class="open-room-meta">
          <strong>${escapeHtml(r.roomCode)} · 👑 ${escapeHtml(r.hostName)}</strong>
          <span>${r.redCount}v${r.blueCount} (真人 ${r.humanCount}/${r.maxPlayers}) · ${escapeHtml(mapLabel)} · ${modeLabel}${r.inMatch ? ' · 對戰中' : ''}</span>
        </div>
      `;

      if (isMine) {
        const tag = document.createElement('span');
        tag.className = 'badge badge-gold';
        tag.textContent = '目前所在';
        card.appendChild(tag);
      } else {
        const joinBtn = document.createElement('button');
        joinBtn.className = 'btn btn-primary btn-sm';
        joinBtn.textContent = '加入';
        joinBtn.addEventListener('click', () => {
          this.roomCodeInput.value = r.roomCode;
          this.room.joinOnlineRoom(r.roomCode, this.nameInput.value, r.hostPeerId);
        });
        card.appendChild(joinBtn);
      }

      this.openRoomsList.appendChild(card);
    }
  }

  public show() {
    this.screen.classList.remove('hidden');
    this.render();
  }

  public hide() {
    this.screen.classList.add('hidden');
  }

  public render() {
    const isHost = this.room.isHost;
    const cfg = this.room.config;

    this.copyBtn.classList.toggle('hidden', this.room.mode !== 'online');
    this.hostBadge.textContent = isHost
      ? '👑 你是房主（擁有設定權）'
      : '👀 成員模式（由房主決定設定）';

    this.redCountVal.textContent = String(cfg.redCount);
    this.blueCountVal.textContent = String(cfg.blueCount);

    // Enable/disable host controls
    this.redDec.disabled = !isHost || cfg.redCount <= 1;
    this.redInc.disabled = !isHost || cfg.redCount >= 5;
    this.blueDec.disabled = !isHost || cfg.blueCount <= 1;
    this.blueInc.disabled = !isHost || cfg.blueCount >= 5;
    this.selMode.disabled = !isHost;
    this.selTarget.disabled = !isHost;
    this.selDiff.disabled = !isHost;
    this.startCashInput.disabled = !isHost;
    this.selMode.value = cfg.gameMode;
    this.selTarget.value = String(cfg.targetRounds);
    this.selDiff.value = cfg.difficulty;
    if (document.activeElement !== this.startCashInput) {
      this.startCashInput.value = String(cfg.startCash);
    }
    this.startCashBadge.textContent = `起始資金 $${cfg.startCash.toLocaleString()}`;

    document.querySelectorAll('#team-presets .chip').forEach((el) => {
      (el as HTMLButtonElement).disabled = !isHost;
    });

    // Render Red & Blue rosters with AI auto-fill slots
    this.renderRoster(this.redRoster, 'red', cfg.redCount);
    this.renderRoster(this.blueRoster, 'blue', cfg.blueCount);

    // Map selection highlight & detail
    this.mapGrid.querySelectorAll('.map-card').forEach((el) => {
      const btn = el as HTMLButtonElement;
      const mid = btn.dataset.mapId as MapChoice;
      btn.classList.toggle('selected', mid === cfg.mapChoice);
      btn.disabled = !isHost;
    });

    if (cfg.mapChoice === 'random') {
      this.mapDetailBox.innerHTML =
        `<strong>🎲 隨機選擇</strong>：每局自動從「4F 百貨公司、醫院、草原叢林、科技辦公室、市區街道、小倉庫地下室」隨機挑選一張開戰！`;
    } else {
      const meta = MAP_METADATA.find((m) => m.id === cfg.mapChoice);
      if (meta) {
        this.mapDetailBox.innerHTML = `
          <strong>${meta.name} (${meta.englishName})</strong> · ${meta.sizeLabel}<br/>
          ${meta.description}<br/>
          <span style="color:#93c5fd">戰術提示：${meta.tacticalTip}</span>
        `;
      }
    }

    this.startBtn.disabled = !isHost;
    this.startBtn.textContent = isHost
      ? `開始對戰 (${cfg.redCount}v${cfg.blueCount})`
      : '等待房主開始對戰...';
  }

  private renderRoster(ul: HTMLElement, team: 'red' | 'blue', limit: number) {
    ul.innerHTML = '';
    const humans = this.room.members.filter((m) => m.team === team);
    for (const h of humans) {
      const li = document.createElement('li');
      li.className = 'roster-item';
      const crown = h.id === this.room.hostId ? '👑 ' : '';
      const you = h.id === this.room.localId ? ' (你)' : '';
      li.innerHTML = `<span>${crown}${escapeHtml(h.name)}${you}</span><small>#${h.joinOrder}</small>`;
      ul.appendChild(li);
    }
    const botsNeeded = Math.max(0, limit - humans.length);
    for (let i = 1; i <= botsNeeded; i++) {
      const li = document.createElement('li');
      li.className = 'roster-item bot';
      li.innerHTML = `<span>🤖 AI 電腦 ${team === 'red' ? 'A' : 'B'}${i}</span><small>自動補位</small>`;
      ul.appendChild(li);
    }
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}
