import { MapBox, MapDefinition, MapRamp, Waypoint } from '../types';
import { addPerimeterWalls } from './MapBuilder';

/**
 * 6. 小倉庫地下室 (Warehouse Basement)
 * 尺寸：68m × 62m，雙層 CQB（1F 卸貨倉庫 y=0 ＋ B1 地下室柱陣密室 y=-4.5m）
 * 3 處上下通道：西側寬大車輛斜坡、東側南北雙鐵梯，外加中央天井可由 1F 往下對槍或投擲手榴彈！
 */
export function createWarehouseMap(): MapDefinition {
  const boxes: MapBox[] = [];
  const ramps: MapRamp[] = [];

  const halfW = 34; // 68m
  const halfD = 31; // 62m
  const b1Y = -4.5;

  // ===== B1 地下室地板 (y = -5.0..-4.5) 與外牆 =====
  boxes.push({ x: 0, y: b1Y - 0.5, z: 0, w: 68, h: 0.5, d: 62, mat: 'dark_concrete' });
  addPerimeterWalls(boxes, -halfW, halfW, -halfD, halfD, b1Y, 12.5, 'concrete', 1.2);
  // Warehouse ceiling at y = 7.8
  boxes.push({ x: 0, y: 7.8, z: 0, w: 70, h: 0.4, d: 64, mat: 'roof' });

  // ===== 1F 樓板 (y = -0.35..0) 挖空三處通道 + 中央天井 =====
  // Openings:
  // 1) Central skylight shaft: x in [-5, 5], z in [-5, 5] (grenade & vertical shoot shaft!)
  // 2) West ramp well: x in [-29, -22], z in [-8, 8]
  // 3) East stairs well: x in [22, 29], z in [-8, 8]
  const sH = 0.35;
  boxes.push(
    // North 1F deck: z in [-31, -8]
    { x: 0, y: -sH, z: -19.5, w: 68, h: sH, d: 23, mat: 'concrete' },
    // South 1F deck: z in [8, 31]
    { x: 0, y: -sH, z: 19.5, w: 68, h: sH, d: 23, mat: 'concrete' },
    // Middle band z in [-8, 8], broken around West well (-29..-22), Center shaft (-5..5), East well (22..29)
    { x: -31.5, y: -sH, z: 0, w: 5, h: sH, d: 16, mat: 'concrete' },
    { x: -13.5, y: -sH, z: 0, w: 17, h: sH, d: 16, mat: 'concrete' },
    { x: 13.5, y: -sH, z: 0, w: 17, h: sH, d: 16, mat: 'concrete' },
    { x: 31.5, y: -sH, z: 0, w: 5, h: sH, d: 16, mat: 'concrete' },
    // Strips North & South of center skylight inside z in [-8, 8]
    { x: 0, y: -sH, z: -6.5, w: 10, h: sH, d: 3, mat: 'concrete' },
    { x: 0, y: -sH, z: 6.5, w: 10, h: sH, d: 3, mat: 'concrete' }
  );

  // Hazard low railings around central skylight shaft on 1F (height 0.95m, can shoot/throw grenades over!)
  boxes.push(
    { x: 0, y: 0, z: -5.1, w: 10.2, h: 0.95, d: 0.25, mat: 'hazard' },
    { x: 0, y: 0, z: 5.1, w: 10.2, h: 0.95, d: 0.25, mat: 'hazard' },
    { x: -5.1, y: 0, z: 0, w: 0.25, h: 0.95, d: 10, mat: 'hazard' },
    { x: 5.1, y: 0, z: 0, w: 0.25, h: 0.95, d: 10, mat: 'hazard' }
  );

  // Ramps connecting B1 (-4.5) <-> 1F (0)
  ramps.push(
    // West wide forklift ramp: going UP towards South (+Z) from z=-8 (B1) to z=+8 (1F)
    { x: -25.5, z: 0, w: 6.6, d: 16.2, yStart: b1Y, yEnd: 0, dir: 'S', mat: 'dark_concrete' },
    // East iron ramp: going UP towards North (-Z) from z=+8 (B1) to z=-8 (1F)
    { x: 25.5, z: 0, w: 6.6, d: 16.2, yStart: b1Y, yEnd: 0, dir: 'N', mat: 'metal' }
  );

  // ===== 1F 小倉庫貨櫃與木箱迷宮 =====
  boxes.push(
    // Shipping containers
    { x: -13, y: 0, z: 12, w: 3.0, h: 2.9, d: 8.5, mat: 'container_blue' },
    { x: 13, y: 0, z: -12, w: 3.0, h: 2.9, d: 8.5, mat: 'container_red' },
    { x: -13, y: 0, z: -12, w: 7.5, h: 2.9, d: 3.0, mat: 'container_yellow' },
    { x: 13, y: 0, z: 12, w: 7.5, h: 2.9, d: 3.0, mat: 'container_yellow' },
    // Crate stacks & forklifts
    { x: 0, y: 0, z: 16, w: 3.2, h: 1.8, d: 2.6, mat: 'crate' },
    { x: 0, y: 0, z: -16, w: 3.2, h: 1.8, d: 2.6, mat: 'crate' },
    { x: -13, y: 0, z: 0, w: 2.6, h: 2.2, d: 2.6, mat: 'crate' },
    { x: 13, y: 0, z: 0, w: 2.6, h: 2.2, d: 2.6, mat: 'crate' },
    // Spawn loading dock cover
    { x: -8, y: 0, z: 24, w: 4.5, h: 2.2, d: 1.4, mat: 'crate' },
    { x: 8, y: 0, z: 24, w: 4.5, h: 2.2, d: 1.4, mat: 'crate' },
    { x: -8, y: 0, z: -24, w: 4.5, h: 2.2, d: 1.4, mat: 'crate' },
    { x: 8, y: 0, z: -24, w: 4.5, h: 2.2, d: 1.4, mat: 'crate' }
  );

  // ===== B1 地下室：混凝土柱陣、貨架迷宮與配電隔間 =====
  // Structural concrete pillars across B1
  const pillarCoords: Array<[number, number]> = [
    [-12, -12], [0, -12], [12, -12],
    [-12, 0], [12, 0],
    [-12, 12], [0, 12], [12, 12],
  ];
  for (const [px, pz] of pillarCoords) {
    boxes.push({ x: px, y: b1Y, z: pz, w: 1.8, h: 4.15, d: 1.8, mat: 'concrete' });
  }
  // B1 shelving racks, power room walls & wooden pallet cover
  boxes.push(
    { x: 0, y: b1Y, z: 0, w: 3.2, h: 1.4, d: 3.2, mat: 'crate' }, // Directly under skylight!
    { x: -6, y: b1Y, z: -20, w: 10, h: 3.2, d: 0.8, mat: 'metal' },
    { x: 6, y: b1Y, z: 20, w: 10, h: 3.2, d: 0.8, mat: 'metal' },
    { x: -18, y: b1Y, z: 16, w: 3.5, h: 2.0, d: 2.0, mat: 'crate' },
    { x: 18, y: b1Y, z: -16, w: 3.5, h: 2.0, d: 2.0, mat: 'crate' },
    { x: -6, y: b1Y, z: 6, w: 2.2, h: 1.5, d: 2.2, mat: 'hazard' },
    { x: 6, y: b1Y, z: -6, w: 2.2, h: 1.5, d: 2.2, mat: 'hazard' }
  );

  const waypoints: Waypoint[] = [
    // 1F (0..7)
    { id: 0, x: 0, y: 0, z: 27, links: [1, 2, 3], tag: 'spawn_red' },
    { id: 1, x: -25.5, y: 0, z: 16, links: [0, 4, 8] },
    { id: 2, x: 0, y: 0, z: 10, links: [0, 4, 5], tag: 'mid' },
    { id: 3, x: 25.5, y: 0, z: 16, links: [0, 5] },
    { id: 4, x: -16, y: 0, z: -4, links: [1, 2, 6, 7] },
    { id: 5, x: 16, y: 0, z: 4, links: [2, 3, 6, 7] },
    { id: 6, x: 0, y: 0, z: -10, links: [4, 5, 7] },
    { id: 7, x: 0, y: 0, z: -27, links: [4, 5, 6, 11], tag: 'spawn_blue' },
    // Ramps & B1 (8..13)
    { id: 8, x: -25.5, y: -2.25, z: 0, links: [1, 9] }, // West ramp
    { id: 9, x: -18, y: b1Y, z: -14, links: [8, 10, 12] },
    { id: 10, x: 0, y: b1Y, z: 4, links: [9, 12, 13], tag: 'cash' },
    { id: 11, x: 25.5, y: -2.25, z: 0, links: [7, 13] }, // East ramp
    { id: 12, x: 0, y: b1Y, z: -4, links: [9, 10, 13], tag: 'mid' },
    { id: 13, x: 18, y: b1Y, z: 14, links: [10, 11, 12] },
  ];

  return {
    id: 'warehouse',
    name: '小倉庫地下室',
    englishName: 'Warehouse Basement',
    sizeLabel: '68×62m · 1F+B1 CQB',
    description: '緊湊室內雙層倉庫：1F 貨櫃木箱陣與 B1 地下混凝土柱迷宮，透過寬坡道、鐵梯與中央天井連通。',
    tacticalTip: 'CQB 近戰天堂！霰彈槍、防爆盾與手榴彈從 1F 天井往下炸 B1 效果絕佳。',
    accentColor: '#eab308',
    bounds: { minX: -halfW, maxX: halfW, minZ: -halfD, maxZ: halfD },
    skyColor: 0x334155,
    fogColor: 0x3f4754,
    fogNear: 30,
    fogFar: 82,
    sunColor: 0xfef3c7,
    sunIntensity: 0.9,
    ambientColor: 0xdbeafe,
    ambientIntensity: 0.85,
    indoor: true,
    boxes,
    ramps,
    bushes: [],
    spawns: {
      red: [
        { x: -6, y: 0.1, z: 27.5 },
        { x: -3, y: 0.1, z: 27.5 },
        { x: 0, y: 0.1, z: 27.5 },
        { x: 3, y: 0.1, z: 27.5 },
        { x: 6, y: 0.1, z: 27.5 },
      ],
      blue: [
        { x: -6, y: 0.1, z: -27.5 },
        { x: -3, y: 0.1, z: -27.5 },
        { x: 0, y: 0.1, z: -27.5 },
        { x: 3, y: 0.1, z: -27.5 },
        { x: 6, y: 0.1, z: -27.5 },
      ],
    },
    cashStashes: [
      { x: 0, y: b1Y, z: 4.5 },
      { x: 0, y: b1Y, z: -4.5 },
      { x: -18, y: b1Y, z: 0 },
      { x: 18, y: 0, z: 0 },
      { x: 0, y: 0, z: 9.5 },
    ],
    waypoints,
  };
}
