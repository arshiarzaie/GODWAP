import { Award, Crown, Sparkles, Star, X } from 'lucide-react';
import { useEffect } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';

export type CelebrationTone = 'emerald' | 'amber' | 'violet';

export interface CelebrationToastItem {
  id: string;
  title: string;
  subtitle?: string;
  tone: CelebrationTone;
  kind: 'rank' | 'badge' | 'quest' | 'success' | 'unlock';
  confetti?: boolean;
}

interface CelebrationToastProps {
  toasts: CelebrationToastItem[];
  confettiKey: number;
  onDismiss: (id: string) => void;
}

const CONFETTI_PIECES = [
  { left: '12%', tx: '-42px', rot: '420deg', delay: '0ms', dur: '1150ms', color: 'bg-primary' },
  { left: '22%', tx: '28px', rot: '-380deg', delay: '60ms', dur: '1250ms', color: 'bg-secondary' },
  { left: '34%', tx: '-24px', rot: '510deg', delay: '20ms', dur: '1100ms', color: 'bg-violet-neon' },
  { left: '46%', tx: '36px', rot: '-460deg', delay: '80ms', dur: '1300ms', color: 'bg-primary' },
  { left: '54%', tx: '-34px', rot: '440deg', delay: '30ms', dur: '1200ms', color: 'bg-secondary' },
  { left: '66%', tx: '24px', rot: '-520deg', delay: '90ms', dur: '1250ms', color: 'bg-violet-neon' },
  { left: '78%', tx: '-28px', rot: '390deg', delay: '40ms', dur: '1150ms', color: 'bg-secondary' },
  { left: '88%', tx: '40px', rot: '-410deg', delay: '70ms', dur: '1320ms', color: 'bg-primary' },
];

const TONE_CLASSES: Record<CelebrationTone, string> = {
  emerald: 'border-primary/50 bg-surface-container-low/95 shadow-[0_12px_40px_-8px_rgba(16,185,129,0.45)]',
  amber: 'border-secondary/50 bg-surface-container-low/95 shadow-[0_12px_40px_-8px_rgba(245,158,11,0.45)]',
  violet: 'border-violet-neon/50 bg-surface-container-low/95 shadow-[0_12px_40px_-8px_rgba(139,92,246,0.45)]',
};

const ICON_BG: Record<CelebrationTone, string> = {
  emerald: 'bg-primary-container/70 text-primary border-primary/40',
  amber: 'bg-secondary-container/70 text-secondary border-secondary/40',
  violet: 'bg-tertiary-container/70 text-violet-neon border-violet-neon/40',
};

function ToastIcon({ kind }: { kind: CelebrationToastItem['kind'] }) {
  if (kind === 'rank') return <Crown className="w-4 h-4" aria-hidden="true" />;
  if (kind === 'badge') return <Award className="w-4 h-4" aria-hidden="true" />;
  if (kind === 'quest') return <Star className="w-4 h-4" aria-hidden="true" />;
  return <Sparkles className="w-4 h-4" aria-hidden="true" />;
}

export function CelebrationToast({ toasts, confettiKey, onDismiss }: CelebrationToastProps) {
  const { locale, dir } = useLocale();
  const t = TRANSLATIONS[locale];
  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((t) => window.setTimeout(() => onDismiss(t.id), 4400));
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [toasts, onDismiss]);

  return (
    <>
      {confettiKey > 0 && (
        <div
          key={confettiKey}
          aria-hidden="true"
          className="fixed inset-x-0 top-0 h-72 pointer-events-none z-[70] overflow-hidden"
        >
          {CONFETTI_PIECES.map((p, idx) => (
            <span
              key={idx}
              style={
                {
                  left: p.left,
                  '--tx': p.tx,
                  '--rot': p.rot,
                  '--delay': p.delay,
                  '--dur': p.dur,
                } as React.CSSProperties
              }
              className={`confetti-piece absolute top-0 w-2.5 h-2.5 rounded-sm ${p.color}`}
            />
          ))}
        </div>
      )}

      {toasts.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[65] flex flex-col gap-2.5 w-[calc(100%-2rem)] max-w-md pointer-events-none"
        >
          {toasts.map((item) => (
            <div
              key={item.id}
              className={`toast-enter pointer-events-auto rounded-[16px] border backdrop-blur-xl px-4 py-3 flex items-start gap-3 ${TONE_CLASSES[item.tone]}`}
            >
              <div
                className={`w-9 h-9 rounded-[12px] border flex items-center justify-center shrink-0 ${ICON_BG[item.tone]}`}
              >
                <ToastIcon kind={item.kind} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-sm font-bold text-on-surface leading-snug" dir={dir}>
                  {item.title}
                </p>
                {item.subtitle && (
                  <p className="font-body text-xs text-on-surface-variant mt-0.5 leading-relaxed" dir={dir}>
                    {item.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(item.id)}
                aria-label={t.common.closeToast}
                className="text-on-surface-variant hover:text-on-surface p-0.5 rounded cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
