import { MapBox, MapBush, MapDefinition, MapRamp, Waypoint } from '../types';
import { addPerimeterWalls } from './MapBuilder';

/**
 * 3. 草原叢林 (Savanna Jungle)
 * 尺寸：92m × 84m，戶外開放高低差地形（高度 0 ~ 6.5m）
 * 中央淺溪與斷橋、西側 +6m 岩石高地瞭望台、東側叢林小徑＋木屋＋可蹲藏草叢
 */
export function createJungleMap(): MapDefinition {
  const boxes: MapBox[] = [];
  const ramps: MapRamp[] = [];
  const bushes: MapBush[] = [];

  const halfW = 46; // 92m
  const halfD = 42; // 84m

  // Grass base ground
  boxes.push({ x: 0, y: -0.5, z: 0, w: 92, h: 0.5, d: 84, mat: 'grass' });
  // Natural canyon rock perimeter
  addPerimeterWalls(boxes, -halfW, halfW, -halfD, halfD, 0, 12, 'rock', 2.0);

  // Central shallow stream running East-West (visual water strip, walkable shallow bed)
  boxes.push({ x: 0, y: 0.02, z: 0, w: 90, h: 0.08, d: 10, mat: 'water', collidable: false, blocksBullets: false, blocksVision: false });
  // Dirt trails North-South
  boxes.push(
    { x: 0, y: 0.03, z: 0, w: 7, h: 0.06, d: 80, mat: 'dirt', collidable: false },
    { x: 28, y: 0.03, z: 0, w: 5, h: 0.06, d: 74, mat: 'dirt', collidable: false }
  );

  // ===== 中央斷橋與溪谷掩體 =====
  boxes.push(
    // Bridge deck slightly elevated over stream (y = 1.4m)
    { x: 0, y: 1.0, z: 0, w: 8.5, h: 0.4, d: 12, mat: 'wood' },
    // Bridge side wooden barricades (partial cover)
    { x: -4.1, y: 1.4, z: -2.5, w: 0.35, h: 1.15, d: 4.2, mat: 'wood' },
    { x: 4.1, y: 1.4, z: 2.5, w: 0.35, h: 1.15, d: 4.2, mat: 'wood' },
    // Crates on bridge
    { x: -1.8, y: 1.4, z: 1.5, w: 1.4, h: 1.2, d: 1.4, mat: 'crate' },
    { x: 1.8, y: 1.4, z: -1.5, w: 1.4, h: 1.2, d: 1.4, mat: 'crate' }
  );
  // Bridge approach ramps
  ramps.push(
    { x: 0, z: 9.5, w: 8.0, d: 7.2, yStart: 0, yEnd: 1.4, dir: 'N', mat: 'dirt' },
    { x: 0, z: -9.5, w: 8.0, d: 7.2, yStart: 0, yEnd: 1.4, dir: 'S', mat: 'dirt' }
  );

  // ===== 西側高地岩石瞭望台（Left Lane, +4.5m ~ +6.0m）=====
  boxes.push(
    // Main highland plateau (x in [-44, -22], z in [-12, 12], top at y=4.5)
    { x: -33, y: 0, z: 0, w: 22, h: 4.5, d: 24, mat: 'rock' },
    // Top grass cap on plateau
    { x: -33, y: 4.5, z: 0, w: 21.6, h: 0.1, d: 23.6, mat: 'grass', collidable: false },
    // Sniper rock outcrops & wooden lookout tower cover on plateau
    { x: -24, y: 4.5, z: -4, w: 2.4, h: 1.5, d: 3.6, mat: 'rock' },
    { x: -24, y: 4.5, z: 5, w: 2.4, h: 1.35, d: 3.2, mat: 'rock' },
    { x: -35, y: 4.5, z: 0, w: 4.5, h: 2.2, d: 4.5, mat: 'wood' }
  );
  // Highland access ramps from South (Red), North (Blue), and Mid
  ramps.push(
    { x: -33, z: 19, w: 7.5, d: 14.5, yStart: 0, yEnd: 4.5, dir: 'N', mat: 'dirt' },
    { x: -33, z: -19, w: 7.5, d: 14.5, yStart: 0, yEnd: 4.5, dir: 'S', mat: 'dirt' },
    { x: -16, z: 0, w: 12.2, d: 6.5, yStart: 0, yEnd: 4.5, dir: 'W', mat: 'rock' }
  );

  // ===== 東側叢林營地與廢棄木屋（Right Lane）=====
  // Abandoned wooden cabin (x in [20, 34], z in [-7, 7]) with open N/S/W doors
  boxes.push(
    { x: 20, y: 0, z: -4.5, w: 0.6, h: 3.6, d: 5, mat: 'wood' },
    { x: 20, y: 0, z: 4.5, w: 0.6, h: 3.6, d: 5, mat: 'wood' },
    { x: 34, y: 0, z: 0, w: 0.6, h: 3.6, d: 14, mat: 'wood' },
    { x: 24, y: 0, z: -7, w: 8, h: 3.6, d: 0.6, mat: 'wood' },
    { x: 24, y: 0, z: 7, w: 8, h: 3.6, d: 0.6, mat: 'wood' },
    { x: 27, y: 3.6, z: 0, w: 15, h: 0.4, d: 15, mat: 'roof' },
    // Supply crates inside & around cabin
    { x: 27, y: 0, z: 0, w: 2.2, h: 1.4, d: 2.2, mat: 'crate' },
    { x: 38, y: 0, z: 15, w: 2.6, h: 1.6, d: 2.6, mat: 'crate' },
    { x: 38, y: 0, z: -15, w: 2.6, h: 1.6, d: 2.6, mat: 'crate' }
  );

  // Scattered boulders, fallen logs, trees & camp tents across the savanna
  const rocks: Array<[number, number, number, number, number]> = [
    [-12, 22, 4.2, 2.6, 3.2],
    [12, 22, 3.8, 2.2, 3.8],
    [-12, -22, 4.2, 2.6, 3.2],
    [12, -22, 3.8, 2.2, 3.8],
    [-14, 11, 3.0, 1.8, 2.5],
    [14, -11, 3.0, 1.8, 2.5],
    [15, 13, 3.5, 2.0, 2.2],
    [-15, -13, 3.5, 2.0, 2.2],
    [0, 29, 5.2, 1.8, 2.0], // Spawn rock cover
    [0, -29, 5.2, 1.8, 2.0],
  ];
  for (const [rx, rz, rw, rh, rd] of rocks) {
    boxes.push({ x: rx, y: 0, z: rz, w: rw, h: rh, d: rd, mat: 'rock' });
  }

  // Stylized jungle trees (trunk + leafy canopy)
  const trees: Array<[number, number]> = [
    [-22, 30], [22, 30], [-22, -30], [22, -30],
    [10, 6], [-10, -6], [36, 26], [36, -26],
    [18, 21], [18, -21], [-38, 32], [-38, -32],
    [40, 2], [40, -8],
  ];
  for (const [tx, tz] of trees) {
    boxes.push(
      { x: tx, y: 0, z: tz, w: 1.1, h: 5.5, d: 1.1, mat: 'wood' },
      { x: tx, y: 5.0, z: tz, w: 4.8, h: 2.6, d: 4.8, mat: 'foliage', collidable: false }
    );
  }

  // Dense crouchable bushes for jungle stealth
  const bushCoords: Array<[number, number, number]> = [
    [12, 0, 16], [20, 0, 14], [32, 0, 18], [35, 0, 9],
    [12, 0, -16], [20, 0, -14], [32, 0, -18], [35, 0, -9],
    [-8, 0, 15], [8, 0, -15], [-18, 0, 25], [16, 0, -26],
    [-28, 4.5, 8], [-28, 4.5, -8],
  ];
  for (const [bx, by, bz] of bushCoords) {
    bushes.push({ x: bx, y: by, z: bz, radius: 1.9, height: 1.65 });
  }

  const waypoints: Waypoint[] = [
    { id: 0, x: 0, y: 0, z: 36, links: [1, 2, 3], tag: 'spawn_red' },
    { id: 1, x: -33, y: 0, z: 29, links: [0, 4] },
    { id: 2, x: 0, y: 0, z: 18, links: [0, 5, 1, 3] },
    { id: 3, x: 28, y: 0, z: 26, links: [0, 6] },
    { id: 4, x: -33, y: 4.5, z: 0, links: [1, 7, 5], tag: 'high' },
    { id: 5, x: 0, y: 1.4, z: 0, links: [2, 8, 4, 6], tag: 'cash' },
    { id: 6, x: 27, y: 0, z: 12, links: [3, 9, 5] },
    { id: 7, x: -33, y: 0, z: -29, links: [4, 10] },
    { id: 8, x: 0, y: 0, z: -18, links: [5, 10, 7, 11] },
    { id: 9, x: 27, y: 0, z: -12, links: [6, 11, 8], tag: 'cash' },
    { id: 10, x: 0, y: 0, z: -36, links: [7, 8, 11], tag: 'spawn_blue' },
    { id: 11, x: 28, y: 0, z: -26, links: [9, 10] },
  ];

  return {
    id: 'jungle',
    name: '草原叢林',
    englishName: 'Savanna Jungle',
    sizeLabel: '92×84m · 高低差戶外',
    description: '中央淺溪斷橋、西側 +4.5m 岩石高地瞭望台、東側叢林廢棄木屋與可蹲伏藏身的灌木叢。',
    tacticalTip: '高地視野極廣適合狙擊，過斷橋時善用煙霧彈，叢林草叢可蹲下埋伏。',
    accentColor: '#22c55e',
    bounds: { minX: -halfW, maxX: halfW, minZ: -halfD, maxZ: halfD },
    skyColor: 0x87ceeb,
    fogColor: 0xb7dcce,
    fogNear: 52,
    fogFar: 130,
    sunColor: 0xfff3c4,
    sunIntensity: 1.2,
    ambientColor: 0xdff5d8,
    ambientIntensity: 0.85,
    indoor: false,
    boxes,
    ramps,
    bushes,
    spawns: {
      red: [
        { x: -7, y: 0.1, z: 36.5 },
        { x: -3.5, y: 0.1, z: 36.5 },
        { x: 0, y: 0.1, z: 36.5 },
        { x: 3.5, y: 0.1, z: 36.5 },
        { x: 7, y: 0.1, z: 36.5 },
      ],
      blue: [
        { x: -7, y: 0.1, z: -36.5 },
        { x: -3.5, y: 0.1, z: -36.5 },
        { x: 0, y: 0.1, z: -36.5 },
        { x: 3.5, y: 0.1, z: -36.5 },
        { x: 7, y: 0.1, z: -36.5 },
      ],
    },
    cashStashes: [
      { x: 0, y: 1.4, z: 0 },
      { x: -29, y: 4.5, z: 0 },
      { x: 27, y: 0, z: 4 },
      { x: 16, y: 0, z: -15 },
      { x: -16, y: 0, z: 15 },
    ],
    waypoints,
  };
}
