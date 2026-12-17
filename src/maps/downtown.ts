import { MapBox, MapDefinition, MapRamp, Waypoint } from '../types';
import { addPerimeterWalls } from './MapBuilder';

/**
 * 5. 市區街道 (Metro Downtown)
 * 尺寸：90m × 78m，最貼近 CS 經典城鎮戰（Dust2 / Mirage 節奏）
 * 中央雙向主幹道與廢棄公車/計程車/水泥護欄、跨越主幹道的人行天橋、
 * 西側可進入的雙層街邊咖啡廳、東側後巷暗道與工地掩體。
 */
export function createDowntownMap(): MapDefinition {
  const boxes: MapBox[] = [];
  const ramps: MapRamp[] = [];

  const halfW = 45; // 90m
  const halfD = 39; // 78m

  // Road & Sidewalk base
  boxes.push(
    { x: 0, y: -0.5, z: 0, w: 90, h: 0.5, d: 78, mat: 'sidewalk' },
    // Main North-South asphalt avenue (width 22m)
    { x: 0, y: 0.02, z: 0, w: 22, h: 0.06, d: 76, mat: 'asphalt', collidable: false }
  );
  addPerimeterWalls(boxes, -halfW, halfW, -halfD, halfD, 0, 12, 'brick', 1.4);

  // ===== 中央主幹道：廢棄公車、計程車、水泥路障 =====
  boxes.push(
    // Abandoned city bus angled/parked in mid avenue (huge tactical cover!)
    { x: -3.2, y: 0, z: 1.5, w: 3.2, h: 2.9, d: 11.5, mat: 'bus_blue' },
    // Concrete Jersey barriers & taxis
    { x: 5.5, y: 0, z: -8, w: 3.8, h: 1.25, d: 1.2, mat: 'concrete' },
    { x: 5.5, y: 0, z: 10, w: 3.8, h: 1.25, d: 1.2, mat: 'concrete' },
    { x: -5.5, y: 0, z: -17, w: 2.2, h: 1.55, d: 4.4, mat: 'container_yellow' }, // Taxi
    { x: 4.5, y: 0, z: 20, w: 2.2, h: 1.55, d: 4.4, mat: 'container_yellow' }, // Taxi
    // Spawn subway entrance walls (safe spawn cover)
    { x: 0, y: 0, z: 30, w: 8.5, h: 2.6, d: 1.4, mat: 'concrete' },
    { x: 0, y: 0, z: -30, w: 8.5, h: 2.6, d: 1.4, mat: 'concrete' }
  );

  // ===== 橫跨中央主幹道之人行天橋 (y = 4.6m) =====
  boxes.push(
    { x: 0, y: 4.3, z: -4, w: 32, h: 0.35, d: 4.8, mat: 'concrete' },
    { x: 0, y: 4.65, z: -6.3, w: 24, h: 1.05, d: 0.25, mat: 'metal' },
    { x: 0, y: 4.65, z: -1.7, w: 24, h: 1.05, d: 0.25, mat: 'metal' },
    // Skybridge mid pillar cover
    { x: 0, y: 4.65, z: -4, w: 1.8, h: 1.4, d: 1.6, mat: 'hazard' }
  );
  // East & West ramps up to pedestrian skybridge
  ramps.push(
    // West ramp going up North to skybridge landing
    { x: -15.5, z: 4.5, w: 3.8, d: 12.6, yStart: 0, yEnd: 4.65, dir: 'N', mat: 'concrete' },
    // East ramp going up South to skybridge landing
    { x: 15.5, z: -12.5, w: 3.8, d: 12.6, yStart: 0, yEnd: 4.65, dir: 'S', mat: 'concrete' }
  );

  // ===== 西側（Left Lane, x in [-44, -14]）：雙層街邊商店與咖啡廳 =====
  // Building facade separating Main Avenue & West Cafe (openings at z = -22, 0, +22)
  boxes.push(
    { x: -13, y: 0, z: -13, w: 1.0, h: 8.5, d: 12, mat: 'brick' },
    { x: -13, y: 0, z: 13, w: 1.0, h: 8.5, d: 12, mat: 'brick' },
    // Cafe interior counters & booths
    { x: -26, y: 0, z: 0, w: 6.5, h: 1.3, d: 2.2, mat: 'wood' },
    { x: -34, y: 0, z: 12, w: 4.5, h: 3.2, d: 4.5, mat: 'brick' },
    { x: -34, y: 0, z: -12, w: 4.5, h: 3.2, d: 4.5, mat: 'brick' },
    { x: -24, y: 0, z: 18, w: 3.0, h: 1.4, d: 2.2, mat: 'crate' },
    { x: -24, y: 0, z: -18, w: 3.0, h: 1.4, d: 2.2, mat: 'crate' },
    // West 2F balcony connected to skybridge (x in [-24, -14], z in [-10, 2])
    { x: -19, y: 4.3, z: -4, w: 10, h: 0.35, d: 10, mat: 'concrete' },
    { x: -23.8, y: 4.65, z: -4, w: 0.3, h: 1.1, d: 10, mat: 'brick' }
  );

  // ===== 東側（Right Lane, x in [14, 44]）：後巷暗道與工地護欄 =====
  boxes.push(
    // Building block separating Avenue & Back Alley
    { x: 13, y: 0, z: 13, w: 1.0, h: 8.5, d: 12, mat: 'concrete' },
    { x: 13, y: 0, z: -13, w: 1.0, h: 8.5, d: 12, mat: 'concrete' },
    // Construction site shipping containers & barriers in East Alley
    { x: 26, y: 0, z: 0, w: 3.2, h: 3.0, d: 9.0, mat: 'container_red' },
    { x: 35, y: 0, z: -14, w: 6.5, h: 2.8, d: 3.0, mat: 'container_blue' },
    { x: 35, y: 0, z: 14, w: 6.5, h: 2.8, d: 3.0, mat: 'container_blue' },
    { x: 24, y: 0, z: 18, w: 4.0, h: 1.35, d: 1.2, mat: 'hazard' },
    { x: 24, y: 0, z: -18, w: 4.0, h: 1.35, d: 1.2, mat: 'hazard' },
    { x: 38, y: 0, z: 0, w: 2.5, h: 1.5, d: 2.5, mat: 'crate' },
    // East 2F skybridge landing
    { x: 19, y: 4.3, z: -4, w: 10, h: 0.35, d: 10, mat: 'concrete' }
  );

  const waypoints: Waypoint[] = [
    { id: 0, x: 0, y: 0, z: 34, links: [1, 2, 3], tag: 'spawn_red' },
    { id: 1, x: -24, y: 0, z: 26, links: [0, 4, 10] },
    { id: 2, x: 4, y: 0, z: 15, links: [0, 5, 1, 3] },
    { id: 3, x: 28, y: 0, z: 26, links: [0, 6] },
    { id: 4, x: -28, y: 0, z: 0, links: [1, 7, 5], tag: 'cash' },
    { id: 5, x: 4, y: 0, z: 0, links: [2, 8, 4, 6], tag: 'mid' },
    { id: 6, x: 32, y: 0, z: 0, links: [3, 9, 5], tag: 'cash' },
    { id: 7, x: -24, y: 0, z: -26, links: [4, 13] },
    { id: 8, x: 4, y: 0, z: -15, links: [5, 13, 7, 9] },
    { id: 9, x: 28, y: 0, z: -26, links: [6, 13, 12] },
    // Skybridge
    { id: 10, x: -15.5, y: 2.3, z: 4.5, links: [1, 11] },
    { id: 11, x: 0, y: 4.65, z: -4, links: [10, 12], tag: 'high' },
    { id: 12, x: 15.5, y: 2.3, z: -12.5, links: [11, 9] },
    { id: 13, x: 0, y: 0, z: -34, links: [7, 8, 9], tag: 'spawn_blue' },
  ];

  return {
    id: 'downtown',
    name: '市區街道',
    englishName: 'Metro Downtown',
    sizeLabel: '90×78m · 經典CS城鎮',
    description: '中央主幹道廢棄公車與路障、橫跨馬路的人行天橋、街邊咖啡廳與東側工地後巷，全武器均衡競技。',
    tacticalTip: '人行天橋可俯瞰整條主幹道，但無頂部掩蔽；利用公車與咖啡廳進行多線夾擊！',
    accentColor: '#f97316',
    bounds: { minX: -halfW, maxX: halfW, minZ: -halfD, maxZ: halfD },
    skyColor: 0x9ec5e8,
    fogColor: 0xc9d7e3,
    fogNear: 50,
    fogFar: 130,
    sunColor: 0xffeed6,
    sunIntensity: 1.15,
    ambientColor: 0xeef4ff,
    ambientIntensity: 0.85,
    indoor: false,
    boxes,
    ramps,
    bushes: [],
    spawns: {
      red: [
        { x: -7, y: 0.1, z: 34.5 },
        { x: -3.5, y: 0.1, z: 34.5 },
        { x: 0, y: 0.1, z: 34.5 },
        { x: 3.5, y: 0.1, z: 34.5 },
        { x: 7, y: 0.1, z: 34.5 },
      ],
      blue: [
        { x: -7, y: 0.1, z: -34.5 },
        { x: -3.5, y: 0.1, z: -34.5 },
        { x: 0, y: 0.1, z: -34.5 },
        { x: 3.5, y: 0.1, z: -34.5 },
        { x: 7, y: 0.1, z: -34.5 },
      ],
    },
    cashStashes: [
      { x: 2.5, y: 0, z: 1.5 },
      { x: 0, y: 4.65, z: -4 },
      { x: -28, y: 0, z: 4 },
      { x: 32, y: 0, z: 0 },
      { x: -4, y: 0, z: -12 },
    ],
    waypoints,
  };
}
