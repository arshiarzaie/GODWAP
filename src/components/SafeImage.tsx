import { useState } from 'react';
import { Compass, Gamepad2, Terminal } from 'lucide-react';
import type { PathKey } from '../data/content';
import { useLocale } from '../i18n/LocaleContext';

interface SafeImageProps {
  src: string;
  alt: string;
  pathKey: PathKey;
  className?: string;
}

const FALLBACK_CONFIG: Record<
  PathKey,
  { bg: string; iconColor: string; labelFa: string; labelEn: string; Icon: typeof Terminal }
> = {
  'no-ai': {
    bg: 'from-primary-container via-surface-container-low to-surface',
    iconColor: 'text-primary',
    labelFa: 'باشگاه کد خالص',
    labelEn: 'Pure Code Club',
    Icon: Terminal,
  },
  playground: {
    bg: 'from-secondary-container via-surface-container-low to-surface',
    iconColor: 'text-secondary',
    labelFa: 'زمین بازی',
    labelEn: 'Playground',
    Icon: Gamepad2,
  },
  compass: {
    bg: 'from-tertiary-container via-surface-container-low to-surface',
    iconColor: 'text-violet-neon',
    labelFa: 'کیمیاگر زبان',
    labelEn: 'Language Alchemist',
    Icon: Compass,
  },
};

export function SafeImage({ src, alt, pathKey, className = '' }: SafeImageProps) {
  const { locale } = useLocale();
  const [failed, setFailed] = useState(false);

  if (failed) {
    const cfg = FALLBACK_CONFIG[pathKey];
    const Icon = cfg.Icon;
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${cfg.bg} flex flex-col items-center justify-center gap-3 p-6`}
        role="img"
        aria-label={alt}
      >
        <div className="w-16 h-16 rounded-xl bg-surface/70 border border-outline flex items-center justify-center">
          <Icon className={`w-8 h-8 ${cfg.iconColor}`} aria-hidden="true" />
        </div>
        <span className="font-display text-sm text-on-surface-variant">
          {locale === 'en' ? cfg.labelEn : cfg.labelFa}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
