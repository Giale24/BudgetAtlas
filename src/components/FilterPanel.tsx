import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Eye,
  EyeOff,
  Flame,
  Layers,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  COLOR_MODE_LABELS,
  TIER_LABELS,
  UI_COPY,
  VIBE_LABELS,
} from '../i18n/translations';
import { ALL_VIBES } from '../data/registry';
import { ZONES } from '../data/zones';
import type {
  CurrencyCode,
  FilterState,
  GlobeColorMode,
  Language,
  TravelTier,
  VibeTag,
  ZoneId,
  ZoneMeta,
} from '../types/atlas';
import { formatMoney, hasActiveFilters } from '../utils/costs';

interface FilterPanelProps {
  open: boolean;
  isMobile: boolean;
  filters: FilterState;
  colorMode: GlobeColorMode;
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  matchedCount: number;
  totalCount: number;
  matchedZoneCount: number;
  onClose: () => void;
  onChangeFilters: (next: FilterState) => void;
  onResetFilters: () => void;
  onChangeColorMode: (mode: GlobeColorMode) => void;
  onChangeTier: (tier: TravelTier) => void;
  onFocusZone: (zone: ZoneMeta) => void;
}

export function FilterPanel({
  open,
  isMobile,
  filters,
  colorMode,
  tier,
  currency,
  lang,
  matchedCount,
  totalCount,
  matchedZoneCount,
  onClose,
  onChangeFilters,
  onResetFilters,
  onChangeColorMode,
  onChangeTier,
  onFocusZone,
}: FilterPanelProps) {
  const t = UI_COPY[lang];
  const isFiltered = hasActiveFilters(filters);

  const toggleVibe = (vibe: VibeTag) => {
    const exists = filters.vibes.includes(vibe);
    onChangeFilters({
      ...filters,
      vibes: exists
        ? filters.vibes.filter((v) => v !== vibe)
        : [...filters.vibes, vibe],
    });
  };

  const handleZoneSelect = (zoneId: ZoneId | 'all') => {
    onChangeFilters({ ...filters, zoneId });
    if (zoneId !== 'all') {
      const zone = ZONES.find((z) => z.id === zoneId);
      if (zone) onFocusZone(zone);
    }
  };

  const colorModes: Array<{
    id: GlobeColorMode;
    icon: typeof Sparkles;
  }> = [
    { id: 'match', icon: Sparkles },
    { id: 'heatmap', icon: Flame },
    { id: 'zones', icon: Layers },
  ];

  const content = (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
        <div>
          <h2 className="font-display text-sm font-bold text-white flex items-center gap-2">
            <Compass className="h-4 w-4 text-cyan-300" />
            {t.filters}
          </h2>
          <p className="mt-0.5 font-mono text-[11px] text-emerald-300">
            {t.matchingSummary(matchedCount, totalCount, matchedZoneCount)}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {isFiltered && (
            <button
              type="button"
              onClick={onResetFilters}
              data-testid="reset-filters-btn"
              className="inline-flex items-center gap-1 rounded-xl bg-white/8 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-white/15 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{lang === 'it' ? 'Reset' : 'Reset'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label={t.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="atlas-scroll flex-1 space-y-5 overflow-y-auto px-4 pt-4 pb-16 md:pb-4">
        {/* Globe Coloring Mode */}
        <section>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t.globeColorMode}
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {colorModes.map(({ id, icon: Icon }) => {
              const active = colorMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeColorMode(id)}
                  data-testid={`colormode-${id}`}
                  className={`relative flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-center transition cursor-pointer ${
                    active
                      ? 'bg-cyan-400/25 text-cyan-100 ring-1 ring-cyan-300/70 shadow-[0_0_16px_rgba(56,189,248,0.22)]'
                      : 'bg-white/5 text-slate-300 ring-1 ring-white/8 hover:bg-white/10'
                  }`}
                >
                  {active && (
                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_#67e8f9]" />
                  )}
                  <Icon className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-semibold leading-tight">
                    {COLOR_MODE_LABELS[lang][id].label}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
            {COLOR_MODE_LABELS[lang][colorMode].desc}
          </p>
        </section>

        {/* Travel Tier */}
        <section>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {lang === 'it' ? 'Fascia di Viaggio' : 'Travel Style'}
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(['budget', 'comfort', 'luxury'] as TravelTier[]).map((tierId) => {
              const active = tier === tierId;
              return (
                <button
                  key={tierId}
                  type="button"
                  onClick={() => onChangeTier(tierId)}
                  className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-br from-cyan-400/25 to-emerald-400/25 text-white ring-1 ring-emerald-400/55'
                      : 'bg-white/5 text-slate-300 ring-1 ring-white/8 hover:bg-white/10'
                  }`}
                >
                  {TIER_LABELS[lang][tierId].label}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400">
            {TIER_LABELS[lang][tier].desc}
          </p>
        </section>

        {/* Max Ideal Trip Budget Slider */}
        <section>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              htmlFor="budget-slider"
              className="text-[11px] font-semibold uppercase tracking-wider text-slate-400"
            >
              {t.maxBudget}
            </label>
            <span className="rounded-lg bg-emerald-400/12 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300 ring-1 ring-emerald-400/30">
              {filters.maxTripBudgetEur >= 5000
                ? t.unlimited
                : `≤ ${formatMoney(filters.maxTripBudgetEur, currency)}`}
            </span>
          </div>
          <input
            id="budget-slider"
            data-testid="budget-slider"
            type="range"
            min={200}
            max={5000}
            step={50}
            value={filters.maxTripBudgetEur}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                maxTripBudgetEur: Number(e.target.value),
              })
            }
            className="atlas-range w-full"
          />
          <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
            <span>{formatMoney(200, currency)}</span>
            <span>{formatMoney(1200, currency)}</span>
            <span>{formatMoney(2500, currency)}</span>
            <span>{t.unlimited}</span>
          </div>
        </section>

        {/* Type & Ideal Duration */}
        <section className="grid grid-cols-2 gap-3">
          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {lang === 'it' ? 'Tipologia' : 'Type'}
            </p>
            <div className="flex flex-col gap-1">
              {(
                [
                  { id: 'all', label: t.allTypes },
                  { id: 'capital', label: t.capitalsOnly },
                  { id: 'iconic', label: t.iconicOnly },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onChangeFilters({ ...filters, typeFilter: opt.id })
                  }
                  className={`rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold transition cursor-pointer ${
                    filters.typeFilter === opt.id
                      ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.duration}
            </p>
            <div className="flex flex-col gap-1">
              {(
                [
                  { id: 'all', label: t.durationAll },
                  { id: 'short', label: t.durationShort },
                  { id: 'medium', label: t.durationMedium },
                  { id: 'long', label: t.durationLong },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onChangeFilters({ ...filters, durationPreset: opt.id })
                  }
                  className={`rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold transition cursor-pointer ${
                    filters.durationPreset === opt.id
                      ? 'bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-400/50'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Macro-Zones */}
        <section>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {lang === 'it' ? 'Macro-Zone del Mondo' : 'World Macro-Zones'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleZoneSelect('all')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                filters.zoneId === 'all'
                  ? 'bg-white/20 text-white ring-1 ring-white/40'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {t.allZones}
            </button>
            {ZONES.map((zone) => {
              const active = filters.zoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleZoneSelect(zone.id)}
                  data-testid={`zone-chip-${zone.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-white/18 text-white ring-1 ring-white/50 shadow-sm'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: zone.color,
                      boxShadow: active ? `0 0 8px ${zone.color}` : undefined,
                    }}
                  />
                  {zone.shortName[lang]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Vibes */}
        <section>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t.vibesTitle}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ALL_VIBES.map((vibe) => {
              const active = filters.vibes.includes(vibe);
              return (
                <button
                  key={vibe}
                  type="button"
                  onClick={() => toggleVibe(vibe)}
                  data-testid={`vibe-${vibe}`}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-400/60'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {VIBE_LABELS[lang][vibe]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Pin visibility toggle */}
        <section className="rounded-xl bg-white/4 p-3 ring-1 ring-white/8">
          <button
            type="button"
            onClick={() =>
              onChangeFilters({
                ...filters,
                onlyMatchingOnGlobe: !filters.onlyMatchingOnGlobe,
              })
            }
            className="flex w-full items-center justify-between text-xs font-medium text-slate-200 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              {filters.onlyMatchingOnGlobe ? (
                <Eye className="h-3.5 w-3.5 text-emerald-300" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-slate-400" />
              )}
              {lang === 'it'
                ? 'Nascondi città fuori dai filtri'
                : 'Hide non-matching pins'}
            </span>
            <span
              className={`h-5 w-9 rounded-full p-0.5 transition-colors ${
                filters.onlyMatchingOnGlobe ? 'bg-emerald-400' : 'bg-slate-700'
              }`}
            >
              <span
                className={`block h-4 w-4 rounded-full bg-slate-950 transition-transform ${
                  filters.onlyMatchingOnGlobe ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </section>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {open &&
        (isMobile ? (
          <>
            <motion.div
              key="filter-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.aside
              key="filter-sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="glass-panel fixed inset-x-0 bottom-0 z-50 flex h-[80dvh] flex-col rounded-t-3xl"
            >
              <div className="flex justify-center pt-2.5 pb-1">
                <span className="h-1 w-10 rounded-full bg-white/25" />
              </div>
              {content}
            </motion.aside>
          </>
        ) : (
          <motion.aside
            key="filter-sidebar"
            initial={{ x: -340, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -340, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="glass-panel fixed top-20 bottom-16 left-4 z-25 w-[312px] overflow-hidden rounded-3xl"
          >
            {content}
          </motion.aside>
        ))}
    </AnimatePresence>
  );
}
