import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import {
  ArrowUpDown,
  Clock,
  Crown,
  List,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import { UI_COPY } from '../i18n/translations';
import { ZONE_MAP } from '../data/zones';
import type {
  City,
  CurrencyCode,
  Language,
  TravelTier,
} from '../types/atlas';
import {
  formatMoney,
  getCityDailyCostEur,
  getCityTripCostEur,
  normalizeQuery,
} from '../utils/costs';
import { CityPhoto } from './CityPhoto';
import { TierSwitcher } from './TierSwitcher';

type SortMode = 'trip' | 'daily' | 'days' | 'alpha';

interface BrowseListDrawerProps {
  open: boolean;
  isMobile: boolean;
  cities: City[];
  totalCitiesCount: number;
  filtersActive: boolean;
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  resetSearchKey?: number;
  onClose: () => void;
  onTierChange: (tier: TravelTier) => void;
  onSelectCity: (city: City) => void;
  onResetFilters: () => void;
}

export function BrowseListDrawer({
  open,
  isMobile,
  cities,
  totalCitiesCount,
  filtersActive,
  tier,
  currency,
  lang,
  resetSearchKey = 0,
  onClose,
  onTierChange,
  onSelectCity,
  onResetFilters,
}: BrowseListDrawerProps) {
  const t = UI_COPY[lang];
  const [sortBy, setSortBy] = useState<SortMode>('trip');
  const [listQuery, setListQuery] = useState('');
  const dragControls = useDragControls();
  const dialogRef = useDialog<HTMLElement>({
    open,
    onClose,
    trapFocus: isMobile,
    initialFocusSelector: '#browse-search-input',
  });

  // Clear inline search only when explicitly requested (manual drawer close / reset), preserving search during city drill-down
  useEffect(() => {
    if (resetSearchKey > 0) {
      setListQuery('');
    }
  }, [resetSearchKey]);

  const filteredAndSorted = useMemo(() => {
    const q = normalizeQuery(listQuery);
    const pool = q
      ? cities.filter((c) => {
          const z = ZONE_MAP[c.zoneId];
          return (
            normalizeQuery(c.name.it).includes(q) ||
            normalizeQuery(c.name.en).includes(q) ||
            normalizeQuery(c.country.it).includes(q) ||
            normalizeQuery(c.country.en).includes(q) ||
            normalizeQuery(z.name.it).includes(q) ||
            normalizeQuery(z.name.en).includes(q) ||
            normalizeQuery(z.shortName.it).includes(q) ||
            normalizeQuery(z.shortName.en).includes(q)
          );
        })
      : [...cities];

    switch (sortBy) {
      case 'trip':
        return pool.sort(
          (a, b) =>
            getCityTripCostEur(a, tier, a.idealDays) -
            getCityTripCostEur(b, tier, b.idealDays)
        );
      case 'daily':
        return pool.sort(
          (a, b) => getCityDailyCostEur(a, tier) - getCityDailyCostEur(b, tier)
        );
      case 'days':
        return pool.sort((a, b) => a.idealDays - b.idealDays);
      case 'alpha':
        return pool.sort((a, b) => a.name[lang].localeCompare(b.name[lang]));
    }
  }, [cities, listQuery, sortBy, tier, lang]);

  const sortLabelMap: Record<SortMode, string> = {
    trip: t.sortCheapestTrip,
    daily: t.sortCheapestDay,
    days: t.sortShortest,
    alpha: t.sortAlpha,
  };

  const shortRate = lang === 'it' ? '/g' : '/d';

  const inner = (
    <div className="flex h-full flex-col overflow-hidden" data-testid="browse-list-drawer">
      <div className="flex items-start justify-between gap-2 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/35">
            <List className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <h2
              id="browse-list-title"
              tabIndex={-1}
              className="font-display text-base font-bold text-white outline-none"
            >
              {t.browseListTitle} ({filteredAndSorted.length}/{totalCitiesCount})
            </h2>
            <p className="text-xs text-slate-300">{t.onGroundCaveat}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 shrink-0 items-center justify-center rounded-xl bg-white/8 text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Inline Search + Active Price Tier + Sort bar */}
      <div className="space-y-2.5 border-b border-white/10 px-4 py-3">
        <div className="focus-pill flex min-h-11 items-center gap-2 rounded-xl bg-slate-900/90 px-3 ring-1 ring-white/15">
          <Search className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
          <input
            id="browse-search-input"
            type="text"
            data-inner-input
            value={listQuery}
            onChange={(e) => setListQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && listQuery) {
                e.preventDefault();
                e.stopPropagation();
                setListQuery('');
              }
            }}
            aria-label={t.browseSearchLabel}
            placeholder={t.browseSearchPlaceholder}
            data-testid="browse-search-input"
            className="w-full min-h-11 py-2.5 bg-transparent text-xs md:text-sm text-white placeholder:text-slate-300 focus:outline-none"
          />
          {listQuery && (
            <button
              type="button"
              onClick={() => setListQuery('')}
              aria-label={lang === 'it' ? 'Cancella ricerca' : 'Clear search'}
              className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <TierSwitcher
          tier={tier}
          lang={lang}
          onChange={onTierChange}
          compactDesktop
        />

        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="browse-sort-select"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-300"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-cyan-300" />
            <span>{t.sortLabel}:</span>
          </label>
          <select
            id="browse-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            className="min-h-11 md:min-h-9 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15"
          >
            <option value="trip">{t.sortCheapestTrip}</option>
            <option value="daily">{t.sortCheapestDay}</option>
            <option value="days">{t.sortShortest}</option>
            <option value="alpha">{t.sortAlpha}</option>
          </select>
        </div>
        <p className="sr-only" aria-live="polite">
          {filteredAndSorted.length} {t.sortedBy(sortLabelMap[sortBy])}
        </p>
      </div>

      {/* City List */}
      <div className="atlas-scroll flex-1 overflow-y-auto px-4 pt-3 pb-16 md:pb-5">
        {filteredAndSorted.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-sm font-bold text-amber-300">
              {listQuery.trim() ? t.browseSearchEmpty : t.noMatchesTitle}
            </p>
            <p className="mt-1.5 text-xs text-slate-300">
              {listQuery.trim()
                ? lang === 'it'
                  ? 'Prova un altro nome di città, paese o macro-zona.'
                  : 'Try another city, country, or macro-zone name.'
                : t.noMatchesHint}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {listQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setListQuery('')}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-bold text-white ring-1 ring-white/20 hover:bg-white/18 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  {t.resetShort}
                </button>
              )}
              {filtersActive && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-cyan-400/20 px-4 py-2 text-xs font-bold text-cyan-100 ring-1 ring-cyan-400/50 hover:bg-cyan-400/30 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.resetFilters}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredAndSorted.map((city) => {
              const total = getCityTripCostEur(city, tier, city.idealDays);
              const daily = getCityDailyCostEur(city, tier);
              const zone = ZONE_MAP[city.zoneId];
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    onSelectCity(city);
                  }}
                  className="group flex min-h-16 w-full items-center justify-between gap-2.5 rounded-2xl bg-white/4 p-2.5 text-left ring-1 ring-white/8 transition hover:bg-white/10 hover:ring-cyan-400/40 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                      <CityPhoto
                        city={city}
                        lang={lang}
                        variant="thumb"
                        className="h-full w-full"
                      />
                      <span
                        className={`absolute right-0.5 bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950/90 ${
                          city.isCapital ? 'text-amber-300' : 'text-cyan-300'
                        }`}
                      >
                        {city.isCapital ? (
                          <Crown className="h-2.5 w-2.5" />
                        ) : (
                          <Sparkles className="h-2.5 w-2.5" />
                        )}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold text-white group-hover:text-cyan-200 transition">
                        {city.name[lang]}
                      </p>
                      <p className="flex items-center gap-1 truncate text-xs text-slate-200">
                        <MapPin className="h-3 w-3 shrink-0 text-cyan-300" />
                        <span className="truncate">{city.country[lang]}</span>
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-300">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: zone.color }}
                        />
                        <span className="truncate">{zone.shortName[lang]}</span>
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-mono text-sm font-bold text-emerald-300">
                      {formatMoney(total, currency, lang)}
                    </p>
                    <p className="flex items-center justify-end gap-1 font-mono text-xs text-slate-300">
                      <Clock className="h-3 w-3 text-amber-300" />
                      <span>
                        {t.daysShort(city.idealDays)} · {formatMoney(daily, currency, lang)}
                        {shortRate}
                      </span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {open && isMobile && (
        <motion.div
          key="browse-backdrop"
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
            key="browse-sheet"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="browse-list-title"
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
            className="glass-panel fixed inset-x-0 bottom-0 z-50 flex h-[84dvh] flex-col rounded-t-3xl"
          >
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="flex shrink-0 cursor-grab justify-center py-3 touch-none active:cursor-grabbing"
              aria-hidden="true"
            >
              <span className="h-1.5 w-11 rounded-full bg-white/30" />
            </div>
            {inner}
          </motion.aside>
        ) : (
          <motion.aside
            key="browse-panel"
            ref={dialogRef}
            role="region"
            aria-labelledby="browse-list-title"
            tabIndex={-1}
            initial={{ x: -410, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -410, opacity: 0, transition: { duration: 0.18 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="glass-panel fixed top-20 bottom-16 left-4 z-25 w-[390px] overflow-hidden rounded-3xl"
          >
            {inner}
          </motion.aside>
        ))}
    </AnimatePresence>
  );
}
