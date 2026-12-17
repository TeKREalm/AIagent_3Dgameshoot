import {
  GEAR_IDS,
  GEARS,
  GRENADE_IDS,
  MAX_GRENADES,
  MAX_MEDKITS,
  MELEE_IDS,
  PRIMARY_IDS,
  SECONDARY_IDS,
  STARTER_PRESETS,
  WEAPONS,
} from '../config/weapons';
import { AnyWeaponId, GearId, PlayerState } from '../types';

export interface ShopCallbacks {
  onBuyWeapon: (id: AnyWeaponId) => void;
  onBuyGear: (id: GearId) => void;
  onBuyPreset: (presetId: string) => void;
  onClose: () => void;
}

export class ShopUI {
  private modal = document.getElementById('shop-modal')!;
  private cashVal = document.getElementById('shop-cash-val')!;
  private presetsWrap = document.getElementById('shop-presets-list')!;
  private sectionsWrap = document.getElementById('shop-sections')!;
  private callbacks: ShopCallbacks;
  public isOpen = false;

  constructor(callbacks: ShopCallbacks) {
    this.callbacks = callbacks;
    document.getElementById('btn-close-shop')!.addEventListener('click', () => {
      this.close();
    });
  }

  public open(player: PlayerState) {
    this.isOpen = true;
    this.modal.classList.remove('hidden');
    this.render(player);
  }

  public close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.modal.classList.add('hidden');
    this.callbacks.onClose();
  }

  public render(player: PlayerState) {
    if (!this.isOpen) return;
    this.cashVal.textContent = `$${player.cash.toLocaleString()}`;

    // Starter Presets
    this.presetsWrap.innerHTML = '';
    for (const p of STARTER_PRESETS) {
      const btn = document.createElement('button');
      btn.className = 'preset-btn';
      btn.disabled = player.cash < p.cost;
      btn.innerHTML = `<strong>${p.name} ($${p.cost.toLocaleString()})</strong><small>${p.summary}</small>`;
      btn.addEventListener('click', () => this.callbacks.onBuyPreset(p.id));
      this.presetsWrap.appendChild(btn);
    }

    // Categorized Sections
    this.sectionsWrap.innerHTML = '';
    this.addWeaponSection('小槍 / 副武器（按鍵 2）', SECONDARY_IDS, player);
    this.addWeaponSection('小刀與防爆盾（按鍵 3）', MELEE_IDS, player);
    this.addWeaponSection('主武器：霰彈槍 / 衝鋒槍 / 步槍 / 機關槍 / 狙擊槍（按鍵 1）', PRIMARY_IDS, player);
    this.addWeaponSection(`手榴彈 / 投擲物（按鍵 4，已攜帶 ${player.grenades.length}/${MAX_GRENADES}）`, GRENADE_IDS, player);
    this.addGearSection('防具與醫療補給', player);
  }

  private addWeaponSection(title: string, ids: AnyWeaponId[], player: PlayerState) {
    const sec = document.createElement('div');
    sec.innerHTML = `<div class="shop-cat-title">${title}</div>`;
    const grid = document.createElement('div');
    grid.className = 'shop-grid';

    for (const id of ids) {
      const w = WEAPONS[id];
      const owned =
        player.primaryId === id ||
        player.secondaryId === id ||
        (player.meleeId === id && (id !== 'riot_shield' || player.shieldHp >= (w.shieldMaxHp ?? 220)));
      const grenadeFull = w.kind === 'grenade' && player.grenades.length >= MAX_GRENADES;
      const canAfford = player.cash >= w.price;

      const btn = document.createElement('button');
      btn.className = `shop-item ${owned ? 'owned' : ''}`;
      btn.disabled = !canAfford || owned || grenadeFull;

      const dmgText =
        w.kind === 'grenade'
          ? `範圍 ${w.range}m`
          : w.pellets > 1
          ? `傷害 ${w.damage}×${w.pellets} | 彈匣 ${w.magSize}`
          : w.kind === 'melee'
          ? `正面 ${w.damage} / 背刺 ${w.backstabDamage ?? w.damage}`
          : w.kind === 'shield'
          ? `耐久 ${w.shieldMaxHp} | 擋 85% 槍傷`
          : `傷害 ${w.damage} | 彈匣 ${w.magSize}`;

      btn.innerHTML = `
        <div class="shop-item-top">
          <span>${w.name}</span>
          <span class="shop-price ${canAfford ? '' : 'cant'}">${owned ? '已裝備' : '$' + w.price.toLocaleString()}</span>
        </div>
        <div class="shop-desc">${dmgText}</div>
        <div class="shop-desc">${w.description}</div>
      `;
      btn.addEventListener('click', () => this.callbacks.onBuyWeapon(id));
      grid.appendChild(btn);
    }

    sec.appendChild(grid);
    this.sectionsWrap.appendChild(sec);
  }

  private addGearSection(title: string, player: PlayerState) {
    const sec = document.createElement('div');
    sec.innerHTML = `<div class="shop-cat-title">${title}</div>`;
    const grid = document.createElement('div');
    grid.className = 'shop-grid';

    const ownedGuns = [player.primaryId, player.secondaryId].filter((x): x is NonNullable<typeof x> => x !== null);
    const ammoNeedsRefill = ownedGuns.some((wid) => {
      const spec = WEAPONS[wid];
      const maxRes = Math.max(spec.reserveAmmo + spec.magSize, Math.ceil(spec.reserveAmmo * 1.5));
      const curRes = player.ammo[wid]?.reserve ?? 0;
      return curRes < maxRes;
    });

    for (const id of GEAR_IDS) {
      const g = GEARS[id];
      const noGunForAmmo = id === 'ammo_pack' && ownedGuns.length === 0;
      const alreadyFull =
        (id === 'ammo_pack' && ownedGuns.length > 0 && !ammoNeedsRefill) ||
        (id === 'kevlar' && player.armor >= 50) ||
        (id === 'helmet_set' && player.armor >= 100 && player.hasHelmet) ||
        (id === 'medkit' && player.medkits >= MAX_MEDKITS);
      const canAfford = player.cash >= g.price;

      const btn = document.createElement('button');
      btn.className = `shop-item ${alreadyFull ? 'owned' : ''}`;
      btn.disabled = !canAfford || alreadyFull || noGunForAmmo;

      const statusLabel = noGunForAmmo
        ? '需先買槍'
        : alreadyFull
        ? '已滿'
        : '$' + g.price.toLocaleString();

      let extraInfo = '';
      if (id === 'ammo_pack' && ownedGuns.length > 0) {
        const parts = ownedGuns.map((wid) => {
          const spec = WEAPONS[wid];
          const maxRes = Math.max(spec.reserveAmmo + spec.magSize, Math.ceil(spec.reserveAmmo * 1.5));
          const curRes = player.ammo[wid]?.reserve ?? 0;
          return `${spec.shortName} 備彈 ${curRes}/${maxRes}`;
        });
        extraInfo = `<div class="shop-desc" style="color:#fde68a">${parts.join(' · ')}</div>`;
      }

      btn.innerHTML = `
        <div class="shop-item-top">
          <span>${g.name}</span>
          <span class="shop-price ${canAfford && !noGunForAmmo ? '' : 'cant'}">${statusLabel}</span>
        </div>
        ${extraInfo}
        <div class="shop-desc">${g.description}</div>
      `;
      btn.addEventListener('click', () => this.callbacks.onBuyGear(id));
      grid.appendChild(btn);
    }

    sec.appendChild(grid);
    this.sectionsWrap.appendChild(sec);
  }
}
