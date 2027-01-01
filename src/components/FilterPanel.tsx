import { AnimatePresence, motion, useDragControls } from 'framer-motion';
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
import { useDialog } from '../hooks/useDialog';
import {
  COLOR_MODE_LABELS,
  TIER_LABELS,
  UI_COPY,
  VIBE_LABELS,
} from '../i18n/translations';
import { ZONES, ZONE_MAP } from '../data/zones';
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
import {
  BUDGET_UNLIMITED_EUR,
  budgetEurToSlider,
  formatDisplayAmount,
  getBudgetSliderConfig,
  hasActiveFilters,
  sliderToBudgetEur,
} from '../utils/costs';
import { TierSwitcher } from './TierSwitcher';

const ZONE_GROUPS: Array<{ label: { it: string; en: string }; ids: ZoneId[] }> = [
  {
    label: { it: 'Europa', en: 'Europe' },
    ids: ['western-europe', 'eastern-med-europe'],
  },
  {
    label: { it: 'Asia & Oceania', en: 'Asia & Oceania' },
    ids: ['east-asia', 'southeast-asia', 'oceania'],
  },
  {
    label: { it: 'Americhe & Africa / MO', en: 'Americas & Africa / ME' },
    ids: ['north-america', 'latin-america', 'middle-east-africa'],
  },
];

const VIBE_GROUPS: Array<{ label: { it: string; en: string }; tags: VibeTag[] }> = [
  {
    label: { it: 'Cultura & Città', en: 'Culture & City' },
    tags: ['culture', 'history', 'architecture', 'food'],
  },
  {
    label: { it: 'Natura & Ritmo', en: 'Nature & Pace' },
    tags: ['nature', 'beach', 'adventure', 'nightlife'],
  },
];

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
  const dragControls = useDragControls();
  const dialogRef = useDialog<HTMLElement>({
    open,
    onClose,
    trapFocus: isMobile,
    initialFocusSelector: '#filter-panel-title',
  });

  const sliderCfg = getBudgetSliderConfig(currency);
  const sliderValue = budgetEurToSlider(filters.maxTripBudgetEur, currency);
  const isBudgetUnlimited = filters.maxTripBudgetEur >= BUDGET_UNLIMITED_EUR;
  const formattedCap = isBudgetUnlimited
    ? t.unlimited
    : formatDisplayAmount(sliderValue, currency, lang);

  const applyFilters = (next: FilterState) => {
    onChangeFilters(next);
  };

  const toggleVibe = (vibe: VibeTag) => {
    const exists = filters.vibes.includes(vibe);
    applyFilters({
      ...filters,
      vibes: exists
        ? filters.vibes.filter((v) => v !== vibe)
        : [...filters.vibes, vibe],
    });
  };

  const handleZoneSelect = (zoneId: ZoneId | 'all') => {
    applyFilters({ ...filters, zoneId });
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

  // Compact removable chips summarizing active filters above the fold
  const activeChips: Array<{ id: string; label: string; onRemove: () => void }> = [];
  if (!isBudgetUnlimited) {
    activeChips.push({
      id: 'budget',
      label: t.budgetChip(formattedCap),
      onRemove: () =>
        onChangeFilters({ ...filters, maxTripBudgetEur: BUDGET_UNLIMITED_EUR }),
    });
  }
  if (filters.zoneId !== 'all') {
    activeChips.push({
      id: 'zone',
      label: ZONE_MAP[filters.zoneId].shortName[lang],
      onRemove: () => onChangeFilters({ ...filters, zoneId: 'all' }),
    });
  }
  if (filters.typeFilter !== 'all') {
    activeChips.push({
      id: 'type',
      label: filters.typeFilter === 'capital' ? t.capitalsOnly : t.iconicOnly,
      onRemove: () => onChangeFilters({ ...filters, typeFilter: 'all' }),
    });
  }
  if (filters.durationPreset !== 'all') {
    const durLabel =
      filters.durationPreset === 'short'
        ? t.durationShort
        : filters.durationPreset === 'medium'
          ? t.durationMedium
          : t.durationLong;
    activeChips.push({
      id: 'duration',
      label: durLabel,
      onRemove: () => onChangeFilters({ ...filters, durationPreset: 'all' }),
    });
  }
  for (const vibe of filters.vibes) {
    activeChips.push({
      id: `vibe-${vibe}`,
      label: VIBE_LABELS[lang][vibe],
      onRemove: () => toggleVibe(vibe),
    });
  }

  const content = (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
        <div className="min-w-0">
          <h2
            id="filter-panel-title"
            tabIndex={-1}
            className="font-display text-sm font-bold text-white flex items-center gap-2 outline-none"
          >
            <Compass className="h-4 w-4 text-cyan-300" />
            {t.filters}
          </h2>
          <p
            aria-live="polite"
            className={`mt-0.5 font-mono text-xs font-medium ${
              matchedCount === 0 ? 'text-amber-300' : 'text-emerald-300'
            }`}
          >
            {t.matchingSummary(matchedCount, totalCount, matchedZoneCount)}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {isFiltered && matchedCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              data-testid="reset-filters-btn"
              className="inline-flex min-h-11 md:min-h-9 items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:bg-white/18 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.resetShort}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 items-center justify-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label={t.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="atlas-scroll flex-1 space-y-5 overflow-y-auto px-4 pt-4 pb-16 md:pb-5">
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5" aria-label={t.activeFiltersLabel}>
            {activeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={chip.onRemove}
                aria-label={t.removeFilter(chip.label)}
                className="inline-flex min-h-11 md:min-h-8 items-center gap-1 rounded-full bg-cyan-400/18 px-3 py-1 text-xs font-semibold text-cyan-100 ring-1 ring-cyan-400/40 transition hover:bg-cyan-400/28 cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="h-3 w-3 text-cyan-200" />
              </button>
            ))}
          </div>
        )}

        {matchedCount === 0 && (
          <div className="rounded-2xl bg-amber-500/12 p-3.5 ring-1 ring-amber-400/35">
            <p className="text-xs font-bold text-amber-200">{t.noMatchesTitle}</p>
            <p className="mt-1 text-xs text-slate-200">{t.noMatchesHint}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {tier !== 'budget' && (
                <button
                  type="button"
                  onClick={() => onChangeTier('budget')}
                  className="inline-flex min-h-11 md:min-h-10 items-center gap-1.5 rounded-xl bg-emerald-400/20 px-3 py-1.5 text-xs font-bold text-emerald-100 ring-1 ring-emerald-400/45 hover:bg-emerald-400/30 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.tryBudgetTier}
                </button>
              )}
              <button
                type="button"
                onClick={onResetFilters}
                data-testid="reset-filters-btn"
                className="inline-flex min-h-11 md:min-h-10 items-center gap-1.5 rounded-xl bg-amber-400/20 px-3 py-1.5 text-xs font-bold text-amber-100 ring-1 ring-amber-400/45 hover:bg-amber-400/30 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.resetFilters}
              </button>
            </div>
          </div>
        )}

        {/* Global Display Group (Map Coloring + Shared TierSwitcher) */}
        <div className="space-y-4 rounded-2xl bg-white/4 p-3.5 ring-1 ring-white/8">
          <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            {t.mapViewTitle}
          </p>

          <section>
            <p className="mb-2 text-xs font-semibold text-slate-200">
              {t.globeColorMode}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {colorModes.map(({ id, icon: Icon }) => {
                const active = colorMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeColorMode(id)}
                    data-testid={`colormode-${id}`}
                    className={`relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center transition cursor-pointer ${
                      active
                        ? 'bg-cyan-400/25 text-cyan-100 ring-1 ring-cyan-300/70'
                        : 'bg-white/6 text-slate-200 ring-1 ring-white/10 hover:bg-white/12'
                    }`}
                  >
                    {active && (
                      <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    )}
                    <Icon className="h-3.5 w-3.5" />
                    <span className="text-xs font-semibold leading-tight">
                      {COLOR_MODE_LABELS[lang][id].label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {colorMode === 'match' && !isFiltered
                ? lang === 'it'
                  ? 'Imposta almeno un filtro qui sotto per illuminare sul globo i paesi corrispondenti.'
                  : 'Set any filter below to light up matching countries on the globe.'
                : COLOR_MODE_LABELS[lang][colorMode].desc}
            </p>
          </section>

          <section>
            <p className="mb-2 text-xs font-semibold text-slate-200">
              {t.priceTierLabel}
            </p>
            <TierSwitcher tier={tier} lang={lang} onChange={onChangeTier} />
            <p className="mt-1.5 text-xs text-slate-300">
              {TIER_LABELS[lang][tier].desc}
            </p>
          </section>
        </div>

        {/* Destination Filters Section */}
        <div className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            {t.destinationFiltersTitle}
          </p>

          {/* Max Ideal Trip Budget Slider */}
          <section>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="budget-slider"
                className="text-xs font-semibold text-slate-200"
              >
                {t.maxBudget}
              </label>
              <span className="rounded-lg bg-emerald-400/12 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                {isBudgetUnlimited ? t.unlimited : `≤ ${formattedCap}`}
              </span>
            </div>
            <p className="mb-1.5 text-xs text-slate-300">{t.onGroundCaveat}</p>
            <input
              id="budget-slider"
              data-testid="budget-slider"
              type="range"
              min={sliderCfg.min}
              max={sliderCfg.max}
              step={sliderCfg.step}
              value={sliderValue}
              aria-valuetext={isBudgetUnlimited ? t.unlimited : `≤ ${formattedCap}`}
              onChange={(e) =>
                applyFilters({
                  ...filters,
                  maxTripBudgetEur: sliderToBudgetEur(Number(e.target.value), currency),
                })
              }
              className="atlas-range w-full"
            />
            <div className="mt-1 flex justify-between font-mono text-xs text-slate-300">
              <span>{formatDisplayAmount(sliderCfg.min, currency, lang)}</span>
              <span>{formatDisplayAmount(sliderCfg.ticks[0], currency, lang)}</span>
              <span>{formatDisplayAmount(sliderCfg.ticks[1], currency, lang)}</span>
              <span>{t.unlimited}</span>
            </div>
          </section>

          {/* Type & Ideal Duration */}
          <section className="grid grid-cols-2 gap-3">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-200">
                {lang === 'it' ? 'Tipologia' : 'Type'}
              </p>
              <div className="flex flex-col gap-1.5">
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
                    aria-pressed={filters.typeFilter === opt.id}
                    onClick={() => applyFilters({ ...filters, typeFilter: opt.id })}
                    className={`min-h-11 md:min-h-9 rounded-xl px-3 py-1.5 text-left text-xs font-semibold transition cursor-pointer ${
                      filters.typeFilter === opt.id
                        ? 'bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-400/50'
                        : 'bg-white/6 text-slate-200 hover:bg-white/12'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-200">
                {t.duration}
              </p>
              <div className="flex flex-col gap-1.5">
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
                    aria-pressed={filters.durationPreset === opt.id}
                    onClick={() =>
                      applyFilters({ ...filters, durationPreset: opt.id })
                    }
                    className={`min-h-11 md:min-h-9 rounded-xl px-3 py-1.5 text-left text-xs font-semibold transition cursor-pointer ${
                      filters.durationPreset === opt.id
                        ? 'bg-emerald-400/20 text-emerald-100 ring-1 ring-emerald-400/50'
                        : 'bg-white/6 text-slate-200 hover:bg-white/12'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Grouped Macro-Zones (chunked into <=3 per regional group) */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-200">
                {lang === 'it' ? 'Macro-Zone del Mondo' : 'World Macro-Zones'}
              </p>
              {filters.zoneId !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleZoneSelect('all')}
                  className="inline-flex min-h-11 md:min-h-8 items-center rounded-lg px-2.5 -mr-2 text-xs font-semibold text-cyan-300 transition hover:bg-white/8 hover:text-cyan-200 cursor-pointer"
                >
                  {t.allZones}
                </button>
              )}
            </div>

            {ZONE_GROUPS.map((group) => (
              <div key={group.label.en} className="space-y-1.5">
                <p className="text-xs font-medium text-slate-300">{group.label[lang]}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.ids.map((id) => {
                    const zone = ZONE_MAP[id];
                    const active = filters.zoneId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleZoneSelect(active ? 'all' : id)}
                        data-testid={`zone-chip-${id}`}
                        className={`inline-flex min-h-11 md:min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-white/20 text-white ring-1 ring-white/55'
                            : 'bg-white/6 text-slate-200 hover:bg-white/12'
                        }`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: zone.color }}
                        />
                        {zone.shortName[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          {/* Grouped Vibes (2 clean groups of 4 chips) */}
          <section className="space-y-2.5">
            <div>
              <p className="text-xs font-semibold text-slate-200">{t.vibesTitle}</p>
              <p className="mt-0.5 text-xs text-slate-300">{t.vibesOrHint}</p>
            </div>
            {VIBE_GROUPS.map((group) => (
              <div key={group.label.en} className="space-y-1.5">
                <p className="text-xs font-medium text-slate-300">{group.label[lang]}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.tags.map((vibe) => {
                    const active = filters.vibes.includes(vibe);
                    return (
                      <button
                        key={vibe}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleVibe(vibe)}
                        data-testid={`vibe-${vibe}`}
                        className={`min-h-11 md:min-h-9 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-emerald-400/25 text-emerald-100 ring-1 ring-emerald-400/60'
                            : 'bg-white/6 text-slate-200 hover:bg-white/12'
                        }`}
                      >
                        {VIBE_LABELS[lang][vibe]}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          {/* Pin visibility switch (disabled when no filters are active) */}
          <section className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
            <button
              type="button"
              role="switch"
              disabled={!isFiltered}
              aria-checked={isFiltered && filters.onlyMatchingOnGlobe}
              onClick={() =>
                onChangeFilters({
                  ...filters,
                  onlyMatchingOnGlobe: !filters.onlyMatchingOnGlobe,
                })
              }
              className="flex min-h-11 md:min-h-9 w-full items-center justify-between text-xs font-medium text-slate-100 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="flex items-center gap-2 text-left">
                {isFiltered && filters.onlyMatchingOnGlobe ? (
                  <Eye className="h-4 w-4 shrink-0 text-emerald-300" />
                ) : (
                  <EyeOff className="h-4 w-4 shrink-0 text-slate-300" />
                )}
                <span>
                  {lang === 'it'
                    ? 'Nascondi città fuori dai filtri'
                    : 'Hide non-matching pins'}
                </span>
              </span>
              <span
                className={`h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors ${
                  isFiltered && filters.onlyMatchingOnGlobe
                    ? 'bg-emerald-400'
                    : 'bg-slate-600'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-slate-950 transition-transform ${
                    isFiltered && filters.onlyMatchingOnGlobe
                      ? 'translate-x-4'
                      : 'translate-x-0'
                  }`}
                />
              </span>
            </button>
            {!isFiltered && (
              <p className="mt-1 text-xs text-slate-300">
                {lang === 'it'
                  ? 'Attivabile quando imposti almeno un filtro.'
                  : 'Available once at least one filter is active.'}
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {open && isMobile && (
        <motion.div
          key="filter-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/75"
        />
      )}
      {open &&
        (isMobile ? (
          <motion.aside
            ref={dialogRef}
            key="filter-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-panel-title"
            tabIndex={-1}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%', transition: { duration: 0.18 } }}
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={(_e, info) => {
              if (info.offset.y > 100 || info.velocity.y > 500) onClose();
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="glass-panel fixed inset-x-0 bottom-0 z-50 flex h-[82dvh] flex-col rounded-t-3xl"
          >
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="flex shrink-0 cursor-grab justify-center py-3 touch-none active:cursor-grabbing"
              aria-hidden="true"
            >
              <span className="h-1.5 w-11 rounded-full bg-white/30" />
            </div>
            {content}
          </motion.aside>
        ) : (
          <motion.aside
            ref={dialogRef}
            key="filter-sidebar"
            role="region"
            aria-labelledby="filter-panel-title"
            tabIndex={-1}
            initial={{ x: -340, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -340, opacity: 0, transition: { duration: 0.18 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="glass-panel fixed top-20 bottom-16 left-4 z-25 w-[328px] overflow-hidden rounded-3xl"
          >
            {content}
          </motion.aside>
        ))}
    </AnimatePresence>
  );
}
