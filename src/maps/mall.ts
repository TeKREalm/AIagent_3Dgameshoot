import { MapBox, MapDefinition, MapRamp, Waypoint } from '../types';
import { addPerimeterWalls } from './MapBuilder';

/**
 * 1. 4F 百貨公司 (Grand Mall 4F)
 * 尺寸：56m × 52m × 4層樓 (每層高 4.5m，總高 18m)
 * 中央貫穿 1F~4F 挑高中庭 (20m × 18m 開口)，四周為寬闊迴廊與專櫃掩體，
 * 東西兩側配置雙向電扶梯貫穿 1F↔2F↔3F↔4F，4F設有橫跨中庭的影城天橋。
 */
export function createMallMap(): MapDefinition {
  const boxes: MapBox[] = [];
  const ramps: MapRamp[] = [];

  const halfW = 28; // -28..28 (56m)
  const halfD = 26; // -26..26 (52m)
  const floorH = 4.5;

  // Ground floor (1F) solid slab y = -0.5..0
  boxes.push({ x: 0, y: -0.5, z: 0, w: 56, h: 0.5, d: 52, mat: 'marble' });

  // Outer perimeter walls up to 4F ceiling (18.5m)
  addPerimeterWalls(boxes, -halfW, halfW, -halfD, halfD, 0, 18.5, 'mall_wall', 1.2);
  // Glass skylight roof at y = 18.2
  boxes.push({
    x: 0,
    y: 18.2,
    z: 0,
    w: 58,
    h: 0.4,
    d: 54,
    mat: 'glass',
    transparent: true,
    opacity: 0.3,
    blocksVision: false,
  });

  // Upper floors: 2F (y=4.5), 3F (y=9.0), 4F (y=13.5)
  // Central atrium cutout: x in [-10, 10], z in [-9, 9]
  // Escalator wells on West (x in [-24, -19], z in [-7, 7]) and East (x in [19, 24], z in [-7, 7])
  for (let f = 1; f <= 3; f++) {
    const fy = f * floorH;
    const slabH = 0.35;

    // North walkway: z in [-26, -9]
    boxes.push({ x: 0, y: fy - slabH, z: -17.5, w: 56, h: slabH, d: 17, mat: 'marble' });
    // South walkway: z in [9, 26]
    boxes.push({ x: 0, y: fy - slabH, z: 17.5, w: 56, h: slabH, d: 17, mat: 'marble' });

    // West corridor inner strip: x in [-19, -10], z in [-9, 9]
    boxes.push({ x: -14.5, y: fy - slabH, z: 0, w: 9, h: slabH, d: 18, mat: 'marble' });
    // West outer edge past escalator: x in [-28, -24], z in [-9, 9]
    boxes.push({ x: -26, y: fy - slabH, z: 0, w: 4, h: slabH, d: 18, mat: 'marble' });

    // East corridor inner strip: x in [10, 19], z in [-9, 9]
    boxes.push({ x: 14.5, y: fy - slabH, z: 0, w: 9, h: slabH, d: 18, mat: 'marble' });
    // East outer edge: x in [24, 28], z in [-9, 9]
    boxes.push({ x: 26, y: fy - slabH, z: 0, w: 4, h: slabH, d: 18, mat: 'marble' });

    // Low glass guardrails around central atrium (height 1.05m so you can shoot over/crouch behind!)
    // North & South railings (with small gaps on 4F for cinema skybridge)
    if (f < 3) {
      boxes.push({ x: 0, y: fy, z: -9.15, w: 20, h: 1.05, d: 0.25, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
      boxes.push({ x: 0, y: fy, z: 9.15, w: 20, h: 1.05, d: 0.25, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
    } else {
      // 4F leaves center 5m opening for skybridge
      boxes.push({ x: -6.25, y: fy, z: -9.15, w: 7.5, h: 1.05, d: 0.25, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
      boxes.push({ x: 6.25, y: fy, z: -9.15, w: 7.5, h: 1.05, d: 0.25, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
      boxes.push({ x: -6.25, y: fy, z: 9.15, w: 7.5, h: 1.05, d: 0.25, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
      boxes.push({ x: 6.25, y: fy, z: 9.15, w: 7.5, h: 1.05, d: 0.25, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
    }
    boxes.push({ x: -10.15, y: fy, z: 0, w: 0.25, h: 1.05, d: 18, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
    boxes.push({ x: 10.15, y: fy, z: 0, w: 0.25, h: 1.05, d: 18, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });

    // Escalators connecting floor (f-1) to floor f
    // Alternate directions or consistent smooth climb on West & East wells
    const yLow = (f - 1) * floorH;
    const yHigh = f * floorH;
    // West escalator: x = -21.5, width 4.6, z from +8.5 to -8.5 (length 17m -> gentle slope!)
    ramps.push({
      x: -21.5,
      z: 0,
      w: 4.6,
      d: 17.5,
      yStart: yLow,
      yEnd: yHigh,
      dir: f % 2 === 1 ? 'N' : 'S',
      mat: 'escalator',
    });
    // East escalator: opposite direction for balanced symmetry!
    ramps.push({
      x: 21.5,
      z: 0,
      w: 4.6,
      d: 17.5,
      yStart: yLow,
      yEnd: yHigh,
      dir: f % 2 === 1 ? 'S' : 'N',
      mat: 'escalator',
    });
  }

  // 4F Cinema Skybridge spanning across the central atrium (z in [-9, 9], x in [-2.5, 2.5])
  boxes.push({ x: 0, y: 13.5 - 0.35, z: 0, w: 5.2, h: 0.35, d: 18.4, mat: 'metal' });
  boxes.push({ x: -2.5, y: 13.5, z: 0, w: 0.25, h: 1.0, d: 18, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
  boxes.push({ x: 2.5, y: 13.5, z: 0, w: 0.25, h: 1.0, d: 18, mat: 'glass', transparent: true, opacity: 0.45, blocksVision: false });
  // 4F Skybridge mid cover kiosk
  boxes.push({ x: 0, y: 13.5, z: 0, w: 1.6, h: 1.35, d: 2.2, mat: 'storefront' });

  // ===== 1F 大廳廣場掩體與專櫃 =====
  // Central atrium fountain / display island
  boxes.push({ x: 0, y: 0, z: 0, w: 4.4, h: 1.25, d: 4.4, mat: 'storefront' });
  boxes.push({ x: 0, y: 1.25, z: 0, w: 2.2, h: 1.1, d: 2.2, mat: 'marble' });
  // Four structural atrium pillars (spanning 1F to 4F!)
  for (const px of [-11, 11]) {
    for (const pz of [-10, 10]) {
      boxes.push({ x: px, y: 0, z: pz, w: 1.6, h: 18.2, d: 1.6, mat: 'mall_wall' });
    }
  }
  // 1F boutique islands & spawn cover
  boxes.push(
    { x: -15, y: 0, z: 16, w: 4.5, h: 2.2, d: 1.8, mat: 'storefront' },
    { x: 15, y: 0, z: 16, w: 4.5, h: 2.2, d: 1.8, mat: 'storefront' },
    { x: 0, y: 0, z: 17.5, w: 5.5, h: 1.4, d: 1.4, mat: 'storefront' },
    { x: -15, y: 0, z: -16, w: 4.5, h: 2.2, d: 1.8, mat: 'storefront' },
    { x: 15, y: 0, z: -16, w: 4.5, h: 2.2, d: 1.8, mat: 'storefront' },
    { x: 0, y: 0, z: -17.5, w: 5.5, h: 1.4, d: 1.4, mat: 'storefront' },
    // Mid corridor kiosks
    { x: -15, y: 0, z: 0, w: 2.4, h: 1.4, d: 4.0, mat: 'storefront' },
    { x: 15, y: 0, z: 0, w: 2.4, h: 1.4, d: 4.0, mat: 'storefront' },
    // Corner boutique partitions (cubbies for hiding/reloading)
    { x: -23, y: 0, z: 19, w: 3.5, h: 3.4, d: 1.0, mat: 'mall_wall' },
    { x: 23, y: 0, z: -19, w: 3.5, h: 3.4, d: 1.0, mat: 'mall_wall' }
  );

  // ===== 2F 精品迴廊 =====
  boxes.push(
    { x: -15, y: 4.5, z: -17, w: 5.0, h: 2.4, d: 2.0, mat: 'storefront' },
    { x: 15, y: 4.5, z: -17, w: 5.0, h: 2.4, d: 2.0, mat: 'storefront' },
    { x: 0, y: 4.5, z: -18, w: 4.0, h: 1.35, d: 2.2, mat: 'wood' },
    { x: -15, y: 4.5, z: 17, w: 5.0, h: 2.4, d: 2.0, mat: 'storefront' },
    { x: 15, y: 4.5, z: 17, w: 5.0, h: 2.4, d: 2.0, mat: 'storefront' },
    { x: 0, y: 4.5, z: 18, w: 4.0, h: 1.35, d: 2.2, mat: 'wood' },
    { x: -14.5, y: 4.5, z: -2, w: 2.2, h: 1.5, d: 3.4, mat: 'storefront' },
    { x: 14.5, y: 4.5, z: 2, w: 2.2, h: 1.5, d: 3.4, mat: 'storefront' }
  );

  // ===== 3F 美食街與書店 =====
  boxes.push(
    // Food court counters & tables
    { x: -16, y: 9.0, z: -18, w: 6.5, h: 1.35, d: 2.2, mat: 'wood' },
    { x: 16, y: 9.0, z: 18, w: 6.5, h: 1.35, d: 2.2, mat: 'wood' },
    { x: -4, y: 9.0, z: -16, w: 2.6, h: 1.15, d: 2.6, mat: 'wood' },
    { x: 4, y: 9.0, z: -16, w: 2.6, h: 1.15, d: 2.6, mat: 'wood' },
    { x: -4, y: 9.0, z: 16, w: 2.6, h: 1.15, d: 2.6, mat: 'wood' },
    { x: 4, y: 9.0, z: 16, w: 2.6, h: 1.15, d: 2.6, mat: 'wood' },
    // Bookstore shelves on sides
    { x: -14.5, y: 9.0, z: 0, w: 1.4, h: 2.3, d: 6.5, mat: 'wood' },
    { x: 14.5, y: 9.0, z: 0, w: 1.4, h: 2.3, d: 6.5, mat: 'wood' }
  );

  // ===== 4F 影城樓層 =====
  boxes.push(
    { x: -14, y: 13.5, z: -18, w: 5.5, h: 2.8, d: 2.5, mat: 'storefront' },
    { x: 14, y: 13.5, z: 18, w: 5.5, h: 2.8, d: 2.5, mat: 'storefront' },
    { x: 14, y: 13.5, z: -18, w: 4.0, h: 1.4, d: 2.5, mat: 'medical_red' },
    { x: -14, y: 13.5, z: 18, w: 4.0, h: 1.4, d: 2.5, mat: 'medical_red' }
  );

  // Waypoint graph spanning all 4 floors + escalators
  const waypoints: Waypoint[] = [
    // 1F (0..7)
    { id: 0, x: 0, y: 0, z: 22, links: [1, 2], tag: 'spawn_red' },
    { id: 1, x: -18, y: 0, z: 15, links: [0, 3, 4, 8] },
    { id: 2, x: 18, y: 0, z: 15, links: [0, 3, 5] },
    { id: 3, x: 0, y: 0, z: 6, links: [1, 2, 6], tag: 'cash' },
    { id: 4, x: -18, y: 0, z: -15, links: [1, 6, 7] },
    { id: 5, x: 18, y: 0, z: -15, links: [2, 6, 7, 11] },
    { id: 6, x: 0, y: 0, z: -6, links: [3, 4, 5], tag: 'mid' },
    { id: 7, x: 0, y: 0, z: -22, links: [4, 5], tag: 'spawn_blue' },
    // 2F (8..13)
    { id: 8, x: -21.5, y: 2.25, z: 0, links: [1, 9] }, // West esc 1->2 (N)
    { id: 9, x: -18, y: 4.5, z: -13, links: [8, 10, 12, 14] },
    { id: 10, x: 0, y: 4.5, z: -13, links: [9, 13], tag: 'cash' },
    { id: 11, x: 21.5, y: 2.25, z: 0, links: [5, 12] }, // East esc 1->2 (S)
    { id: 12, x: 18, y: 4.5, z: 13, links: [11, 13, 15] },
    { id: 13, x: 0, y: 4.5, z: 13, links: [10, 12, 9] },
    // 3F (14..18)
    { id: 14, x: -21.5, y: 6.75, z: 0, links: [9, 16] }, // West esc 2->3 (S)
    { id: 15, x: 21.5, y: 6.75, z: 0, links: [12, 17] }, // East esc 2->3 (N)
    { id: 16, x: -16, y: 9.0, z: 13, links: [14, 18, 19] },
    { id: 17, x: 16, y: 9.0, z: -13, links: [15, 18, 20] },
    { id: 18, x: 0, y: 9.0, z: -13, links: [16, 17], tag: 'cash' },
    // 4F (19..23)
    { id: 19, x: -21.5, y: 11.25, z: 0, links: [16, 21] }, // West esc 3->4 (N)
    { id: 20, x: 21.5, y: 11.25, z: 0, links: [17, 22] }, // East esc 3->4 (S)
    { id: 21, x: 0, y: 13.5, z: -13, links: [19, 23] },
    { id: 22, x: 0, y: 13.5, z: 13, links: [20, 23] },
    { id: 23, x: 0, y: 13.5, z: 0, links: [21, 22], tag: 'high' },
  ];

  return {
    id: 'mall',
    name: '4F 百貨公司',
    englishName: 'Grand Mall 4F',
    sizeLabel: '56×52m × 4層樓',
    description: '挑高中庭貫穿四層樓，四角雙向電扶梯與 4F 影城天橋提供極致立體攻防。',
    tacticalTip: '善用高樓層視野壓制中庭，電扶梯口適合霰彈槍與衝鋒槍架點。',
    accentColor: '#f59e0b',
    bounds: { minX: -halfW, maxX: halfW, minZ: -halfD, maxZ: halfD },
    skyColor: 0xcbe3ff,
    fogColor: 0xdbe7f4,
    fogNear: 38,
    fogFar: 95,
    sunColor: 0xfff6e5,
    sunIntensity: 1.05,
    ambientColor: 0xf8fafc,
    ambientIntensity: 0.95,
    indoor: true,
    boxes,
    ramps,
    bushes: [],
    spawns: {
      red: [
        { x: -6, y: 0.1, z: 22.5 },
        { x: -3, y: 0.1, z: 22.5 },
        { x: 0, y: 0.1, z: 22.5 },
        { x: 3, y: 0.1, z: 22.5 },
        { x: 6, y: 0.1, z: 22.5 },
      ],
      blue: [
        { x: -6, y: 0.1, z: -22.5 },
        { x: -3, y: 0.1, z: -22.5 },
        { x: 0, y: 0.1, z: -22.5 },
        { x: 3, y: 0.1, z: -22.5 },
        { x: 6, y: 0.1, z: -22.5 },
      ],
    },
    cashStashes: [
      { x: 0, y: 0, z: 4.5 },
      { x: 0, y: 0, z: -4.5 },
      { x: 0, y: 4.5, z: -12.5 },
      { x: 0, y: 9.0, z: 12.5 },
      { x: 0, y: 13.5, z: 2.8 },
    ],
    waypoints,
  };
}
