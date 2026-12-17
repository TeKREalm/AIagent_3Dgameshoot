import { MapChoice, MapDefinition, MapId } from '../types';
import { createDowntownMap } from './downtown';
import { createHospitalMap } from './hospital';
import { createJungleMap } from './jungle';
import { createMallMap } from './mall';
import { createOfficeMap } from './office';
import { createWarehouseMap } from './warehouse';

const MAP_FACTORIES: Record<MapId, () => MapDefinition> = {
  mall: createMallMap,
  hospital: createHospitalMap,
  jungle: createJungleMap,
  office: createOfficeMap,
  downtown: createDowntownMap,
  warehouse: createWarehouseMap,
};

export const ALL_MAP_IDS: MapId[] = [
  'mall',
  'hospital',
  'jungle',
  'office',
  'downtown',
  'warehouse',
];

export const MAP_METADATA: MapDefinition[] = ALL_MAP_IDS.map((id) => MAP_FACTORIES[id]());

export function getMapDefinition(id: MapId): MapDefinition {
  return MAP_FACTORIES[id]();
}

export function resolveMapChoice(choice: MapChoice, previousMapId?: MapId | null): MapId {
  if (choice !== 'random') return choice;
  const pool = previousMapId
    ? ALL_MAP_IDS.filter((id) => id !== previousMapId)
    : ALL_MAP_IDS;
  return pool[Math.floor(Math.random() * pool.length)];
}
