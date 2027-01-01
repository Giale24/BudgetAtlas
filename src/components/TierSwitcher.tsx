import { TIER_LABELS, UI_COPY } from '../i18n/translations';
import type { Language, TravelTier } from '../types/atlas';

const TIERS: TravelTier[] = ['budget', 'comfort', 'luxury'];

interface TierSwitcherProps {
  tier: TravelTier;
  lang: Language;
  onChange: (tier: TravelTier) => void;
  testIdPrefix?: string;
  compactDesktop?: boolean;
  className?: string;
}

/**
 * Shared accessible segmented control for Budget / Comfort / Luxury across all panels
 * so every surface speaks with one consistent visual language and 44px mobile touch targets.
 */
export function TierSwitcher({
  tier,
  lang,
  onChange,
  testIdPrefix,
  compactDesktop = false,
  className = '',
}: TierSwitcherProps) {
  const t = UI_COPY[lang];
  return (
    <div
      role="group"
      aria-label={t.priceTierLabel}
      className={`grid grid-cols-3 gap-1 rounded-xl bg-black/35 p-1 ring-1 ring-white/10 ${className}`}
    >
      {TIERS.map((tierId) => {
        const active = tier === tierId;
        return (
          <button
            key={tierId}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(tierId)}
            data-testid={testIdPrefix ? `${testIdPrefix}-${tierId}` : undefined}
            className={`${
              compactDesktop ? 'min-h-11 md:min-h-8' : 'min-h-11 md:min-h-9'
            } rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              active
                ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow'
                : 'text-slate-200 hover:bg-white/8 hover:text-white'
            }`}
          >
            {TIER_LABELS[lang][tierId].label}
          </button>
        );
      })}
    </div>
  );
}
