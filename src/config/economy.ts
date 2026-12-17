export const ECONOMY = {
  START_CASH: 5000,
  MIN_START_CASH: 0,
  MAX_CASH: 9999999,

  KILL_REWARD: 1500,
  HEADSHOT_BONUS: 400,
  ASSIST_REWARD: 500,
  ASSIST_MIN_DAMAGE: 35,
  STREAK_MIN: 3,
  STREAK_BONUS: 300,

  // 死亡掉錢：基礎 $600 + 死者現有現金 15%，單堆上限 $2,500；死者最多損失 10% 現金
  DEATH_DROP_BASE: 600,
  DEATH_DROP_PCT: 0.15,
  DEATH_DROP_MAX: 2500,
  DEATH_VICTIM_LOSS_PCT: 0.1,

  // 地圖定時刷錢點
  STASH_INTERVAL_SEC: 35,
  STASH_MIN: 800,
  STASH_MAX: 1500,
  CASH_PICKUP_RADIUS: 2.1,

  // 回合結算獎金
  ROUND_WIN_REWARD: 2200,
  ROUND_LOSS_BASE: 1400,
  ROUND_LOSS_STEP: 400,
  ROUND_LOSS_MAX: 2600,

  // 時間設定（秒）
  BUY_PHASE_SEC: 10,
  ROUND_DURATION_SEC: 150,
  ROUND_END_SEC: 4.5,
  DM_RESPAWN_SEC: 3.5,
  DM_SPAWN_PROTECT_SEC: 3.0,
  MEDKIT_USE_SEC: 2.5,
  MEDKIT_HEAL_HP: 45,
} as const;

export function clampCash(val: number): number {
  if (!Number.isFinite(val)) return ECONOMY.START_CASH;
  return Math.max(ECONOMY.MIN_START_CASH, Math.min(ECONOMY.MAX_CASH, Math.floor(val)));
}

export function calcLossReward(lossStreak: number): number {
  const extra = Math.max(0, lossStreak - 1) * ECONOMY.ROUND_LOSS_STEP;
  return Math.min(ECONOMY.ROUND_LOSS_MAX, ECONOMY.ROUND_LOSS_BASE + extra);
}

export function calcDeathCashDrop(victimCash: number): { dropAmount: number; victimLoss: number } {
  const rawDrop = ECONOMY.DEATH_DROP_BASE + Math.floor(victimCash * ECONOMY.DEATH_DROP_PCT);
  const dropAmount = Math.min(ECONOMY.DEATH_DROP_MAX, Math.max(ECONOMY.DEATH_DROP_BASE, rawDrop));
  const victimLoss = Math.floor(victimCash * ECONOMY.DEATH_VICTIM_LOSS_PCT);
  return { dropAmount, victimLoss };
}
