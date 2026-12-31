import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Crown,
  Globe2,
  MapPin,
  Plus,
  Scale,
  Search,
  SlidersHorizontal,
  Sparkles,
  Luggage,
  X,
} from 'lucide-react';
import { CURRENCY_RATES, TIER_LABELS, UI_COPY } from '../i18n/translations';
import { ZONES } from '../data/zones';
import type {
  City,
  CurrencyCode,
  Language,
  TravelTier,
  ZoneMeta,
} from '../types/atlas';
import { formatMoney, getCityTripCostEur } from '../utils/costs';
import { CityPhoto } from './CityPhoto';

interface TopBarProps {
  cities: City[];
  lang: Language;
  currency: CurrencyCode;
  tier: TravelTier;
  compareCount: number;
  tripCount: number;
  activeFilterCount: number;
  filterOpen: boolean;
  onToggleFilter: () => void;
  onLangChange: (lang: Language) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onTierChange: (tier: TravelTier) => void;
  onSelectCity: (city: City) => void;
  onSelectZone: (zone: ZoneMeta) => void;
  onOpenCompare: () => void;
  onOpenTrip: () => void;
  onOpenAddCity?: () => void;
}

export function TopBar({
  cities,
  lang,
  currency,
  tier,
  compareCount,
  tripCount,
  activeFilterCount,
  filterOpen,
  onToggleFilter,
  onLangChange,
  onCurrencyChange,
  onTierChange,
  onSelectCity,
  onSelectZone,
  onOpenCompare,
  onOpenTrip,
  onOpenAddCity,
}: TopBarProps) {
  const t = UI_COPY[lang];
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setSearchFocused(true);
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        zones: ZONES.slice(0, 4),
        cities: cities.slice(0, 6),
      };
    }
    const matchedZones = ZONES.filter(
      (z) =>
        z.name.it.toLowerCase().includes(q) ||
        z.name.en.toLowerCase().includes(q) ||
        z.shortName.it.toLowerCase().includes(q) ||
        z.shortName.en.toLowerCase().includes(q)
    );
    const matchedCities = cities
      .filter(
        (c) =>
          c.name.it.toLowerCase().includes(q) ||
          c.name.en.toLowerCase().includes(q) ||
          c.country.it.toLowerCase().includes(q) ||
          c.country.en.toLowerCase().includes(q) ||
          c.countryIsoA3.toLowerCase().includes(q)
      )
      .slice(0, 8);
    return { zones: matchedZones, cities: matchedCities };
  }, [query, cities]);

  const currencies: CurrencyCode[] = ['EUR', 'USD', 'GBP'];
  const tiers: TravelTier[] = ['budget', 'comfort', 'luxury'];

  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-30 p-3 md:p-4">
      <div className="mx-auto flex max-w-[1680px] flex-wrap md:flex-nowrap items-center justify-between gap-2 md:gap-3">
        {/* Brand + Filter Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="glass-pill flex items-center gap-2.5 rounded-2xl px-3.5 py-2">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/25 via-sky-500/20 to-emerald-400/25 ring-1 ring-cyan-300/35">
              <Globe2 className="h-4.5 w-4.5 text-cyan-300" />
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </div>
            <div className="leading-tight">
              <h1 className="font-display text-sm md:text-base font-bold tracking-tight text-white">
                {t.appName}
              </h1>
              <p className="hidden sm:block text-[10px] font-medium text-slate-400">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleFilter}
            data-testid="toggle-filters-btn"
            className={`hidden md:inline-flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
              filterOpen
                ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                : 'glass-pill text-slate-200 hover:border-cyan-400/40 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{t.filters}</span>
            {activeFilterCount > 0 && (
              <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-emerald-400 px-1 font-mono text-[10px] font-bold text-slate-950">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Center Spotlight Search */}
        <div
          ref={containerRef}
          className="pointer-events-auto relative order-3 w-full md:order-2 md:w-64 lg:w-76 xl:w-84 min-w-0"
        >
          <div
            className={`glass-pill flex items-center gap-2 rounded-2xl px-3.5 py-2 transition-all ${
              searchFocused
                ? 'ring-1 ring-cyan-400/60 shadow-[0_0_26px_rgba(56,189,248,0.22)]'
                : ''
            }`}
          >
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              data-testid="search-input"
              className="w-full bg-transparent text-xs md:text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="rounded-full p-0.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {searchFocused && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="glass-panel atlas-scroll absolute top-full left-0 right-0 mt-2 max-h-80 overflow-y-auto rounded-2xl p-2 z-50"
              >
                {searchResults.zones.length === 0 &&
                searchResults.cities.length === 0 ? (
                  <div className="px-3 py-6 text-center text-xs text-slate-400">
                    {t.searchNoResults}
                  </div>
                ) : (
                  <div className="space-y-1">
                    {searchResults.zones.length > 0 && (
                      <div className="pb-1">
                        <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {lang === 'it' ? 'Zone del Globo' : 'World Zones'}
                        </p>
                        <div className="flex flex-wrap gap-1.5 px-2 pt-0.5">
                          {searchResults.zones.map((zone) => (
                            <button
                              key={zone.id}
                              type="button"
                              onClick={() => {
                                onSelectZone(zone);
                                setSearchFocused(false);
                                setQuery('');
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10 transition hover:bg-white/12 hover:text-white cursor-pointer"
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: zone.color }}
                              />
                              {zone.shortName[lang]}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.cities.length > 0 && (
                      <div>
                        <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {lang === 'it' ? 'Località' : 'Destinations'}
                        </p>
                        {searchResults.cities.map((city) => {
                          const total = getCityTripCostEur(city, tier, city.idealDays);
                          return (
                            <button
                              key={city.id}
                              type="button"
                              onClick={() => {
                                onSelectCity(city);
                                setSearchFocused(false);
                                setQuery('');
                              }}
                              className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition hover:bg-white/8 cursor-pointer"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                                  <CityPhoto
                                    city={city}
                                    lang={lang}
                                    variant="thumb"
                                    className="h-full w-full"
                                  />
                                  <span
                                    className={`absolute right-0.5 bottom-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-slate-950/85 ${
                                      city.isCapital ? 'text-amber-300' : 'text-cyan-300'
                                    }`}
                                  >
                                    {city.isCapital ? (
                                      <Crown className="h-2 w-2" />
                                    ) : (
                                      <Sparkles className="h-2 w-2" />
                                    )}
                                  </span>
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-semibold text-white">
                                    {city.name[lang]}
                                  </p>
                                  <p className="truncate text-[11px] text-slate-400">
                                    {city.country[lang]} · {t.idealDaysShort(city.idealDays)}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right shrink-0 pl-2">
                                <span className="font-mono text-xs font-semibold text-emerald-300">
                                  {formatMoney(total, currency)}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Controls */}
        <div className="pointer-events-auto order-2 flex shrink-0 items-center gap-1.5 md:order-3">
          {/* Desktop Travel Tier Quick Switch (2xl+ only to keep 1440px crisp single-row) */}
          <div className="hidden 2xl:flex items-center rounded-2xl glass-pill p-1">
            {tiers.map((tierId) => {
              const active = tier === tierId;
              return (
                <button
                  key={tierId}
                  type="button"
                  onClick={() => onTierChange(tierId)}
                  className={`relative rounded-xl px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="topbar-tier-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-300 to-emerald-300"
                    />
                  )}
                  <span className="relative z-10">{TIER_LABELS[lang][tierId].label}</span>
                </button>
              );
            })}
          </div>

          {/* Currency selector */}
          <div className="glass-pill flex items-center rounded-xl p-0.5">
            {currencies.map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => onCurrencyChange(cur)}
                className={`rounded-lg px-2 py-1 font-mono text-[11px] font-semibold transition cursor-pointer ${
                  currency === cur
                    ? 'bg-white/15 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title={CURRENCY_RATES[cur].label}
              >
                {CURRENCY_RATES[cur].symbol}
              </button>
            ))}
          </div>

          {/* Bilingual IT / EN Toggle */}
          <button
            type="button"
            onClick={() => onLangChange(lang === 'it' ? 'en' : 'it')}
            data-testid="lang-toggle-btn"
            className="glass-pill flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold tracking-wide text-slate-100 transition hover:border-cyan-400/40 cursor-pointer"
            title="Switch language IT / EN"
          >
            <span className={lang === 'it' ? 'text-cyan-300' : 'text-slate-500'}>IT</span>
            <span className="text-slate-600">/</span>
            <span className={lang === 'en' ? 'text-cyan-300' : 'text-slate-500'}>EN</span>
          </button>

          {/* Desktop Action Buttons */}
          <button
            type="button"
            onClick={onOpenCompare}
            data-testid="open-compare-btn"
            className="hidden md:inline-flex items-center gap-1.5 rounded-2xl glass-pill px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-violet-400/50 hover:text-white cursor-pointer"
          >
            <Scale className="h-3.5 w-3.5 text-violet-300" />
            <span className="hidden lg:inline">{t.compare}</span>
            {compareCount > 0 && (
              <span className="rounded-full bg-violet-400/25 px-1.5 py-0.2 font-mono text-[10px] text-violet-200">
                {compareCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTrip}
            data-testid="open-trip-btn"
            className="hidden md:inline-flex items-center gap-1.5 rounded-2xl glass-pill px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-amber-400/50 hover:text-white cursor-pointer"
          >
            <Luggage className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden lg:inline">{t.myTrip}</span>
            {tripCount > 0 && (
              <span className="rounded-full bg-amber-400/25 px-1.5 font-mono text-[10px] text-amber-200">
                {tripCount}
              </span>
            )}
          </button>

          {onOpenAddCity && (
            <button
              type="button"
              onClick={onOpenAddCity}
              data-testid="open-add-city-btn"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-3 py-2 text-xs font-bold text-slate-950 shadow-[0_0_24px_rgba(52,211,153,0.35)] transition hover:brightness-110 active:scale-95 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.6]" />
              <span className="hidden sm:inline">{t.addCity}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

// Re-export icons used for convenience
export { Compass, MapPin };
