import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Info,
  X,
} from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import { METHODOLOGY_NOTES, PRIMARY_SOURCES } from '../data/sources';
import { UI_COPY } from '../i18n/translations';
import type { Language } from '../types/atlas';

interface SourcesModalProps {
  open: boolean;
  lang: Language;
  totalCities: number;
  verifiedCities: number;
  onClose: () => void;
  onLangChange?: (lang: Language) => void;
}

export function SourcesModal({
  open,
  lang,
  totalCities,
  verifiedCities,
  onClose,
  onLangChange,
}: SourcesModalProps) {
  const t = UI_COPY[lang];
  const dialogRef = useDialog<HTMLDivElement>({
    open,
    onClose,
    trapFocus: true,
    initialFocusSelector: '#sources-modal-title',
  });

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sources-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            data-testid="sources-modal"
            className="glass-panel relative z-10 flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/35">
                  <BookOpenCheck className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2
                    id="sources-modal-title"
                    tabIndex={-1}
                    className="font-display text-lg font-bold text-white outline-none"
                  >
                    {t.sourcesTitle}
                  </h2>
                  <p className="text-xs text-slate-300">{t.sourcesSubtitle}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {onLangChange && (
                  <button
                    type="button"
                    onClick={() => onLangChange(lang === 'it' ? 'en' : 'it')}
                    aria-label={lang === 'it' ? 'Passa a inglese' : 'Switch to Italian'}
                    className="inline-flex min-h-11 md:min-h-10 items-center gap-0.5 rounded-xl bg-white/10 px-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/18 cursor-pointer"
                  >
                    <span className={lang === 'it' ? 'text-cyan-300' : 'text-slate-300'}>IT</span>
                    <span className="text-slate-400">/</span>
                    <span className={lang === 'en' ? 'text-cyan-300' : 'text-slate-300'}>EN</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  data-testid="close-sources-btn"
                  className="inline-flex min-h-11 min-w-11 md:min-h-10 md:min-w-10 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-white/18 hover:text-white cursor-pointer"
                  aria-label={t.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="atlas-scroll flex-1 space-y-5 overflow-y-auto p-5">
              {/* Coverage pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-500/12 px-4 py-3 ring-1 ring-emerald-400/30">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    {lang === 'it'
                      ? `${verifiedCities}/${totalCities} località basate su benchmark reali verificati (2026)`
                      : `${verifiedCities}/${totalCities} destinations backed by verified travel benchmarks (2026)`}
                  </span>
                </div>
                <span className="font-mono text-xs text-emerald-200">
                  {t.fxReference}:{' '}
                  {lang === 'it'
                    ? '1 EUR ≈ 1,09 USD ≈ 0,85 GBP'
                    : '1 EUR ≈ 1.09 USD ≈ 0.85 GBP'}
                </span>
              </div>

              {/* Quick Guide */}
              <section className="rounded-2xl bg-cyan-500/10 p-4 ring-1 ring-cyan-400/25">
                <h3 className="flex items-center gap-1.5 text-xs font-bold text-cyan-200">
                  <HelpCircle className="h-3.5 w-3.5" />
                  {t.helpTitle}
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {t.helpBullets.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-100"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Primary Sources */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  {lang === 'it' ? 'Fonti Primarie' : 'Primary Data Sources'}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PRIMARY_SOURCES.map((src) => (
                    <a
                      key={src.id}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/10 hover:ring-cyan-400/45"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-cyan-400/18 px-2.5 py-0.5 text-xs font-semibold text-cyan-100">
                            {src.category[lang]}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-300 transition group-hover:text-cyan-300" />
                        </div>
                        <h4 className="mt-2 font-display text-sm font-bold text-white group-hover:text-cyan-200 transition">
                          {src.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200">
                          {src.description[lang]}
                        </p>
                      </div>
                      <p className="mt-2.5 truncate font-mono text-xs text-slate-300">
                        {src.url}
                      </p>
                    </a>
                  ))}
                </div>
              </section>

              {/* Methodology Notes */}
              <section className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <h3 className="flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                  <Info className="h-3.5 w-3.5" />
                  {lang === 'it'
                    ? 'Metodologia di calcolo e trasparenza'
                    : 'Calculation methodology & transparency'}
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {METHODOLOGY_NOTES[lang].map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-100"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
