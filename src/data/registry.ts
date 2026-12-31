import type { City, ContinentId, TravelTier, VibeTag, ZoneId } from '../types/atlas';
import { AFRICA_MIDDLE_EAST_CITIES } from './regions/africaMiddleEast';
import { AMERICAS_CITIES } from './regions/americas';
import { ASIA_CITIES } from './regions/asia';
import { EUROPE_CITIES } from './regions/europe';
import { OCEANIA_CITIES } from './regions/oceania';

const CUSTOM_CITIES_STORAGE_KEY = 'budget-atlas:custom-cities:v1';

export const BUILT_IN_CITIES: City[] = [
  ...EUROPE_CITIES,
  ...ASIA_CITIES,
  ...AMERICAS_CITIES,
  ...AFRICA_MIDDLE_EAST_CITIES,
  ...OCEANIA_CITIES,
];

const VALID_ZONES = new Set<ZoneId>([
  'western-europe',
  'eastern-med-europe',
  'east-asia',
  'southeast-asia',
  'north-america',
  'latin-america',
  'middle-east-africa',
  'oceania',
]);

const VALID_CONTINENTS = new Set<ContinentId>([
  'europe',
  'asia',
  'americas',
  'africa-middle-east',
  'oceania',
]);

export function validateCity(candidate: unknown): candidate is City {
  if (!candidate || typeof candidate !== 'object') return false;
  const c = candidate as Record<string, unknown>;
  if (typeof c.id !== 'string' || !c.id.trim()) return false;
  if (!c.name || typeof (c.name as Record<string, unknown>).it !== 'string') return false;
  if (!c.country || typeof (c.country as Record<string, unknown>).it !== 'string') return false;
  if (typeof c.countryIsoA3 !== 'string' || c.countryIsoA3.length !== 3) return false;
  if (!VALID_ZONES.has(c.zoneId as ZoneId)) return false;
  if (!VALID_CONTINENTS.has(c.continent as ContinentId)) return false;

  const coords = c.coordinates as Record<string, unknown> | undefined;
  if (!coords || typeof coords.lat !== 'number' || typeof coords.lng !== 'number') return false;
  if (coords.lat < -90 || coords.lat > 90 || coords.lng < -180 || coords.lng > 180) return false;
  if (typeof c.idealDays !== 'number' || c.idealDays < 1) return false;

  const costs = c.dailyCostsEur as Record<TravelTier, Record<string, unknown>> | undefined;
  if (!costs) return false;
  for (const tier of ['budget', 'comfort', 'luxury'] as const) {
    const b = costs[tier];
    if (!b) return false;
    for (const k of ['accommodation', 'food', 'transport', 'activities', 'extras']) {
      if (typeof b[k] !== 'number' || Number.isNaN(b[k])) return false;
    }
  }
  return true;
}

export function loadCustomCities(): City[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_CITIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(validateCity).map((c) => ({ ...c, isCustom: true }));
  } catch {
    return [];
  }
}

export function saveCustomCities(cities: City[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CUSTOM_CITIES_STORAGE_KEY, JSON.stringify(cities));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

export function slugifyCityId(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function zoneToContinent(zoneId: ZoneId): ContinentId {
  switch (zoneId) {
    case 'western-europe':
    case 'eastern-med-europe':
      return 'europe';
    case 'east-asia':
    case 'southeast-asia':
      return 'asia';
    case 'north-america':
    case 'latin-america':
      return 'americas';
    case 'middle-east-africa':
      return 'africa-middle-east';
    case 'oceania':
      return 'oceania';
  }
}

export function buildCityTypeScriptSnippet(city: City): string {
  const { isCustom: _ignored, ...cleanCity } = city;
  return `// Add to src/data/regions/${cleanCity.continent === 'africa-middle-east' ? 'africaMiddleEast' : cleanCity.continent}.ts\n${JSON.stringify(cleanCity, null, 2)} as const`;
}

export const ALL_VIBES: VibeTag[] = [
  'culture',
  'food',
  'history',
  'architecture',
  'nature',
  'beach',
  'nightlife',
  'adventure',
];
