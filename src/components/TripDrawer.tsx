import { AnimatePresence, motion } from 'framer-motion';
import {
  Luggage,
  MapPin,
  Minus,
  Plane,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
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

interface TripDrawerProps {
  open: boolean;
  isMobile: boolean;
  stops: TripStop[];
  cities: City[];
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  onClose: () => void;
  onUpdateDays: (cityId: string, days: number) => void;
  onRemoveStop: (cityId: string) => void;
  onClearTrip: () => void;
  onSelectCity: (city: City) => void;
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
  onUpdateDays,
  onRemoveStop,
  onClearTrip,
  onSelectCity,
}: TripDrawerProps) {
  const t = UI_COPY[lang];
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
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/35">
            <Luggage className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-white">
              {t.tripDrawerTitle}
            </h2>
            <p className="text-[11px] text-slate-400">{t.tripFlightsNote}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-white/8 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
          aria-label={t.close}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Summary Banner */}
      {resolvedStops.length > 0 && (
        <div className="border-b border-white/10 bg-gradient-to-r from-amber-500/12 via-emerald-500/10 to-cyan-500/12 px-5 py-3.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-300">{t.tripTotalBudget}</p>
              <AnimatedNumber
                value={totalEur}
                formatter={(v) => formatMoney(v, currency)}
                className="font-mono text-2xl font-bold text-white"
              />
            </div>
            <div className="text-right">
              <p className="text-[11px] text-slate-300">{t.tripTotalDays}</p>
              <p className="font-mono text-lg font-bold text-amber-300">
                {totalDays} {t.daysUnit(totalDays)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stops List */}
      <div className="atlas-scroll flex-1 overflow-y-auto px-5 pt-5 pb-16 md:pb-5">
        {resolvedStops.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center px-4">
            <Plane className="h-10 w-10 text-slate-600" />
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {t.tripEmpty}
            </p>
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
                  className="rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCity(city);
                        if (isMobile) onClose();
                      }}
                      className="flex items-center gap-3 text-left cursor-pointer group min-w-0"
                    >
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                        <CityPhoto
                          city={city}
                          lang={lang}
                          variant="thumb"
                          className="h-full w-full"
                        />
                        <span className="absolute top-0.5 left-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-md bg-slate-950/85 font-mono text-[10px] font-bold text-amber-300 ring-1 ring-amber-400/40">
                          {idx + 1}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold text-white group-hover:text-cyan-300 transition">
                          {city.name[lang]}
                        </p>
                        <p className="flex items-center gap-1 truncate text-[11px] text-slate-400">
                          <MapPin className="h-3 w-3 shrink-0 text-cyan-300" />
                          {city.country[lang]} · {formatMoney(daily, currency)}/d
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveStop(city.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/20 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 rounded-xl bg-black/30 p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateDays(city.id, Math.max(1, days - 1))}
                        className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[54px] text-center font-mono text-xs font-semibold text-white">
                        {days} {t.daysUnit(days)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateDays(city.id, Math.min(21, days + 1))}
                        className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-bold text-emerald-300">
                      {formatMoney(cost, currency)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {resolvedStops.length > 0 && (
        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            onClick={onClearTrip}
            className="w-full rounded-xl bg-white/6 py-2 text-xs font-semibold text-slate-300 transition hover:bg-rose-500/20 hover:text-rose-200 cursor-pointer"
          >
            {t.tripClear}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-45 bg-slate-950/60 backdrop-blur-xs"
          />
          {isMobile ? (
            <motion.aside
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="glass-panel fixed inset-x-0 bottom-0 z-50 flex h-[80dvh] flex-col rounded-t-3xl"
            >
              <div className="flex justify-center pt-2.5 pb-0.5">
                <span className="h-1 w-10 rounded-full bg-white/25" />
              </div>
              {inner}
            </motion.aside>
          ) : (
            <motion.aside
              initial={{ x: 420, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 420, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="glass-panel fixed top-20 right-4 bottom-16 z-50 w-[390px] overflow-hidden rounded-3xl"
            >
              {inner}
            </motion.aside>
          )}
        </>
      )}
    </AnimatePresence>
  );
}
