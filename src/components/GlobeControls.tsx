import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  BookOpenCheck,
  ChevronDown,
  Compass,
  HelpCircle,
  List,
  Luggage,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Scale,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import { TIER_LABELS, UI_COPY } from '../i18n/translations';
import { ZONES } from '../data/zones';
import type { GlobeColorMode, Language, TravelTier } from '../types/atlas';
import { TierSwitcher } from './TierSwitcher';

export interface ActiveFilterChip {
  id: string;
  label: string;
  onRemove: () => void;
}

interface GlobeControlsProps {
  colorMode: GlobeColorMode;
  tier: TravelTier;
  filtersActive: boolean;
  activeFilterChips: ActiveFilterChip[];
  filterOpen: boolean;
  browseOpen: boolean;
  compareOpen: boolean;
  tripOpen: boolean;
  sourcesOpen: boolean;
  helpOpen: boolean;
  autoRotate: boolean;
  lang: Language;
  activeFilterCount: number;
  compareCount: number;
  tripCount: number;
  matchedCount: number;
  totalCount: number;
  hiddenByZoomCount: number;
  showInitialHint?: boolean;
  pickCoordsMode: boolean;
  onToggleHelp: () => void;
  onCloseHelp: () => void;
  onToggleAutoRotate: () => void;
  onChangeTier: (tier: TravelTier) => void;
  onClearCompare: () => void;
  onResetCamera: () => void;
  onResetFilters: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onCancelPickCoords: () => void;
  onOpenMobileFilters: () => void;
  onOpenBrowseList: () => void;
  onOpenCompare: () => void;
  onOpenTrip: () => void;
  onOpenSources: () => void;
}

export function GlobeControls({
  colorMode,
  tier,
  filtersActive,
  activeFilterChips,
  filterOpen,
  browseOpen,
  compareOpen,
  tripOpen,
  sourcesOpen,
  helpOpen,
  autoRotate,
  lang,
  activeFilterCount,
  compareCount,
  tripCount,
  matchedCount,
  totalCount,
  hiddenByZoomCount,
  showInitialHint = false,
  pickCoordsMode,
  onToggleHelp,
  onCloseHelp,
  onToggleAutoRotate,
  onChangeTier,
  onClearCompare,
  onResetCamera,
  onResetFilters,
  onZoomIn,
  onZoomOut,
  onCancelPickCoords,
  onOpenMobileFilters,
  onOpenBrowseList,
  onOpenCompare,
  onOpenTrip,
  onOpenSources,
}: GlobeControlsProps) {
  const t = UI_COPY[lang];
  const [desktopTierOpen, setDesktopTierOpen] = useState(false);

  const helpRef = useDialog<HTMLDivElement>({
    open: helpOpen,
    onClose: onCloseHelp,
    trapFocus: false,
    restoreFocus: true,
    closeOnOutsidePointer: true,
    ignoreOutsideSelector: '[data-help-trigger]',
  });

  const desktopTierRef = useDialog<HTMLDivElement>({
    open: desktopTierOpen,
    onClose: () => setDesktopTierOpen(false),
    trapFocus: false,
    restoreFocus: true,
    closeOnOutsidePointer: true,
    ignoreOutsideSelector: '[data-desktop-tier-trigger]',
  });

  const showCompareArcsChip = compareCount >= 2 && tripCount < 2;
  const showHintPill = showInitialHint && !filtersActive && !showCompareArcsChip;

  return (
    <>
      {/* Pick Coordinates Banner (local admin only) */}
      {pickCoordsMode && (
        <div className="fixed top-20 left-1/2 z-40 -translate-x-1/2 px-4">
          <div className="glass-pill flex items-center gap-3 rounded-2xl border-cyan-400/50 bg-cyan-950/90 px-4 py-2.5 text-xs font-semibold text-cyan-100 shadow-xl">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-cyan-300" />
            <span>
              {lang === 'it'
                ? 'Clicca un punto qualsiasi sul globo 3D per catturare latitudine e longitudine'
                : 'Click anywhere on the 3D globe to capture latitude and longitude'}
            </span>
            <button
              type="button"
              onClick={onCancelPickCoords}
              className="min-h-9 rounded-lg bg-white/12 px-3 py-1 text-xs hover:bg-white/20 cursor-pointer"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      {/* Active Filter Chips on the Globe Canvas when FilterPanel is closed */}
      {filtersActive && !filterOpen && activeFilterChips.length > 0 && matchedCount > 0 && (
        <div
          aria-label={t.activeFiltersLabel}
          className="pointer-events-none fixed top-44 md:top-20 left-3 right-3 md:left-4 md:right-auto z-20 flex flex-wrap items-center justify-center md:justify-start gap-1.5"
        >
          {activeFilterChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.onRemove}
              aria-label={t.removeFilter(chip.label)}
              className="pointer-events-auto glass-pill inline-flex min-h-11 md:min-h-9 items-center gap-1.5 rounded-full border-cyan-400/40 px-3 py-1 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/20 cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3 text-cyan-300" />
            </button>
          ))}
          <button
            type="button"
            onClick={onResetFilters}
            className="pointer-events-auto glass-pill inline-flex min-h-11 md:min-h-9 items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t.resetShort}</span>
          </button>
        </div>
      )}

      {/* Centered 0-Match Empty State Recovery Pill (fast exit transition, cleared below mobile top strip) */}
      <AnimatePresence>
        {filtersActive && matchedCount === 0 && !filterOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            data-testid="zero-matches-banner"
            className="fixed top-44 md:top-24 left-1/2 z-25 -translate-x-1/2 px-4 w-full max-w-md flex justify-center pointer-events-none"
          >
            <div className="pointer-events-auto glass-panel flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border-amber-400/40 px-4 py-3 text-center shadow-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{t.noMatchesTitle}</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {tier !== 'budget' && (
                  <button
                    type="button"
                    onClick={() => onChangeTier('budget')}
                    className="inline-flex min-h-11 md:min-h-10 items-center gap-1.5 rounded-xl bg-emerald-400/20 px-3 py-1.5 text-xs font-bold text-emerald-100 ring-1 ring-emerald-400/45 transition hover:bg-emerald-400/30 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.tryBudgetTier}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onResetFilters}
                  data-testid="zero-matches-reset-btn"
                  className="inline-flex min-h-11 md:min-h-10 items-center gap-1.5 rounded-xl bg-amber-400/20 px-3 py-1.5 text-xs font-bold text-amber-100 ring-1 ring-amber-400/50 transition hover:bg-amber-400/30 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.resetFilters}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contextual Help Popover (desktop + mobile, includes Capital/Iconic dot key) */}
      <AnimatePresence>
        {helpOpen && (
          <motion.div
            ref={helpRef}
            role="dialog"
            aria-labelledby="atlas-help-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            data-testid="help-popover"
            className="glass-panel fixed bottom-34 left-3 right-3 md:right-auto md:bottom-20 md:left-4 z-50 md:w-92 rounded-2xl p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3
                id="atlas-help-title"
                className="font-display text-sm font-bold text-white flex items-center gap-1.5"
              >
                <HelpCircle className="h-4 w-4 text-cyan-300" />
                {t.helpTitle}
              </h3>
              <button
                type="button"
                onClick={onCloseHelp}
                aria-label={t.close}
                className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {/* Pin legend key (especially helpful on mobile where desktop legend is hidden) */}
            <div className="mt-2.5 flex items-center gap-4 rounded-xl bg-white/5 px-3 py-2 text-xs ring-1 ring-white/10">
              <span className="flex items-center gap-1.5 text-slate-100 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                {t.capital}
              </span>
              <span className="flex items-center gap-1.5 text-slate-100 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                {t.iconic}
              </span>
            </div>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-200">
              {t.helpBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop/Tablet Floating Center Discovery, Compare-Arcs & Initial Hint (hidden while Help/Tier popovers are open to guarantee zero overlap) */}
      {!helpOpen && !desktopTierOpen && (hiddenByZoomCount > 0 || showCompareArcsChip || showHintPill) && (
        <div className="pointer-events-none fixed bottom-18 2xl:bottom-4 left-1/2 z-20 hidden md:flex -translate-x-1/2 flex-col items-center gap-1.5">
          {showHintPill && (
            <p className="rounded-full bg-slate-950/72 px-3 py-1 text-xs font-medium text-slate-200 ring-1 ring-white/10">
              {t.globeHintDesktop}
            </p>
          )}
          <div className="flex items-center gap-2">
            {showCompareArcsChip && (
              <div className="pointer-events-auto glass-pill inline-flex items-center gap-1.5 rounded-full border-violet-400/40 px-3 py-1.5 text-xs font-semibold text-violet-200">
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer"
                >
                  <Scale className="h-3.5 w-3.5 text-violet-300" />
                  <span>
                    {t.compareArcsChip} ({compareCount})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onClearCompare}
                  aria-label={t.hideArcs}
                  className="ml-0.5 rounded-full p-0.5 text-violet-300 hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {hiddenByZoomCount > 0 && (
              <button
                type="button"
                onClick={onZoomIn}
                data-testid="zoom-for-more-btn"
                className="pointer-events-auto glass-pill inline-flex items-center gap-1.5 rounded-full border-cyan-400/35 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-400/15 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-cyan-300" />
                <span>{t.zoomForMore(hiddenByZoomCount)}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Desktop Bottom HUD: Single-Row Legend + Camera Controls */}
      <div className="pointer-events-none fixed right-4 bottom-4 left-4 z-20 hidden md:flex items-end justify-between gap-2">
        {/* Dynamic Legend Pill with Explicit 3-Option Tier Picker Popover + Passive Legend Note */}
        <div className="pointer-events-auto relative glass-pill flex flex-nowrap items-center gap-2 lg:gap-2.5 whitespace-nowrap rounded-2xl px-3 lg:px-3.5 py-2 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400" />
            <span className="text-slate-100">{t.capital}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-sky-400" />
            <span className="text-slate-100">{t.iconic}</span>
          </div>

          <span className="h-3.5 w-px bg-white/15" />

          <div className="relative flex items-center gap-2">
            <button
              type="button"
              data-desktop-tier-trigger
              onClick={() => setDesktopTierOpen((v) => !v)}
              data-testid="hud-tier-cycle-btn"
              aria-expanded={desktopTierOpen}
              aria-label={`${t.priceTierLabel}: ${TIER_LABELS[lang][tier].label}`}
              title={t.tierChoosePrompt}
              className="inline-flex items-center gap-1 rounded-lg bg-cyan-400/16 px-2.5 py-1 text-xs font-bold text-cyan-100 ring-1 ring-cyan-400/35 transition hover:bg-cyan-400/24 cursor-pointer"
            >
              <span>{TIER_LABELS[lang][tier].label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-cyan-300 transition-transform ${
                  desktopTierOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <span className="hidden lg:inline text-slate-300">{t.pinLegendPassive}</span>

            <AnimatePresence>
              {desktopTierOpen && (
                <motion.div
                  ref={desktopTierRef}
                  role="dialog"
                  aria-label={t.tierChoosePrompt}
                  tabIndex={-1}
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.14 }}
                  className="glass-panel absolute bottom-full left-0 mb-3 w-72 rounded-2xl p-3 shadow-2xl z-50"
                >
                  <p className="mb-1.5 text-xs font-semibold text-slate-200">
                    {t.tierChoosePrompt}
                  </p>
                  <TierSwitcher
                    tier={tier}
                    lang={lang}
                    onChange={(nextTier) => {
                      onChangeTier(nextTier);
                      setDesktopTierOpen(false);
                    }}
                    compactDesktop
                    testIdPrefix="hud-popover-tier"
                  />
                  <p className="mt-1.5 text-xs text-slate-300">
                    {TIER_LABELS[lang][tier].desc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {colorMode === 'heatmap' && (
            <>
              <span className="h-3.5 w-px bg-white/15" />
              <div className="flex items-center gap-2">
                <span className="text-emerald-300">{t.legendLow}</span>
                <span className="h-2 w-14 rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500" />
                <span className="text-rose-300">{t.legendHigh}</span>
              </div>
            </>
          )}

          {colorMode === 'match' && filtersActive && (
            <>
              <span className="h-3.5 w-px bg-white/15" />
              <span
                className={`flex items-center gap-1.5 font-mono font-semibold ${
                  matchedCount === 0 ? 'text-amber-300' : 'text-emerald-300'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    matchedCount === 0 ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                />
                {matchedCount}/{totalCount}
              </span>
            </>
          )}

          {colorMode === 'zones' && (
            <>
              <span className="h-3.5 w-px bg-white/15" />
              <div className="flex items-center gap-1.5">
                <div className="hidden lg:flex items-center gap-1.5">
                  {ZONES.map((z) => (
                    <span
                      key={z.id}
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: z.color }}
                      title={z.name[lang]}
                    />
                  ))}
                </div>
                <span className="text-slate-200">
                  {ZONES.length} {lang === 'it' ? 'zone' : 'zones'}
                </span>
              </div>
            </>
          )}

          <span className="h-3.5 w-px bg-white/15" />

          <button
            type="button"
            onClick={onOpenSources}
            data-testid="open-sources-btn"
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-400/14 px-2.5 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30 transition hover:bg-emerald-400/24 cursor-pointer"
          >
            <BookOpenCheck className="h-3.5 w-3.5" />
            <span>{t.sourcesBtn}</span>
          </button>

          <button
            type="button"
            data-help-trigger
            onClick={onToggleHelp}
            data-testid="help-toggle-btn"
            aria-label={t.helpTitle}
            aria-expanded={helpOpen}
            className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg bg-white/8 p-1 text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Camera Controls (lifted cleanly above bottom-right Netlify badge on desktop) */}
        <div className="pointer-events-auto glass-pill mb-12 flex shrink-0 items-center gap-1 rounded-2xl p-1">
          <button
            type="button"
            onClick={onZoomIn}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
            title={t.zoomIn}
            aria-label={t.zoomIn}
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
            title={t.zoomOut}
            aria-label={t.zoomOut}
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="mx-0.5 h-4 w-px bg-white/15" />
          <button
            type="button"
            onClick={onToggleAutoRotate}
            aria-pressed={autoRotate}
            aria-label={autoRotate ? t.autoRotateOn : t.autoRotateOff}
            className={`inline-flex shrink-0 whitespace-nowrap min-h-9 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              autoRotate
                ? 'bg-cyan-400/20 text-cyan-200'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
            title={t.autoRotate}
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{t.autoRotate}</span>
          </button>
          <button
            type="button"
            onClick={onResetCamera}
            className="inline-flex shrink-0 whitespace-nowrap min-h-9 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
            title={t.resetCamera}
          >
            <Compass className="h-3.5 w-3.5 text-cyan-300" />
            <span>{t.resetCamera}</span>
          </button>
        </div>
      </div>

      {/* Mobile One-Handed Camera Rail (strictly camera controls: Reset, Spin, +, -) */}
      <div className="fixed right-3 z-25 flex flex-col gap-1.5 md:hidden bottom-[calc(8.4rem+env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={onResetCamera}
          aria-label={t.resetCamera}
          className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sky-300 active:scale-95 cursor-pointer"
        >
          <Compass className="h-4.5 w-4.5" />
        </button>
        <button
          type="button"
          onClick={onToggleAutoRotate}
          aria-pressed={autoRotate}
          aria-label={autoRotate ? t.autoRotateOn : t.autoRotateOff}
          className={`glass-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl active:scale-95 cursor-pointer ${
            autoRotate ? 'text-cyan-300 border-cyan-400/40' : 'text-slate-200'
          }`}
        >
          {autoRotate ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={onZoomIn}
          aria-label={t.zoomIn}
          className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl text-slate-100 active:scale-95 cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label={t.zoomOut}
          className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl text-slate-100 active:scale-95 cursor-pointer"
        >
          <Minus className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Mobile Floating Discovery / Compare-Arcs / Initial Hint Pills — cleanly cleared above single-line dock */}
      {(hiddenByZoomCount > 0 || showCompareArcsChip || showHintPill) && (
        <div className="fixed left-1/2 z-25 -translate-x-1/2 flex flex-col items-center gap-1.5 md:hidden bottom-[calc(8.25rem+env(safe-area-inset-bottom))]">
          {showHintPill && (
            <p className="max-w-[calc(100vw-8.5rem)] truncate rounded-full bg-slate-950/78 px-3 py-1 text-center text-xs font-medium text-slate-200 ring-1 ring-white/10">
              {t.globeHintMobile}
            </p>
          )}
          {showCompareArcsChip && (
            <div className="glass-pill inline-flex min-h-11 items-center gap-1 rounded-full border-violet-400/40 pl-3 pr-0.5 text-xs font-semibold text-violet-200 whitespace-nowrap">
              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex min-h-11 items-center gap-1.5 cursor-pointer"
              >
                <Scale className="h-3.5 w-3.5 text-violet-300" />
                <span>
                  {t.compareArcsChip} ({compareCount})
                </span>
              </button>
              <button
                type="button"
                onClick={onClearCompare}
                aria-label={t.hideArcs}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-violet-200 active:bg-white/15 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {hiddenByZoomCount > 0 && (
            <button
              type="button"
              onClick={onZoomIn}
              data-testid="mobile-zoom-for-more-btn"
              className="glass-pill inline-flex min-h-11 items-center gap-1.5 rounded-full border-cyan-400/35 px-4 py-2 text-xs font-semibold text-cyan-200 shadow-lg active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 text-cyan-300" />
              <span>{t.zoomForMore(hiddenByZoomCount)}</span>
            </button>
          )}
        </div>
      )}

      {/* Mobile Bottom Ergonomic Dock (single-line 12px labels, 48px targets, calibrated clearance above Netlify badge) */}
      <nav
        aria-label={lang === 'it' ? 'Navigazione principale mobile' : 'Mobile primary navigation'}
        className="fixed right-3 left-3 z-30 md:hidden bottom-[calc(3.25rem+env(safe-area-inset-bottom))]"
      >
        <div className="glass-pill mx-auto flex max-w-md items-center justify-between gap-1 rounded-2xl p-1.5">
          <button
            type="button"
            onClick={onOpenMobileFilters}
            aria-expanded={filterOpen}
            data-testid="mobile-filters-btn"
            className={`relative flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-xs font-semibold transition cursor-pointer ${
              filterOpen
                ? 'bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-400/45'
                : 'text-slate-100 active:bg-white/10'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4 text-cyan-300" />
            <span className="whitespace-nowrap">{t.filtersShort}</span>
            {activeFilterCount > 0 && (
              <span className="absolute top-1 right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-400 px-1 font-mono text-xs font-bold text-slate-950">
                {activeFilterCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBrowseList}
            aria-expanded={browseOpen}
            data-testid="mobile-browse-btn"
            className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-xs font-semibold transition cursor-pointer ${
              browseOpen
                ? 'bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-400/45'
                : 'text-slate-100 active:bg-white/10'
            }`}
          >
            <List className="h-4 w-4 text-sky-300" />
            <span className="whitespace-nowrap">{t.browseList}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCompare}
            aria-expanded={compareOpen}
            data-testid="mobile-compare-btn"
            className={`relative flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-xs font-semibold transition cursor-pointer ${
              compareOpen
                ? 'bg-violet-400/22 text-violet-100 ring-1 ring-violet-400/50'
                : 'text-slate-100 active:bg-white/10'
            }`}
          >
            <Scale className="h-4 w-4 text-violet-300" />
            <span className="whitespace-nowrap">{t.compare}</span>
            {compareCount > 0 && (
              <span className="absolute top-1 right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-400 px-1 font-mono text-xs font-bold text-slate-950">
                {compareCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTrip}
            aria-expanded={tripOpen}
            data-testid="mobile-trip-btn"
            className={`relative flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-xs font-semibold transition cursor-pointer ${
              tripOpen
                ? 'bg-amber-400/22 text-amber-100 ring-1 ring-amber-400/50'
                : 'text-slate-100 active:bg-white/10'
            }`}
          >
            <Luggage className="h-4 w-4 text-amber-300" />
            <span className="whitespace-nowrap">{t.myTripShort}</span>
            {tripCount > 0 && (
              <span className="absolute top-1 right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 font-mono text-xs font-bold text-slate-950">
                {tripCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSources}
            aria-expanded={sourcesOpen}
            data-testid="mobile-sources-btn"
            className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-xs font-semibold transition cursor-pointer ${
              sourcesOpen
                ? 'bg-emerald-400/20 text-emerald-100 ring-1 ring-emerald-400/45'
                : 'text-slate-100 active:bg-white/10'
            }`}
          >
            <BookOpenCheck className="h-4 w-4 text-emerald-300" />
            <span className="whitespace-nowrap">{t.sourcesBtn}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
