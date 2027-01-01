import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import {
  ArrowLeft,
  BedDouble,
  BookOpenCheck,
  Bus,
  Calendar,
  Camera,
  Check,
  Clock,
  Compass,
  Crown,
  ExternalLink,
  Gem,
  Info,
  Lightbulb,
  Link2,
  Luggage,
  MapPin,
  MessageSquareQuote,
  PiggyBank,
  RotateCcw,
  Scale,
  Sparkles,
  Ticket,
  Trash2,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import { CITY_PHOTOS } from '../data/cityImages';
import { CURRENCY_RATES, MONTH_NAMES, UI_COPY, VIBE_LABELS } from '../i18n/translations';
import { ZONE_MAP } from '../data/zones';
import type {
  City,
  CostBreakdown,
  CurrencyCode,
  Language,
  TravelTier,
} from '../types/atlas';
import {
  computeExactPercentages,
  formatMoney,
  getCityDailyCostEur,
  getCityTripCostEur,
  getScaledBreakdownEur,
} from '../utils/costs';
import { AnimatedNumber } from './AnimatedNumber';
import { CityPhoto } from './CityPhoto';
import { TierSwitcher } from './TierSwitcher';

type DetailTab = 'overview' | 'visit' | 'food' | 'culture';
const TAB_ORDER: DetailTab[] = ['overview', 'visit', 'food', 'culture'];

interface CityDrawerProps {
  city: City | null;
  isMobile: boolean;
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  isInCompare: boolean;
  savedTripDays: number | null;
  initialDays?: number | null;
  openedFromTrip?: boolean;
  openedFromBrowse?: boolean;
  onClose: () => void;
  onReturnToTrip?: () => void;
  onReturnToBrowse?: () => void;
  onTierChange: (tier: TravelTier) => void;
  onLangChange?: (lang: Language) => void;
  onCurrencyChange?: (currency: CurrencyCode) => void;
  onDaysChange?: (days: number) => void;
  onToggleCompare: (cityId: string) => void;
  onToggleTrip: (city: City, days: number) => void;
  onUpdateTripDays: (city: City, days: number) => void;
  onCopyLink: (days: number) => void;
  onOpenSources: () => void;
  onDeleteCustomCity?: (cityId: string) => void;
}

const CATEGORY_META: Array<{
  key: keyof CostBreakdown;
  color: string;
  barClass: string;
  icon: typeof BedDouble;
}> = [
  { key: 'accommodation', color: '#38bdf8', barClass: 'bg-sky-400', icon: BedDouble },
  { key: 'food', color: '#34d399', barClass: 'bg-emerald-400', icon: Utensils },
  { key: 'transport', color: '#fbbf24', barClass: 'bg-amber-400', icon: Bus },
  { key: 'activities', color: '#a78bfa', barClass: 'bg-violet-400', icon: Ticket },
  { key: 'extras', color: '#fb7185', barClass: 'bg-rose-400', icon: Wallet },
];

export function CityDrawer({
  city,
  isMobile,
  tier,
  currency,
  lang,
  isInCompare,
  savedTripDays,
  initialDays,
  openedFromTrip = false,
  openedFromBrowse = false,
  onClose,
  onReturnToTrip,
  onReturnToBrowse,
  onTierChange,
  onLangChange,
  onCurrencyChange,
  onDaysChange,
  onToggleCompare,
  onToggleTrip,
  onUpdateTripDays,
  onCopyLink,
  onOpenSources,
  onDeleteCustomCity,
}: CityDrawerProps) {
  const t = UI_COPY[lang];
  const [days, setDays] = useState<number>(initialDays ?? city?.idealDays ?? 4);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const dragControls = useDragControls();
  const dialogRef = useDialog<HTMLElement>({
    open: Boolean(city),
    onClose,
    trapFocus: isMobile,
    initialFocusSelector: '#city-drawer-title',
  });

  useEffect(() => {
    if (city) {
      const nextDays = initialDays ?? savedTripDays ?? city.idealDays;
      setDays(nextDays);
      onDaysChange?.(nextDays);
      setActiveTab('overview');
    }
  }, [city?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateDays = (next: number) => {
    setDays(next);
    onDaysChange?.(next);
  };

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [city?.id, activeTab]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_ORDER.indexOf(activeTab);
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TAB_ORDER.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TAB_ORDER.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      const nextTab = TAB_ORDER[nextIdx];
      setActiveTab(nextTab);
      document.getElementById(`city-tab-btn-${nextTab}`)?.focus();
    }
  };

  const renderDrawerInner = (currentCity: City) => {
    const isInTrip = savedTripDays !== null;
    const needsTripDaysUpdate = isInTrip && savedTripDays !== days;

    const dailyEur = getCityDailyCostEur(currentCity, tier);
    const totalEur = getCityTripCostEur(currentCity, tier, days);
    const scaledBreakdown = getScaledBreakdownEur(currentCity, tier, days);
    const dailyBreakdown = currentCity.dailyCostsEur[tier];
    const exactPcts = computeExactPercentages(dailyBreakdown);
    const totalVisitHours = currentCity.mustVisit.reduce(
      (s, item) => s + item.durationHours,
      0
    );
    const maxSliderDays = Math.max(21, currentCity.maxDays + 4);
    const idealSliderPct = Math.max(
      8,
      Math.min(90, ((currentCity.idealDays - 1) / Math.max(1, maxSliderDays - 1)) * 100)
    );
    const zoneMeta = ZONE_MAP[currentCity.zoneId];

    const tabs: Array<{ id: DetailTab; label: string; icon: typeof Info }> = [
      { id: 'overview', label: t.tabs.overview, icon: Info },
      { id: 'visit', label: t.tabs.visit, icon: Compass },
      { id: 'food', label: t.tabs.food, icon: Utensils },
      { id: 'culture', label: t.tabs.culture, icon: Lightbulb },
    ];

    const daysValueText =
      days === currentCity.idealDays
        ? `${days} ${t.daysUnit(days)} (${t.idealDaysLabel})`
        : `${days} ${t.daysUnit(days)}`;

    const bestMonthLabels = currentCity.bestMonths
      .map((m) => MONTH_NAMES[lang][m - 1])
      .filter(Boolean)
      .join(', ');

    const photoCreditUrl = CITY_PHOTOS[currentCity.id]?.creditUrl;

    return (
      <div className="flex h-full flex-col overflow-hidden" data-testid="city-drawer">
        {/* Back navigation bar (rendered only when arriving from Trip or Browse) */}
        {((openedFromTrip && onReturnToTrip) || (openedFromBrowse && onReturnToBrowse)) && (
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4 py-1">
            {openedFromTrip && onReturnToTrip ? (
              <button
                type="button"
                onClick={onReturnToTrip}
                className="inline-flex min-h-11 md:min-h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/12 hover:text-amber-200 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {lang === 'it' ? 'Torna al mio itinerario' : 'Back to my itinerary'}
                </span>
              </button>
            ) : openedFromBrowse && onReturnToBrowse ? (
              <button
                type="button"
                onClick={onReturnToBrowse}
                className="inline-flex min-h-11 md:min-h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/12 hover:text-cyan-200 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{t.backToList}</span>
              </button>
            ) : null}
          </div>
        )}

        {/* Compact Visual Hero Header with Real City Photo */}
        <div className="relative shrink-0 border-b border-white/10 px-4 pt-2.5 sm:pt-3 pb-3">
          <div
            className="relative h-32 sm:h-36 w-full overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-lg"
            data-testid="city-hero-photo"
          >
            <CityPhoto
              city={currentCity}
              lang={lang}
              variant="hero"
              className="h-full w-full"
            />

            {/* Top overlay badges + accessible close button */}
            <div className="absolute inset-x-2.5 top-2.5 z-10 flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${
                    currentCity.isCapital
                      ? 'bg-amber-950/90 text-amber-300 ring-1 ring-amber-400/50'
                      : 'bg-cyan-950/90 text-cyan-200 ring-1 ring-cyan-400/50'
                  }`}
                >
                  {currentCity.isCapital ? (
                    <Crown className="h-3 w-3" />
                  ) : (
                    <Sparkles className="h-3 w-3" />
                  )}
                  {currentCity.isCapital ? t.capital : t.iconic}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/85 px-2.5 py-0.5 text-xs font-semibold text-slate-100 ring-1 ring-white/15">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: zoneMeta.color }}
                  />
                  {zoneMeta.shortName[lang]}
                </span>
                {currentCity.isCustom && (
                  <span className="rounded-full bg-emerald-950/90 px-2 py-0.5 text-xs font-bold text-emerald-300 ring-1 ring-emerald-400/40">
                    {t.customBadge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                data-testid="close-city-drawer-btn"
                className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 items-center justify-center rounded-xl bg-slate-950/85 text-slate-100 ring-1 ring-white/20 transition hover:bg-slate-900 hover:text-white cursor-pointer"
                aria-label={t.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Bottom title overlay on photo */}
            <div className="pointer-events-none absolute inset-x-3 bottom-2 z-10 pr-4">
              <h2
                id="city-drawer-title"
                tabIndex={-1}
                className="truncate font-display text-lg sm:text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] outline-none"
              >
                {currentCity.name[lang]}
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-slate-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]">
                <MapPin className="h-3 w-3 text-cyan-300" />
                <span>{currentCity.country[lang]}</span>
              </p>
            </div>
          </div>

          <p className="mt-2 px-1 text-xs italic leading-snug text-slate-200 line-clamp-2">
            “{currentCity.tagline[lang]}”
          </p>

          {/* Single-line Action Row (clean on both 360px mobile & desktop) */}
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              aria-pressed={isInCompare}
              onClick={() => onToggleCompare(currentCity.id)}
              data-testid="drawer-compare-btn"
              className={`inline-flex min-h-11 md:min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                isInCompare
                  ? 'bg-violet-500/30 text-violet-100 ring-1 ring-violet-400/60'
                  : 'bg-white/8 text-slate-100 ring-1 ring-white/14 hover:bg-white/14'
              }`}
            >
              <Scale className="h-3.5 w-3.5 shrink-0" />
              <span>{isInCompare ? t.inCompare : t.addToCompare}</span>
            </button>

            {needsTripDaysUpdate ? (
              <div className="flex flex-1 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdateTripDays(currentCity, days)}
                  data-testid="drawer-trip-update-btn"
                  className="inline-flex min-h-11 md:min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-400/25 px-2 sm:px-2.5 py-2 text-xs font-bold text-amber-100 ring-1 ring-amber-400/60 transition hover:bg-amber-400/35 cursor-pointer"
                >
                  <Luggage className="h-3.5 w-3.5 shrink-0" />
                  <span className="sm:hidden">
                    {lang === 'it' ? `Aggiorna (${days}g)` : `Update (${days}d)`}
                  </span>
                  <span className="hidden sm:inline">{t.updateTripDays(days)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTrip(currentCity, days)}
                  aria-label={lang === 'it' ? 'Rimuovi dal viaggio' : 'Remove from trip'}
                  className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 items-center justify-center rounded-xl bg-rose-500/18 text-rose-200 ring-1 ring-rose-400/40 hover:bg-rose-500/28 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-pressed={isInTrip}
                onClick={() => onToggleTrip(currentCity, days)}
                data-testid="drawer-trip-btn"
                className={`inline-flex min-h-11 md:min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  isInTrip
                    ? 'bg-amber-400/25 text-amber-100 ring-1 ring-amber-400/60'
                    : 'bg-gradient-to-r from-cyan-400/22 to-emerald-400/22 text-emerald-100 ring-1 ring-emerald-400/45 hover:brightness-115'
                }`}
              >
                <Luggage className="h-3.5 w-3.5 shrink-0" />
                <span className="sm:hidden">
                  {isInTrip
                    ? lang === 'it'
                      ? 'Nel Viaggio'
                      : 'In Trip'
                    : lang === 'it'
                      ? '+ Viaggio'
                      : '+ Trip'}
                </span>
                <span className="hidden sm:inline">
                  {isInTrip ? t.inTrip : t.addToTrip}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onCopyLink(days)}
              data-testid="drawer-copy-link-btn"
              aria-label={t.copyLink}
              title={t.copyLink}
              className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 shrink-0 items-center justify-center rounded-xl bg-white/8 text-slate-200 ring-1 ring-white/14 transition hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <Link2 className="h-4 w-4" />
            </button>

            {currentCity.isCustom && onDeleteCustomCity && (
              <button
                type="button"
                onClick={() => onDeleteCustomCity(currentCity.id)}
                aria-label={t.deleteCustom}
                className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/35 transition hover:bg-rose-500/25 cursor-pointer"
                title={t.deleteCustom}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Accessible Tab Bar with ArrowLeft / ArrowRight / Home / End navigation */}
        <div className="shrink-0 border-b border-white/10 px-4 py-1.5">
          <div
            role="tablist"
            aria-label={lang === 'it' ? 'Sezioni città' : 'Destination sections'}
            onKeyDown={handleTabKeyDown}
            className="grid grid-cols-4 gap-1 rounded-2xl bg-white/6 p-1"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`city-tab-btn-${tab.id}`}
                  aria-selected={active}
                  aria-controls={`city-tabpanel-${tab.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  data-testid={`city-tab-${tab.id}`}
                  className={`relative flex min-h-11 md:min-h-9 flex-col sm:flex-row items-center justify-center gap-1 rounded-xl py-1.5 px-1.5 text-xs font-semibold transition cursor-pointer ${
                    active ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="city-drawer-tab"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-white/16 ring-1 ring-white/25"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10 truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div
          ref={scrollContainerRef}
          role="tabpanel"
          id={`city-tabpanel-${activeTab}`}
          aria-labelledby={`city-tab-btn-${activeTab}`}
          className="atlas-scroll flex-1 overflow-y-auto px-4 sm:px-5 pt-3.5 pb-16 md:pb-5"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-4"
              >
                {/* Proportional Budget Calculator Card (tighter above-the-fold rhythm) */}
                <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/75 to-cyan-950/40 p-3.5 sm:p-4 ring-1 ring-cyan-400/25">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-300">
                        {t.totalForDays(days)}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                        <AnimatedNumber
                          value={totalEur}
                          formatter={(val) => formatMoney(val, currency, lang)}
                          className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-white"
                        />
                        <span className="font-mono text-xs text-emerald-300">
                          ({formatMoney(dailyEur, currency, lang)}
                          {t.perDayShort})
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-slate-300">
                        {t.onGroundCaveat}
                      </p>
                    </div>
                    {days !== currentCity.idealDays ? (
                      <button
                        type="button"
                        onClick={() => updateDays(currentCity.idealDays)}
                        className="inline-flex min-h-11 md:min-h-8 shrink-0 items-center gap-1 rounded-full bg-amber-400/18 px-3 py-1 text-xs font-semibold text-amber-200 ring-1 ring-amber-400/40 hover:bg-amber-400/28 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>{t.daysShort(currentCity.idealDays)}</span>
                      </button>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-semibold text-amber-200 ring-1 ring-amber-400/35">
                        <Clock className="h-3 w-3" />
                        {lang === 'it' ? 'Ideale' : 'Ideal'}
                      </span>
                    )}
                  </div>

                  {/* Shared Tier Switcher */}
                  <div className="mt-2.5">
                    <TierSwitcher
                      tier={tier}
                      lang={lang}
                      onChange={onTierChange}
                      testIdPrefix="drawer-tier"
                      compactDesktop
                    />
                  </div>

                  {/* Proportional Days Slider */}
                  <div className="mt-2.5">
                    <label htmlFor="city-days-slider" className="sr-only">
                      {t.adjustDuration} ({currentCity.name[lang]})
                    </label>
                    <input
                      id="city-days-slider"
                      aria-label={`${t.adjustDuration} (${currentCity.name[lang]})`}
                      aria-valuetext={daysValueText}
                      type="range"
                      min={1}
                      max={maxSliderDays}
                      step={1}
                      value={days}
                      data-testid="days-slider"
                      onChange={(e) => updateDays(Number(e.target.value))}
                      className="atlas-range w-full"
                    />
                    <div className="relative mt-0.5 h-4 font-mono text-xs text-slate-300">
                      <span className="absolute left-0">{t.daysShort(1)}</span>
                      <span
                        className="absolute -translate-x-1/2 whitespace-nowrap text-amber-300"
                        style={{ left: `${idealSliderPct}%` }}
                      >
                        ★ {t.daysShort(currentCity.idealDays)}
                      </span>
                      <span className="absolute right-0">{t.daysShort(maxSliderDays)}</span>
                    </div>
                  </div>

                  {/* Stacked Bar + Exact 100% Breakdown List */}
                  <div className="mt-3">
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      {CATEGORY_META.map(({ key, barClass }) => (
                        <motion.div
                          key={key}
                          initial={{ width: 0 }}
                          animate={{ width: `${exactPcts[key]}%` }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          className={barClass}
                          title={`${t.categories[key]}: ${exactPcts[key]}%`}
                        />
                      ))}
                    </div>

                    <div className="mt-2.5 space-y-1.5">
                      {CATEGORY_META.map(({ key, color, icon: Icon }) => (
                        <div
                          key={key}
                          className="flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 text-slate-100">
                            <span
                              className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/8"
                              style={{ color }}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span>{t.categories[key]}</span>
                            <span className="font-mono text-xs text-slate-300">
                              {exactPcts[key]}%
                            </span>
                          </div>
                          <div className="text-right font-mono">
                            <span className="font-semibold text-white">
                              {formatMoney(scaledBreakdown[key], currency, lang)}
                            </span>
                            <span className="ml-1.5 text-xs text-slate-300">
                              ({formatMoney(dailyBreakdown[key], currency, lang)}
                              {t.perDayShort})
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Overview & Ideal Pace */}
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-100">
                    {currentCity.overview[lang]}
                  </p>
                  <div className="rounded-xl bg-amber-400/12 p-3 ring-1 ring-amber-400/30">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
                      {t.idealPaceTitle} ({currentCity.idealDays} {t.daysUnit(currentCity.idealDays)})
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-100">
                      {currentCity.ideas.idealPaceNote[lang]}
                    </p>
                  </div>
                </div>

                {/* Best Months Heatmap (non-color Check icon + screen-reader labels!) */}
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                      {t.bestTimeTitle}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      {lang === 'it' ? 'Consigliati' : 'Best'}
                    </span>
                  </div>
                  <p className="sr-only">
                    {lang === 'it'
                      ? `Mesi consigliati: ${bestMonthLabels}`
                      : `Recommended months: ${bestMonthLabels}`}
                  </p>
                  <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                    {MONTH_NAMES[lang].map((mName, idx) => {
                      const isBest = currentCity.bestMonths.includes(idx + 1);
                      return (
                        <div
                          key={mName}
                          aria-label={
                            isBest
                              ? `${mName} — ${lang === 'it' ? 'periodo migliore' : 'best time'}`
                              : mName
                          }
                          className={`inline-flex items-center justify-center gap-0.5 rounded-lg py-1 text-center font-mono text-xs font-semibold ${
                            isBest
                              ? 'bg-emerald-400/25 text-emerald-100 ring-1 ring-emerald-400/55'
                              : 'bg-white/5 text-slate-400'
                          }`}
                        >
                          {isBest && (
                            <Check className="h-3 w-3 shrink-0 text-emerald-300" aria-hidden="true" />
                          )}
                          <span>{mName}</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-slate-300">
                    {currentCity.bestSeasonNote[lang]}
                  </p>
                </div>

                {/* Vibes */}
                <div className="flex flex-wrap gap-1.5">
                  {currentCity.vibes.map((vibe) => (
                    <span
                      key={vibe}
                      className="rounded-full bg-white/8 px-3 py-1 text-xs font-medium text-slate-100 ring-1 ring-white/12"
                    >
                      {VIBE_LABELS[lang][vibe]}
                    </span>
                  ))}
                </div>

                {/* Verified Data Sources Card */}
                <div
                  data-testid="city-sources-card"
                  className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                      <BookOpenCheck className="h-3.5 w-3.5" />
                      <span>{t.citySourcesTitle}</span>
                    </div>
                    {currentCity.dataUpdated && (
                      <span className="rounded-full bg-emerald-400/18 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-200">
                        {currentCity.dataUpdated}
                      </span>
                    )}
                  </div>

                  {currentCity.sources && currentCity.sources.length > 0 ? (
                    <div className="space-y-1.5">
                      {currentCity.sources.map((src) => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-2 rounded-xl bg-black/30 px-3 py-2.5 ring-1 ring-white/10 transition hover:bg-white/10 hover:ring-cyan-400/45"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-semibold text-white group-hover:text-cyan-200 transition">
                                {src.name}
                              </span>
                              <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs font-semibold text-slate-200">
                                {t.sourceTypes[src.type]}
                              </span>
                            </div>
                            {src.note && (
                              <p className="mt-0.5 text-xs text-slate-300">
                                {src.note[lang]}
                              </p>
                            )}
                          </div>
                          <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300 group-hover:text-cyan-300 transition" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-300">
                      {t.citySourcesCustomNote}
                    </p>
                  )}

                  {photoCreditUrl && (
                    <a
                      href={photoCreditUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 md:min-h-8 w-full items-center justify-between gap-2 rounded-xl bg-black/25 px-3 py-1.5 text-xs text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Camera className="h-3.5 w-3.5 text-cyan-300" />
                        <span>
                          {lang === 'it'
                            ? 'Foto città: Wikimedia Commons'
                            : 'City photo: Wikimedia Commons'}
                        </span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-300" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={onOpenSources}
                    className="min-h-11 md:min-h-10 w-full rounded-xl bg-white/8 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20 cursor-pointer"
                  >
                    {t.openMethodology} →
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'visit' && (
              <motion.div
                key="visit"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between rounded-xl bg-cyan-400/12 px-3.5 py-2.5 ring-1 ring-cyan-400/30">
                  <span className="text-xs font-semibold text-cyan-100">
                    {t.mustVisitSummary(currentCity.mustVisit.length, totalVisitHours)}
                  </span>
                  <span className="font-mono text-xs text-slate-200">
                    {currentCity.idealDays} {t.daysUnit(currentCity.idealDays)}
                  </span>
                </div>

                {currentCity.mustVisit.map((spot) => (
                  <div
                    key={spot.name.en}
                    className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/8"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                          {spot.category[lang]}
                        </span>
                        <h3 className="mt-0.5 font-display text-sm font-bold text-white">
                          {spot.name[lang]}
                        </h3>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className="rounded-lg bg-emerald-400/18 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-200">
                          {spot.estimatedCostEur === 0
                            ? t.freeEntry
                            : formatMoney(spot.estimatedCostEur, currency, lang)}
                        </span>
                        <span className="flex items-center gap-1 font-mono text-xs text-slate-300">
                          <Clock className="h-3 w-3" />~{spot.durationHours}h
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200">
                      {spot.description[lang]}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'food' && (
              <motion.div
                key="food"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-3"
              >
                {currentCity.foodGuide.map((item) => (
                  <div
                    key={item.dish.en}
                    className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-sm font-bold text-white">
                        {item.dish[lang]}
                      </h3>
                      <span className="shrink-0 rounded-lg bg-amber-400/18 px-2 py-0.5 font-mono text-xs font-semibold text-amber-200">
                        ~{formatMoney(item.avgPriceEur, currency, lang)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                      {item.description[lang]}
                    </p>
                    <div className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-black/30 px-3 py-2 text-xs text-slate-200">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                      <span>
                        <strong className="text-white">{t.whereToTry}:</strong>{' '}
                        {item.whereToTry[lang]}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'culture' && (
              <motion.div
                key="culture"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-4"
              >
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-100">
                    {currentCity.culture.summary[lang]}
                  </p>

                  <div className="rounded-xl bg-violet-500/15 p-3 ring-1 ring-violet-400/30">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-200">
                        <MessageSquareQuote className="h-3.5 w-3.5" />
                        {t.usefulPhrase}
                      </span>
                      <span className="font-mono text-xs text-slate-300">
                        {t.localCurrency}: {currentCity.culture.localCurrency}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-base font-bold text-white">
                      “{currentCity.culture.phrase.local}”
                    </p>
                    {currentCity.culture.phrase.pronunciation && (
                      <p className="font-mono text-xs text-violet-200">
                        [{currentCity.culture.phrase.pronunciation}]
                      </p>
                    )}
                    <p className="mt-0.5 text-xs text-slate-200">
                      → {currentCity.culture.phrase.meaning[lang]}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      {t.localCustoms}
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {currentCity.culture.customs.map((custom, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-100"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{custom[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <Gem className="h-3.5 w-3.5" />
                    {t.hiddenGems}
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {currentCity.ideas.hiddenGems.map((gem, i) => (
                      <li key={i} className="text-xs leading-relaxed text-slate-100">
                        • {gem[lang]}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                    <Compass className="h-3.5 w-3.5" />
                    {t.dayTrips}
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {currentCity.ideas.dayTrips.map((trip, i) => (
                      <li key={i} className="text-xs leading-relaxed text-slate-100">
                        • {trip[lang]}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-emerald-500/12 p-4 ring-1 ring-emerald-400/30">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <PiggyBank className="h-3.5 w-3.5" />
                    {t.savingTips}
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {currentCity.ideas.savingTips.map((tip, i) => (
                      <li key={i} className="text-xs leading-relaxed text-slate-100">
                        • {tip[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {city && isMobile && (
        <motion.div
          key="city-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/75"
        />
      )}
      {city &&
        (isMobile ? (
          <motion.aside
            ref={dialogRef}
            key="city-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="city-drawer-title"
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
            className="glass-panel fixed inset-x-0 bottom-0 z-50 flex h-[86dvh] flex-col rounded-t-3xl"
          >
            <div className="relative flex shrink-0 items-center justify-between px-4 pt-1.5 pb-1">
              <div className="w-24" aria-hidden="true" />
              <div
                onPointerDown={(e) => dragControls.start(e)}
                className="flex flex-1 cursor-grab justify-center py-2.5 touch-none active:cursor-grabbing"
                aria-hidden="true"
              >
                <span className="h-1.5 w-11 rounded-full bg-white/30" />
              </div>
              <div className="flex w-24 items-center justify-end gap-1">
                {onCurrencyChange && (
                  <button
                    type="button"
                    onClick={() => {
                      const list: CurrencyCode[] = ['EUR', 'USD', 'GBP'];
                      onCurrencyChange(list[(list.indexOf(currency) + 1) % list.length]);
                    }}
                    aria-label={t.currencySwitchAria(CURRENCY_RATES[currency].label)}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-white/8 font-mono text-xs font-bold text-white ring-1 ring-white/14 active:bg-white/16 cursor-pointer"
                  >
                    {CURRENCY_RATES[currency].symbol}
                  </button>
                )}
                {onLangChange && (
                  <button
                    type="button"
                    onClick={() => onLangChange(lang === 'it' ? 'en' : 'it')}
                    aria-label={lang === 'it' ? 'Passa a inglese' : 'Switch to Italian'}
                    className="inline-flex min-h-11 items-center gap-0.5 rounded-xl bg-white/8 px-2 text-xs font-bold text-slate-100 ring-1 ring-white/14 active:bg-white/16 cursor-pointer"
                  >
                    <span className={lang === 'it' ? 'text-cyan-300' : 'text-slate-300'}>IT</span>
                    <span className="text-slate-400">/</span>
                    <span className={lang === 'en' ? 'text-cyan-300' : 'text-slate-300'}>EN</span>
                  </button>
                )}
              </div>
            </div>
            {renderDrawerInner(city)}
          </motion.aside>
        ) : (
          <motion.aside
            ref={dialogRef}
            key="city-panel"
            role="region"
            aria-labelledby="city-drawer-title"
            tabIndex={-1}
            initial={{ x: 460, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 460, opacity: 0, transition: { duration: 0.18 } }}
            transition={{ type: 'spring', stiffness: 350, damping: 33 }}
            className="glass-panel fixed top-20 right-4 bottom-16 z-25 w-[440px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl"
          >
            {renderDrawerInner(city)}
          </motion.aside>
        ))}
    </AnimatePresence>
  );
}
