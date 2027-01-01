import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, RotateCcw, X } from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import type { Language } from '../types/atlas';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'info' | 'success' | 'warning';
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastBarProps {
  toast: ToastMessage | null;
  lang: Language;
  isModalOpen?: boolean;
  onDismiss: () => void;
}

export function ToastBar({ toast, lang, isModalOpen = false, onDismiss }: ToastBarProps) {
  const t = UI_COPY[lang];
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`pointer-events-none fixed left-1/2 z-[70] flex w-full max-w-[calc(100vw-1.5rem)] md:max-w-md -translate-x-1/2 justify-center px-1 md:px-4 top-[calc(env(safe-area-inset-top)+0.75rem)] ${
        isModalOpen ? 'md:top-auto md:bottom-4' : 'md:top-20 md:bottom-auto'
      }`}
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            data-testid="toast-bar"
            className={`pointer-events-auto glass-pill flex items-center gap-2.5 rounded-2xl px-4 py-2 text-xs font-medium text-slate-100 shadow-2xl ring-1 ${
              toast.tone === 'warning'
                ? 'ring-amber-400/55 text-amber-100'
                : toast.tone === 'success'
                  ? 'ring-emerald-400/45'
                  : 'ring-white/15'
            }`}
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
            ) : toast.tone === 'warning' ? (
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-cyan-300" />
            )}
            <span className="leading-snug">{toast.text}</span>
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  onDismiss();
                }}
                className="ml-1 inline-flex min-h-11 md:min-h-9 items-center gap-1 rounded-lg bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-400/30 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                {toast.actionLabel}
              </button>
            )}
            <button
              type="button"
              onClick={onDismiss}
              aria-label={t.dismissNotification}
              className="inline-flex min-h-11 min-w-11 md:min-h-9 md:min-w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
