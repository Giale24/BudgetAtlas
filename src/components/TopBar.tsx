import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Compass,
  Crown,
  Globe2,
  HelpCircle,
  List,
  Luggage,
  MapPin,
  Plus,
  Scale,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import { CURRENCY_RATES, TIER_LABELS, UI_COPY } from '../i18n/translations';
import { ZONES } from '../data/zones';
import type {
  City,
  CurrencyCode,
  GlobeColorMode,
  Language,
  TravelTier,
  ZoneId,
  ZoneMeta,
} from '../types/atlas';
import { formatMoney, getCityTripCostEur, normalizeQuery } from '../utils/costs';
import { CityPhoto } from './CityPhoto';
import { TierSwitcher } from './TierSwitcher';

const DEFAULT_SUGGESTED_ZONES: ZoneId[] = [
  'western-europe',
  'east-asia',
  'north-america',
  'southeast-asia',
];

const DEFAULT_SUGGESTED_CITIES = [
  'rome',
  'tokyo',
  'new-york',
  'bangkok',
  'marrakech',
  'sydney',
];

type SearchNavItem =
  | { kind: 'zone'; zone: ZoneMeta; optionId: string }
  | { kind: 'city'; city: City; optionId: string };

interface TopBarProps {
  cities: City[];
  lang: Language;
  currency: CurrencyCode;
  tier: TravelTier;
  colorMode: GlobeColorMode;
  isMobile: boolean;
  isAnyModalOpen: boolean;
  compareCount: number;
  tripCount: number;
  activeFilterCount: number;
  filterOpen: boolean;
  browseOpen: boolean;
  compareOpen: boolean;
  tripOpen: boolean;
  helpOpen: boolean;
  onResetHome: () => void;
  onToggleFilter: () => void;
  onLangChange: (lang: Language) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onChangeTier: (tier: TravelTier) => void;
  onToggleHelp: () => void;
  onSelectCity: (city: City) => void;
  onSelectZone: (zone: ZoneMeta) => void;
  onOpenBrowseList: () => void;
  onOpenCompare: () => void;
  onOpenTrip: () => void;
  onOpenAddCity?: () => void;
}

export function TopBar({
  cities,
  lang,
  currency,
  tier,
  colorMode,
  isMobile,
  isAnyModalOpen,
  compareCount,
  tripCount,
  activeFilterCount,
  filterOpen,
  browseOpen,
  compareOpen,
  tripOpen,
  helpOpen,
  onResetHome,
  onToggleFilter,
  onLangChange,
  onCurrencyChange,
  onChangeTier,
  onToggleHelp,
  onSelectCity,
  onSelectZone,
  onOpenBrowseList,
  onOpenCompare,
  onOpenTrip,
  onOpenAddCity,
}: TopBarProps) {
  const t = UI_COPY[lang];
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(-1);
  const [mobileTierOpen, setMobileTierOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mobileTierPopoverRef = useDialog<HTMLDivElement>({
    open: mobileTierOpen,
    onClose: () => setMobileTierOpen(false),
    trapFocus: false,
    restoreFocus: true,
    closeOnOutsidePointer: true,
    ignoreOutsideSelector: '[data-mobile-tier-trigger]',
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isAnyModalOpen) return;
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setSearchFocused(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAnyModalOpen]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = normalizeQuery(query);
    if (!q) {
      const zoneById = new Map(ZONES.map((z) => [z.id, z]));
      const cityById = new Map(cities.map((c) => [c.id, c]));
      const curatedZones = DEFAULT_SUGGESTED_ZONES.map((id) => zoneById.get(id)).filter(
        (z): z is ZoneMeta => Boolean(z)
      );
      const curatedCities = DEFAULT_SUGGESTED_CITIES.map((id) => cityById.get(id)).filter(
        (c): c is City => Boolean(c)
      );
      return {
        zones: curatedZones.length > 0 ? curatedZones : ZONES.slice(0, 4),
        cities: curatedCities.length > 0 ? curatedCities : cities.slice(0, 6),
      };
    }
    const matchedZones = ZONES.filter(
      (z) =>
        normalizeQuery(z.name.it).includes(q) ||
        normalizeQuery(z.name.en).includes(q) ||
        normalizeQuery(z.shortName.it).includes(q) ||
        normalizeQuery(z.shortName.en).includes(q)
    );
    const matchedCities = cities
      .filter(
        (c) =>
          normalizeQuery(c.name.it).includes(q) ||
          normalizeQuery(c.name.en).includes(q) ||
          normalizeQuery(c.country.it).includes(q) ||
          normalizeQuery(c.country.en).includes(q) ||
          normalizeQuery(c.countryIsoA3).includes(q)
      )
      .slice(0, 8);
    return { zones: matchedZones, cities: matchedCities };
  }, [query, cities]);

  const navItems = useMemo<SearchNavItem[]>(() => {
    const list: SearchNavItem[] = [];
    for (const zone of searchResults.zones) {
      list.push({ kind: 'zone', zone, optionId: `atlas-search-opt-zone-${zone.id}` });
    }
    for (const city of searchResults.cities) {
      list.push({ kind: 'city', city, optionId: `atlas-search-opt-city-${city.id}` });
    }
    return list;
  }, [searchResults]);

  useEffect(() => {
    setHighlightedIdx(-1);
  }, [query, searchFocused]);

  const activeOptionId =
    searchFocused && highlightedIdx >= 0 && highlightedIdx < navItems.length
      ? navItems[highlightedIdx].optionId
      : undefined;

  const selectNavItem = (item: SearchNavItem) => {
    if (item.kind === 'zone') {
      onSelectZone(item.zone);
    } else {
      onSelectCity(item.city);
    }
    setSearchFocused(false);
    setQuery('');
    inputRef.current?.blur();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      if (searchFocused || query) {
        // Consume Escape completely so parent/background side drawers stay open while closing search
        e.preventDefault();
        e.stopPropagation();
        e.nativeEvent.stopImmediatePropagation();
        setSearchFocused(false);
        setQuery('');
        inputRef.current?.blur();
      }
      return;
    }
    if (e.key === 'Tab') {
      setSearchFocused(false);
      setQuery('');
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!searchFocused) setSearchFocused(true);
      if (navItems.length > 0) {
        setHighlightedIdx((prev) => (prev + 1) % navItems.length);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (navItems.length > 0) {
        setHighlightedIdx((prev) => (prev <= 0 ? navItems.length - 1 : prev - 1));
      }
      return;
    }
    if (e.key === 'Enter' && searchFocused && navItems.length > 0) {
      e.preventDefault();
      const target = navItems[highlightedIdx >= 0 ? highlightedIdx : 0];
      if (target) selectNavItem(target);
    }
  };

  const currencies: CurrencyCode[] = ['EUR', 'USD', 'GBP'];
  const cycleCurrency = () => {
    const next = currencies[(currencies.indexOf(currency) + 1) % currencies.length];
    onCurrencyChange(next);
  };
  const zoneCount = searchResults.zones.length;

  const compareAriaLabel =
    compareCount > 0 ? `${t.compare} (${compareCount})` : t.compare;
  const tripAriaLabel = tripCount > 0 ? `${t.myTrip} (${tripCount})` : t.myTrip;

  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-30 p-3 md:p-4">
      <div className="mx-auto flex max-w-[1680px] flex-wrap md:flex-nowrap items-center justify-between gap-2 md:gap-3">
        {/* Clickable Brand Logo + Filter & Browse List Toggles */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 lg:gap-2">
          <button
            type="button"
            onClick={onResetHome}
            title={t.resetCamera}
            aria-label={`${t.appName} — ${t.resetCamera}`}
            className="glass-pill flex shrink-0 min-h-11 items-center gap-2 rounded-2xl px-2.5 sm:px-3 py-1.5 text-left transition hover:border-cyan-400/40 cursor-pointer"
          >
            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/25 via-sky-500/20 to-emerald-400/25 ring-1 ring-cyan-300/35">
              <Globe2 className="h-4.5 w-4.5 text-cyan-300" />
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="leading-tight min-w-0">
              <h1 className="whitespace-nowrap font-display text-sm md:text-base font-bold tracking-tight text-white">
                {t.appName}
              </h1>
              <p className="text-xs font-medium text-slate-300 truncate md:hidden xl:block">
                <span className="sm:hidden">{t.appSubtitleShort}</span>
                <span className="hidden sm:inline">{t.appSubtitle}</span>
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onToggleFilter}
            aria-expanded={filterOpen}
            aria-label={
              activeFilterCount > 0 ? `${t.filters} (${activeFilterCount})` : t.filters
            }
            title={t.filters}
            data-testid="toggle-filters-btn"
            className={`hidden md:inline-flex shrink-0 whitespace-nowrap min-h-10 items-center gap-1.5 lg:gap-2 rounded-2xl px-2.5 lg:px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              filterOpen
                ? 'bg-cyan-500/24 text-cyan-100 ring-1 ring-cyan-400/65'
                : 'glass-pill border-cyan-400/35 text-cyan-50 hover:border-cyan-300/60 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
            <span className="xl:hidden">{t.filtersShort}</span>
            <span className="hidden xl:inline">{t.filters}</span>
            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-400 px-1.5 font-mono text-xs font-bold text-slate-950">
                {activeFilterCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBrowseList}
            aria-expanded={browseOpen}
            aria-label={t.browseListTitle}
            title={t.browseListTitle}
            data-testid="open-browse-btn"
            data-focus-fallback
            className={`hidden md:inline-flex shrink-0 whitespace-nowrap min-h-10 items-center gap-1.5 rounded-2xl px-2.5 lg:px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              browseOpen
                ? 'bg-cyan-500/22 text-cyan-100 ring-1 ring-cyan-400/60'
                : 'glass-pill text-slate-200 hover:border-cyan-400/40 hover:text-white'
            }`}
          >
            <List className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
            <span>{t.browseList}</span>
          </button>
        </div>

        {/* Center Spotlight Search Combobox */}
        <div
          ref={containerRef}
          className="pointer-events-auto relative order-3 w-full md:order-2 md:flex-1 md:min-w-44 md:max-w-xs lg:max-w-sm xl:max-w-md min-w-0"
        >
          <div
            className={`glass-pill focus-pill flex items-center gap-2 rounded-2xl px-3.5 min-h-11 transition-all ${
              searchFocused ? 'border-cyan-400/60' : ''
            }`}
          >
            <Search className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              data-inner-input
              role="combobox"
              aria-label={t.searchAriaLabel}
              aria-expanded={searchFocused}
              aria-controls="atlas-search-listbox"
              aria-autocomplete="list"
              aria-activedescendant={activeOptionId}
              value={query}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder={isMobile ? t.searchPlaceholderMobile : t.searchPlaceholder}
              data-testid="search-input"
              className="w-full min-h-11 md:min-h-10 py-2.5 bg-transparent text-xs md:text-sm text-white placeholder:text-slate-300 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label={lang === 'it' ? 'Cancella ricerca' : 'Clear search'}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {searchFocused && (
              <motion.div
                id="atlas-search-listbox"
                role="listbox"
                tabIndex={-1}
                aria-label={t.searchAriaLabel}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                className="glass-panel atlas-scroll absolute top-full left-0 right-0 mt-2 max-h-[min(21rem,calc(100dvh-10rem))] overflow-y-auto rounded-2xl p-2 z-50"
              >
                {navItems.length === 0 ? (
                  <div className="px-3 py-6 text-center text-xs text-slate-300">
                    {t.searchNoResults}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {searchResults.zones.length > 0 && (
                      <div role="group" aria-labelledby="search-group-zones" className="pb-1">
                        <div
                          id="search-group-zones"
                          className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400"
                        >
                          {lang === 'it' ? 'Zone del Globo' : 'World Zones'}
                        </div>
                        <div className="flex flex-wrap gap-1.5 px-2 pt-0.5">
                          {searchResults.zones.map((zone, idx) => {
                            const isHighlighted = idx === highlightedIdx;
                            return (
                              <button
                                key={zone.id}
                                id={`atlas-search-opt-zone-${zone.id}`}
                                type="button"
                                role="option"
                                aria-selected={isHighlighted}
                                tabIndex={-1}
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => selectNavItem(navItems[idx])}
                                className={`inline-flex min-h-11 md:min-h-9 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                                  isHighlighted
                                    ? 'bg-cyan-400/25 text-white ring-1 ring-cyan-400/70'
                                    : 'bg-white/6 text-slate-100 ring-1 ring-white/12 hover:bg-white/14 hover:text-white'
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
                    )}

                    {searchResults.cities.length > 0 && (
                      <div role="group" aria-labelledby="search-group-cities">
                        <div
                          id="search-group-cities"
                          className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400"
                        >
                          {lang === 'it' ? 'Località' : 'Destinations'}
                        </div>
                        {searchResults.cities.map((city, idx) => {
                          const flatIdx = zoneCount + idx;
                          const total = getCityTripCostEur(city, tier, city.idealDays);
                          const isHighlighted = flatIdx === highlightedIdx;
                          return (
                            <button
                              key={city.id}
                              id={`atlas-search-opt-city-${city.id}`}
                              type="button"
                              role="option"
                              aria-selected={isHighlighted}
                              tabIndex={-1}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => selectNavItem(navItems[flatIdx])}
                              className={`flex min-h-12 w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                                isHighlighted
                                  ? 'bg-cyan-400/20 ring-1 ring-cyan-400/50'
                                  : 'hover:bg-white/8'
                              }`}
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
                                    className={`absolute right-0.5 bottom-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-slate-950/90 ${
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
                                  <p className="truncate text-xs text-slate-300">
                                    {city.country[lang]} · {t.idealDaysShort(city.idealDays)}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right shrink-0 pl-2">
                                <span className="font-mono text-xs font-semibold text-emerald-300">
                                  {formatMoney(total, currency, lang)}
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
          {/* Preferences cluster: single currency cycler below lg (saves 66px on tablets & fits 360px phones at 44x44), full 3-way group on lg+ */}
          <div className="glass-pill flex shrink-0 items-center gap-0.5 rounded-xl p-0.5">
            <button
              type="button"
              onClick={cycleCurrency}
              data-testid="mobile-currency-btn"
              aria-label={t.currencySwitchAria(CURRENCY_RATES[currency].label)}
              title={CURRENCY_RATES[currency].label}
              className="inline-flex lg:hidden min-h-11 min-w-11 md:min-h-8 md:min-w-8 items-center justify-center rounded-lg bg-white/14 font-mono text-xs font-bold text-white transition active:bg-white/22 hover:bg-white/20 cursor-pointer"
            >
              {CURRENCY_RATES[currency].symbol}
            </button>

            <div
              role="group"
              aria-label={lang === 'it' ? 'Valuta' : 'Currency'}
              className="hidden lg:flex items-center"
            >
              {currencies.map((cur) => (
                <button
                  key={cur}
                  type="button"
                  aria-pressed={currency === cur}
                  aria-label={CURRENCY_RATES[cur].label}
                  onClick={() => onCurrencyChange(cur)}
                  className={`inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg px-2 font-mono text-xs font-semibold transition cursor-pointer ${
                    currency === cur
                      ? 'bg-white/18 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                  title={CURRENCY_RATES[cur].label}
                >
                  {CURRENCY_RATES[cur].symbol}
                </button>
              ))}
            </div>

            <span className="h-4 w-px bg-white/15" aria-hidden="true" />

            <button
              type="button"
              onClick={() => onLangChange(lang === 'it' ? 'en' : 'it')}
              data-testid="lang-toggle-btn"
              aria-label={lang === 'it' ? 'Passa a inglese' : 'Switch to Italian'}
              title={lang === 'it' ? 'Passa a inglese' : 'Switch to Italian'}
              className="inline-flex shrink-0 whitespace-nowrap min-h-11 md:min-h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-bold tracking-wide text-slate-100 transition hover:bg-white/10 cursor-pointer"
            >
              <span className={lang === 'it' ? 'text-cyan-300' : 'text-slate-300'}>IT</span>
              <span className="text-slate-400">/</span>
              <span className={lang === 'en' ? 'text-cyan-300' : 'text-slate-300'}>EN</span>
            </button>
          </div>

          {/* Desktop Action Buttons (single-line, never wrap) */}
          <button
            type="button"
            onClick={onOpenCompare}
            aria-expanded={compareOpen}
            aria-label={compareAriaLabel}
            title={compareAriaLabel}
            data-testid="open-compare-btn"
            className={`hidden md:inline-flex shrink-0 whitespace-nowrap min-h-10 items-center gap-1.5 rounded-2xl px-2.5 lg:px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              compareOpen
                ? 'bg-violet-500/24 text-violet-100 ring-1 ring-violet-400/60'
                : 'glass-pill text-slate-100 hover:border-violet-400/50 hover:text-white'
            }`}
          >
            <Scale className="h-3.5 w-3.5 shrink-0 text-violet-300" />
            <span>{t.compare}</span>
            {compareCount > 0 && (
              <span className="rounded-full bg-violet-400/25 px-1.5 font-mono text-xs text-violet-200">
                {compareCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTrip}
            aria-expanded={tripOpen}
            aria-label={tripAriaLabel}
            title={tripAriaLabel}
            data-testid="open-trip-btn"
            className={`hidden md:inline-flex shrink-0 whitespace-nowrap min-h-10 items-center gap-1.5 rounded-2xl px-2.5 lg:px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              tripOpen
                ? 'bg-amber-500/22 text-amber-100 ring-1 ring-amber-400/60'
                : 'glass-pill text-slate-100 hover:border-amber-400/50 hover:text-white'
            }`}
          >
            <Luggage className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span className="xl:hidden">{t.myTripShort}</span>
            <span className="hidden xl:inline">{t.myTrip}</span>
            {tripCount > 0 && (
              <span className="rounded-full bg-amber-400/25 px-1.5 font-mono text-xs text-amber-200">
                {tripCount}
              </span>
            )}
          </button>

          {onOpenAddCity && (
            <button
              type="button"
              onClick={onOpenAddCity}
              aria-label={t.addCity}
              title={t.addCity}
              data-testid="open-add-city-btn"
              className="inline-flex min-h-11 md:min-h-10 items-center gap-1.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110 active:scale-95 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.6]" />
              <span className="hidden sm:inline">{t.addCity}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Pricing & Context Strip in flex flow below TopBar */}
      <div className="relative mt-2 flex flex-col items-center gap-1.5 md:hidden">
        <div className="pointer-events-auto glass-pill inline-flex max-w-full items-center gap-1.5 rounded-full px-1.5 py-0.5 text-xs">
          <button
            type="button"
            data-mobile-tier-trigger
            onClick={() => setMobileTierOpen((v) => !v)}
            data-testid="mobile-tier-pill"
            aria-expanded={mobileTierOpen}
            aria-label={`${t.priceTierLabel}: ${TIER_LABELS[lang][tier].label}`}
            className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-cyan-400/16 px-3 text-xs font-bold text-cyan-100 ring-1 ring-cyan-400/35 active:bg-cyan-400/25 cursor-pointer"
          >
            <span>{TIER_LABELS[lang][tier].label}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-cyan-300 transition-transform ${
                mobileTierOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          <span className="truncate text-xs text-slate-200">
            {t.pinLegendPassive}
          </span>
          <span className="h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />
          <button
            type="button"
            data-help-trigger
            onClick={onToggleHelp}
            aria-label={t.helpTitle}
            aria-expanded={helpOpen}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-slate-200 active:bg-white/10 cursor-pointer"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>

        <AnimatePresence>
          {mobileTierOpen && (
            <motion.div
              ref={mobileTierPopoverRef}
              role="dialog"
              aria-label={t.tierChoosePrompt}
              tabIndex={-1}
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.14 }}
              className="pointer-events-auto glass-panel w-full max-w-xs rounded-2xl p-2.5 shadow-2xl"
            >
              <p className="mb-1.5 px-1 text-xs font-semibold text-slate-200">
                {t.tierChoosePrompt}
              </p>
              <TierSwitcher
                tier={tier}
                lang={lang}
                onChange={(nextTier) => {
                  onChangeTier(nextTier);
                  setMobileTierOpen(false);
                }}
                testIdPrefix="mobile-popover-tier"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {colorMode === 'heatmap' && (
          <div className="pointer-events-auto glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs">
            <span className="text-emerald-300 font-medium">{t.legendLow}</span>
            <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500" />
            <span className="text-rose-300 font-medium">{t.legendHigh}</span>
          </div>
        )}
      </div>
    </header>
  );
}

export { Compass, MapPin };
