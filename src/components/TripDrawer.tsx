import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  List,
  Luggage,
  MapPin,
  Minus,
  Plane,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import { UI_COPY } from '../i18n/translations';
import type {
  City,
  CurrencyCode,
  Language,
  TravelTier,
  TripStop,
} from '../types/atlas';
import {
  formatMoney,
  getCityDailyCostEur,
  getCityTripCostEur,
} from '../utils/costs';
import { AnimatedNumber } from './AnimatedNumber';
import { CityPhoto } from './CityPhoto';
import { TierSwitcher } from './TierSwitcher';

interface TripDrawerProps {
  open: boolean;
  isMobile: boolean;
  stops: TripStop[];
  cities: City[];
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  onClose: () => void;
  onTierChange: (tier: TravelTier) => void;
  onUpdateDays: (cityId: string, days: number) => void;
  onMoveStop: (index: number, direction: -1 | 1) => void;
  onRemoveStop: (cityId: string) => void;
  onClearTrip: () => void;
  onSelectCityFromTrip: (city: City) => void;
  onOpenBrowseList: () => void;
}

export function TripDrawer({
  open,
  isMobile,
  stops,
  cities,
  tier,
  currency,
  lang,
  onClose,
  onTierChange,
  onUpdateDays,
  onMoveStop,
  onRemoveStop,
  onClearTrip,
  onSelectCityFromTrip,
  onOpenBrowseList,
}: TripDrawerProps) {
  const t = UI_COPY[lang];
  const dragControls = useDragControls();
  const dialogRef = useDialog<HTMLElement>({
    open,
    onClose,
    trapFocus: isMobile,
    initialFocusSelector: '#trip-drawer-title',
  });
  const cityById = new Map(cities.map((c) => [c.id, c]));

  const resolvedStops = stops
    .map((stop) => {
      const city = cityById.get(stop.cityId);
      return city ? { city, days: stop.days } : null;
    })
    .filter((s): s is { city: City; days: number } => Boolean(s));

  const totalDays = resolvedStops.reduce((sum, s) => sum + s.days, 0);
  const totalEur = resolvedStops.reduce(
    (sum, s) => sum + getCityTripCostEur(s.city, tier, s.days),
    0
  );

  const inner = (
    <div className="flex h-full flex-col" data-testid="trip-drawer">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/35">
            <Luggage className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <h2
              id="trip-drawer-title"
              tabIndex={-1}
              className="font-display text-base font-bold text-white outline-none"
            >
              {t.tripDrawerTitle}
            </h2>
            <p className="text-xs text-slate-300">{t.tripFlightsNote}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-white/18 hover:text-white cursor-pointer"
          aria-label={t.close}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Summary Banner + Shared Tier Switcher */}
      {resolvedStops.length > 0 && (
        <div className="border-b border-white/10 bg-gradient-to-r from-amber-500/14 via-emerald-500/12 to-cyan-500/14 px-5 py-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-200">{t.tripTotalBudget}</p>
              <AnimatedNumber
                value={totalEur}
                formatter={(v) => formatMoney(v, currency, lang)}
                className="font-mono text-2xl font-bold text-white"
              />
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-200">{t.tripTotalDays}</p>
              <p className="font-mono text-lg font-bold text-amber-300">
                {totalDays} {t.daysUnit(totalDays)}
              </p>
            </div>
          </div>

          <TierSwitcher
            tier={tier}
            lang={lang}
            onChange={onTierChange}
            compactDesktop
          />
        </div>
      )}

      {/* Stops List */}
      <div className="atlas-scroll flex-1 overflow-y-auto px-5 pt-4 pb-6 md:pb-5">
        {resolvedStops.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center px-4">
            <Plane className="h-10 w-10 text-slate-400" />
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {t.tripEmpty}
            </p>
            <button
              type="button"
              onClick={onOpenBrowseList}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400/22 to-emerald-400/22 px-4 py-2 text-xs font-bold text-emerald-100 ring-1 ring-emerald-400/45 transition hover:brightness-115 cursor-pointer"
            >
              <List className="h-4 w-4 text-cyan-300" />
              <span>{t.openListFallback}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {resolvedStops.map(({ city, days }, idx) => {
              const cost = getCityTripCostEur(city, tier, days);
              const daily = getCityDailyCostEur(city, tier);
              return (
                <motion.div
                  key={city.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-white/6 p-3.5 ring-1 ring-white/12"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectCityFromTrip(city)}
                      className="flex items-center gap-3 text-left cursor-pointer group min-w-0"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                        <CityPhoto
                          city={city}
                          lang={lang}
                          variant="thumb"
                          className="h-full w-full"
                        />
                        <span className="absolute top-0.5 left-0.5 flex h-5 w-5 items-center justify-center rounded-md bg-slate-950/90 font-mono text-xs font-bold text-amber-300 ring-1 ring-amber-400/40">
                          {idx + 1}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold text-white group-hover:text-cyan-300 transition">
                          {city.name[lang]}
                        </p>
                        <p className="flex items-center gap-1 truncate text-xs text-slate-300">
                          <MapPin className="h-3 w-3 shrink-0 text-cyan-300" />
                          {city.country[lang]} · {formatMoney(daily, currency, lang)}
                          {t.perDayShort}
                        </p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-0.5">
                      {resolvedStops.length > 1 && (
                        <>
                          <button
                            type="button"
                            disabled={idx === 0}
                            aria-label={t.moveUp(city.name[lang])}
                            onClick={() => onMoveStop(idx, -1)}
                            className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/12 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === resolvedStops.length - 1}
                            aria-label={t.moveDown(city.name[lang])}
                            onClick={() => onMoveStop(idx, 1)}
                            className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/12 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        aria-label={
                          lang === 'it'
                            ? `Rimuovi ${city.name.it} dall'itinerario`
                            : `Remove ${city.name.en} from itinerary`
                        }
                        onClick={() => onRemoveStop(city.id)}
                        className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 shrink-0 items-center justify-center rounded-xl text-slate-300 hover:bg-rose-500/20 hover:text-rose-200 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 rounded-xl bg-black/35 p-1">
                      <button
                        type="button"
                        disabled={days <= 1}
                        aria-label={
                          lang === 'it'
                            ? `Riduci giorni per ${city.name.it}`
                            : `Decrease days for ${city.name.en}`
                        }
                        onClick={() => onUpdateDays(city.id, Math.max(1, days - 1))}
                        className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-lg text-slate-200 hover:bg-white/12 hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[64px] text-center font-mono text-xs font-semibold text-white">
                        {days} {t.daysUnit(days)}
                      </span>
                      <button
                        type="button"
                        disabled={days >= 21}
                        aria-label={
                          lang === 'it'
                            ? `Aumenta giorni per ${city.name.it}`
                            : `Increase days for ${city.name.en}`
                        }
                        onClick={() => onUpdateDays(city.id, Math.min(21, days + 1))}
                        className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-lg text-slate-200 hover:bg-white/12 hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-bold text-emerald-300">
                      {formatMoney(cost, currency, lang)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {resolvedStops.length > 0 && (
        <div className="border-t border-white/10 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:pb-4">
          <button
            type="button"
            onClick={onClearTrip}
            data-testid="clear-trip-btn"
            className="min-h-11 w-full rounded-xl bg-white/8 py-2 text-xs font-semibold text-slate-200 transition hover:bg-rose-500/22 hover:text-rose-100 cursor-pointer"
          >
            {t.tripClear}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <AnimatePresence>
      {open && isMobile && (
        <motion.div
          key="trip-backdrop"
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
            key="trip-sheet"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="trip-drawer-title"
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
            {inner}
          </motion.aside>
        ) : (
          <motion.aside
            key="trip-panel"
            ref={dialogRef}
            role="region"
            aria-labelledby="trip-drawer-title"
            tabIndex={-1}
            initial={{ x: 410, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 410, opacity: 0, transition: { duration: 0.18 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="glass-panel fixed top-20 right-4 bottom-16 z-25 w-[395px] overflow-hidden rounded-3xl"
          >
            {inner}
          </motion.aside>
        ))}
    </AnimatePresence>
  );
}
