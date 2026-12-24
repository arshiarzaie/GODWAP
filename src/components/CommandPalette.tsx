import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Code2,
  Compass,
  Headphones,
  Home,
  Languages,
  Rocket,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

export type PaletteActionId =
  | 'home'
  | 'no-ai'
  | 'playground'
  | 'compass'
  | 'sandbox'
  | 'profile'
  | 'lofi'
  | 'toggle-lang';

interface PaletteItem {
  id: PaletteActionId;
  labelFa: string;
  labelEn: string;
  hintFa: string;
  hintEn: string;
  keywords: string;
  accent: string;
  Icon: typeof Home;
}

const PALETTE_ITEMS: PaletteItem[] = [
  {
    id: 'home',
    labelFa: 'صفحه اصلی GODWAP',
    labelEn: 'GODWAP Home',
    hintFa: 'نمای کلی و VS Code تعاملی',
    hintEn: 'Overview & interactive VS Code',
    keywords: 'home dashboard main خانه داشبورد اصلی vscode',
    accent: 'text-on-surface',
    Icon: Home,
  },
  {
    id: 'no-ai',
    labelFa: 'باشگاه کد خالص (No-AI)',
    labelEn: 'Pure Code Club (No-AI)',
    hintFa: '۳۶ چالش الگوریتم، دیباگ، دیتا و سیستم',
    hintEn: '36 algorithm, debug, data & system challenges',
    keywords: 'no-ai challenge debug algorithm باشگاه کد خالص چالش دیباگ الگوریتم',
    accent: 'text-primary',
    Icon: Code2,
  },
  {
    id: 'playground',
    labelFa: 'زمین بازی موشک',
    labelEn: 'Rocket Playground',
    hintFa: '۲۴ مرحله منطقی با بلوک و انیمیشن',
    hintEn: '24 visual logic & loop levels',
    keywords: 'playground rocket game blocks زمین بازی موشک بازی',
    accent: 'text-secondary',
    Icon: Rocket,
  },
  {
    id: 'compass',
    labelFa: 'کیمیاگر زبان',
    labelEn: 'Language Alchemist',
    hintFa: 'دوره ۵ زبانه + نقشه راه ۸۰/۲۰',
    hintEn: '5-language academy & 80/20 roadmap',
    keywords: 'compass alchemist roadmap lessons python go rust js ts کیمیاگر نقشه راه درس',
    accent: 'text-violet-neon',
    Icon: Compass,
  },
  {
    id: 'sandbox',
    labelFa: 'آزمایشگاه آزاد کد (Sandbox)',
    labelEn: 'Free Code Sandbox',
    hintFa: 'اجرای فوری هر ۵ زبان به‌صورت آفلاین',
    hintEn: 'Run all 5 languages offline',
    keywords: 'sandbox terminal lab run code آزمایشگاه کد ترمینال سندباکس',
    accent: 'text-primary',
    Icon: Terminal,
  },
  {
    id: 'profile',
    labelFa: 'پروفایل، مدال‌ها و پشتیبان‌گیری',
    labelEn: 'Profile, Badges & Backup',
    hintFa: 'آمار ۱۴ روز اخیر، خروجی و بازیابی JSON',
    hintEn: '14-day activity, JSON export & restore',
    keywords: 'profile badges xp backup json export import پروفایل مدال پشتیبان آمار',
    accent: 'text-secondary',
    Icon: Award,
  },
  {
    id: 'lofi',
    labelFa: 'پخش / توقف رادیو Lo-Fi',
    labelEn: 'Toggle Lo-Fi Radio',
    hintFa: 'موزیک تمرکز کافه',
    hintEn: 'Cozy focus ambience',
    keywords: 'lofi music audio radio sound رادیو موزیک لووفای صدا',
    accent: 'text-violet-neon',
    Icon: Headphones,
  },
  {
    id: 'toggle-lang',
    labelFa: 'تغییر زبان به English (LTR)',
    labelEn: 'Switch Language to فارسی (RTL)',
    hintFa: 'جابه‌جایی آنی رابط کاربری',
    hintEn: 'Toggle interface language instantly',
    keywords: 'language english persian farsi rtl ltr زبان فارسی انگلیسی',
    accent: 'text-primary',
    Icon: Languages,
  },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onAction: (id: PaletteActionId) => void;
}

export function CommandPalette({ open, onClose, onAction }: CommandPaletteProps) {
  const { locale, dir } = useLocale();
  const isEn = locale === 'en';
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PALETTE_ITEMS;
    return PALETTE_ITEMS.filter(
      (item) =>
        item.labelFa.toLowerCase().includes(q) ||
        item.labelEn.toLowerCase().includes(q) ||
        item.hintFa.toLowerCase().includes(q) ||
        item.hintEn.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIdx(0);
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const safeActiveIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  const runItem = (id: PaletteActionId) => {
    onClose();
    onAction(id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Quick Command Palette' : 'دسترسی سریع GODWAP'}
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[8vh] sm:pt-[12vh] px-3 sm:px-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        dir={dir}
        className="w-full max-w-xl rounded-[22px] bg-surface-container-low border border-outline shadow-2xl overflow-hidden flex flex-col"
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            onClose();
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIdx((prev) =>
              filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
            );
          } else if (e.key === 'Enter' && filtered[safeActiveIdx]) {
            e.preventDefault();
            runItem(filtered[safeActiveIdx].id);
          }
        }}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-outline bg-surface/60">
          <Search className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Jump to a section or action... (Esc to close)'
                : 'پرش به بخش یا دستور دلخواه... (Esc برای بستن)'
            }
            aria-label={isEn ? 'Search commands' : 'جستجو در دستورات'}
            className="flex-1 min-w-0 bg-transparent border-0 text-sm text-on-surface placeholder:text-on-surface-variant/75 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close command palette' : 'بستن پنجره دسترسی سریع'}
            className="w-9 h-9 flex items-center justify-center rounded-[8px] text-on-surface-variant hover:text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2 flex flex-col gap-1">
          {filtered.length === 0 ? (
            <p className="text-xs text-on-surface-variant text-center py-8">
              {isEn ? 'No matching commands found.' : 'دستور یا بخشی با این عبارت پیدا نشد.'}
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.Icon;
              const isSelected = idx === safeActiveIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => runItem(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-[14px] flex items-center gap-3 text-start transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-primary-container/35 border border-primary/45'
                      : 'border border-transparent hover:bg-surface-container/60'
                  }`}
                >
                  <div className="w-9 h-9 rounded-[10px] bg-surface border border-outline flex items-center justify-center shrink-0">
                    <Icon className={`w-4 h-4 ${item.accent}`} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block font-title text-sm font-semibold text-on-surface truncate">
                      {isEn ? item.labelEn : item.labelFa}
                    </span>
                    <span className="block font-body text-[11px] text-on-surface-variant truncate">
                      {isEn ? item.hintEn : item.hintFa}
                    </span>
                  </div>
                  {isSelected && (
                    <kbd
                      dir="ltr"
                      className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-surface border border-outline font-code text-[10px] text-on-surface-variant shrink-0"
                    >
                      Enter
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-outline bg-surface/50 flex items-center justify-between text-[10px] text-on-surface-variant">
          <span>
            {isEn ? 'Use ↑ ↓ to navigate · Enter to open' : 'با ↑ ↓ جابه‌جا شو · Enter برای اجرا'}
          </span>
          <kbd dir="ltr" className="font-code px-1.5 py-0.5 rounded bg-surface border border-outline">
            Ctrl+K
          </kbd>
        </div>
      </div>
    </div>
  );
}
