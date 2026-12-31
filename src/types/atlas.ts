export type Language = 'it' | 'en';

export type CurrencyCode = 'EUR' | 'USD' | 'GBP';

export type TravelTier = 'budget' | 'comfort' | 'luxury';

export type GlobeColorMode = 'match' | 'heatmap' | 'zones';

export type ContinentId =
  | 'europe'
  | 'asia'
  | 'americas'
  | 'africa-middle-east'
  | 'oceania';

export type ZoneId =
  | 'western-europe'
  | 'eastern-med-europe'
  | 'east-asia'
  | 'southeast-asia'
  | 'north-america'
  | 'latin-america'
  | 'middle-east-africa'
  | 'oceania';

export type VibeTag =
  | 'culture'
  | 'food'
  | 'nature'
  | 'beach'
  | 'history'
  | 'nightlife'
  | 'adventure'
  | 'architecture';

export interface LocalizedText {
  it: string;
  en: string;
}

export interface CostBreakdown {
  accommodation: number;
  food: number;
  transport: number;
  activities: number;
  extras: number;
}

export interface MustVisitItem {
  name: LocalizedText;
  description: LocalizedText;
  durationHours: number;
  estimatedCostEur: number;
  category: LocalizedText;
}

export interface FoodItem {
  dish: LocalizedText;
  description: LocalizedText;
  avgPriceEur: number;
  whereToTry: LocalizedText;
}

export interface CultureInfo {
  summary: LocalizedText;
  customs: LocalizedText[];
  phrase: {
    local: string;
    pronunciation?: string;
    meaning: LocalizedText;
  };
  localCurrency: string;
}

export interface ExtraIdeas {
  hiddenGems: LocalizedText[];
  dayTrips: LocalizedText[];
  savingTips: LocalizedText[];
  idealPaceNote: LocalizedText;
}

export interface DataSourceRef {
  name: string;
  url: string;
  type: 'budget' | 'cost-of-living' | 'official';
  note?: LocalizedText;
}

export interface City {
  id: string;
  name: LocalizedText;
  country: LocalizedText;
  /** ISO-3166-1 alpha-3 code used to match 3D globe country polygons */
  countryIsoA3: string;
  continent: ContinentId;
  zoneId: ZoneId;
  isCapital: boolean;
  /**
   * Controls globe clutter management when zoomed out:
   * - 'major': primary global hub visible from global view
   * - 'secondary': regional city/gem revealed on zoom-in, narrow filter, or search
   */
  prominence?: 'major' | 'secondary';
  coordinates: {
    lat: number;
    lng: number;
  };
  /** Ideal recommended number of days to comfortably visit all main sights */
  idealDays: number;
  minDays: number;
  maxDays: number;
  /** Months (1-12) that are ideal to visit */
  bestMonths: number[];
  bestSeasonNote: LocalizedText;
  vibes: VibeTag[];
  tagline: LocalizedText;
  overview: LocalizedText;
  accentColor: string;
  /** Daily estimated costs in EUR for each travel tier */
  dailyCostsEur: Record<TravelTier, CostBreakdown>;
  mustVisit: MustVisitItem[];
  foodGuide: FoodItem[];
  culture: CultureInfo;
  ideas: ExtraIdeas;
  /** External benchmark sources backing this city's cost figures */
  sources?: DataSourceRef[];
  /** Benchmark reference period (e.g. '2026') */
  dataUpdated?: string;
  isCustom?: boolean;
}

export interface ZoneMeta {
  id: ZoneId;
  continent: ContinentId;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  color: string;
  camera: {
    lat: number;
    lng: number;
    altitude: number;
  };
  /** ISO-A3 country codes belonging to this zone for region highlighting */
  countryIsoCodes: string[];
}

export interface FilterState {
  searchQuery: string;
  zoneId: ZoneId | 'all';
  typeFilter: 'all' | 'capital' | 'iconic';
  maxTripBudgetEur: number;
  durationPreset: 'all' | 'short' | 'medium' | 'long';
  vibes: VibeTag[];
  onlyMatchingOnGlobe: boolean;
}

export interface TripStop {
  cityId: string;
  days: number;
}
