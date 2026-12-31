import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  Info,
  X,
} from 'lucide-react';
import { METHODOLOGY_NOTES, PRIMARY_SOURCES } from '../data/sources';
import { UI_COPY } from '../i18n/translations';
import type { Language } from '../types/atlas';

interface SourcesModalProps {
  open: boolean;
  lang: Language;
  totalCities: number;
  verifiedCities: number;
  onClose: () => void;
}

export function SourcesModal({
  open,
  lang,
  totalCities,
  verifiedCities,
  onClose,
}: SourcesModalProps) {
  const t = UI_COPY[lang];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            data-testid="sources-modal"
            className="glass-panel relative z-10 flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/35">
                  <BookOpenCheck className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    {t.sourcesTitle}
                  </h2>
                  <p className="text-xs text-slate-400">{t.sourcesSubtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                data-testid="close-sources-btn"
                className="rounded-xl bg-white/8 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
                aria-label={t.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="atlas-scroll flex-1 space-y-5 overflow-y-auto p-5">
              {/* Coverage pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-500/10 px-4 py-3 ring-1 ring-emerald-400/30">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>
                    {lang === 'it'
                      ? `${verifiedCities}/${totalCities} località basate su benchmark reali verificati (2026)`
                      : `${verifiedCities}/${totalCities} destinations backed by verified travel benchmarks (2026)`}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-emerald-300">
                  FX: 1 EUR ≈ 1.09 USD ≈ 0.85 GBP
                </span>
              </div>

              {/* Primary Sources */}
              <section className="space-y-2.5">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {lang === 'it' ? 'Fonti Primarie' : 'Primary Data Sources'}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PRIMARY_SOURCES.map((src) => (
                    <a
                      key={src.id}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl bg-white/4 p-4 ring-1 ring-white/10 transition hover:bg-white/8 hover:ring-cyan-400/45"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-200">
                            {src.category[lang]}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400 transition group-hover:text-cyan-300" />
                        </div>
                        <h4 className="mt-2 font-display text-sm font-bold text-white group-hover:text-cyan-200 transition">
                          {src.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {src.description[lang]}
                        </p>
                      </div>
                      <p className="mt-2.5 truncate font-mono text-[10px] text-slate-400">
                        {src.url}
                      </p>
                    </a>
                  ))}
                </div>
              </section>

              {/* Methodology Notes */}
              <section className="rounded-2xl bg-white/4 p-4 ring-1 ring-white/10">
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
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-200"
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
