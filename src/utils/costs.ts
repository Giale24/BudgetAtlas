import { CURRENCY_RATES } from '../i18n/translations';
import type {
  City,
  CostBreakdown,
  CurrencyCode,
  FilterState,
  Language,
  TravelTier,
  ZoneId,
} from '../types/atlas';

export function sumDailyBreakdown(breakdown: CostBreakdown): number {
  return (
    breakdown.accommodation +
    breakdown.food +
    breakdown.transport +
    breakdown.activities +
    breakdown.extras
  );
}

export function getCityDailyCostEur(city: City, tier: TravelTier): number {
  return sumDailyBreakdown(city.dailyCostsEur[tier]);
}

export function getCityTripCostEur(city: City, tier: TravelTier, days?: number): number {
  const effectiveDays = days ?? city.idealDays;
  return Math.round(getCityDailyCostEur(city, tier) * effectiveDays);
}

export function getScaledBreakdownEur(
  city: City,
  tier: TravelTier,
  days: number
): CostBreakdown {
  const daily = city.dailyCostsEur[tier];
  return {
    accommodation: Math.round(daily.accommodation * days),
    food: Math.round(daily.food * days),
    transport: Math.round(daily.transport * days),
    activities: Math.round(daily.activities * days),
    extras: Math.round(daily.extras * days),
  };
}

/**
 * Largest-remainder rounding so the 5 category percentages ALWAYS sum cleanly to 100%.
 */
export function computeExactPercentages(
  breakdown: CostBreakdown
): Record<keyof CostBreakdown, number> {
  const keys: Array<keyof CostBreakdown> = [
    'accommodation',
    'food',
    'transport',
    'activities',
    'extras',
  ];
  const total = sumDailyBreakdown(breakdown);
  if (total <= 0) {
    return { accommodation: 0, food: 0, transport: 0, activities: 0, extras: 0 };
  }

  const exact = keys.map((key) => {
    const raw = (breakdown[key] / total) * 100;
    const floor = Math.floor(raw);
    return { key, floor, remainder: raw - floor };
  });

  let remaining = 100 - exact.reduce((sum, item) => sum + item.floor, 0);
  const byRemainder = [...exact].sort((a, b) => b.remainder - a.remainder);
  for (let i = 0; i < remaining; i++) {
    byRemainder[i % byRemainder.length].floor += 1;
  }

  return exact.reduce(
    (acc, item) => {
      acc[item.key] = item.floor;
      return acc;
    },
    {} as Record<keyof CostBreakdown, number>
  );
}

export function convertFromEur(amountEur: number, currency: CurrencyCode): number {
  return Math.round(amountEur * CURRENCY_RATES[currency].rateFromEur);
}

export function formatMoney(
  amountEur: number,
  currency: CurrencyCode,
  lang: Language = 'it'
): string {
  const converted = convertFromEur(amountEur, currency);
  const symbol = CURRENCY_RATES[currency].symbol;
  // Always group thousands (it-IT drops the separator on 4-digit numbers by default)
  const separator = lang === 'it' ? '.' : ',';
  const sign = converted < 0 ? '-' : '';
  const grouped = String(Math.abs(converted)).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return `${sign}${symbol}${grouped}`;
}

/** Budget slider expressed in the active display currency with round steps. */
export interface BudgetSliderConfig {
  min: number;
  max: number;
  step: number;
  ticks: [number, number];
}

export const BUDGET_UNLIMITED_EUR = 5000;

const BUDGET_SLIDER_BY_CURRENCY: Record<CurrencyCode, BudgetSliderConfig> = {
  EUR: { min: 200, max: 5000, step: 50, ticks: [1800, 3400] },
  USD: { min: 200, max: 5500, step: 50, ticks: [2000, 3700] },
  GBP: { min: 150, max: 4250, step: 50, ticks: [1500, 2900] },
};

export function getBudgetSliderConfig(currency: CurrencyCode): BudgetSliderConfig {
  return BUDGET_SLIDER_BY_CURRENCY[currency];
}

/** Converts a stored EUR cap into the slider's display-currency value. */
export function budgetEurToSlider(eur: number, currency: CurrencyCode): number {
  const cfg = getBudgetSliderConfig(currency);
  if (eur >= BUDGET_UNLIMITED_EUR) return cfg.max;
  const raw = eur * CURRENCY_RATES[currency].rateFromEur;
  const stepped = Math.round(raw / cfg.step) * cfg.step;
  return Math.max(cfg.min, Math.min(cfg.max - cfg.step, stepped));
}

/** Strips diacritics and lowercases text for accent-insensitive search (e.g. `citta` -> `Città`). */
export function normalizeQuery(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/** Converts a display-currency slider value back to the EUR cap used by filters. */
export function sliderToBudgetEur(value: number, currency: CurrencyCode): number {
  const cfg = getBudgetSliderConfig(currency);
  if (value >= cfg.max) return BUDGET_UNLIMITED_EUR;
  return value / CURRENCY_RATES[currency].rateFromEur;
}

/** Snaps a stored EUR cap onto the active currency's exact round slider step so display & filter never drift. */
export function snapBudgetEurToCurrency(eur: number, currency: CurrencyCode): number {
  if (eur >= BUDGET_UNLIMITED_EUR) return BUDGET_UNLIMITED_EUR;
  return sliderToBudgetEur(budgetEurToSlider(eur, currency), currency);
}

/** Formats an amount that is already expressed in the display currency. */
export function formatDisplayAmount(amount: number, currency: CurrencyCode, lang: Language): string {
  return formatMoney(amount / CURRENCY_RATES[currency].rateFromEur, currency, lang);
}

export function matchesFilters(
  city: City,
  filters: FilterState,
  tier: TravelTier
): boolean {
  if (filters.zoneId !== 'all' && city.zoneId !== filters.zoneId) {
    return false;
  }

  if (filters.typeFilter === 'capital' && !city.isCapital) {
    return false;
  }
  if (filters.typeFilter === 'iconic' && city.isCapital) {
    return false;
  }

  const idealTripCost = getCityTripCostEur(city, tier, city.idealDays);
  if (filters.maxTripBudgetEur < BUDGET_UNLIMITED_EUR && idealTripCost > filters.maxTripBudgetEur + 0.5) {
    return false;
  }

  if (filters.durationPreset === 'short' && city.idealDays > 3) {
    return false;
  }
  if (filters.durationPreset === 'medium' && (city.idealDays < 4 || city.idealDays > 5)) {
    return false;
  }
  if (filters.durationPreset === 'long' && city.idealDays < 6) {
    return false;
  }

  // OR matching for vibes: selecting Beach + Food surfaces destinations with either vibe
  if (filters.vibes.length > 0) {
    const hasAnySelectedVibe = filters.vibes.some((v) => city.vibes.includes(v));
    if (!hasAnySelectedVibe) return false;
  }

  return true;
}

export function hasActiveFilters(filters: FilterState): boolean {
  return (
    filters.zoneId !== 'all' ||
    filters.typeFilter !== 'all' ||
    filters.maxTripBudgetEur < BUDGET_UNLIMITED_EUR ||
    filters.durationPreset !== 'all' ||
    filters.vibes.length > 0
  );
}

/**
 * Maps a city/country ideal trip cost (EUR) to a crisp heatmap color
 * from emerald (affordable) -> amber (moderate) -> coral/rose (premium).
 */
export function getCostHeatmapColor(
  tripCostEur: number,
  tier: TravelTier,
  alpha = 0.72
): string {
  const ranges: Record<TravelTier, { low: number; high: number }> = {
    budget: { low: 140, high: 680 },
    comfort: { low: 380, high: 1750 },
    luxury: { low: 950, high: 4200 },
  };
  const { low, high } = ranges[tier];
  const t = Math.max(0, Math.min(1, (tripCostEur - low) / (high - low)));

  let r: number;
  let g: number;
  let b: number;
  if (t < 0.5) {
    const k = t * 2;
    r = Math.round(16 + (245 - 16) * k);
    g = Math.round(185 + (158 - 185) * k);
    b = Math.round(129 + (11 - 129) * k);
  } else {
    const k = (t - 0.5) * 2;
    r = Math.round(245 + (244 - 245) * k);
    g = Math.round(158 + (63 - 158) * k);
    b = Math.round(11 + (94 - 11) * k);
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export interface ZoneStats {
  zoneId: ZoneId;
  cityCount: number;
  avgDailyEur: number;
  avgIdealTripEur: number;
  avgIdealDays: number;
  cheapestCity: City;
  priciestCity: City;
  avgBreakdownEur: CostBreakdown;
}

export function computeZoneStats(cities: City[], tier: TravelTier): ZoneStats[] {
  const grouped = new Map<ZoneId, City[]>();
  for (const city of cities) {
    const list = grouped.get(city.zoneId) ?? [];
    list.push(city);
    grouped.set(city.zoneId, list);
  }

  const stats: ZoneStats[] = [];
  for (const [zoneId, list] of grouped.entries()) {
    if (list.length === 0) continue;
    let totalDaily = 0;
    let totalTrip = 0;
    let totalDays = 0;
    const accBreakdown: CostBreakdown = {
      accommodation: 0,
      food: 0,
      transport: 0,
      activities: 0,
      extras: 0,
    };

    let cheapest = list[0];
    let priciest = list[0];
    let minTrip = Infinity;
    let maxTrip = -Infinity;

    for (const city of list) {
      const daily = getCityDailyCostEur(city, tier);
      const trip = getCityTripCostEur(city, tier, city.idealDays);
      totalDaily += daily;
      totalTrip += trip;
      totalDays += city.idealDays;

      const b = city.dailyCostsEur[tier];
      accBreakdown.accommodation += b.accommodation;
      accBreakdown.food += b.food;
      accBreakdown.transport += b.transport;
      accBreakdown.activities += b.activities;
      accBreakdown.extras += b.extras;

      if (trip < minTrip) {
        minTrip = trip;
        cheapest = city;
      }
      if (trip > maxTrip) {
        maxTrip = trip;
        priciest = city;
      }
    }

    const n = list.length;
    stats.push({
      zoneId,
      cityCount: n,
      avgDailyEur: Math.round(totalDaily / n),
      avgIdealTripEur: Math.round(totalTrip / n),
      avgIdealDays: Number((totalDays / n).toFixed(1)),
      cheapestCity: cheapest,
      priciestCity: priciest,
      avgBreakdownEur: {
        accommodation: Math.round(accBreakdown.accommodation / n),
        food: Math.round(accBreakdown.food / n),
        transport: Math.round(accBreakdown.transport / n),
        activities: Math.round(accBreakdown.activities / n),
        extras: Math.round(accBreakdown.extras / n),
      },
    });
  }

  return stats.sort((a, b) => a.avgIdealTripEur - b.avgIdealTripEur);
}
