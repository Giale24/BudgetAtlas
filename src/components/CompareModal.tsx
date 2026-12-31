import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Clock,
  Globe2,
  MapPin,
  Plus,
  Scale,
  X,
} from 'lucide-react';
import { TIER_LABELS, UI_COPY } from '../i18n/translations';
import { ZONE_MAP } from '../data/zones';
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
} from '../utils/costs';
import { CityPhoto } from './CityPhoto';

type CompareTab = 'zones' | 'cities';

interface CompareModalProps {
  open: boolean;
  cities: City[];
  compareCityIds: string[];
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  onClose: () => void;
  onTierChange: (tier: TravelTier) => void;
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

export function CompareModal({
  open,
  cities,
  compareCityIds,
  tier,
  currency,
  lang,
  onClose,
  onTierChange,
  onAddCompareCity,
  onRemoveCompareCity,
  onSelectCity,
  onExploreZone,
}: CompareModalProps) {
  const t = UI_COPY[lang];
  const [tab, setTab] = useState<CompareTab>('zones');
  const [selectedZonePair, setSelectedZonePair] = useState<[ZoneId, ZoneId]>([
    'southeast-asia',
    'western-europe',
  ]);
  const [cityPickerValue, setCityPickerValue] = useState('');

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

  const availableCitiesToAdd = useMemo(
    () => cities.filter((c) => !compareCityIds.includes(c.id)),
    [cities, compareCityIds]
  );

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

  const zoneA = zoneStats.find((z) => z.zoneId === selectedZonePair[0]);
  const zoneB = zoneStats.find((z) => z.zoneId === selectedZonePair[1]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            data-testid="compare-modal"
            className="glass-panel relative z-10 flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/35">
                  <Scale className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    {t.compareTitle}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {tab === 'zones' ? t.compareZonesHint : t.compareCitiesHint}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Inline Tier Selector */}
                <div className="flex items-center rounded-xl bg-white/6 p-1">
                  {(['budget', 'comfort', 'luxury'] as TravelTier[]).map((tierId) => (
                    <button
                      key={tierId}
                      type="button"
                      onClick={() => onTierChange(tierId)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                        tier === tierId
                          ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {TIER_LABELS[lang][tierId].label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  data-testid="close-compare-btn"
                  className="rounded-xl bg-white/8 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
                  aria-label={t.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-2.5">
              <button
                type="button"
                onClick={() => setTab('zones')}
                data-testid="compare-tab-zones"
                className={`rounded-xl px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  tab === 'zones'
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {t.compareZonesTab}
              </button>
              <button
                type="button"
                onClick={() => setTab('cities')}
                data-testid="compare-tab-cities"
                className={`rounded-xl px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  tab === 'cities'
                    ? 'bg-violet-400/20 text-violet-200 ring-1 ring-violet-400/50'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {t.compareCitiesTab} ({comparedCities.length})
              </button>
            </div>

            {/* Body */}
            <div className="atlas-scroll flex-1 overflow-y-auto p-5">
              {tab === 'zones' ? (
                <div className="space-y-6">
                  {/* Head-to-head Zone Versus Card */}
                  {zoneA && zoneB && (
                    <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 to-indigo-950/40 p-4 ring-1 ring-white/12">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                          {lang === 'it' ? 'Sfida Diretta tra 2 Zone' : 'Head-to-Head Zone Matchup'}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={selectedZonePair[0]}
                            onChange={(e) =>
                              setSelectedZonePair([e.target.value as ZoneId, selectedZonePair[1]])
                            }
                            className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white ring-1 ring-white/15 focus:outline-none"
                          >
                            {zoneStats.map((z) => (
                              <option key={z.zoneId} value={z.zoneId}>
                                {ZONE_MAP[z.zoneId].shortName[lang]}
                              </option>
                            ))}
                          </select>
                          <span className="text-xs font-bold text-slate-500">vs</span>
                          <select
                            value={selectedZonePair[1]}
                            onChange={(e) =>
                              setSelectedZonePair([selectedZonePair[0], e.target.value as ZoneId])
                            }
                            className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white ring-1 ring-white/15 focus:outline-none"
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
                              className="rounded-xl bg-white/5 p-3 ring-1 ring-white/8"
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
                                {formatMoney(z.avgIdealTripEur, currency)}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {formatMoney(z.avgDailyEur, currency)} {t.perDay} · ~{z.avgIdealDays}{' '}
                                {lang === 'it' ? 'gg' : 'd'}
                              </p>
                            </div>
                          );
                        })}

                        <div className="flex flex-col justify-center rounded-xl bg-emerald-500/10 p-3 ring-1 ring-emerald-400/25">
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
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                                  {lang === 'it' ? 'Differenza media viaggio' : 'Avg trip difference'}
                                </p>
                                <p className="mt-1 font-mono text-xl font-bold text-white">
                                  {formatMoney(diffEur, currency)}{' '}
                                  <span className="text-sm text-emerald-300">(-{pct}%)</span>
                                </p>
                                <p className="mt-1 text-xs text-slate-300">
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
                    {zoneStats.map((z, idx) => {
                      const meta = ZONE_MAP[z.zoneId];
                      const barPct = Math.round(
                        (z.avgIdealTripEur / maxZoneTripEur) * 100
                      );
                      return (
                        <motion.div
                          key={z.zoneId}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.04 }}
                          className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/10 transition hover:bg-white/6"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{
                                    backgroundColor: meta.color,
                                    boxShadow: `0 0 10px ${meta.color}`,
                                  }}
                                />
                                <h3 className="font-display text-sm font-bold text-white">
                                  {meta.name[lang]}
                                </h3>
                              </div>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                {t.citiesCount(z.cityCount)} · {t.avgIdealDays}:{' '}
                                <span className="font-mono text-slate-200">
                                  {z.avgIdealDays}d
                                </span>
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-mono text-base font-bold text-white">
                                {formatMoney(z.avgIdealTripEur, currency)}
                              </p>
                              <p className="font-mono text-[11px] text-emerald-300">
                                {formatMoney(z.avgDailyEur, currency)} {t.perDay}
                              </p>
                            </div>
                          </div>

                          {/* Relative cost bar */}
                          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/8">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${barPct}%` }}
                              transition={{ duration: 0.5 }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: meta.color }}
                            />
                          </div>

                          {/* Cheapest / Priciest */}
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <div className="flex items-center gap-3 text-slate-300">
                              <span>
                                <span className="text-emerald-300">{t.cheapestCity}:</span>{' '}
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectCity(z.cheapestCity);
                                    onClose();
                                  }}
                                  className="underline decoration-white/30 hover:text-white cursor-pointer"
                                >
                                  {z.cheapestCity.name[lang]}
                                </button>
                              </span>
                              <span>
                                <span className="text-amber-300">{t.priciestCity}:</span>{' '}
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectCity(z.priciestCity);
                                    onClose();
                                  }}
                                  className="underline decoration-white/30 hover:text-white cursor-pointer"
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
                              className="inline-flex items-center gap-1 rounded-lg bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 transition hover:bg-cyan-400/20 cursor-pointer"
                            >
                              <Globe2 className="h-3 w-3" />
                              {t.exploreZoneOnGlobe}
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Add city to comparison bar */}
                  {comparedCities.length < 3 && (
                    <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/4 p-3 ring-1 ring-white/10">
                      <select
                        value={cityPickerValue}
                        onChange={(e) => setCityPickerValue(e.target.value)}
                        className="flex-1 min-w-[200px] rounded-xl bg-slate-900 px-3 py-2 text-xs text-white ring-1 ring-white/15 focus:outline-none"
                      >
                        <option value="">{t.selectCityToAdd}</option>
                        {availableCitiesToAdd.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name[lang]} ({c.country[lang]})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={!cityPickerValue}
                        onClick={() => {
                          if (!cityPickerValue) return;
                          onAddCompareCity(cityPickerValue);
                          setCityPickerValue('');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-violet-500 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-violet-400 disabled:opacity-40 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {lang === 'it' ? 'Aggiungi' : 'Add'}
                      </button>
                    </div>
                  )}

                  {/* City Columns */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {comparedCities.map((city) => {
                      const daily = getCityDailyCostEur(city, tier);
                      const trip = getCityTripCostEur(city, tier, city.idealDays);
                      const isBest = bestValueCityId === city.id;
                      const b = city.dailyCostsEur[tier];

                      return (
                        <div
                          key={city.id}
                          className={`relative overflow-hidden rounded-2xl p-4 ring-1 ${
                            isBest
                              ? 'bg-emerald-500/8 ring-emerald-400/45 shadow-[0_0_28px_rgba(16,185,129,0.12)]'
                              : 'bg-white/4 ring-white/10'
                          }`}
                        >
                          {/* Mini city photo banner */}
                          <div className="relative mb-3 h-24 w-full overflow-hidden rounded-xl ring-1 ring-white/12">
                            <CityPhoto
                              city={city}
                              lang={lang}
                              variant="card"
                              className="h-full w-full"
                            />
                            {isBest && (
                              <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-emerald-950/80 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur-md ring-1 ring-emerald-400/50">
                                <Award className="h-3 w-3" />
                                {t.bestValue}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => onRemoveCompareCity(city.id)}
                              className="absolute top-2 right-2 rounded-lg bg-slate-950/70 p-1 text-slate-200 backdrop-blur-md ring-1 ring-white/15 hover:bg-slate-900 hover:text-white cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                            <div className="pointer-events-none absolute inset-x-2.5 bottom-2">
                              <h3 className="font-display text-base font-bold leading-tight text-white drop-shadow">
                                {city.name[lang]}
                              </h3>
                              <p className="flex items-center gap-1 text-[11px] text-slate-200 drop-shadow">
                                <MapPin className="h-3 w-3 text-cyan-300" />
                                {city.country[lang]}
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 rounded-xl bg-black/30 p-3">
                            <p className="text-[10px] uppercase tracking-wider text-slate-400">
                              {t.idealDaysShort(city.idealDays)}
                            </p>
                            <p className="mt-0.5 font-mono text-2xl font-bold text-white">
                              {formatMoney(trip, currency)}
                            </p>
                            <p className="flex items-center gap-1 font-mono text-xs text-emerald-300">
                              <Clock className="h-3 w-3" />
                              {formatMoney(daily, currency)} {t.perDay}
                            </p>
                          </div>

                          {/* Category breakdown per day */}
                          <div className="mt-3 space-y-2">
                            {COST_KEYS.map(({ key, color }) => {
                              const pct = Math.round((b[key] / Math.max(daily, 1)) * 100);
                              return (
                                <div key={key} className="space-y-1">
                                  <div className="flex justify-between text-[11px]">
                                    <span className="text-slate-300">
                                      {t.categories[key]}
                                    </span>
                                    <span className="font-mono text-white">
                                      {formatMoney(b[key], currency)}/d
                                    </span>
                                  </div>
                                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                                    <div
                                      className="h-full rounded-full"
                                      style={{ width: `${pct}%`, backgroundColor: color }}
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
                            className="mt-4 w-full rounded-xl bg-white/8 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20 cursor-pointer"
                          >
                            {t.flyToCity} →
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
