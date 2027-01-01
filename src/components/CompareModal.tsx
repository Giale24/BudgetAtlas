import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Clock,
  Globe2,
  Link2,
  MapPin,
  Minus,
  Plus,
  Scale,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import { CURRENCY_RATES, TIER_LABELS, UI_COPY } from '../i18n/translations';
import { ZONES, ZONE_MAP } from '../data/zones';
import type {
  City,
  CostBreakdown,
  CurrencyCode,
  Language,
  TravelTier,
  ZoneId,
  ZoneMeta,
} from '../types/atlas';
import {
  computeZoneStats,
  formatMoney,
  getCityDailyCostEur,
  getCityTripCostEur,
  normalizeQuery,
} from '../utils/costs';
import { CityPhoto } from './CityPhoto';
import { TierSwitcher } from './TierSwitcher';

type CompareTab = 'zones' | 'cities';
type DurationMode = 'ideal' | 'same';

interface CompareModalProps {
  open: boolean;
  initialTab?: CompareTab;
  cities: City[];
  compareCityIds: string[];
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  onClose: () => void;
  onTierChange: (tier: TravelTier) => void;
  onLangChange?: (lang: Language) => void;
  onCurrencyChange?: (currency: CurrencyCode) => void;
  onCopyCompareLink?: () => void;
  onSetCompareCities: (cityIds: string[]) => void;
  onAddCompareCity: (cityId: string) => void;
  onRemoveCompareCity: (cityId: string) => void;
  onSelectCity: (city: City) => void;
  onExploreZone: (zone: ZoneMeta) => void;
}

const COST_KEYS: Array<{ key: keyof CostBreakdown; color: string }> = [
  { key: 'accommodation', color: '#38bdf8' },
  { key: 'food', color: '#34d399' },
  { key: 'transport', color: '#fbbf24' },
  { key: 'activities', color: '#a78bfa' },
  { key: 'extras', color: '#fb7185' },
];

const QUICK_PRESETS: Array<{ ids: [string, string]; label: { it: string; en: string } }> = [
  { ids: ['rome', 'tokyo'], label: { it: 'Roma vs Tokyo', en: 'Rome vs Tokyo' } },
  { ids: ['bangkok', 'lisbon'], label: { it: 'Bangkok vs Lisbona', en: 'Bangkok vs Lisbon' } },
  { ids: ['new-york', 'london'], label: { it: 'New York vs Londra', en: 'New York vs London' } },
];

const PARTNER_SUGGESTIONS = ['tokyo', 'rome', 'lisbon', 'bangkok', 'new-york', 'paris'];

export function CompareModal({
  open,
  initialTab = 'zones',
  cities,
  compareCityIds,
  tier,
  currency,
  lang,
  onClose,
  onTierChange,
  onLangChange,
  onCurrencyChange,
  onCopyCompareLink,
  onSetCompareCities,
  onAddCompareCity,
  onRemoveCompareCity,
  onSelectCity,
  onExploreZone,
}: CompareModalProps) {
  const t = UI_COPY[lang];
  const [tab, setTab] = useState<CompareTab>(initialTab);
  const [durationMode, setDurationMode] = useState<DurationMode>('ideal');
  const [sameDays, setSameDays] = useState<number>(5);
  const [selectedZonePair, setSelectedZonePair] = useState<[ZoneId, ZoneId]>([
    'southeast-asia',
    'western-europe',
  ]);
  const [citySearch, setCitySearch] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerIdx, setPickerIdx] = useState(-1);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useDialog<HTMLDivElement>({
    open,
    onClose,
    trapFocus: true,
    initialFocusSelector: '#compare-modal-title',
  });

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setCitySearch('');
      setPickerOpen(false);
      setPickerIdx(-1);
    }
  }, [open, initialTab]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const zoneStats = useMemo(() => computeZoneStats(cities, tier), [cities, tier]);

  const maxZoneTripEur = useMemo(
    () => Math.max(...zoneStats.map((z) => z.avgIdealTripEur), 1),
    [zoneStats]
  );

  const comparedCities = useMemo(() => {
    const byId = new Map(cities.map((c) => [c.id, c]));
    return compareCityIds
      .map((id) => byId.get(id))
      .filter((c): c is City => Boolean(c));
  }, [cities, compareCityIds]);

  // Single unified scale across ALL 5 categories & ALL compared cities so proportions stay truthful
  // (e.g. €11 transit can NEVER look longer than €74 lodging), plus per-category max for savings deltas
  const { maxOverallCategoryDaily, maxCategoryDaily } = useMemo(() => {
    let overallMax = 1;
    const perCat: Record<keyof CostBreakdown, number> = {
      accommodation: 0,
      food: 0,
      transport: 0,
      activities: 0,
      extras: 0,
    };
    for (const c of comparedCities) {
      const b = c.dailyCostsEur[tier];
      for (const { key } of COST_KEYS) {
        if (b[key] > overallMax) overallMax = b[key];
        if (b[key] > perCat[key]) perCat[key] = b[key];
      }
    }
    return { maxOverallCategoryDaily: overallMax, maxCategoryDaily: perCat };
  }, [comparedCities, tier]);

  const filteredAvailableCities = useMemo(() => {
    const q = normalizeQuery(citySearch);
    return cities
      .filter((c) => !compareCityIds.includes(c.id))
      .filter((c) => {
        if (!q) return true;
        const z = ZONE_MAP[c.zoneId];
        return (
          normalizeQuery(c.name.it).includes(q) ||
          normalizeQuery(c.name.en).includes(q) ||
          normalizeQuery(c.country.it).includes(q) ||
          normalizeQuery(c.country.en).includes(q) ||
          normalizeQuery(z.shortName.it).includes(q) ||
          normalizeQuery(z.shortName.en).includes(q)
        );
      })
      .sort((a, b) => a.name[lang].localeCompare(b.name[lang]));
  }, [cities, compareCityIds, citySearch, lang]);

  const groupedAvailableCities = useMemo(
    () =>
      ZONES.map((z) => ({
        zone: z,
        items: filteredAvailableCities.filter((c) => c.zoneId === z.id),
      })).filter((g) => g.items.length > 0),
    [filteredAvailableCities]
  );

  // Flattened keyboard order matching the grouped visual display
  const flatPickerCities = useMemo(
    () => groupedAvailableCities.flatMap((g) => g.items),
    [groupedAvailableCities]
  );

  useEffect(() => {
    setPickerIdx(-1);
  }, [citySearch, pickerOpen]);

  const activePickerOptionId =
    pickerOpen && pickerIdx >= 0 && pickerIdx < flatPickerCities.length
      ? `compare-picker-opt-${flatPickerCities[pickerIdx].id}`
      : undefined;

  const pickCity = (cityId: string) => {
    onAddCompareCity(cityId);
    setCitySearch('');
    setPickerOpen(false);
    setPickerIdx(-1);
  };

  const quickPartners = useMemo(() => {
    const byId = new Map(cities.map((c) => [c.id, c]));
    return PARTNER_SUGGESTIONS.filter((id) => !compareCityIds.includes(id))
      .map((id) => byId.get(id))
      .filter((c): c is City => Boolean(c))
      .slice(0, 4);
  }, [cities, compareCityIds]);

  const bestValueCityId = useMemo(() => {
    if (comparedCities.length < 2) return null;
    let best = comparedCities[0];
    let minDaily = getCityDailyCostEur(best, tier);
    for (const c of comparedCities.slice(1)) {
      const d = getCityDailyCostEur(c, tier);
      if (d < minDaily) {
        minDaily = d;
        best = c;
      }
    }
    return best.id;
  }, [comparedCities, tier]);

  const handleZoneChange = (slot: 0 | 1, nextZone: ZoneId) => {
    setSelectedZonePair(([z0, z1]) => {
      if (slot === 0) {
        return nextZone === z1 ? [nextZone, z0] : [nextZone, z1];
      }
      return nextZone === z0 ? [z1, nextZone] : [z0, nextZone];
    });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next: CompareTab = tab === 'zones' ? 'cities' : 'zones';
      setTab(next);
      document
        .querySelector<HTMLButtonElement>(`[data-testid="compare-tab-${next}"]`)
        ?.focus();
    }
  };

  const zoneA = zoneStats.find((z) => z.zoneId === selectedZonePair[0]);
  const zoneB = zoneStats.find((z) => z.zoneId === selectedZonePair[1]);

  const subtitleHint = (tab === 'zones' ? t.compareZonesHint : t.compareCitiesHint).replace(
    /\.$/,
    ''
  );

  const avgDaysSuffix = lang === 'it' ? 'gg' : 'd';
  const shortRateSuffix = lang === 'it' ? '/g' : '/d';
  const currencies: CurrencyCode[] = ['EUR', 'USD', 'GBP'];
  const cycleCurrency = () => {
    if (!onCurrencyChange) return;
    const next = currencies[(currencies.indexOf(currency) + 1) % currencies.length];
    onCurrencyChange(next);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="compare-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            data-testid="compare-modal"
            className="glass-panel relative z-10 flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="border-b border-white/10 px-5 py-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/35">
                    <Scale className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="compare-modal-title"
                      tabIndex={-1}
                      className="font-display text-lg font-bold text-white outline-none"
                    >
                      {t.compareTitle}
                    </h2>
                    <p className="text-balance text-xs text-slate-300">
                      {subtitleHint} · <span className="whitespace-nowrap">{t.onGroundCaveat}</span>
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <div className="hidden md:block w-56">
                    <TierSwitcher
                      tier={tier}
                      lang={lang}
                      onChange={onTierChange}
                      compactDesktop
                    />
                  </div>

                  {onCurrencyChange && (
                    <button
                      type="button"
                      onClick={cycleCurrency}
                      aria-label={t.currencySwitchAria(CURRENCY_RATES[currency].label)}
                      title={CURRENCY_RATES[currency].label}
                      className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 items-center justify-center rounded-xl bg-white/10 font-mono text-xs font-bold text-white transition hover:bg-white/18 cursor-pointer"
                    >
                      {CURRENCY_RATES[currency].symbol}
                    </button>
                  )}

                  {onLangChange && (
                    <button
                      type="button"
                      onClick={() => onLangChange(lang === 'it' ? 'en' : 'it')}
                      aria-label={lang === 'it' ? 'Passa a inglese' : 'Switch to Italian'}
                      className="inline-flex min-h-11 md:min-h-10 items-center gap-0.5 rounded-xl bg-white/10 px-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/18 cursor-pointer"
                    >
                      <span className={lang === 'it' ? 'text-cyan-300' : 'text-slate-300'}>IT</span>
                      <span className="text-slate-400">/</span>
                      <span className={lang === 'en' ? 'text-cyan-300' : 'text-slate-300'}>EN</span>
                    </button>
                  )}

                  {tab === 'cities' && comparedCities.length >= 2 && onCopyCompareLink && (
                    <button
                      type="button"
                      onClick={onCopyCompareLink}
                      aria-label={t.copyCompareLink}
                      title={t.copyCompareLink}
                      data-testid="compare-copy-link-btn"
                      className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/40 transition hover:bg-violet-500/30 hover:text-white cursor-pointer"
                    >
                      <Link2 className="h-4 w-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    data-testid="close-compare-btn"
                    className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-white/18 hover:text-white cursor-pointer"
                    aria-label={t.close}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Mobile Tier Switcher row (44px touch targets) */}
              <div className="md:hidden">
                <TierSwitcher tier={tier} lang={lang} onChange={onTierChange} />
              </div>
            </div>

            {/* Mode Switcher + Duration Mode Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-2.5">
              <div
                role="tablist"
                aria-label={t.compareTitle}
                onKeyDown={handleTabKeyDown}
                className="flex items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'zones'}
                  tabIndex={tab === 'zones' ? 0 : -1}
                  onClick={() => setTab('zones')}
                  data-testid="compare-tab-zones"
                  className={`min-h-11 md:min-h-9 rounded-xl px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === 'zones'
                      ? 'bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-400/55'
                      : 'text-slate-300 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  {t.compareZonesTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'cities'}
                  tabIndex={tab === 'cities' ? 0 : -1}
                  onClick={() => setTab('cities')}
                  data-testid="compare-tab-cities"
                  className={`min-h-11 md:min-h-9 rounded-xl px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === 'cities'
                      ? 'bg-violet-400/22 text-violet-100 ring-1 ring-violet-400/55'
                      : 'text-slate-300 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  {t.compareCitiesTab} ({comparedCities.length})
                </button>
              </div>

              {tab === 'cities' && comparedCities.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 rounded-xl bg-white/8 p-1">
                    <button
                      type="button"
                      aria-pressed={durationMode === 'ideal'}
                      onClick={() => setDurationMode('ideal')}
                      className={`min-h-11 md:min-h-8 rounded-lg px-3 text-xs font-semibold transition cursor-pointer ${
                        durationMode === 'ideal'
                          ? 'bg-cyan-400/25 text-cyan-100 ring-1 ring-cyan-400/55'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {t.compareModeIdeal}
                    </button>
                    <button
                      type="button"
                      aria-pressed={durationMode === 'same'}
                      onClick={() => setDurationMode('same')}
                      data-testid="compare-same-duration-btn"
                      className={`min-h-11 md:min-h-8 rounded-lg px-3 text-xs font-semibold transition cursor-pointer ${
                        durationMode === 'same'
                          ? 'bg-cyan-400/25 text-cyan-100 ring-1 ring-cyan-400/55'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {t.compareModeSame}
                    </button>
                  </div>

                  {durationMode === 'same' && (
                    <div className="flex items-center gap-1 rounded-xl bg-black/35 p-0.5 ring-1 ring-white/12">
                      <button
                        type="button"
                        disabled={sameDays <= 1}
                        aria-label={
                          lang === 'it'
                            ? 'Riduci giorni confronto'
                            : 'Decrease comparison days'
                        }
                        onClick={() => setSameDays((d) => Math.max(1, d - 1))}
                        className="inline-flex min-h-11 min-w-11 md:min-h-8 md:min-w-8 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2 font-mono text-xs font-semibold text-cyan-200">
                        {t.daysShort(sameDays)}
                      </span>
                      <button
                        type="button"
                        disabled={sameDays >= 14}
                        aria-label={
                          lang === 'it'
                            ? 'Aumenta giorni confronto'
                            : 'Increase comparison days'
                        }
                        onClick={() => setSameDays((d) => Math.min(14, d + 1))}
                        className="inline-flex min-h-11 min-w-11 md:min-h-8 md:min-w-8 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Body */}
            <div className="atlas-scroll flex-1 overflow-y-auto p-5">
              {tab === 'zones' ? (
                <div className="space-y-6">
                  {zoneA && zoneB && (
                    <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 to-indigo-950/40 p-4 ring-1 ring-white/12">
                      <div className="flex flex-col gap-3 pb-3 border-b border-white/10 md:flex-row md:items-center md:justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                          {lang === 'it'
                            ? 'Sfida Diretta tra 2 Zone'
                            : 'Head-to-Head Zone Matchup'}
                        </span>
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                          <select
                            aria-label={lang === 'it' ? 'Prima macro-zona' : 'First macro-zone'}
                            value={selectedZonePair[0]}
                            onChange={(e) =>
                              handleZoneChange(0, e.target.value as ZoneId)
                            }
                            className="min-h-11 md:min-h-9 min-w-0 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/18"
                          >
                            {zoneStats.map((z) => (
                              <option key={z.zoneId} value={z.zoneId}>
                                {ZONE_MAP[z.zoneId].shortName[lang]}
                              </option>
                            ))}
                          </select>
                          <span className="text-center text-xs font-bold text-slate-300">vs</span>
                          <select
                            aria-label={lang === 'it' ? 'Seconda macro-zona' : 'Second macro-zone'}
                            value={selectedZonePair[1]}
                            onChange={(e) =>
                              handleZoneChange(1, e.target.value as ZoneId)
                            }
                            className="min-h-11 md:min-h-9 min-w-0 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/18"
                          >
                            {zoneStats.map((z) => (
                              <option key={z.zoneId} value={z.zoneId}>
                                {ZONE_MAP[z.zoneId].shortName[lang]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                        {[zoneA, zoneB].map((z) => {
                          const meta = ZONE_MAP[z.zoneId];
                          return (
                            <div
                              key={z.zoneId}
                              className="rounded-xl bg-white/6 p-3.5 ring-1 ring-white/10"
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ backgroundColor: meta.color }}
                                />
                                <span className="font-display text-sm font-bold text-white">
                                  {meta.shortName[lang]}
                                </span>
                              </div>
                              <p className="mt-2 font-mono text-xl font-bold text-emerald-300">
                                {formatMoney(z.avgIdealTripEur, currency, lang)}
                              </p>
                              <p className="text-xs text-slate-300">
                                {formatMoney(z.avgDailyEur, currency, lang)} {t.perDay} · ~
                                {z.avgIdealDays} {avgDaysSuffix}
                              </p>
                            </div>
                          );
                        })}

                        <div className="flex flex-col justify-center rounded-xl bg-emerald-500/12 p-3.5 ring-1 ring-emerald-400/30">
                          {(() => {
                            const diffEur = Math.abs(
                              zoneA.avgIdealTripEur - zoneB.avgIdealTripEur
                            );
                            const cheaper =
                              zoneA.avgIdealTripEur <= zoneB.avgIdealTripEur
                                ? ZONE_MAP[zoneA.zoneId].shortName[lang]
                                : ZONE_MAP[zoneB.zoneId].shortName[lang];
                            const maxVal = Math.max(
                              zoneA.avgIdealTripEur,
                              zoneB.avgIdealTripEur,
                              1
                            );
                            const pct = Math.round((diffEur / maxVal) * 100);
                            return (
                              <>
                                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                                  {lang === 'it'
                                    ? 'Differenza media viaggio'
                                    : 'Avg trip difference'}
                                </p>
                                <p className="mt-1 font-mono text-xl font-bold text-white">
                                  {formatMoney(diffEur, currency, lang)}{' '}
                                  <span className="text-sm text-emerald-300">(-{pct}%)</span>
                                </p>
                                <p className="mt-1 text-xs text-slate-200">
                                  {lang === 'it'
                                    ? `${cheaper} è più conveniente in fascia ${TIER_LABELS[lang][tier].label}.`
                                    : `${cheaper} is more affordable in ${TIER_LABELS[lang][tier].label} tier.`}
                                </p>
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* All 8 Macro-Zones Ranked Cards */}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {zoneStats.map((z) => {
                      const meta = ZONE_MAP[z.zoneId];
                      const barPct = Math.round(
                        (z.avgIdealTripEur / maxZoneTripEur) * 100
                      );
                      return (
                        <div
                          key={z.zoneId}
                          className="flex flex-col justify-between rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/8"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span
                                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: meta.color }}
                                  />
                                  <h3 className="font-display text-sm font-bold text-white">
                                    {meta.name[lang]}
                                  </h3>
                                </div>
                                <p className="mt-0.5 text-xs text-slate-300">
                                  {t.citiesCount(z.cityCount)} · {t.avgIdealDays}:{' '}
                                  <span className="font-mono text-white">
                                    {z.avgIdealDays} {avgDaysSuffix}
                                  </span>
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="font-mono text-base font-bold text-white">
                                  {formatMoney(z.avgIdealTripEur, currency, lang)}
                                </p>
                                <p className="font-mono text-xs text-emerald-300">
                                  {formatMoney(z.avgDailyEur, currency, lang)} {t.perDay}
                                </p>
                              </div>
                            </div>

                            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{ width: `${barPct}%`, backgroundColor: meta.color }}
                              />
                            </div>
                          </div>

                          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 text-xs">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-200">
                              <span className="inline-flex items-center gap-0.5">
                                <span className="text-emerald-300">{t.cheapestCity}:</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectCity(z.cheapestCity);
                                    onClose();
                                  }}
                                  className="inline-flex min-h-11 min-w-11 md:min-h-8 md:min-w-0 items-center justify-center rounded-lg px-2 underline decoration-white/35 transition hover:bg-white/8 hover:text-white cursor-pointer"
                                >
                                  {z.cheapestCity.name[lang]}
                                </button>
                              </span>
                              <span className="inline-flex items-center gap-0.5">
                                <span className="text-amber-300">{t.priciestCity}:</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectCity(z.priciestCity);
                                    onClose();
                                  }}
                                  className="inline-flex min-h-11 min-w-11 md:min-h-8 md:min-w-0 items-center justify-center rounded-lg px-2 underline decoration-white/35 transition hover:bg-white/8 hover:text-white cursor-pointer"
                                >
                                  {z.priciestCity.name[lang]}
                                </button>
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                onExploreZone(meta);
                                onClose();
                              }}
                              className="inline-flex min-h-11 md:min-h-9 shrink-0 items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/22 cursor-pointer"
                            >
                              <Globe2 className="h-3.5 w-3.5" />
                              {t.exploreZoneOnGlobe}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Accessible WAI-ARIA Combobox City Picker */}
                  {comparedCities.length < 3 && (
                    <div ref={pickerRef} className="relative">
                      <div className="focus-pill flex min-h-11 items-center gap-2 rounded-2xl bg-slate-900/95 px-3.5 ring-1 ring-white/15">
                        <Search className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                        <input
                          type="text"
                          data-inner-input
                          role="combobox"
                          aria-label={t.selectCityToAdd}
                          aria-expanded={pickerOpen}
                          aria-controls="compare-city-listbox"
                          aria-autocomplete="list"
                          aria-activedescendant={activePickerOptionId}
                          value={citySearch}
                          onFocus={() => setPickerOpen(true)}
                          onChange={(e) => {
                            setCitySearch(e.target.value);
                            setPickerOpen(true);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                              if (pickerOpen || citySearch) {
                                e.preventDefault();
                                e.stopPropagation();
                                setPickerOpen(false);
                                setCitySearch('');
                              }
                              return;
                            }
                            if (e.key === 'ArrowDown') {
                              e.preventDefault();
                              if (!pickerOpen) setPickerOpen(true);
                              if (flatPickerCities.length > 0) {
                                setPickerIdx((prev) => (prev + 1) % flatPickerCities.length);
                              }
                              return;
                            }
                            if (e.key === 'ArrowUp') {
                              e.preventDefault();
                              if (flatPickerCities.length > 0) {
                                setPickerIdx((prev) =>
                                  prev <= 0 ? flatPickerCities.length - 1 : prev - 1
                                );
                              }
                              return;
                            }
                            if (e.key === 'Enter' && pickerOpen && flatPickerCities.length > 0) {
                              e.preventDefault();
                              const target =
                                flatPickerCities[pickerIdx >= 0 ? pickerIdx : 0];
                              if (target) pickCity(target.id);
                            }
                          }}
                          placeholder={t.compareAddPlaceholder}
                          data-testid="compare-city-search"
                          className="w-full min-h-11 py-2.5 bg-transparent text-xs md:text-sm text-white placeholder:text-slate-400 focus:outline-none"
                        />
                        {citySearch && (
                          <button
                            type="button"
                            onClick={() => setCitySearch('')}
                            aria-label={lang === 'it' ? 'Cancella ricerca' : 'Clear search'}
                            className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>

                      {pickerOpen && (
                        <div
                          id="compare-city-listbox"
                          role="listbox"
                          tabIndex={-1}
                          aria-label={t.selectCityToAdd}
                          className="glass-panel atlas-scroll absolute top-full right-0 left-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-2xl p-2 shadow-2xl"
                        >
                          {groupedAvailableCities.length === 0 ? (
                            <p className="px-3 py-5 text-center text-xs text-slate-300">
                              {t.searchNoResults}
                            </p>
                          ) : (
                            <div className="space-y-2">
                              {groupedAvailableCities.map((group) => (
                                <div
                                  key={group.zone.id}
                                  role="group"
                                  aria-labelledby={`compare-group-${group.zone.id}`}
                                >
                                  <div
                                    id={`compare-group-${group.zone.id}`}
                                    className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400"
                                  >
                                    {group.zone.shortName[lang]}
                                  </div>
                                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                    {group.items.map((c) => {
                                      const optId = `compare-picker-opt-${c.id}`;
                                      const isHighlighted = optId === activePickerOptionId;
                                      return (
                                        <button
                                          key={c.id}
                                          id={optId}
                                          type="button"
                                          role="option"
                                          aria-selected={isHighlighted}
                                          tabIndex={-1}
                                          onMouseDown={(e) => e.preventDefault()}
                                          onClick={() => pickCity(c.id)}
                                          className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition cursor-pointer ${
                                            isHighlighted
                                              ? 'bg-violet-500/28 text-white ring-1 ring-violet-400/60'
                                              : 'text-slate-100 hover:bg-violet-500/20 hover:text-white'
                                          }`}
                                        >
                                          <span className="truncate font-semibold">
                                            {c.name[lang]}{' '}
                                            <span className="font-normal text-slate-400">
                                              ({c.country[lang]})
                                            </span>
                                          </span>
                                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-emerald-300">
                                            {formatMoney(
                                              getCityTripCostEur(c, tier, c.idealDays),
                                              currency,
                                              lang
                                            )}
                                            <Plus className="h-3.5 w-3.5 text-violet-300" />
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Empty State with Quick Comparison Presets */}
                  {comparedCities.length === 0 ? (
                    <div
                      data-testid="compare-empty-state"
                      className="rounded-2xl bg-white/4 px-6 py-10 text-center ring-1 ring-white/10"
                    >
                      <Sparkles className="mx-auto h-8 w-8 text-violet-300" />
                      <h3 className="mt-3 font-display text-base font-bold text-white">
                        {t.compareEmptyTitle}
                      </h3>
                      <p className="mt-1 text-xs text-slate-300">
                        {t.compareEmptyHint}
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {QUICK_PRESETS.map((preset) => (
                          <button
                            key={preset.ids.join('-')}
                            type="button"
                            onClick={() => onSetCompareCities([...preset.ids])}
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-violet-500/20 px-3.5 py-2 text-xs font-semibold text-violet-100 ring-1 ring-violet-400/45 transition hover:bg-violet-500/32 cursor-pointer"
                          >
                            <Scale className="h-3.5 w-3.5" />
                            {preset.label[lang]}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        comparedCities.length <= 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                      }`}
                    >
                      {comparedCities.map((city) => {
                        const effectiveDays =
                          durationMode === 'same' ? sameDays : city.idealDays;
                        const daily = getCityDailyCostEur(city, tier);
                        const trip = getCityTripCostEur(city, tier, effectiveDays);
                        const isBest = bestValueCityId === city.id;
                        const b = city.dailyCostsEur[tier];

                        return (
                          <div
                            key={city.id}
                            className={`relative overflow-hidden rounded-2xl p-4 ring-1 ${
                              isBest
                                ? 'bg-emerald-500/8 ring-emerald-400/45'
                                : 'bg-white/5 ring-white/12'
                            }`}
                          >
                            {/* Mini city photo banner */}
                            <div className="relative mb-3 h-28 w-full overflow-hidden rounded-xl ring-1 ring-white/15">
                              <CityPhoto
                                city={city}
                                lang={lang}
                                variant="card"
                                className="h-full w-full"
                              />
                              {isBest && (
                                <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-emerald-950/90 px-2.5 py-0.5 text-xs font-bold text-emerald-200 ring-1 ring-emerald-400/55">
                                  <Award className="h-3 w-3" />
                                  {t.bestValue}
                                </span>
                              )}
                              <button
                                type="button"
                                aria-label={
                                  lang === 'it'
                                    ? `Rimuovi ${city.name.it} dal confronto`
                                    : `Remove ${city.name.en} from comparison`
                                }
                                onClick={() => onRemoveCompareCity(city.id)}
                                className="absolute top-2 right-2 inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-xl bg-slate-950/85 text-slate-100 ring-1 ring-white/20 hover:bg-slate-900 hover:text-white cursor-pointer"
                              >
                                <X className="h-4 w-4" />
                              </button>
                              <div className="pointer-events-none absolute inset-x-2.5 bottom-2">
                                <h3 className="font-display text-base font-bold leading-tight text-white drop-shadow">
                                  {city.name[lang]}
                                </h3>
                                <p className="flex items-center gap-1 text-xs text-slate-100 drop-shadow">
                                  <MapPin className="h-3 w-3 text-cyan-300" />
                                  {city.country[lang]}
                                </p>
                              </div>
                            </div>

                            <div className="rounded-xl bg-black/35 p-3">
                              <p className="text-xs font-semibold text-slate-300">
                                {durationMode === 'same' ? (
                                  <>
                                    {t.compareCardSameDays(sameDays)}{' '}
                                    <span className="text-amber-300">
                                      · {t.idealHint(city.idealDays)}
                                    </span>
                                  </>
                                ) : (
                                  t.idealDaysShort(city.idealDays)
                                )}
                              </p>
                              <p className="mt-0.5 font-mono text-2xl font-bold text-white">
                                {formatMoney(trip, currency, lang)}
                              </p>
                              <p className="flex items-center gap-1 font-mono text-xs text-emerald-300">
                                <Clock className="h-3 w-3" />
                                {formatMoney(daily, currency, lang)}
                                {t.perDayShort}
                              </p>
                            </div>

                            {/* Single unified proportional scale across ALL 5 categories + savings delta */}
                            <div className="mt-3 space-y-2.5">
                              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                                {durationMode === 'same'
                                  ? t.multiDayBreakdownLabel(sameDays)
                                  : t.dailyBreakdownLabel}
                              </p>
                              {COST_KEYS.map(({ key, color }) => {
                                const dailyVal = b[key];
                                const barPct = Math.max(
                                  4,
                                  Math.round((dailyVal / maxOverallCategoryDaily) * 100)
                                );
                                const savedDaily =
                                  comparedCities.length >= 2
                                    ? maxCategoryDaily[key] - dailyVal
                                    : 0;
                                const displayVal =
                                  durationMode === 'same'
                                    ? Math.round(dailyVal * sameDays)
                                    : dailyVal;
                                const savedDisplay =
                                  durationMode === 'same'
                                    ? Math.round(savedDaily * sameDays)
                                    : savedDaily;

                                return (
                                  <div key={key} className="space-y-1">
                                    <div className="flex items-baseline justify-between gap-2 text-xs">
                                      <span className="truncate text-slate-200">
                                        {t.categories[key]}
                                      </span>
                                      <span className="shrink-0 font-mono font-semibold text-white">
                                        {formatMoney(displayVal, currency, lang)}
                                        {durationMode === 'ideal' ? (
                                          <span className="text-slate-300">{shortRateSuffix}</span>
                                        ) : (
                                          <span className="ml-1 text-slate-300 font-normal">
                                            ({formatMoney(dailyVal, currency, lang)}
                                            {shortRateSuffix})
                                          </span>
                                        )}
                                        {savedDisplay >= 2 && (
                                          <span className="ml-1.5 rounded bg-emerald-400/18 px-1.5 py-0.5 text-xs font-semibold text-emerald-300">
                                            -{formatMoney(savedDisplay, currency, lang)}
                                          </span>
                                        )}
                                      </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                                      <div
                                        className="h-full rounded-full transition-all duration-300"
                                        style={{
                                          width: `${barPct}%`,
                                          backgroundColor: color,
                                        }}
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                onSelectCity(city);
                                onClose();
                              }}
                              className="mt-4 min-h-11 md:min-h-10 w-full rounded-xl bg-white/10 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/22 cursor-pointer"
                            >
                              {t.flyToCity} →
                            </button>
                          </div>
                        );
                      })}

                      {/* Dedicated 2nd-city placeholder card when only 1 city is selected */}
                      {comparedCities.length === 1 && (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-violet-400/35 bg-violet-500/6 p-6 text-center">
                          <Scale className="h-7 w-7 text-violet-300" />
                          <h3 className="mt-3 font-display text-base font-bold text-white">
                            {t.compareAddSecondTitle}
                          </h3>
                          <p className="mt-1 text-xs text-slate-300">
                            {t.compareAddSecondHint}
                          </p>
                          <div className="mt-4 flex flex-wrap justify-center gap-2">
                            {quickPartners.map((partner) => (
                              <button
                                key={partner.id}
                                type="button"
                                onClick={() => onAddCompareCity(partner.id)}
                                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-violet-500/20 px-3 py-1.5 text-xs font-semibold text-violet-100 ring-1 ring-violet-400/45 transition hover:bg-violet-500/32 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                {partner.name[lang]}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
