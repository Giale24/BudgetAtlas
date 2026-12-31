import {
  BookOpenCheck,
  Compass,
  Luggage,
  Minus,
  Pause,
  Play,
  Plus,
  Scale,
  SlidersHorizontal,
} from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import { ZONES } from '../data/zones';
import type { GlobeColorMode, Language } from '../types/atlas';

interface GlobeControlsProps {
  colorMode: GlobeColorMode;
  filtersActive: boolean;
  autoRotate: boolean;
  lang: Language;
  activeFilterCount: number;
  compareCount: number;
  tripCount: number;
  matchedCount: number;
  totalCount: number;
  hiddenByZoomCount: number;
  pickCoordsMode: boolean;
  onToggleAutoRotate: () => void;
  onResetCamera: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onCancelPickCoords: () => void;
  onOpenMobileFilters: () => void;
  onOpenCompare: () => void;
  onOpenTrip: () => void;
  onOpenSources: () => void;
}

export function GlobeControls({
  colorMode,
  filtersActive,
  autoRotate,
  lang,
  activeFilterCount,
  compareCount,
  tripCount,
  matchedCount,
  totalCount,
  hiddenByZoomCount,
  pickCoordsMode,
  onToggleAutoRotate,
  onResetCamera,
  onZoomIn,
  onZoomOut,
  onCancelPickCoords,
  onOpenMobileFilters,
  onOpenCompare,
  onOpenTrip,
  onOpenSources,
}: GlobeControlsProps) {
  const t = UI_COPY[lang];

  return (
    <>
      {/* Pick Coordinates Banner */}
      {pickCoordsMode && (
        <div className="fixed top-20 left-1/2 z-40 -translate-x-1/2 px-4">
          <div className="glass-pill flex items-center gap-3 rounded-2xl border-cyan-400/50 bg-cyan-950/85 px-4 py-2.5 text-xs font-semibold text-cyan-100 shadow-[0_0_25px_rgba(56,189,248,0.35)]">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-cyan-300" />
            <span>
              {lang === 'it'
                ? 'Clicca un punto qualsiasi sul globo 3D per catturare latitudine e longitudine'
                : 'Click anywhere on the 3D globe to capture latitude and longitude'}
            </span>
            <button
              type="button"
              onClick={onCancelPickCoords}
              className="rounded-lg bg-white/12 px-2.5 py-1 text-[11px] hover:bg-white/20 cursor-pointer"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      {/* Desktop Bottom HUD: Legend + Hint + Camera Controls */}
      <div className="pointer-events-none fixed right-4 bottom-4 left-4 z-20 hidden md:flex items-end justify-between gap-4">
        {/* Dynamic Legend Pill */}
        <div className="pointer-events-auto glass-pill flex flex-wrap items-center gap-3 rounded-2xl px-3.5 py-2 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <span className="text-slate-200">{t.capital}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
            <span className="text-slate-200">{t.iconic}</span>
          </div>

          <span className="h-3.5 w-px bg-white/15" />

          {colorMode === 'heatmap' && (
            <div className="flex items-center gap-2">
              <span className="text-emerald-300">{t.legendLow}</span>
              <span className="h-2 w-16 rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500" />
              <span className="text-rose-300">{t.legendHigh}</span>
            </div>
          )}

          {colorMode === 'match' && (
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400/80 ring-1 ring-emerald-300" />
                {filtersActive
                  ? t.legendMatch
                  : `${matchedCount}/${totalCount}`}
              </span>
              {filtersActive && (
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-sm bg-slate-800 ring-1 ring-slate-600" />
                  {t.legendDim}
                </span>
              )}
            </div>
          )}

          {colorMode === 'zones' && (
            <div className="flex items-center gap-1.5">
              {ZONES.slice(0, 6).map((z) => (
                <span
                  key={z.id}
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: z.color }}
                  title={z.name[lang]}
                />
              ))}
              <span className="text-slate-300">8 {lang === 'it' ? 'zone' : 'zones'}</span>
            </div>
          )}

          <span className="h-3.5 w-px bg-white/15" />

          <button
            type="button"
            onClick={onOpenSources}
            data-testid="open-sources-btn"
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-400/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/25 transition hover:bg-emerald-400/22 cursor-pointer"
          >
            <BookOpenCheck className="h-3 w-3" />
            <span>{t.sourcesBtn}</span>
          </button>
        </div>

        {/* Center Hint / Zoom Discovery Pill */}
        <div className="hidden lg:flex items-center gap-2">
          {hiddenByZoomCount > 0 ? (
            <button
              type="button"
              onClick={onZoomIn}
              data-testid="zoom-for-more-btn"
              className="pointer-events-auto glass-pill inline-flex items-center gap-1.5 rounded-full border-cyan-400/35 px-3.5 py-1.5 text-[11px] font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-400/15 cursor-pointer"
            >
              <Plus className="h-3 w-3 text-cyan-300" />
              <span>{t.zoomForMore(hiddenByZoomCount)}</span>
            </button>
          ) : (
            <div className="rounded-full bg-slate-950/55 px-3.5 py-1 text-[11px] text-slate-400 ring-1 ring-white/8 backdrop-blur-md">
              {t.globeHintDesktop}
            </div>
          )}
        </div>

        {/* Camera Controls */}
        <div className="pointer-events-auto glass-pill flex items-center gap-1 rounded-2xl p-1">
          <button
            type="button"
            onClick={onZoomIn}
            className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
            title="Zoom in"
            aria-label="Zoom in"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
            title="Zoom out"
            aria-label="Zoom out"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="mx-0.5 h-4 w-px bg-white/12" />
          <button
            type="button"
            onClick={onToggleAutoRotate}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
              autoRotate
                ? 'bg-cyan-400/20 text-cyan-200'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
            title={t.autoRotate}
          >
            {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{t.autoRotate}</span>
          </button>
          <button
            type="button"
            onClick={onResetCamera}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
            title={t.resetCamera}
          >
            <Compass className="h-3.5 w-3.5 text-cyan-300" />
            <span>{t.resetCamera}</span>
          </button>
        </div>
      </div>

      {/* Mobile Zoom-for-more floating pill */}
      {hiddenByZoomCount > 0 && (
        <div className="fixed left-1/2 z-25 -translate-x-1/2 md:hidden bottom-[calc(8.1rem+env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={onZoomIn}
            data-testid="mobile-zoom-for-more-btn"
            className="glass-pill inline-flex items-center gap-1.5 rounded-full border-cyan-400/35 px-3 py-1 text-[10px] font-semibold text-cyan-200 shadow-lg active:scale-95 cursor-pointer"
          >
            <Plus className="h-3 w-3 text-cyan-300" />
            <span>{t.zoomForMore(hiddenByZoomCount)}</span>
          </button>
        </div>
      )}

      {/* Mobile Bottom Ergonomic Dock (cleared above host badges & iOS home indicator) */}
      <div className="fixed right-3 left-3 z-30 md:hidden bottom-[calc(3.75rem+env(safe-area-inset-bottom))]">
        <div className="glass-pill mx-auto flex max-w-md items-center justify-between gap-1 rounded-2xl p-1.5">
          <button
            type="button"
            onClick={onOpenMobileFilters}
            data-testid="mobile-filters-btn"
            className="relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-slate-200 active:bg-white/10 cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-cyan-300" />
            <span>{t.filters}</span>
            {activeFilterCount > 0 && (
              <span className="absolute top-1 right-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-400 px-1 font-mono text-[9px] font-bold text-slate-950">
                {activeFilterCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCompare}
            data-testid="mobile-compare-btn"
            className="relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-slate-200 active:bg-white/10 cursor-pointer"
          >
            <Scale className="h-4 w-4 text-violet-300" />
            <span>{t.compare}</span>
            {compareCount > 0 && (
              <span className="absolute top-1 right-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-400 px-1 font-mono text-[9px] font-bold text-slate-950">
                {compareCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTrip}
            data-testid="mobile-trip-btn"
            className="relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-slate-200 active:bg-white/10 cursor-pointer"
          >
            <Luggage className="h-4 w-4 text-amber-300" />
            <span>{t.myTrip}</span>
            {tripCount > 0 && (
              <span className="absolute top-1 right-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 font-mono text-[9px] font-bold text-slate-950">
                {tripCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSources}
            data-testid="mobile-sources-btn"
            className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-slate-200 active:bg-white/10 cursor-pointer"
          >
            <BookOpenCheck className="h-4 w-4 text-emerald-300" />
            <span>{t.sourcesBtn}</span>
          </button>

          <button
            type="button"
            onClick={onResetCamera}
            className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-slate-200 active:bg-white/10 cursor-pointer"
          >
            <Compass className="h-4 w-4 text-sky-300" />
            <span>{lang === 'it' ? 'Globo' : 'Reset'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
