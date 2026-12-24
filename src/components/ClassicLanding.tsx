import { type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Columns3, LayoutGrid } from 'lucide-react';
import {
  PATH_IMAGES,
  type LandingVariant,
  type PathKey,
} from '../data/content';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import { MiniVsCode } from './MiniVsCode';
import { SafeImage } from './SafeImage';
import type { HomePathStats } from './BentoLanding';

interface ClassicLandingProps {
  variant: LandingVariant;
  pathStats: HomePathStats;
  dailyQuestsSlot?: ReactNode;
  onChangeVariant: (variant: LandingVariant) => void;
  onOpenPath: (path: PathKey) => void;
  onAwardPreviewXp: (path: PathKey) => boolean;
  onOpenSandbox?: () => void;
}

export function ClassicLanding({
  variant,
  pathStats,
  dailyQuestsSlot,
  onChangeVariant,
  onOpenPath,
  onAwardPreviewXp,
  onOpenSandbox,
}: ClassicLandingProps) {
  const { locale, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].landing;
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;
  const arrowHoverClass = isRtl ? 'group-hover/btn:-translate-x-1' : 'group-hover/btn:translate-x-1';
  const noAiPct = Math.round((pathStats.noAi.done / Math.max(1, pathStats.noAi.total)) * 100);
  const playgroundPct = Math.round((pathStats.playground.done / Math.max(1, pathStats.playground.total)) * 100);
  const compassPct = Math.round((pathStats.compass.done / Math.max(1, pathStats.compass.total)) * 100);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-page-margin py-7 sm:py-14 lg:py-20 flex flex-col gap-8 sm:gap-14 lg:gap-16">
      {/* 2. Centered Hero Section */}
      <section className="flex flex-col items-center text-center max-w-3xl mx-auto pt-1 sm:pt-2 gap-4 sm:gap-6">
        <h1 className="font-display text-[24px] leading-[34px] sm:text-[34px] sm:leading-[46px] md:text-[48px] md:leading-[62px] font-extrabold text-balance bg-gradient-to-l from-emerald-neon via-violet-neon to-amber-warm bg-clip-text text-transparent pb-1">
          {t.heroHeadline}
        </h1>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container-low/90 border border-outline"
          role="group"
          aria-label={t.layoutSwitcherAria}
        >
          <button
            type="button"
            onClick={() => onChangeVariant('bento')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-200 ease-out active:scale-95 cursor-pointer ${
              variant === 'bento'
                ? 'bg-surface-container-high text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.bento}</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeVariant('classic')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-200 ease-out active:scale-95 cursor-pointer ${
              variant === 'classic'
                ? 'bg-surface-container-high text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.classic}</span>
          </button>
        </div>
      </section>

      {/* 3. Main 3-Column Feature Cards (Horizontal snap row on mobile/tablet, 3-col grid on desktop) */}
      <section
        aria-label={t.pathsSectionAria}
        className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 sm:gap-5 pb-2 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:pb-0 items-stretch"
      >
        {/* Card 1: No-AI (Emerald) */}
        <article className="w-[72vw] min-w-[230px] max-w-[275px] shrink-0 snap-start lg:w-auto lg:min-w-0 lg:max-w-none group relative h-full rounded-[20px] sm:rounded-[24px] bg-surface-container-low/85 border border-outline backdrop-blur-md flex flex-col justify-between bento-card-motion card-sheen card-glow-emerald card-enter">
          <div className="relative w-full h-36 sm:h-52 lg:h-72 overflow-hidden bg-surface">
            <div
              className="absolute inset-0 bg-primary/10 opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
              aria-hidden="true"
            />
            <SafeImage
              src={PATH_IMAGES['no-ai'].src}
              alt={locale === 'en' ? t.noAi.title : PATH_IMAGES['no-ai'].alt}
              pathKey="no-ai"
              className="w-full h-full object-cover object-center illustration-mask transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            <div className="absolute top-2.5 sm:top-4 start-2.5 sm:start-4 z-20 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-surface/85 border border-primary/40 text-on-primary-container font-code text-[11px] sm:text-xs font-medium backdrop-blur-md"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>{t.noAi.badge}</span>
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-6 pt-2.5 sm:pt-3 flex-1 flex flex-col justify-between gap-3.5 sm:gap-5">
            <div className="flex flex-col gap-1 sm:gap-1.5">
              <h2 className="font-title text-[17px] leading-[25px] sm:text-[22px] sm:leading-[32px] font-bold text-on-surface transition-colors duration-200 group-hover:text-primary">
                {t.noAi.title}
              </h2>
              <p className="font-body text-[12.5px] leading-[20px] sm:text-[15px] sm:leading-[25px] text-on-surface-variant line-clamp-2 lg:line-clamp-none">
                {t.noAi.subtitle}
              </p>
            </div>
            <footer className="flex flex-col gap-2.5 sm:gap-3">
              <div className="flex flex-col gap-1 sm:gap-1.5">
                <div className="flex items-center justify-between gap-1.5 text-[10.5px] sm:text-[11px]">
                  <span className="font-body text-on-surface-variant truncate">
                    {pathStats.noAi.done > 0
                      ? t.noAi.done(pathStats.noAi.done, pathStats.noAi.total)
                      : t.noAi.idle(pathStats.noAi.total)}
                  </span>
                  <span dir="ltr" className="font-code text-primary tabular-nums shrink-0">{noAiPct}%</span>
                </div>
                <div className="w-full h-1 rounded-full bg-surface overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${noAiPct}%` }} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenPath('no-ai')}
                className="group/btn btn-vibe btn-glow-emerald w-full inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-[10px] sm:rounded-[12px] bg-primary text-on-primary font-label text-xs sm:text-sm font-semibold hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer whitespace-nowrap"
              >
                <span className="truncate">{pathStats.noAi.done > 0 ? t.noAi.ctaDone : t.noAi.ctaIdle}</span>
                <DirArrow
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${arrowHoverClass}`}
                  aria-hidden="true"
                />
              </button>
            </footer>
          </div>
        </article>

        {/* Card 2: Playground (Amber) */}
        <article className="w-[72vw] min-w-[230px] max-w-[275px] shrink-0 snap-start lg:w-auto lg:min-w-0 lg:max-w-none group relative h-full rounded-[20px] sm:rounded-[24px] bg-surface-container-low/85 border border-outline backdrop-blur-md flex flex-col justify-between bento-card-motion card-sheen card-glow-amber card-enter card-enter-delay-1">
          <div className="relative w-full h-36 sm:h-52 lg:h-72 overflow-hidden bg-surface">
            <div
              className="absolute inset-0 bg-secondary/10 opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
              aria-hidden="true"
            />
            <SafeImage
              src={PATH_IMAGES.playground.src}
              alt={locale === 'en' ? t.playground.title : PATH_IMAGES.playground.alt}
              pathKey="playground"
              className="w-full h-full object-cover object-center illustration-mask transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            <div className="absolute top-2.5 sm:top-4 start-2.5 sm:start-4 z-20 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-surface/85 border border-secondary/40 text-on-secondary-container font-label text-[11px] sm:text-xs font-medium backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                <span>{t.playground.badge}</span>
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-6 pt-2.5 sm:pt-3 flex-1 flex flex-col justify-between gap-3.5 sm:gap-5">
            <div className="flex flex-col gap-1 sm:gap-1.5">
              <h2 className="font-title text-[17px] leading-[25px] sm:text-[22px] sm:leading-[32px] font-bold text-on-surface transition-colors duration-200 group-hover:text-secondary">
                {t.playground.title}
              </h2>
              <p className="font-body text-[12.5px] leading-[20px] sm:text-[15px] sm:leading-[25px] text-on-surface-variant line-clamp-2 lg:line-clamp-none">
                {t.playground.subtitle}
              </p>
            </div>
            <footer className="flex flex-col gap-2.5 sm:gap-3">
              <div className="flex flex-col gap-1 sm:gap-1.5">
                <div className="flex items-center justify-between gap-1.5 text-[10.5px] sm:text-[11px]">
                  <span className="font-body text-on-surface-variant truncate">
                    {pathStats.playground.done > 0
                      ? t.playground.done(pathStats.playground.done, pathStats.playground.total)
                      : t.playground.idle(pathStats.playground.total)}
                  </span>
                  <span dir="ltr" className="font-code text-secondary tabular-nums shrink-0">{playgroundPct}%</span>
                </div>
                <div className="w-full h-1 rounded-full bg-surface overflow-hidden">
                  <div className="h-full bg-secondary transition-all duration-500 ease-out" style={{ width: `${playgroundPct}%` }} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenPath('playground')}
                className="group/btn btn-vibe btn-glow-amber w-full inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-[10px] sm:rounded-[12px] bg-secondary text-on-secondary font-label text-xs sm:text-sm font-semibold hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer whitespace-nowrap"
              >
                <span className="truncate">{pathStats.playground.done > 0 ? t.playground.ctaDone : t.playground.ctaIdle}</span>
                <DirArrow
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${arrowHoverClass}`}
                  aria-hidden="true"
                />
              </button>
            </footer>
          </div>
        </article>

        {/* Card 3: Skill Compass (Violet) */}
        <article className="w-[72vw] min-w-[230px] max-w-[275px] shrink-0 snap-start lg:w-auto lg:min-w-0 lg:max-w-none group relative h-full rounded-[20px] sm:rounded-[24px] bg-surface-container-low/85 border border-outline backdrop-blur-md flex flex-col justify-between bento-card-motion card-sheen card-glow-violet card-enter card-enter-delay-2">
          <div className="relative w-full h-36 sm:h-52 lg:h-72 overflow-hidden bg-surface">
            <div
              className="absolute inset-0 bg-violet-neon/10 opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
              aria-hidden="true"
            />
            <SafeImage
              src={PATH_IMAGES.compass.src}
              alt={locale === 'en' ? t.compass.title : PATH_IMAGES.compass.alt}
              pathKey="compass"
              className="w-full h-full object-cover object-center illustration-mask transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            <div className="absolute top-2.5 sm:top-4 start-2.5 sm:start-4 z-20 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-surface/85 border border-violet-neon/45 text-on-tertiary-container font-label text-[11px] sm:text-xs font-medium backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-neon" aria-hidden="true" />
                <span>{t.compass.badge}</span>
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-6 pt-2.5 sm:pt-3 flex-1 flex flex-col justify-between gap-3.5 sm:gap-5">
            <div className="flex flex-col gap-1 sm:gap-1.5">
              <h2 className="font-title text-[17px] leading-[25px] sm:text-[22px] sm:leading-[32px] font-bold text-on-surface transition-colors duration-200 group-hover:text-violet-neon">
                {t.compass.title}
              </h2>
              <p className="font-body text-[12.5px] leading-[20px] sm:text-[15px] sm:leading-[25px] text-on-surface-variant line-clamp-2 lg:line-clamp-none">
                {t.compass.subtitle}
              </p>
            </div>
            <footer className="flex flex-col gap-2.5 sm:gap-3">
              <div className="flex flex-col gap-1 sm:gap-1.5">
                <div className="flex items-center justify-between gap-1.5 text-[10.5px] sm:text-[11px]">
                  <span className="font-body text-on-surface-variant truncate">
                    {pathStats.compass.done > 0
                      ? t.compass.done(pathStats.compass.done, pathStats.compass.total)
                      : t.compass.idle(pathStats.compass.perLang)}
                  </span>
                  <span dir="ltr" className="font-code text-violet-neon tabular-nums shrink-0">{compassPct}%</span>
                </div>
                <div className="w-full h-1 rounded-full bg-surface overflow-hidden">
                  <div className="h-full bg-violet-neon transition-all duration-500 ease-out" style={{ width: `${compassPct}%` }} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenPath('compass')}
                className="group/btn btn-vibe btn-glow-violet w-full inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-[10px] sm:rounded-[12px] bg-tertiary text-on-tertiary font-label text-xs sm:text-sm font-semibold hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon cursor-pointer whitespace-nowrap"
              >
                <span className="truncate">{pathStats.compass.done > 0 ? t.compass.ctaDone : t.compass.ctaIdle}</span>
                <DirArrow
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${arrowHoverClass}`}
                  aria-hidden="true"
                />
              </button>
            </footer>
          </div>
        </article>
      </section>

      {/* 4. Interactive Mini VS Code Workbench (Full Width) */}
      <section id="terminal-preview" aria-label={t.terminalAria} className="w-full min-w-0 min-h-[380px] sm:min-h-[460px]">
        <MiniVsCode
          onRunSuccess={() => onAwardPreviewXp('no-ai')}
          onOpenSandbox={onOpenSandbox}
        />
      </section>

      {dailyQuestsSlot}
    </main>
  );
}
