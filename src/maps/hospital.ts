import { MapBox, MapDefinition, MapRamp, Waypoint } from '../types';
import { addPerimeterWalls } from './MapBuilder';

/**
 * 2. 醫院 (Mercy Hospital)
 * 尺寸：84m × 74m，雙層結構（1F 急診大廳/門診主長廊/雙門病房/手術室/藥局/中庭，2F 護理站空中走道）
 */
export function createHospitalMap(): MapDefinition {
  const boxes: MapBox[] = [];
  const ramps: MapRamp[] = [];

  const halfW = 42; // 84m
  const halfD = 37; // 74m

  // 1F floor
  boxes.push({ x: 0, y: -0.5, z: 0, w: 84, h: 0.5, d: 74, mat: 'hospital_floor' });
  addPerimeterWalls(boxes, -halfW, halfW, -halfD, halfD, 0, 9.5, 'hospital_wall', 1.2);

  // ===== 中央門診主長廊（x in [-8, 8]）與兩側分隔牆 =====
  // West corridor wall (x = -8.5) with wide openings at z = -22, 0, +22
  boxes.push(
    { x: -8.5, y: 0, z: -11, w: 0.8, h: 4.4, d: 14, mat: 'hospital_wall' },
    { x: -8.5, y: 0, z: 11, w: 0.8, h: 4.4, d: 14, mat: 'hospital_wall' },
    // East corridor wall (x = 8.5) with openings
    { x: 8.5, y: 0, z: -11, w: 0.8, h: 4.4, d: 14, mat: 'hospital_wall' },
    { x: 8.5, y: 0, z: 11, w: 0.8, h: 4.4, d: 14, mat: 'hospital_wall' }
  );

  // Central corridor cover: registration desks, gurneys & pillars
  boxes.push(
    { x: 0, y: 0, z: 0, w: 4.2, h: 1.3, d: 4.2, mat: 'hospital_wall' }, // Central triage desk
    { x: -3.8, y: 0, z: 12, w: 2.2, h: 1.15, d: 1.2, mat: 'medical_red' },
    { x: 3.8, y: 0, z: -12, w: 2.2, h: 1.15, d: 1.2, mat: 'medical_red' },
    { x: 0, y: 0, z: 23, w: 5.5, h: 1.35, d: 1.6, mat: 'hospital_wall' }, // ER reception desk (Red cover)
    { x: 0, y: 0, z: -23, w: 5.5, h: 1.35, d: 1.6, mat: 'hospital_wall' } // North inpatient reception (Blue cover)
  );

  // ===== 左路（西側 x in [-42, -9]）：雙門病房區（可穿行、躲避換彈、繞背）=====
  // Ward dividing walls with doors
  boxes.push(
    { x: -25, y: 0, z: -18, w: 18, h: 4.4, d: 0.7, mat: 'hospital_wall' },
    { x: -25, y: 0, z: 0, w: 16, h: 4.4, d: 0.7, mat: 'hospital_wall' },
    { x: -25, y: 0, z: 18, w: 18, h: 4.4, d: 0.7, mat: 'hospital_wall' },
    // Vertical ward room partitions with walkthrough gaps
    { x: -25, y: 0, z: -9, w: 0.7, h: 4.4, d: 11, mat: 'hospital_wall' },
    { x: -25, y: 0, z: 9, w: 0.7, h: 4.4, d: 11, mat: 'hospital_wall' },
    // Hospital beds & privacy dividers inside wards
    { x: -17, y: 0, z: -10, w: 2.6, h: 1.0, d: 1.3, mat: 'metal' },
    { x: -33, y: 0, z: -9, w: 2.6, h: 1.0, d: 1.3, mat: 'metal' },
    { x: -17, y: 0, z: 10, w: 2.6, h: 1.0, d: 1.3, mat: 'metal' },
    { x: -33, y: 0, z: 9, w: 2.6, h: 1.0, d: 1.3, mat: 'metal' },
    { x: -35, y: 0, z: 25, w: 4.2, h: 1.8, d: 2.2, mat: 'medical_red' }, // Ambulance bay prop
    { x: -35, y: 0, z: -25, w: 4.2, h: 1.8, d: 2.2, mat: 'medical_red' }
  );

  // ===== 右路（東側 x in [9, 42]）：手術室、藥局貨架與中庭花圃 =====
  // Central courtyard garden (grass + planters)
  boxes.push(
    { x: 25, y: 0.02, z: 0, w: 16, h: 0.1, d: 16, mat: 'grass', collidable: false },
    { x: 25, y: 0, z: 0, w: 4.5, h: 1.15, d: 4.5, mat: 'rock' },
    { x: 20, y: 0, z: -5, w: 1.6, h: 1.3, d: 1.6, mat: 'rock' },
    { x: 30, y: 0, z: 5, w: 1.6, h: 1.3, d: 1.6, mat: 'rock' },
    // Pharmacy shelves (South-East)
    { x: 18, y: 0, z: 16, w: 1.2, h: 2.2, d: 7.5, mat: 'office_wall' },
    { x: 26, y: 0, z: 16, w: 1.2, h: 2.2, d: 7.5, mat: 'office_wall' },
    { x: 34, y: 0, z: 16, w: 1.2, h: 2.2, d: 7.5, mat: 'office_wall' },
    // Operating rooms (North-East) with glass viewing window
    { x: 25, y: 0, z: -18, w: 20, h: 4.4, d: 0.7, mat: 'hospital_wall' },
    { x: 16, y: 0, z: -13, w: 0.4, h: 3.8, d: 7.5, mat: 'glass', transparent: true, opacity: 0.38, blocksVision: false },
    { x: 25, y: 0, z: -13, w: 3.4, h: 1.15, d: 1.8, mat: 'metal' }, // Operating table
    { x: 34, y: 0, z: -13, w: 2.2, h: 2.0, d: 2.2, mat: 'metal' }
  );

  // ===== 2F 護理站空中走道 (y = 4.4m) =====
  // Spans East-West across main corridor + North-South balconies on West/East edges
  boxes.push(
    // Central 2F bridge crossing main corridor (z in [-5, 5], x in [-16, 16])
    { x: 0, y: 4.1, z: 0, w: 32, h: 0.35, d: 9.0, mat: 'hospital_floor' },
    // North & South railings on 2F bridge
    { x: 0, y: 4.45, z: -4.4, w: 17, h: 1.0, d: 0.25, mat: 'glass', transparent: true, opacity: 0.42, blocksVision: false },
    { x: 0, y: 4.45, z: 4.4, w: 17, h: 1.0, d: 0.25, mat: 'glass', transparent: true, opacity: 0.42, blocksVision: false },
    // 2F nursing station cover desk
    { x: 0, y: 4.45, z: 0, w: 3.5, h: 1.2, d: 2.0, mat: 'hospital_wall' },
    // 2F West landing (x in [-16, -9], z in [-10, 10])
    { x: -12.5, y: 4.1, z: 0, w: 7, h: 0.35, d: 14, mat: 'hospital_floor' },
    // 2F East landing (x in [9, 16], z in [-10, 10])
    { x: 12.5, y: 4.1, z: 0, w: 7, h: 0.35, d: 14, mat: 'hospital_floor' }
  );

  // Dual wide staircases leading up to 2F nursing skybridge
  ramps.push(
    // West stairs going UP towards North (from z=+19 to z=+7)
    { x: -12.5, z: 13, w: 4.2, d: 12.2, yStart: 0, yEnd: 4.45, dir: 'N', mat: 'concrete' },
    // East stairs going UP towards South (from z=-19 to z=-7)
    { x: 12.5, z: -13, w: 4.2, d: 12.2, yStart: 0, yEnd: 4.45, dir: 'S', mat: 'concrete' }
  );

  // Spawn cover walls
  boxes.push(
    { x: -14, y: 0, z: 30, w: 6, h: 2.6, d: 1.0, mat: 'hospital_wall' },
    { x: 14, y: 0, z: 30, w: 6, h: 2.6, d: 1.0, mat: 'hospital_wall' },
    { x: -14, y: 0, z: -30, w: 6, h: 2.6, d: 1.0, mat: 'hospital_wall' },
    { x: 14, y: 0, z: -30, w: 6, h: 2.6, d: 1.0, mat: 'hospital_wall' }
  );

  const waypoints: Waypoint[] = [
    { id: 0, x: 0, y: 0, z: 32, links: [1, 2, 3], tag: 'spawn_red' },
    { id: 1, x: -20, y: 0, z: 25, links: [0, 4, 10] },
    { id: 2, x: 0, y: 0, z: 16, links: [0, 5, 10] },
    { id: 3, x: 22, y: 0, z: 25, links: [0, 6] },
    { id: 4, x: -32, y: 0, z: 6, links: [1, 7] },
    { id: 5, x: 0, y: 0, z: 5, links: [2, 8], tag: 'mid' },
    { id: 6, x: 25, y: 0, z: 8, links: [3, 9, 5], tag: 'cash' },
    { id: 7, x: -32, y: 0, z: -10, links: [4, 13] },
    { id: 8, x: 0, y: 0, z: -16, links: [5, 11, 14] },
    { id: 9, x: 25, y: 0, z: -8, links: [6, 15, 11] },
    // 2F stairs & skybridge
    { id: 10, x: -12.5, y: 2.2, z: 13, links: [1, 2, 12] },
    { id: 11, x: 12.5, y: 2.2, z: -13, links: [8, 9, 12] },
    { id: 12, x: 0, y: 4.45, z: 0, links: [10, 11], tag: 'high' },
    // North Blue side
    { id: 13, x: -20, y: 0, z: -25, links: [7, 14] },
    { id: 14, x: 0, y: 0, z: -32, links: [8, 13, 15], tag: 'spawn_blue' },
    { id: 15, x: 22, y: 0, z: -25, links: [9, 14] },
  ];

  return {
    id: 'hospital',
    name: '醫院',
    englishName: 'Mercy Hospital',
    sizeLabel: '84×74m · 2層',
    description: '長距離門診主廊結合可穿行雙門病房、手術室、中庭花圃與 2F 空中護理走道。',
    tacticalTip: '中路長廊適合狙擊架槍，進攻時可丟煙霧彈或從病房區雙門繞背。',
    accentColor: '#14b8a6',
    bounds: { minX: -halfW, maxX: halfW, minZ: -halfD, maxZ: halfD },
    skyColor: 0xcfe8f0,
    fogColor: 0xdcecf0,
    fogNear: 45,
    fogFar: 115,
    sunColor: 0xffffff,
    sunIntensity: 1.0,
    ambientColor: 0xe6f7f5,
    ambientIntensity: 0.92,
    indoor: false,
    boxes,
    ramps,
    bushes: [
      { x: 21, y: 0, z: 4, radius: 1.4, height: 1.3, color: 0x3b7a44 },
      { x: 29, y: 0, z: -4, radius: 1.4, height: 1.3, color: 0x3b7a44 },
    ],
    spawns: {
      red: [
        { x: -6, y: 0.1, z: 33 },
        { x: -3, y: 0.1, z: 33 },
        { x: 0, y: 0.1, z: 33 },
        { x: 3, y: 0.1, z: 33 },
        { x: 6, y: 0.1, z: 33 },
      ],
      blue: [
        { x: -6, y: 0.1, z: -33 },
        { x: -3, y: 0.1, z: -33 },
        { x: 0, y: 0.1, z: -33 },
        { x: 3, y: 0.1, z: -33 },
        { x: 6, y: 0.1, z: -33 },
      ],
    },
    cashStashes: [
      { x: 0, y: 0, z: 3.5 },
      { x: 0, y: 4.45, z: 2.2 },
      { x: -20, y: 0, z: 0 },
      { x: 25, y: 0, z: 4.5 },
      { x: 25, y: 0, z: -13 },
    ],
    waypoints,
  };
}
