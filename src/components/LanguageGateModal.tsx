import { ArrowLeft, ArrowRight, Globe2 } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';

export function LanguageGateModal() {
  const { setLocale } = useLocale();
  const t = TRANSLATIONS.fa.gate;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-gate-heading"
      className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-6 cyber-grid-bg overflow-y-auto"
    >
      <div className="w-full max-w-2xl my-auto rounded-[24px] sm:rounded-[28px] bg-surface-container-low/92 border border-outline backdrop-blur-xl shadow-2xl p-5 sm:p-10 flex flex-col items-center gap-5 sm:gap-7 card-enter card-glow-slate">
        {/* Brand Identity */}
        <div className="flex flex-col items-center gap-2 sm:gap-3 text-center" dir="ltr">
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/Neon_Cyber_G_Terminal_Icon_1d8f9c31.png`}
            alt="GODWAP"
            width={72}
            height={72}
            className="w-14 h-14 sm:w-[72px] sm:h-[72px] object-contain"
          />
          <div className="flex flex-col items-center gap-1">
            <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide text-on-surface">
              GODWAP
            </span>
            <span className="font-body text-xs sm:text-sm text-on-surface-variant tracking-wide">
              The Power of Independent Creation
            </span>
          </div>
        </div>

        {/* Bilingual Prompt */}
        <div className="flex flex-col items-center gap-1.5 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-outline text-primary font-code text-xs mb-1" dir="ltr">
            <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>FA · EN</span>
          </div>
          <h1
            id="lang-gate-heading"
            className="font-display text-xl sm:text-2xl font-bold text-on-surface leading-snug"
            dir="rtl"
          >
            {t.headingFa}
          </h1>
          <p className="font-display text-base sm:text-lg font-semibold text-on-surface-variant" dir="ltr">
            {t.headingEn}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-body text-xs text-on-surface-variant/85 mt-1 max-w-lg leading-relaxed">
            <span dir="rtl">هر زمان از نوار بالا می‌توانید زبان را تغییر دهید</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">You can switch anytime from the top bar</span>
          </div>
        </div>

        {/* Language Option Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <button
            type="button"
            onClick={() => setLocale('fa')}
            dir="rtl"
            className="group rounded-[20px] bg-surface border border-outline hover:border-primary/70 hover:bg-primary-container/15 p-5 sm:p-6 flex flex-col justify-between gap-4 text-right transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <span className="font-display text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                {t.faTitle}
              </span>
              <span
                dir="ltr"
                className="font-code text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary-container/40 border border-primary/40 text-primary"
              >
                {t.faMeta}
              </span>
            </div>
            <p className="font-body text-xs leading-relaxed text-on-surface-variant">
              {t.faDesc}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <span>ورود به GODWAP</span>
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setLocale('en')}
            dir="ltr"
            className="group rounded-[20px] bg-surface border border-outline hover:border-violet-neon/70 hover:bg-tertiary-container/15 p-5 sm:p-6 flex flex-col justify-between gap-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <span className="font-display text-xl font-bold text-on-surface group-hover:text-violet-neon transition-colors">
                {t.enTitle}
              </span>
              <span className="font-code text-[11px] font-semibold px-2 py-0.5 rounded-md bg-tertiary-container/40 border border-violet-neon/40 text-violet-neon">
                {t.enMeta}
              </span>
            </div>
            <p className="font-body text-xs leading-relaxed text-on-surface-variant">
              {t.enDesc}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-neon">
              <span>Enter GODWAP</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>

        <div className="flex flex-col items-center gap-1 text-center" dir="ltr">
          <p className="font-body text-[11px] text-on-surface-variant/75">
            {t.footerNote}
          </p>
          <p className="font-body text-[11px] text-on-surface-variant/85">
            Built by{' '}
            <a
              href="https://holop.ir"
              target="_blank"
              rel="noopener noreferrer"
              className="font-code font-semibold text-primary hover:underline"
            >
              holop.ir
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
