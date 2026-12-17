import { WEAPONS } from '../config/weapons';
import { getActiveWeaponId } from '../engine/CombatSystem';
import { BuiltMap } from '../maps/MapBuilder';
import { CashPickup, KillFeedEntry, MatchState, PlayerState, Vec3 } from '../types';

export class HudUI {
  private layer = document.getElementById('hud-layer')!;
  private redScore = document.getElementById('hud-red-score')!;
  private blueScore = document.getElementById('hud-blue-score')!;
  private phaseLabel = document.getElementById('hud-phase-label')!;
  private timerVal = document.getElementById('hud-timer')!;
  private mapFloorTag = document.getElementById('hud-map-floor')!;

  private cashEl = document.getElementById('hud-cash')!;
  private cashPop = document.getElementById('hud-cash-pop')!;
  private hpBar = document.getElementById('hud-hp-bar')!;
  private hpVal = document.getElementById('hud-hp-val')!;
  private apBar = document.getElementById('hud-ap-bar')!;
  private apVal = document.getElementById('hud-ap-val')!;
  private shRow = document.getElementById('hud-shield-row')!;
  private shBar = document.getElementById('hud-sh-bar')!;
  private shVal = document.getElementById('hud-sh-val')!;
  private medkitsEl = document.getElementById('hud-medkits')!;

  private weaponName = document.getElementById('hud-weapon-name')!;
  private ammoMag = document.getElementById('hud-ammo-mag')!;
  private ammoRes = document.getElementById('hud-ammo-res')!;
  private slotsBar = document.getElementById('hud-slots')!;

  private killFeedEl = document.getElementById('kill-feed')!;
  private centerBanner = document.getElementById('center-banner')!;
  private bannerTitle = document.getElementById('banner-title')!;
  private bannerSub = document.getElementById('banner-sub')!;
  private spectateBar = document.getElementById('spectate-bar')!;
  private spectateInfo = document.getElementById('spectate-info')!;
  private spectateNextBtn = document.getElementById('btn-spectate-next')!;

  private progressWrap = document.getElementById('progress-bar-wrap')!;
  private progressLabel = document.getElementById('progress-label')!;
  private progressFill = document.getElementById('progress-fill')!;

  private scopeOverlay = document.getElementById('scope-overlay')!;
  private crosshairEl = document.getElementById('crosshair')!;
  private hitMarkerEl = document.getElementById('hit-marker')!;
  private flashOverlay = document.getElementById('flash-overlay')!;
  private damageVignette = document.getElementById('damage-vignette')!;
  private damageIndicator = document.getElementById('damage-indicator')!;

  private lockOverlay = document.getElementById('lock-overlay')!;
  private sbModal = document.getElementById('scoreboard-modal')!;
  private sbTitle = document.getElementById('sb-title')!;
  private sbSub = document.getElementById('sb-subtitle')!;
  private sbRedScore = document.getElementById('sb-red-score')!;
  private sbBlueScore = document.getElementById('sb-blue-score')!;
  private sbRedBody = document.getElementById('sb-red-body')!;
  private sbBlueBody = document.getElementById('sb-blue-body')!;

  private radarCanvas = document.getElementById('radar-canvas') as HTMLCanvasElement;
  private radarCtx = this.radarCanvas.getContext('2d')!;

  private hitMarkerHideAt = 0;
  private damageVigAlpha = 0;
  private damageIndHideAt = 0;
  private damageAttackerPos: Vec3 | null = null;
  private cashPopHideAt = 0;
  private flashAlpha = 0;

  public show() {
    this.layer.classList.remove('hidden');
  }

  public hide() {
    this.layer.classList.add('hidden');
    this.sbModal.classList.add('hidden');
  }

  public setLockOverlayVisible(visible: boolean) {
    this.lockOverlay.classList.toggle('hidden', !visible);
  }

  public setScoreboardOpen(open: boolean) {
    this.sbModal.classList.toggle('hidden', !open);
  }

  public triggerHitMarker(headshot: boolean, blockedByShield: boolean) {
    this.hitMarkerEl.classList.toggle('headshot', headshot);
    this.hitMarkerEl.classList.toggle('shield', blockedByShield && !headshot);
    this.hitMarkerEl.style.opacity = '1';
    this.hitMarkerHideAt = performance.now() + 180;
  }

  public triggerDamaged(attackerPos: Vec3) {
    this.damageVigAlpha = 0.85;
    this.damageAttackerPos = attackerPos;
    this.damageIndHideAt = performance.now() + 750;
  }

  public triggerFlash(intensity: number) {
    this.flashAlpha = Math.max(this.flashAlpha, intensity);
  }

  public showCashGain(amount: number) {
    this.cashPop.textContent = `+$${amount.toLocaleString()}`;
    this.cashPopHideAt = performance.now() + 1800;
  }

  public update(
    dt: number,
    local: PlayerState,
    players: Map<string, PlayerState>,
    match: MatchState,
    map: BuiltMap,
    cashPickups: CashPickup[],
    killFeed: KillFeedEntry[],
    isScoped: boolean,
    hostId: string,
    spectateTarget: PlayerState | null,
    spectateIdx: number,
    spectateCount: number
  ) {
    const nowMs = performance.now();
    const now = nowMs / 1000;

    // Scores & Timer
    this.redScore.textContent = String(match.redScore);
    this.blueScore.textContent = String(match.blueScore);

    const remain = Math.max(0, Math.ceil(match.phaseEndsAt - now));
    const mins = Math.floor(remain / 60);
    const secs = remain % 60;
    this.timerVal.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const phaseMap: Record<MatchState['phase'], string> = {
      lobby: '大廳',
      buy: `第 ${match.roundNumber} 回合 · 購物準備 [B]`,
      live: `第 ${match.roundNumber} 回合 · 戰鬥中`,
      round_end: `第 ${match.roundNumber} 回合結束`,
      match_end: '對戰結算',
    };
    this.phaseLabel.textContent = phaseMap[match.phase];

    // Map & Floor name
    const floorLabel = this.getFloorLabel(map.def.id, local.y);
    this.mapFloorTag.textContent = `${map.def.name}${floorLabel ? ' · ' + floorLabel : ''}`;

    // HP / Armor / Shield / Cash
    this.cashEl.textContent = local.cash.toLocaleString();
    if (nowMs > this.cashPopHideAt) this.cashPop.textContent = '';

    const hpPct = Math.max(0, Math.min(100, (local.hp / local.maxHp) * 100));
    this.hpBar.style.width = `${hpPct}%`;
    this.hpBar.classList.toggle('warn', local.hp <= 55 && local.hp > 25);
    this.hpBar.classList.toggle('crit', local.hp <= 25);
    this.hpVal.textContent = String(local.hp);

    this.apBar.style.width = `${Math.min(100, local.armor)}%`;
    this.apVal.textContent = local.hasHelmet ? `${local.armor}★` : String(local.armor);

    const hasShield = local.meleeId === 'riot_shield';
    this.shRow.classList.toggle('hidden', !hasShield);
    if (hasShield) {
      const shPct = Math.max(0, (local.shieldHp / Math.max(1, local.maxShieldHp)) * 100);
      this.shBar.style.width = `${shPct}%`;
      this.shVal.textContent = String(local.shieldHp);
    }

    this.medkitsEl.textContent = String(local.medkits);

    // Active Weapon & Ammo
    const wId = getActiveWeaponId(local);
    const spec = wId ? WEAPONS[wId] : null;
    this.weaponName.textContent = spec ? spec.name : '無裝備';
    if (spec && (spec.slot === 1 || spec.slot === 2)) {
      const ammo = local.ammo[wId!];
      this.ammoMag.textContent = String(ammo?.mag ?? 0);
      this.ammoRes.textContent = `/ ${ammo?.reserve ?? 0}`;
    } else if (spec && spec.kind === 'grenade') {
      this.ammoMag.textContent = String(local.grenades.length);
      this.ammoRes.textContent = '顆投擲物';
    } else {
      this.ammoMag.textContent = '∞';
      this.ammoRes.textContent = '';
    }

    // Slots bar
    const s1 = local.primaryId ? WEAPONS[local.primaryId].shortName : '空';
    const s2 = local.secondaryId ? WEAPONS[local.secondaryId].shortName : '空';
    const s3 = WEAPONS[local.meleeId].shortName;
    const s4 = local.grenades.length > 0 ? `${WEAPONS[local.grenades[local.activeGrenadeIdx] ?? local.grenades[0]].shortName}(${local.grenades.length})` : '無投擲';
    this.slotsBar.innerHTML = `
      <div class="slot-pill ${local.activeSlot === 1 ? 'active' : ''}">1 ${s1}</div>
      <div class="slot-pill ${local.activeSlot === 2 ? 'active' : ''}">2 ${s2}</div>
      <div class="slot-pill ${local.activeSlot === 3 ? 'active' : ''}">3 ${s3}</div>
      <div class="slot-pill ${local.activeSlot === 4 ? 'active' : ''}">4 ${s4}</div>
    `;

    // Progress bar (reload or medkit)
    if (local.reloadingUntil > now && spec && spec.reloadTime > 0) {
      const pct = Math.max(0, Math.min(100, (1 - (local.reloadingUntil - now) / spec.reloadTime) * 100));
      this.progressWrap.classList.remove('hidden');
      this.progressLabel.textContent = '換彈中...';
      this.progressFill.style.width = `${pct}%`;
    } else if (local.healUntil > now) {
      const pct = Math.max(0, Math.min(100, (1 - (local.healUntil - now) / 2.5) * 100));
      this.progressWrap.classList.remove('hidden');
      this.progressLabel.textContent = '使用急救包中（移動將中斷）...';
      this.progressFill.style.width = `${pct}%`;
    } else {
      this.progressWrap.classList.add('hidden');
    }

    // Scope & Crosshair & Spectate bar
    this.scopeOverlay.classList.toggle('hidden', !isScoped || !local.alive);
    this.crosshairEl.classList.toggle('hidden', isScoped || !local.alive);
    this.spectateBar.classList.toggle('hidden', local.alive);
    if (!local.alive) {
      if (spectateTarget) {
        const mateWpnId = getActiveWeaponId(spectateTarget);
        const mateWpnName = mateWpnId ? WEAPONS[mateWpnId].shortName : '無武器';
        const aiTag = spectateTarget.isBot ? '[AI] ' : '';
        this.spectateInfo.textContent = `👁 觀戰隊友 (${spectateIdx + 1}/${spectateCount})：${aiTag}${spectateTarget.name} ｜ HP ${spectateTarget.hp} · 護甲 ${spectateTarget.armor} · $${spectateTarget.cash.toLocaleString()} · ${mateWpnName}（游標已解鎖，可點右上角離開）`;
        this.spectateNextBtn.classList.toggle('hidden', spectateCount <= 1);
      } else {
        this.spectateInfo.textContent =
          '💀 你已陣亡（無存活隊友）— 等待下回合或復活（游標已解鎖，可點擊右上角「離開」）';
        this.spectateNextBtn.classList.add('hidden');
      }
    }

    // Hit marker fade
    if (nowMs > this.hitMarkerHideAt) {
      this.hitMarkerEl.style.opacity = '0';
    }

    // Low HP / Damage Vignette
    this.damageVigAlpha = Math.max(0, this.damageVigAlpha - dt * 2.2);
    const lowHpPulse = local.alive && local.hp <= 25 ? 0.35 + Math.sin(now * 8) * 0.12 : 0;
    this.damageVignette.style.opacity = String(Math.max(this.damageVigAlpha, lowHpPulse));

    // Damage direction arc
    if (nowMs < this.damageIndHideAt && this.damageAttackerPos) {
      const dx = this.damageAttackerPos.x - local.x;
      const dz = this.damageAttackerPos.z - local.z;
      const worldAngle = Math.atan2(-dx, -dz);
      const rel = local.yaw - worldAngle;
      this.damageIndicator.style.transform = `rotate(${(rel * 180) / Math.PI}deg)`;
      this.damageIndicator.style.opacity = String((this.damageIndHideAt - nowMs) / 750);
    } else {
      this.damageIndicator.style.opacity = '0';
    }

    // Flashbang whiteout curve: strictly respects intensity & duration!
    // 沒看到(intensity=0)完全不反白；看地上餘光(0.12~0.32)僅淡淡反白並迅速消退；正面直視才全白致盲
    if (local.flashUntil > now && local.flashIntensity > 0 && local.flashDuration > 0) {
      const progress = Math.max(0, Math.min(1, (local.flashUntil - now) / local.flashDuration));
      const holdCurve = local.flashIntensity >= 0.75 ? Math.min(1, progress * 1.45) : progress;
      this.flashAlpha = Math.min(0.98, local.flashIntensity * holdCurve);
    } else {
      this.flashAlpha = Math.max(0, this.flashAlpha - dt * 4.5);
    }
    this.flashOverlay.style.opacity = String(this.flashAlpha);

    // Center Banner
    if (match.bannerText) {
      this.centerBanner.classList.remove('hidden');
      this.bannerTitle.textContent = match.bannerText;
      this.bannerSub.textContent = match.bannerSub;
    } else {
      this.centerBanner.classList.add('hidden');
    }

    // Kill Feed (show latest 5 entries within 8s)
    const recent = killFeed.filter((k) => now - k.time < 8).slice(-5);
    this.killFeedEl.innerHTML = recent
      .map(
        (k) => `
        <div class="kf-row">
          <span class="${k.killerTeam === 'red' ? 'kf-red' : 'kf-blue'}">${escapeHtml(k.killerName)}</span>
          <span class="kf-wpn">${escapeHtml(k.weaponName)}</span>
          ${k.headshot ? '<span class="kf-hs">☠爆頭</span>' : ''}
          <span class="${k.victimTeam === 'red' ? 'kf-red' : 'kf-blue'}">${escapeHtml(k.victimName)}</span>
        </div>`
      )
      .join('');

    // Radar minimap
    this.drawRadar(local, players, map, cashPickups);

    // Scoreboard (only refresh if open)
    if (!this.sbModal.classList.contains('hidden')) {
      this.renderScoreboard(players, match, map, hostId);
    }
  }

  private getFloorLabel(mapId: string, y: number): string {
    if (mapId === 'mall') {
      if (y >= 12) return '4F 影城天橋';
      if (y >= 7.5) return '3F 美食書店';
      if (y >= 3.2) return '2F 精品迴廊';
      return '1F 中庭大廳';
    }
    if (mapId === 'warehouse') return y < -2.0 ? 'B1 地下室' : '1F 倉庫';
    if (mapId === 'hospital') return y >= 3.0 ? '2F 護理走道' : '1F 急診/病房';
    if (mapId === 'office') return y >= 2.8 ? '夾層機房貓道' : '主辦公層';
    if (mapId === 'downtown') return y >= 3.2 ? '人行天橋/2F' : '市區主幹道';
    if (mapId === 'jungle') return y >= 3.2 ? '岩石高地' : '草原溪谷';
    return '';
  }

  private drawRadar(
    local: PlayerState,
    players: Map<string, PlayerState>,
    map: BuiltMap,
    cashPickups: CashPickup[]
  ) {
    const ctx = this.radarCtx;
    const W = this.radarCanvas.width;
    const H = this.radarCanvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);

    const b = map.def.bounds;
    const spanX = b.maxX - b.minX;
    const spanZ = b.maxZ - b.minZ;
    const pad = 8;
    const toX = (x: number) => pad + ((x - b.minX) / spanX) * (W - pad * 2);
    const toY = (z: number) => pad + ((z - b.minZ) / spanZ) * (H - pad * 2);

    // Draw major walls/cover footprint
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
    for (const box of map.def.boxes) {
      if (box.h < 1.0 || box.y > local.y + 3.5 || box.y + box.h < local.y - 1.5) continue;
      const rx = toX(box.x - box.w / 2);
      const ry = toY(box.z - box.d / 2);
      const rw = (box.w / spanX) * (W - pad * 2);
      const rh = (box.d / spanZ) * (H - pad * 2);
      ctx.fillRect(rx, ry, Math.max(1.5, rw), Math.max(1.5, rh));
    }

    // Draw Cash Pickups (gold dots!)
    ctx.fillStyle = '#facc15';
    for (const c of cashPickups) {
      ctx.beginPath();
      ctx.arc(toX(c.x), toY(c.z), 3.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Players (teammates always visible; enemies visible within 22m or recently firing)
    const now = performance.now() / 1000;
    for (const p of players.values()) {
      if (!p.alive || p.id === local.id) continue;
      const isMate = p.team === local.team;
      const dist = Math.hypot(p.x - local.x, p.z - local.z);
      const firingRecently = now - (p.nextFireAt - 0.1) < 1.2;
      if (!isMate && dist > 20 && !firingRecently) continue;

      ctx.fillStyle = isMate ? '#38bdf8' : '#ef4444';
      ctx.beginPath();
      ctx.arc(toX(p.x), toY(p.z), 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Local player arrow
    const lx = toX(local.x);
    const ly = toY(local.z);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(-local.yaw);
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(4.5, 5);
    ctx.lineTo(0, 2.5);
    ctx.lineTo(-4.5, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private renderScoreboard(
    players: Map<string, PlayerState>,
    match: MatchState,
    map: BuiltMap,
    hostId: string
  ) {
    this.sbTitle.textContent = `${map.def.name} (${map.def.sizeLabel})`;
    this.sbSub.textContent = `第 ${match.roundNumber} 回合`;
    this.sbRedScore.textContent = String(match.redScore);
    this.sbBlueScore.textContent = String(match.blueScore);

    const renderTeam = (team: 'red' | 'blue') => {
      const list = [...players.values()]
        .filter((p) => p.team === team)
        .sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
      return list
        .map((p) => {
          const tag = p.isBot ? '🤖 ' : p.id === hostId ? '👑 ' : '';
          return `
            <tr>
              <td>${tag}${escapeHtml(p.name)}</td>
              <td><b>${p.kills}</b></td>
              <td>${p.assists}</td>
              <td>${p.deaths}</td>
              <td style="color:#4ade80">$${p.cash.toLocaleString()}</td>
              <td>${p.alive ? '存活' : '<span style="color:#f87171">陣亡</span>'}</td>
            </tr>`;
        })
        .join('');
    };

    this.sbRedBody.innerHTML = renderTeam('red');
    this.sbBlueBody.innerHTML = renderTeam('blue');
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}
