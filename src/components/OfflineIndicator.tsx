import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { locale } = useLocale();
  const t = TRANSLATIONS[locale];

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 start-4 z-50 flex items-center gap-2 rounded-[12px] bg-secondary-container border border-secondary/50 px-3.5 py-2 text-xs font-medium text-on-secondary-container shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
      <span>{t.common.offlineBanner}</span>
    </div>
  );
}
