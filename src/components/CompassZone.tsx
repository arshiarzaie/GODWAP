import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  Loader2,
  Lock,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react';
import { COMPASS_TRACKS, type CompassTrack } from '../data/content';
import { COMPASS_TRACKS_EN } from '../data/compassTracksEn';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import { isRoadmapMilestoneUnlocked } from '../utils/progression';
import { buildOfflineRoadmap } from '../utils/offlineRoadmap';
import { BeginnerCoach } from './BeginnerCoach';

const CUSTOM_TRACKS_KEY = 'codevibe_custom_tracks_v1';

interface CompassZoneProps {
  completedMilestones: string[];
  onToggleMilestone: (id: string, xp: number) => void;
  onPracticeChallenge: (challengeId: string) => void;
  onBack: () => void;
}

function loadCustomTracks(): CompassTrack[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_TRACKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CompassTrack[]) : [];
  } catch {
    return [];
  }
}

export function CompassZone({
  completedMilestones,
  onToggleMilestone,
  onPracticeChallenge,
  onBack,
}: CompassZoneProps) {
  const { locale, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].compass;
  const tc = TRANSLATIONS[locale].common;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const FwdArrow = isRtl ? ArrowLeft : ArrowRight;
  const [viewMode, setViewMode] = useState<'roadmap' | 'coach'>('coach');
  const [customTracks, setCustomTracks] = useState<CompassTrack[]>(loadCustomTracks);
  const [selectedTrackId, setSelectedTrackId] = useState<string>('typescript');
  const [promptText, setPromptText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_TRACKS_KEY, JSON.stringify(customTracks));
    } catch {
      // Ignore quota errors
    }
  }, [customTracks]);

  const allTracks = useMemo(() => {
    const localizedBuiltIns =
      locale === 'en'
        ? COMPASS_TRACKS.map((tr) => {
            const en = COMPASS_TRACKS_EN[tr.id];
            if (!en) return tr;
            return {
              ...tr,
              tagline: en.tagline,
              milestones: tr.milestones.map((m) => {
                const mEn = en.milestones[m.id];
                return mEn
                  ? { ...m, title: mEn.title, miniProject: mEn.miniProject }
                  : m;
              }),
            };
          })
        : COMPASS_TRACKS;
    return [...customTracks, ...localizedBuiltIns];
  }, [customTracks, locale]);

  const track: CompassTrack = useMemo(
    () => allTracks.find((t) => t.id === selectedTrackId) ?? allTracks[0],
    [allTracks, selectedTrackId],
  );

  const milestoneIds = useMemo(() => track.milestones.map((m) => m.id), [track]);
  const completedInTrack = track.milestones.filter((m) =>
    completedMilestones.includes(m.id),
  ).length;
  const progressPct = Math.round((completedInTrack / track.milestones.length) * 100);
  const isCustomSelected = customTracks.some((t) => t.id === track.id);

  const handleBuildFromPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promptText.trim();
    if (!cleaned || isGenerating) return;

    setErrorMsg(null);
    setInfoMsg(null);
    setIsGenerating(true);

    const applyOfflineFallback = () => {
      const offlineTrack = buildOfflineRoadmap(cleaned, locale);
      setCustomTracks((prev) => [offlineTrack, ...prev.filter((item) => item.id !== offlineTrack.id)].slice(0, 6));
      setSelectedTrackId(offlineTrack.id);
      setPromptText('');
      setInfoMsg(t.offlineFallbackNotice);
    };

    try {
      const resp = await fetch('/api/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: cleaned }),
      });

      if (!resp.ok) {
        applyOfflineFallback();
        return;
      }

      const data = (await resp.json()) as { track?: CompassTrack; error?: string };

      if (!data.track) {
        applyOfflineFallback();
        return;
      }

      setCustomTracks((prev) => [data.track!, ...prev].slice(0, 6));
      setSelectedTrackId(data.track.id);
      setPromptText('');
    } catch {
      applyOfflineFallback();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeleteCustomTrack = (id: string) => {
    setCustomTracks((prev) => prev.filter((t) => t.id !== id));
    if (selectedTrackId === id) {
      setSelectedTrackId('typescript');
    }
  };

  if (viewMode === 'coach') {
    return (
      <BeginnerCoach
        completedMilestones={completedMilestones}
        onCompleteMilestone={onToggleMilestone}
        onFinishCourse={(_language, trackId) => {
          if (COMPASS_TRACKS.some((t) => t.id === trackId)) {
            setSelectedTrackId(trackId);
          }
          setViewMode('roadmap');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPracticeNoAi={() => onPracticeChallenge('ch-sum-positives')}
        onBackHome={onBack}
      />
    );
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-page-margin py-4 sm:py-6 lg:py-8 flex flex-col gap-4 sm:gap-5">
      {/* Header Strip */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4 border-b border-outline pb-4 sm:pb-5">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-violet-neon font-body text-sm font-semibold transition-colors duration-150 cursor-pointer"
            >
              <BackArrow className="w-4 h-4" aria-hidden="true" />
              <span>{tc.backToHome}</span>
            </button>
            <span className="text-outline-variant" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-container/80 border border-violet-neon/45 text-on-tertiary-container font-label text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-neon" aria-hidden="true" />
              <span>{t.badge}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-display text-[20px] leading-[29px] sm:text-[28px] md:text-[34px] md:leading-[44px] font-bold text-on-surface text-balance">
              {t.title}
            </h1>
          </div>
          <p className="font-body text-[13.5px] sm:text-[15px] leading-[22px] sm:leading-[25px] text-on-surface-variant">
            {t.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start lg:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => setViewMode('coach')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] bg-tertiary text-on-tertiary text-xs font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-lg"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>{t.backToCoach}</span>
          </button>

          <div className="px-3 py-1.5 sm:py-2 rounded-[14px] sm:rounded-[16px] bg-surface-container-low/90 border border-outline flex items-center gap-2">
            <Target className="w-4 h-4 text-violet-neon shrink-0" aria-hidden="true" />
            <span className="font-body text-xs text-on-surface-variant">{t.progressLabel}</span>
            <span className="font-code text-xs font-medium text-on-surface tabular-nums" dir="ltr">
              {progressPct}% ({completedInTrack}/{track.milestones.length})
            </span>
          </div>
        </div>
      </section>

      {/* AI Prompt-to-Roadmap Bar */}
      <form
        onSubmit={handleBuildFromPrompt}
        className="rounded-[24px] bg-surface-container-low/90 border border-outline p-4 sm:p-5 flex flex-col gap-3 card-glow-violet"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <Compass className="w-5 h-5 text-violet-neon shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              disabled={isGenerating}
              placeholder={t.promptPlaceholder}
              className="w-full bg-surface border border-outline rounded-[12px] px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-violet-neon disabled:opacity-60"
            />
          </div>
          <button
            type="submit"
            disabled={isGenerating || promptText.trim().length < 3}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[12px] bg-tertiary text-on-tertiary font-label text-sm font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer shrink-0 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{t.generating}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{t.buildBtn}</span>
              </>
            )}
          </button>
        </div>

        {infoMsg && (
          <div
            role="status"
            className="rounded-[12px] bg-primary-container/20 border border-primary/40 px-3.5 py-2 text-xs text-primary flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{infoMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-[12px] bg-error/10 border border-error/40 px-3.5 py-2 text-xs text-error flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}
      </form>

      {/* Track Selector */}
      <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label={t.trackTabsAria}>
        {allTracks.map((tItem) => {
          const active = tItem.id === track.id;
          const isCustom = tItem.id.startsWith('custom-');
          return (
            <button
              key={tItem.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedTrackId(tItem.id);
                setLockedNotice(null);
              }}
              dir={isCustom ? undefined : 'ltr'}
              className={`px-4 py-2 rounded-[12px] border font-code text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                active
                  ? 'bg-tertiary-container/70 border-violet-neon/60 text-on-tertiary-container'
                  : 'bg-surface-container-low border-outline text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {isCustom && <Sparkles className="w-3.5 h-3.5 text-violet-neon shrink-0" aria-hidden="true" />}
              <span>{tItem.label}</span>
            </button>
          );
        })}
      </div>

      {/* Track Summary & Progress */}
      <section className="rounded-[24px] bg-surface-container-low/85 border border-outline p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-on-surface">
              {t.trackTitle(track.label)}
            </h2>
            <p className="font-body text-sm text-on-surface-variant">{track.tagline}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-code text-xs text-violet-neon tabular-nums" dir="ltr">
              6 Weeks • 80/20 Focus
            </span>
            {isCustomSelected && (
              <button
                type="button"
                onClick={() => handleDeleteCustomTrack(track.id)}
                className="inline-flex items-center gap-1 text-xs text-error hover:underline cursor-pointer"
                title={t.deleteCustomTitle}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.deleteCustom}</span>
              </button>
            )}
          </div>
        </div>
        <div className="w-full h-2 rounded-full bg-surface overflow-hidden">
          <div
            className="h-full bg-gradient-to-l from-violet-neon to-primary transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Inline Lock Notice for Sequential Weeks */}
      {lockedNotice && (
        <div
          role="status"
          className="rounded-[14px] bg-secondary-container/20 border border-secondary/45 px-4 py-3 flex items-center gap-2.5 text-xs font-body text-on-surface"
        >
          <Lock className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
          <span>{lockedNotice}</span>
        </div>
      )}

      {/* 6-Week Milestone Grid with Direct Challenge Practice Links */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {track.milestones.map((m, idx) => {
          const done = completedMilestones.includes(m.id);
          const unlocked = isRoadmapMilestoneUnlocked(idx, milestoneIds, completedMilestones);
          const handleCardToggle = () => {
            if (!unlocked) {
              const prev = idx > 0 ? track.milestones[idx - 1] : null;
              setLockedNotice(
                t.lockedMsg(m.week, m.title, prev?.week, prev?.title),
              );
              return;
            }
            setLockedNotice(null);
            onToggleMilestone(m.id, m.xp);
          };

          return (
            <div
              key={m.id}
              className={`min-w-0 rounded-[18px] sm:rounded-[24px] border p-3.5 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-4 transition-all duration-150 ${
                done
                  ? 'bg-tertiary-container/30 border-violet-neon/60'
                  : unlocked
                  ? 'bg-surface-container-low/85 border-outline hover:border-violet-neon/40'
                  : 'bg-surface-container-low/45 border-outline/60 opacity-80'
              }`}
            >
              <button
                type="button"
                onClick={handleCardToggle}
                className="w-full min-w-0 text-start flex flex-col gap-1.5 sm:gap-2.5 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-1.5 sm:gap-2 w-full">
                  <span className="font-code text-[10px] sm:text-xs text-on-tertiary-container tabular-nums truncate" dir="ltr">
                    WEEK 0{m.week}
                  </span>
                  <span className="inline-flex items-center gap-1 sm:gap-1.5 font-code text-[10px] sm:text-xs text-primary tabular-nums shrink-0" dir="ltr">
                    +{m.xp} XP
                    {done ? (
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" aria-hidden="true" />
                    ) : !unlocked ? (
                      <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" aria-label={tc.locked} />
                    ) : (
                      <Circle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-outline-variant" aria-hidden="true" />
                    )}
                  </span>
                </div>

                <h3 className="font-title text-[13.5px] sm:text-base leading-snug font-bold text-on-surface">{m.title}</h3>
                <p className="font-code text-[10.5px] sm:text-xs text-on-surface-variant truncate sm:whitespace-normal" dir="ltr">
                  {m.coreConcept}
                </p>
              </button>

              <div className="pt-2.5 sm:pt-3 border-t border-outline flex flex-col gap-2 sm:gap-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                  <span className="font-body text-[10.5px] sm:text-xs text-on-surface-variant line-clamp-2 sm:line-clamp-none">
                    {t.projectPrefix} {m.miniProject}
                  </span>
                  <button
                    type="button"
                    onClick={handleCardToggle}
                    className={`text-[11px] sm:text-xs font-medium shrink-0 self-start sm:self-auto cursor-pointer ${
                      done
                        ? 'text-primary'
                        : unlocked
                        ? 'text-violet-neon hover:underline'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {done ? tc.completed : !unlocked ? tc.locked : t.markDone}
                  </button>
                </div>

                {m.relatedChallengeId && unlocked && (
                  <button
                    type="button"
                    onClick={() => onPracticeChallenge(m.relatedChallengeId!)}
                    className="w-full px-2.5 sm:px-3 py-1.5 rounded-[10px] bg-primary-container/35 border border-primary/35 hover:border-primary text-[10.5px] sm:text-xs font-medium text-primary inline-flex items-center justify-between gap-1.5 transition-colors cursor-pointer"
                  >
                    <span className="truncate">{t.practiceInNoAi}</span>
                    <FwdArrow className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
