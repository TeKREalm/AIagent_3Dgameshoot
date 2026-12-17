import { MapBox, MapDefinition, MapRamp, Waypoint } from '../types';
import { addPerimeterWalls } from './MapBuilder';

/**
 * 4. 科技辦公室 (Tech HQ Office)
 * 尺寸：78m × 70m，1.5 層開放式科技總部＋夾層機房貓道
 * 特色：中央防彈透明玻璃會議室（看得到敵人但打不穿！）、左路開放辦公隔板矩陣、右路冷通道伺服器機房＋高架貓道
 */
export function createOfficeMap(): MapDefinition {
  const boxes: MapBox[] = [];
  const ramps: MapRamp[] = [];

  const halfW = 39; // 78m
  const halfD = 35; // 70m

  // Main floor
  boxes.push({ x: 0, y: -0.5, z: 0, w: 78, h: 0.5, d: 70, mat: 'office_carpet' });
  addPerimeterWalls(boxes, -halfW, halfW, -halfD, halfD, 0, 8.8, 'office_wall', 1.2);
  // Modern office ceiling
  boxes.push({ x: 0, y: 8.6, z: 0, w: 80, h: 0.4, d: 72, mat: 'office_wall' });

  // ===== 中央防彈玻璃會議室區（心理博弈核心！）=====
  // Conference Room A (x in [-8, 8], z in [-7, 7]) with bulletproof transparent glass on N/S and open side doors
  boxes.push(
    // Bulletproof glass North & South walls (blocksBullets: true, blocksVision: false!)
    { x: 0, y: 0, z: -7, w: 12, h: 3.6, d: 0.3, mat: 'glass', transparent: true, opacity: 0.32, blocksBullets: true, blocksVision: false },
    { x: 0, y: 0, z: 7, w: 12, h: 3.6, d: 0.3, mat: 'glass', transparent: true, opacity: 0.32, blocksBullets: true, blocksVision: false },
    // Solid framing pillars at glass corners
    { x: -6.2, y: 0, z: -7, w: 0.8, h: 4.2, d: 0.8, mat: 'metal' },
    { x: 6.2, y: 0, z: -7, w: 0.8, h: 4.2, d: 0.8, mat: 'metal' },
    { x: -6.2, y: 0, z: 7, w: 0.8, h: 4.2, d: 0.8, mat: 'metal' },
    { x: 6.2, y: 0, z: 7, w: 0.8, h: 4.2, d: 0.8, mat: 'metal' },
    // Large conference table inside (crouch cover)
    { x: 0, y: 0, z: 0, w: 6.5, h: 1.05, d: 2.6, mat: 'wood' }
  );

  // Reception & R&D entrance cover near spawns
  boxes.push(
    { x: 0, y: 0, z: 22, w: 7.5, h: 1.35, d: 1.8, mat: 'office_wall' },
    { x: -12, y: 0, z: 24, w: 4.0, h: 2.6, d: 1.0, mat: 'office_wall' },
    { x: 12, y: 0, z: 24, w: 4.0, h: 2.6, d: 1.0, mat: 'office_wall' },
    { x: 0, y: 0, z: -22, w: 7.5, h: 1.35, d: 1.8, mat: 'office_wall' },
    { x: -12, y: 0, z: -24, w: 4.0, h: 2.6, d: 1.0, mat: 'office_wall' },
    { x: 12, y: 0, z: -24, w: 4.0, h: 2.6, d: 1.0, mat: 'office_wall' }
  );

  // ===== 左路（西側 x in [-37, -12]）：開放式辦公隔板矩陣 & 茶水間 =====
  const cubicleRows = [-16, -6, 6, 16];
  for (const cz of cubicleRows) {
    boxes.push(
      { x: -20, y: 0, z: cz, w: 6.5, h: 1.45, d: 0.45, mat: 'office_wall' },
      { x: -30, y: 0, z: cz, w: 6.5, h: 1.45, d: 0.45, mat: 'office_wall' },
      // Desk side wing
      { x: -25, y: 0, z: cz + (cz > 0 ? -1.4 : 1.4), w: 0.45, h: 1.45, d: 3.0, mat: 'office_wall' }
    );
  }
  // Pantry island & full-height structural columns on West
  boxes.push(
    { x: -14, y: 0, z: 0, w: 1.6, h: 8.6, d: 1.6, mat: 'concrete' },
    { x: -35, y: 0, z: 0, w: 3.6, h: 1.3, d: 7.0, mat: 'wood' }
  );

  // ===== 右路（東側 x in [12, 37]）：伺服器機房長廊 ＋ 夾層金屬貓道 (y = 4.0m) =====
  // Cold-aisle server rack rows
  for (const sz of [-14, -4, 4, 14]) {
    boxes.push(
      { x: 18, y: 0, z: sz, w: 2.0, h: 2.6, d: 5.2, mat: 'server_rack' },
      { x: 30, y: 0, z: sz, w: 2.0, h: 2.6, d: 5.2, mat: 'server_rack' }
    );
  }

  // Elevated Server Mezzanine Catwalk (y = 4.0m) overlooking East server room & Mid glass conference room!
  boxes.push(
    // Main East catwalk deck (x in [21, 27], z in [-16, 16])
    { x: 24, y: 3.7, z: 0, w: 6.0, h: 0.3, d: 32, mat: 'metal' },
    // Spur balcony projecting toward Mid conference room (x in [11, 21], z in [-3, 3])
    { x: 16, y: 3.7, z: 0, w: 10, h: 0.3, d: 6.0, mat: 'metal' },
    // Glass guardrails along catwalk
    { x: 21.1, y: 4.0, z: -9.5, w: 0.2, h: 1.0, d: 13, mat: 'glass', transparent: true, opacity: 0.4, blocksVision: false },
    { x: 21.1, y: 4.0, z: 9.5, w: 0.2, h: 1.0, d: 13, mat: 'glass', transparent: true, opacity: 0.4, blocksVision: false },
    { x: 11.1, y: 4.0, z: 0, w: 0.2, h: 1.0, d: 6.0, mat: 'glass', transparent: true, opacity: 0.4, blocksVision: false },
    // Mezzanine cover crates/cabinets
    { x: 24, y: 4.0, z: -8, w: 2.0, h: 1.4, d: 1.6, mat: 'server_rack' },
    { x: 24, y: 4.0, z: 8, w: 2.0, h: 1.4, d: 1.6, mat: 'server_rack' }
  );

  // Dual ramps up to East server mezzanine
  ramps.push(
    { x: 24, z: 22, w: 4.2, d: 12.2, yStart: 0, yEnd: 4.0, dir: 'N', mat: 'metal' },
    { x: 24, z: -22, w: 4.2, d: 12.2, yStart: 0, yEnd: 4.0, dir: 'S', mat: 'metal' }
  );

  const waypoints: Waypoint[] = [
    { id: 0, x: 0, y: 0, z: 30, links: [1, 2, 3], tag: 'spawn_red' },
    { id: 1, x: -25, y: 0, z: 24, links: [0, 4, 2] },
    { id: 2, x: 0, y: 0, z: 14, links: [0, 1, 3, 5, 6] },
    { id: 3, x: 24, y: 0, z: 29, links: [0, 2, 10, 7] },
    { id: 4, x: -25, y: 0, z: 0, links: [1, 8, 5], tag: 'cash' },
    { id: 5, x: -9, y: 0, z: 0, links: [2, 4, 6, 9], tag: 'mid' },
    { id: 6, x: 9, y: 0, z: 0, links: [2, 5, 7, 9], tag: 'cash' },
    { id: 7, x: 24, y: 0, z: 0, links: [3, 6, 12] },
    { id: 8, x: -25, y: 0, z: -24, links: [4, 13, 9] },
    { id: 9, x: 0, y: 0, z: -14, links: [5, 6, 8, 12, 13] },
    // Mezzanine catwalk
    { id: 10, x: 24, y: 2.0, z: 22, links: [3, 11] },
    { id: 11, x: 24, y: 4.0, z: 0, links: [10, 14], tag: 'high' },
    { id: 12, x: 24, y: 0, z: -29, links: [7, 9, 13, 14] },
    { id: 13, x: 0, y: 0, z: -30, links: [8, 9, 12], tag: 'spawn_blue' },
    { id: 14, x: 24, y: 2.0, z: -22, links: [11, 12] },
  ];

  return {
    id: 'office',
    name: '科技辦公室',
    englishName: 'Tech HQ Office',
    sizeLabel: '78×70m · 1.5層總部',
    description: '中央防彈透明玻璃會議室（看得到敵人但打不穿）、開放式隔板矩陣與雙層伺服器機房貓道。',
    tacticalTip: '善用防彈玻璃觀察中路動向，再繞至側門閃光破點或上機房貓道俯射。',
    accentColor: '#0ea5e9',
    bounds: { minX: -halfW, maxX: halfW, minZ: -halfD, maxZ: halfD },
    skyColor: 0xdbeafe,
    fogColor: 0xe2e8f0,
    fogNear: 42,
    fogFar: 105,
    sunColor: 0xf8fafc,
    sunIntensity: 0.95,
    ambientColor: 0xe0f2fe,
    ambientIntensity: 0.98,
    indoor: true,
    boxes,
    ramps,
    bushes: [],
    spawns: {
      red: [
        { x: -6, y: 0.1, z: 30.5 },
        { x: -3, y: 0.1, z: 30.5 },
        { x: 0, y: 0.1, z: 30.5 },
        { x: 3, y: 0.1, z: 30.5 },
        { x: 6, y: 0.1, z: 30.5 },
      ],
      blue: [
        { x: -6, y: 0.1, z: -30.5 },
        { x: -3, y: 0.1, z: -30.5 },
        { x: 0, y: 0.1, z: -30.5 },
        { x: 3, y: 0.1, z: -30.5 },
        { x: 6, y: 0.1, z: -30.5 },
      ],
    },
    cashStashes: [
      { x: 0, y: 0, z: 4.2 },
      { x: 0, y: 0, z: -4.2 },
      { x: -25, y: 0, z: 0 },
      { x: 16, y: 4.0, z: 0 },
      { x: 24, y: 0, z: 0 },
    ],
    waypoints,
  };
}
