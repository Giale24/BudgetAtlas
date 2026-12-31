import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BedDouble,
  BookOpenCheck,
  Bus,
  Calendar,
  Clock,
  Compass,
  Crown,
  ExternalLink,
  Gem,
  Info,
  Lightbulb,
  MapPin,
  MessageSquareQuote,
  PiggyBank,
  RotateCcw,
  Scale,
  Sparkles,
  Luggage,
  Ticket,
  Trash2,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import {
  MONTH_NAMES,
  TIER_LABELS,
  UI_COPY,
  VIBE_LABELS,
} from '../i18n/translations';
import { ZONE_MAP } from '../data/zones';
import type {
  City,
  CostBreakdown,
  CurrencyCode,
  Language,
  TravelTier,
} from '../types/atlas';
import {
  formatMoney,
  getCityDailyCostEur,
  getCityTripCostEur,
  getScaledBreakdownEur,
} from '../utils/costs';
import { AnimatedNumber } from './AnimatedNumber';
import { CityPhoto } from './CityPhoto';

type DetailTab = 'overview' | 'visit' | 'food' | 'culture';

interface CityDrawerProps {
  city: City | null;
  isMobile: boolean;
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  isInCompare: boolean;
  isInTrip: boolean;
  onClose: () => void;
  onTierChange: (tier: TravelTier) => void;
  onToggleCompare: (cityId: string) => void;
  onToggleTrip: (city: City, days: number) => void;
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
  isInTrip,
  onClose,
  onTierChange,
  onToggleCompare,
  onToggleTrip,
  onOpenSources,
  onDeleteCustomCity,
}: CityDrawerProps) {
  const t = UI_COPY[lang];
  const [days, setDays] = useState<number>(city?.idealDays ?? 4);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');

  useEffect(() => {
    if (city) {
      setDays(city.idealDays);
      setActiveTab('overview');
    }
  }, [city]);

  if (!city) {
    return <AnimatePresence />;
  }

  const dailyEur = getCityDailyCostEur(city, tier);
  const totalEur = getCityTripCostEur(city, tier, days);
  const scaledBreakdown = getScaledBreakdownEur(city, tier, days);
  const dailyBreakdown = city.dailyCostsEur[tier];
  const totalVisitHours = city.mustVisit.reduce((s, item) => s + item.durationHours, 0);
  const maxSliderDays = Math.max(14, city.maxDays + 4);
  const zoneMeta = ZONE_MAP[city.zoneId];

  const tabs: Array<{ id: DetailTab; label: string; icon: typeof Info }> = [
    { id: 'overview', label: t.tabs.overview, icon: Info },
    { id: 'visit', label: t.tabs.visit, icon: Compass },
    { id: 'food', label: t.tabs.food, icon: Utensils },
    { id: 'culture', label: t.tabs.culture, icon: Lightbulb },
  ];

  const drawerInner = (
    <div className="flex h-full flex-col overflow-hidden" data-testid="city-drawer">
      {/* Compact Visual Hero Header with Real City Photo */}
      <div className="relative shrink-0 border-b border-white/10 px-4 pt-3.5 pb-4">
        <div
          className="relative h-32 sm:h-36 w-full overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-lg"
          data-testid="city-hero-photo"
        >
          <CityPhoto
            city={city}
            lang={lang}
            variant="hero"
            showCredit
            className="h-full w-full"
          />

          {/* Top overlay badges + close button */}
          <div className="absolute inset-x-2.5 top-2.5 z-10 flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                  city.isCapital
                    ? 'bg-amber-950/70 text-amber-300 ring-1 ring-amber-400/50'
                    : 'bg-cyan-950/70 text-cyan-200 ring-1 ring-cyan-400/50'
                }`}
              >
                {city.isCapital ? (
                  <Crown className="h-3 w-3" />
                ) : (
                  <Sparkles className="h-3 w-3" />
                )}
                {city.isCapital ? t.capital : t.iconic}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/65 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200 backdrop-blur-md ring-1 ring-white/15">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: zoneMeta.color }}
                />
                {zoneMeta.shortName[lang]}
              </span>
              {city.isCustom && (
                <span className="rounded-full bg-emerald-950/75 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur-md ring-1 ring-emerald-400/40">
                  {t.customBadge}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              data-testid="close-city-drawer-btn"
              className="rounded-xl bg-slate-950/65 p-1.5 text-slate-200 backdrop-blur-md ring-1 ring-white/15 transition hover:bg-slate-900 hover:text-white cursor-pointer"
              aria-label={t.close}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Bottom title overlay on photo */}
          <div className="pointer-events-none absolute inset-x-3 bottom-2.5 z-10 pr-20">
            <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              {city.name[lang]}
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-200 drop-shadow">
              <MapPin className="h-3 w-3 text-cyan-300" />
              <span>{city.country[lang]}</span>
              <span className="text-slate-400">·</span>
              <span className="font-mono text-[10px] text-slate-300">
                {city.coordinates.lat.toFixed(2)}°, {city.coordinates.lng.toFixed(2)}°
              </span>
            </p>
          </div>
        </div>

        <p className="mt-2.5 px-1 text-xs italic leading-relaxed text-slate-300">
          “{city.tagline[lang]}”
        </p>

        {/* Action Row */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleCompare(city.id)}
            data-testid="drawer-compare-btn"
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              isInCompare
                ? 'bg-violet-500/30 text-violet-100 ring-1 ring-violet-400/60 shadow-[0_0_16px_rgba(139,92,246,0.2)]'
                : 'bg-white/6 text-slate-200 ring-1 ring-white/12 hover:bg-white/12'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            {isInCompare ? t.inCompare : t.addToCompare}
          </button>

          <button
            type="button"
            onClick={() => onToggleTrip(city, days)}
            data-testid="drawer-trip-btn"
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              isInTrip
                ? 'bg-amber-400/25 text-amber-100 ring-1 ring-amber-400/60 shadow-[0_0_16px_rgba(251,191,36,0.2)]'
                : 'bg-gradient-to-r from-cyan-400/20 to-emerald-400/20 text-emerald-100 ring-1 ring-emerald-400/40 hover:brightness-115'
            }`}
          >
            <Luggage className="h-3.5 w-3.5" />
            {isInTrip ? t.inTrip : t.addToTrip}
          </button>

          {city.isCustom && onDeleteCustomCity && (
            <button
              type="button"
              onClick={() => onDeleteCustomCity(city.id)}
              className="inline-flex items-center justify-center rounded-xl bg-rose-500/15 p-2 text-rose-300 ring-1 ring-rose-500/35 transition hover:bg-rose-500/25 cursor-pointer"
              title={t.deleteCustom}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Animated Tab Bar */}
      <div className="shrink-0 border-b border-white/10 px-4 py-2">
        <div className="grid grid-cols-4 gap-1 rounded-2xl bg-white/5 p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                data-testid={`city-tab-${tab.id}`}
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-1 rounded-xl py-1.5 px-1.5 text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                  active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="city-drawer-tab"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-white/14 ring-1 ring-white/20"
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
      <div className="atlas-scroll flex-1 overflow-y-auto px-5 pt-4 pb-16 md:pb-5">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Proportional Budget Calculator Card */}
              <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/75 to-cyan-950/40 p-4 ring-1 ring-cyan-400/25">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-slate-400">
                      {t.totalForDays(days)}
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <AnimatedNumber
                        value={totalEur}
                        formatter={(val) => formatMoney(val, currency)}
                        className="font-mono text-3xl font-bold tracking-tight text-white"
                      />
                      <span className="font-mono text-xs text-emerald-300">
                        ({formatMoney(dailyEur, currency)} {t.perDay})
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 text-[10px] font-semibold text-amber-300 ring-1 ring-amber-400/35">
                    <Clock className="h-3 w-3" />
                    {t.idealDaysShort(city.idealDays)}
                  </span>
                </div>

                {/* Tier Switcher */}
                <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-black/30 p-1">
                  {(['budget', 'comfort', 'luxury'] as TravelTier[]).map((tierId) => (
                    <button
                      key={tierId}
                      type="button"
                      onClick={() => onTierChange(tierId)}
                      data-testid={`drawer-tier-${tierId}`}
                      className={`rounded-lg py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                        tier === tierId
                          ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {TIER_LABELS[lang][tierId].label}
                    </button>
                  ))}
                </div>

                {/* Proportional Days Slider */}
                <div className="mt-3.5">
                  <div className="mb-1.5 flex items-center justify-between text-[11px]">
                    <span className="text-slate-300 font-medium">
                      {t.adjustDuration}:{' '}
                      <strong className="font-mono text-white">
                        {days} {t.daysUnit(days)}
                      </strong>
                    </span>
                    {days !== city.idealDays && (
                      <button
                        type="button"
                        onClick={() => setDays(city.idealDays)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        {t.resetToIdeal}
                      </button>
                    )}
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={maxSliderDays}
                    step={1}
                    value={days}
                    data-testid="days-slider"
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="atlas-range w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>1d</span>
                    <span className="text-amber-300/90">
                      ★ {city.idealDays}d ({lang === 'it' ? 'ideale' : 'ideal'})
                    </span>
                    <span>{maxSliderDays}d</span>
                  </div>
                </div>

                {/* Stacked Bar */}
                <div className="mt-4">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    {CATEGORY_META.map(({ key, barClass }) => {
                      const pct = dailyEur > 0 ? (dailyBreakdown[key] / dailyEur) * 100 : 0;
                      return (
                        <motion.div
                          key={key}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className={barClass}
                          title={`${t.categories[key]}: ${Math.round(pct)}%`}
                        />
                      );
                    })}
                  </div>

                  {/* Breakdown List */}
                  <div className="mt-3 space-y-2">
                    {CATEGORY_META.map(({ key, color, icon: Icon }) => {
                      const pct = Math.round(
                        dailyEur > 0 ? (dailyBreakdown[key] / dailyEur) * 100 : 0
                      );
                      return (
                        <div
                          key={key}
                          className="flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 text-slate-200">
                            <span
                              className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/6"
                              style={{ color }}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span>{t.categories[key]}</span>
                            <span className="font-mono text-[10px] text-slate-500">
                              {pct}%
                            </span>
                          </div>
                          <div className="text-right font-mono">
                            <span className="font-semibold text-white">
                              {formatMoney(scaledBreakdown[key], currency)}
                            </span>
                            <span className="ml-1.5 text-[10px] text-slate-400">
                              ({formatMoney(dailyBreakdown[key], currency)}/d)
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Overview & Ideal Pace */}
              <div className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/8 space-y-3">
                <p className="text-xs leading-relaxed text-slate-200">
                  {city.overview[lang]}
                </p>
                <div className="rounded-xl bg-amber-400/10 p-3 ring-1 ring-amber-400/25">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {t.idealPaceTitle} ({city.idealDays} {t.daysUnit(city.idealDays)})
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {city.ideas.idealPaceNote[lang]}
                  </p>
                </div>
              </div>

              {/* Best Months Heatmap */}
              <div className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/8">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                  {t.bestTimeTitle}
                </div>
                <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                  {MONTH_NAMES[lang].map((mName, idx) => {
                    const isBest = city.bestMonths.includes(idx + 1);
                    return (
                      <div
                        key={mName}
                        className={`rounded-lg py-1 text-center font-mono text-[10px] font-semibold ${
                          isBest
                            ? 'bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-400/45'
                            : 'bg-white/4 text-slate-500'
                        }`}
                      >
                        {mName}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  {city.bestSeasonNote[lang]}
                </p>
              </div>

              {/* Vibes */}
              <div className="flex flex-wrap gap-1.5">
                {city.vibes.map((vibe) => (
                  <span
                    key={vibe}
                    className="rounded-full bg-white/6 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10"
                  >
                    #{VIBE_LABELS[lang][vibe]}
                  </span>
                ))}
              </div>

              {/* Verified Data Sources Card */}
              <div
                data-testid="city-sources-card"
                className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/10 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    <span>{t.citySourcesTitle}</span>
                  </div>
                  {city.dataUpdated && (
                    <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-200">
                      {city.dataUpdated}
                    </span>
                  )}
                </div>

                {city.sources && city.sources.length > 0 ? (
                  <div className="space-y-1.5">
                    {city.sources.map((src) => (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-2 rounded-xl bg-black/25 px-3 py-2 ring-1 ring-white/8 transition hover:bg-white/8 hover:ring-cyan-400/40"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold text-white group-hover:text-cyan-200 transition">
                              {src.name}
                            </span>
                            <span className="rounded-md bg-white/8 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-300">
                              {t.sourceTypes[src.type]}
                            </span>
                          </div>
                          {src.note && (
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {src.note[lang]}
                            </p>
                          )}
                        </div>
                        <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-cyan-300 transition" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400">
                    {t.citySourcesCustomNote}
                  </p>
                )}

                <button
                  type="button"
                  onClick={onOpenSources}
                  className="w-full rounded-xl bg-white/6 py-1.5 text-[11px] font-semibold text-cyan-200 transition hover:bg-cyan-400/18 cursor-pointer"
                >
                  {t.openMethodology} →
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'visit' && (
            <motion.div
              key="visit"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between rounded-xl bg-cyan-400/10 px-3.5 py-2.5 ring-1 ring-cyan-400/25">
                <span className="text-xs font-semibold text-cyan-200">
                  {t.mustVisitSummary(city.mustVisit.length, totalVisitHours)}
                </span>
                <span className="font-mono text-[11px] text-slate-300">
                  {city.idealDays} {t.daysUnit(city.idealDays)}
                </span>
              </div>

              {city.mustVisit.map((spot, idx) => (
                <motion.div
                  key={spot.name.en}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/8 transition hover:bg-white/6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                        {spot.category[lang]}
                      </span>
                      <h3 className="mt-0.5 font-display text-sm font-bold text-white">
                        {spot.name[lang]}
                      </h3>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="rounded-lg bg-emerald-400/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                        {spot.estimatedCostEur === 0
                          ? t.freeEntry
                          : formatMoney(spot.estimatedCostEur, currency)}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
                        <Clock className="h-2.5 w-2.5" />~{spot.durationHours}h
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {spot.description[lang]}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'food' && (
            <motion.div
              key="food"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {city.foodGuide.map((item, idx) => (
                <motion.div
                  key={item.dish.en}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/8"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-sm font-bold text-white">
                      {item.dish[lang]}
                    </h3>
                    <span className="shrink-0 rounded-lg bg-amber-400/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                      ~{formatMoney(item.avgPriceEur, currency)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {item.description[lang]}
                  </p>
                  <div className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-black/25 px-3 py-2 text-[11px] text-slate-300">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span>
                      <strong className="text-slate-100">{t.whereToTry}:</strong>{' '}
                      {item.whereToTry[lang]}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'culture' && (
            <motion.div
              key="culture"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Culture Summary + Local Phrase */}
              <div className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/8 space-y-3">
                <p className="text-xs leading-relaxed text-slate-200">
                  {city.culture.summary[lang]}
                </p>

                <div className="rounded-xl bg-violet-500/12 p-3 ring-1 ring-violet-400/25">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-300">
                      <MessageSquareQuote className="h-3.5 w-3.5" />
                      {t.usefulPhrase}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {t.localCurrency}: {city.culture.localCurrency}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-bold text-white">
                    “{city.culture.phrase.local}”
                  </p>
                  {city.culture.phrase.pronunciation && (
                    <p className="font-mono text-[11px] text-violet-200/80">
                      [{city.culture.phrase.pronunciation}]
                    </p>
                  )}
                  <p className="mt-0.5 text-xs text-slate-300">
                    → {city.culture.phrase.meaning[lang]}
                  </p>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t.localCustoms}
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {city.culture.customs.map((custom, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-200"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{custom[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Hidden Gems */}
              <div className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/8">
                <h4 className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <Gem className="h-3.5 w-3.5" />
                  {t.hiddenGems}
                </h4>
                <ul className="mt-2 space-y-2">
                  {city.ideas.hiddenGems.map((gem, i) => (
                    <li key={i} className="text-xs leading-relaxed text-slate-200">
                      • {gem[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Day Trips */}
              <div className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/8">
                <h4 className="flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                  <Compass className="h-3.5 w-3.5" />
                  {t.dayTrips}
                </h4>
                <ul className="mt-2 space-y-2">
                  {city.ideas.dayTrips.map((trip, i) => (
                    <li key={i} className="text-xs leading-relaxed text-slate-200">
                      • {trip[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Saving Tips */}
              <div className="rounded-2xl bg-emerald-500/10 p-4 ring-1 ring-emerald-400/25">
                <h4 className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <PiggyBank className="h-3.5 w-3.5" />
                  {t.savingTips}
                </h4>
                <ul className="mt-2 space-y-2">
                  {city.ideas.savingTips.map((tip, i) => (
                    <li key={i} className="text-xs leading-relaxed text-slate-200">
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

  return (
    <AnimatePresence>
      {isMobile ? (
        <>
          <motion.div
            key="city-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs"
          />
          <motion.aside
            key={`city-sheet-${city.id}`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="glass-panel fixed inset-x-0 bottom-0 z-50 flex h-[86dvh] flex-col rounded-t-3xl"
          >
            <div className="flex shrink-0 justify-center pt-2.5 pb-0.5">
              <span className="h-1 w-10 rounded-full bg-white/25" />
            </div>
            {drawerInner}
          </motion.aside>
        </>
      ) : (
        <motion.aside
          key={`city-panel-${city.id}`}
          initial={{ x: 480, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 480, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 33 }}
          className="glass-panel fixed top-20 right-4 bottom-16 z-30 w-[440px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl"
        >
          {drawerInner}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
