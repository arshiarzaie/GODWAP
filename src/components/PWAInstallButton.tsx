import { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { locale } = useLocale();
  const t = TRANSLATIONS[locale];
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        aria-label={t.common.installApp}
        title={t.common.installApp}
        className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 min-h-[36px] sm:min-h-0 py-1.5 rounded-full bg-primary-container/80 border border-primary/40 text-on-primary-container hover:brightness-110 font-label text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden md:inline">{t.common.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label={t.common.installIos}
          title={t.common.installIos}
          className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 min-h-[36px] sm:min-h-0 py-1.5 rounded-full bg-surface-container-low/90 border border-outline hover:border-primary/40 text-on-surface font-label text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <span className="hidden md:inline">{t.common.installIos}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-[24px] bg-surface-container-low border border-outline p-6 shadow-2xl flex flex-col gap-3 text-start">
              <h3 className="font-display text-lg font-bold text-on-surface">
                {t.common.iosTitle}
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {t.common.iosStep1Before}
                <strong className="text-on-surface">Share</strong>
                {t.common.iosStep1After}
                <br />
                {t.common.iosStep2Before}
                <strong className="text-on-surface">Add to Home Screen</strong>
                {t.common.iosStep2After}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-2 w-full rounded-[12px] bg-primary text-on-primary py-2.5 text-sm font-semibold cursor-pointer hover:brightness-110"
              >
                {t.common.gotIt}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
