import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Target } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import type { DailyQuest } from '../utils/gamification';

interface DailyQuestsCardProps {
  quests: DailyQuest[];
  onClaimQuest: (questId: string, rewardXp: number) => void;
  onNavigateQuest: (target: DailyQuest['targetRoute']) => void;
}

export function DailyQuestsCard({ quests, onClaimQuest, onNavigateQuest }: DailyQuestsCardProps) {
  const { locale, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].dailyQuests;
  const claimedCount = quests.filter((q) => q.claimed).length;
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-label={t.sectionAria}
      className="min-w-0 rounded-[24px] bg-surface-container-low/85 border border-outline backdrop-blur-md p-4 sm:p-6 flex flex-col gap-4 card-enter card-enter-delay-4 card-glow-slate bento-card-motion"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[10px] bg-secondary-container/60 border border-secondary/40 flex items-center justify-center text-secondary">
            <Target className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-title text-base font-bold text-on-surface">{t.title}</h2>
            <p className="font-body text-xs text-on-surface-variant">{t.subtitle}</p>
          </div>
        </div>

        <span
          dir="ltr"
          className="px-2.5 py-1 rounded-full bg-surface border border-outline font-code text-xs text-secondary tabular-nums"
        >
          {t.claimedCount(claimedCount, quests.length)}
        </span>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 no-scrollbar md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:pb-0">
        {quests.map((q) => {
          const pct = Math.round((q.current / Math.max(1, q.target)) * 100);
          return (
            <div
              key={q.id}
              className={`w-[72vw] min-w-[220px] max-w-[255px] shrink-0 snap-start md:w-auto md:min-w-0 md:max-w-none group rounded-[16px] border p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                q.claimed
                  ? 'bg-primary-container/25 border-primary/40 hover:border-primary/65'
                  : q.completed
                  ? 'bg-secondary-container/25 border-secondary/50 hover:border-secondary/80 hover:shadow-[0_12px_28px_-10px_rgba(245,158,11,0.28)]'
                  : 'bg-surface border-outline hover:border-outline-variant hover:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.45)]'
              }`}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-sm font-bold text-on-surface transition-colors duration-200 group-hover:text-secondary">
                    {q.title}
                  </span>
                  <span className="font-code text-xs text-secondary tabular-nums shrink-0" dir="ltr">
                    +{q.rewardXp} XP
                  </span>
                </div>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  {q.description}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ease-out ${
                      q.claimed || q.completed ? 'bg-primary' : 'bg-secondary'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {q.claimed ? (
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{t.claimedLabel}</span>
                  </div>
                ) : q.completed ? (
                  <button
                    type="button"
                    onClick={() => onClaimQuest(q.id, q.rewardXp)}
                    className="btn-vibe btn-glow-amber w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[10px] bg-secondary text-on-secondary text-xs font-bold hover:brightness-110 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.claimBtn(q.rewardXp)}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigateQuest(q.targetRoute)}
                    className="group/btn btn-vibe w-full inline-flex items-center justify-between px-3 py-2 rounded-[10px] bg-surface-container-low border border-outline hover:border-secondary/50 hover:bg-surface-container text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    <span>{t.startBtn}</span>
                    <DirArrow
                      className={`w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isRtl ? 'group-hover/btn:-translate-x-1' : 'group-hover/btn:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
