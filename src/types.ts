export type Team = 'red' | 'blue';

export type MapId = 'mall' | 'hospital' | 'jungle' | 'office' | 'downtown' | 'warehouse';
export type MapChoice = MapId | 'random';

export type GameMode = 'round' | 'deathmatch';
export type Difficulty = 'easy' | 'normal' | 'hard';

export type WeaponSlot = 1 | 2 | 3 | 4;
export type WeaponKind =
  | 'pistol'
  | 'smg'
  | 'shotgun'
  | 'rifle'
  | 'lmg'
  | 'sniper'
  | 'melee'
  | 'shield'
  | 'grenade';

export type PrimaryWeaponId =
  | 'm870'
  | 'aa12'
  | 'mp5'
  | 'm4a1'
  | 'ak47'
  | 'm249'
  | 'scout'
  | 'awm';

export type SecondaryWeaponId = 'g19' | 'm93' | 'deagle';

export type MeleeWeaponId = 'rusty_knife' | 'combat_knife' | 'machete' | 'riot_shield';

export type GrenadeId = 'he' | 'flash' | 'smoke' | 'molotov';

export type GearId = 'ammo_pack' | 'kevlar' | 'helmet_set' | 'medkit';

export type AnyWeaponId = PrimaryWeaponId | SecondaryWeaponId | MeleeWeaponId | GrenadeId;

export interface WeaponSpec {
  id: AnyWeaponId;
  name: string;
  shortName: string;
  slot: WeaponSlot;
  kind: WeaponKind;
  price: number;
  damage: number;
  backstabDamage?: number;
  headshotMult: number;
  fireRate: number; // shots per second
  automatic: boolean;
  burstCount?: number;
  pellets: number;
  magSize: number;
  reserveAmmo: number;
  reloadTime: number; // seconds
  spreadHip: number; // radians
  spreadMove: number; // extra radians while moving
  spreadScope?: number;
  recoilPitch: number;
  recoilYaw: number;
  range: number; // meters
  falloffStart: number; // meters
  moveSpeedMult: number;
  armorPen: number; // 0..1 fraction ignoring armor reduction
  scopeZooms?: number[]; // e.g. [2.5, 5]
  shieldMaxHp?: number;
  shieldDamageReduction?: number; // 0.85
  killBonus?: number;
  description: string;
  color: number;
}

export interface GearSpec {
  id: GearId;
  name: string;
  price: number;
  description: string;
}

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface RoomConfig {
  redCount: number; // 1..5
  blueCount: number; // 1..5
  mapChoice: MapChoice;
  gameMode: GameMode;
  targetRounds: number; // 3 | 5 | 7
  targetKills: number; // for deathmatch, e.g. 25
  difficulty: Difficulty;
  startCash: number; // 0..9999999 (default 5000)
}

export interface RoomMember {
  id: string;
  name: string;
  team: Team;
  joinOrder: number;
  joinedAt: number;
}

export interface PlayerState {
  id: string;
  name: string;
  team: Team;
  isBot: boolean;
  joinOrder: number;
  alive: boolean;
  hp: number;
  maxHp: number;
  armor: number;
  maxArmor: number;
  hasHelmet: boolean;
  shieldHp: number;
  maxShieldHp: number;
  cash: number;
  kills: number;
  deaths: number;
  assists: number;
  streak: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  yaw: number;
  pitch: number;
  crouch: boolean;
  activeSlot: WeaponSlot;
  primaryId: PrimaryWeaponId | null;
  secondaryId: SecondaryWeaponId | null;
  meleeId: MeleeWeaponId;
  grenades: GrenadeId[];
  activeGrenadeIdx: number;
  medkits: number;
  ammo: Record<string, { mag: number; reserve: number }>;
  reloadingUntil: number;
  nextFireAt: number;
  healUntil: number;
  flashUntil: number;
  flashDuration: number;
  flashIntensity: number;
  spawnProtectedUntil: number;
  respawnAt: number;
  damageTakenFrom: Record<string, number>;
  lastHitTime: number;
}

export interface CashPickup {
  id: string;
  x: number;
  y: number;
  z: number;
  amount: number;
  isStash: boolean;
  stashIndex: number;
  createdAt: number;
}

export interface ActiveGrenade {
  id: string;
  type: GrenadeId;
  ownerId: string;
  ownerTeam: Team;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  fuseAt: number;
  bounces: number;
}

export interface ActiveSmoke {
  id: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  createdAt: number;
  expiresAt: number;
}

export interface ActiveFire {
  id: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  createdAt: number;
  expiresAt: number;
  ownerId: string;
  ownerTeam: Team;
  nextTickAt: number;
}

export interface KillFeedEntry {
  id: string;
  killerName: string;
  killerTeam: Team;
  victimName: string;
  victimTeam: Team;
  weaponName: string;
  headshot: boolean;
  reward: number;
  time: number;
}

export type MatchPhase = 'lobby' | 'buy' | 'live' | 'round_end' | 'match_end';

export interface MatchState {
  phase: MatchPhase;
  mapId: MapId;
  roundNumber: number;
  redScore: number;
  blueScore: number;
  redLossStreak: number;
  blueLossStreak: number;
  phaseEndsAt: number;
  winnerTeam: Team | null;
  bannerText: string;
  bannerSub: string;
}

export interface MapBox {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  mat: string;
  transparent?: boolean;
  opacity?: number;
  blocksBullets?: boolean; // default true
  blocksVision?: boolean; // default true (false for bulletproof glass!)
  collidable?: boolean; // default true
}

export interface MapRamp {
  x: number; // center x
  z: number; // center z
  w: number; // width along X
  d: number; // depth along Z
  yStart: number;
  yEnd: number;
  dir: 'N' | 'S' | 'E' | 'W'; // direction going UP ('N'=-Z, 'S'=+Z, 'E'=+X, 'W'=-X)
  mat: string;
}

export interface MapBush {
  x: number;
  y: number;
  z: number;
  radius: number;
  height: number;
  color?: number;
}

export interface Waypoint {
  id: number;
  x: number;
  y: number;
  z: number;
  links: number[];
  tag?: 'spawn_red' | 'spawn_blue' | 'mid' | 'cash' | 'cover' | 'high';
}

export interface MapDefinition {
  id: MapId;
  name: string;
  englishName: string;
  sizeLabel: string;
  description: string;
  tacticalTip: string;
  accentColor: string;
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  skyColor: number;
  fogColor: number;
  fogNear: number;
  fogFar: number;
  sunColor: number;
  sunIntensity: number;
  ambientColor: number;
  ambientIntensity: number;
  indoor: boolean;
  boxes: MapBox[];
  ramps: MapRamp[];
  bushes: MapBush[];
  spawns: {
    red: Vec3[];
    blue: Vec3[];
  };
  cashStashes: Vec3[];
  waypoints: Waypoint[];
}
