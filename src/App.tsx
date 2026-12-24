import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BentoLanding } from './components/BentoLanding';
import { CelebrationToast, type CelebrationToastItem } from './components/CelebrationToast';
import { ClassicLanding } from './components/ClassicLanding';
import { CommandPalette, type PaletteActionId } from './components/CommandPalette';
import { CompassZone } from './components/CompassZone';
import { DailyQuestsCard } from './components/DailyQuestsCard';
import { LanguageGateModal } from './components/LanguageGateModal';
import { Navbar } from './components/Navbar';
import { NoAiZone } from './components/NoAiZone';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PlaygroundZone } from './components/PlaygroundZone';
import { ProfileModal } from './components/ProfileModal';
import { SANDBOX_DRAFTS_KEY, SandboxModal } from './components/SandboxModal';
import { VSCODE_DRAFTS_KEY } from './components/MiniVsCode';
import { useLocale } from './i18n/LocaleContext';
import { TRANSLATIONS } from './i18n/translations';
import {
  NO_AI_CHALLENGES,
  PLAYGROUND_LEVELS,
  type LandingVariant,
  type PathKey,
  type RouteKey,
} from './data/content';
import { BEGINNER_LANGUAGES, ZERO_TO_ONE_LESSONS } from './data/beginnerLessons';
import { ADVANCED_LESSONS } from './data/advancedLessons';
import {
  type BackupPayload,
  type DailyActivityEntry,
  type DailyQuest,
  EMPTY_DAILY_ACTIVITY,
  evaluateAchievements,
  getDailyQuests,
  getRankInfo,
  getRecentActivityDays,
} from './utils/gamification';
import { lofiAudio } from './utils/lofiAudio';

const STORAGE_KEY = 'codevibe_progress_v1';
const Z2O_DRAFTS_KEY = 'codevibe_z2o_drafts_v2';
const LEGACY_Z2O_DRAFTS_KEY = 'codevibe_z2o_drafts_v1';
const NO_AI_DRAFTS_KEY = 'codevibe_noai_drafts_v1';
const CUSTOM_TRACKS_KEY = 'codevibe_custom_tracks_v1';
const Z2O_LANG_KEY = 'codevibe_z2o_lang_v2';
const NO_AI_LANG_KEY = 'codevibe_noai_lang_v1';

interface ProgressState {
  xp: number;
  solvedChallenges: string[];
  completedPlayground: string[];
  completedMilestones: string[];
  previewRuns: string[];
  activityDates: string[];
  landingVariant: LandingVariant;
  playgroundStars: Record<string, number>;
  claimedQuests: Record<string, string[]>;
  dailyActivity: Record<string, DailyActivityEntry>;
  pomodorosCompleted: number;
  sandboxRuns: number;
}

const DEFAULT_STATE: ProgressState = {
  xp: 0,
  solvedChallenges: [],
  completedPlayground: [],
  completedMilestones: [],
  previewRuns: [],
  activityDates: [],
  landingVariant: 'bento',
  playgroundStars: {},
  claimedQuests: {},
  dailyActivity: {},
  pomodorosCompleted: 0,
  sandboxRuns: 0,
};

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDays(dateStr: string, delta: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, (m ?? 1) - 1, d ?? 1);
  dt.setDate(dt.getDate() + delta);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function computeStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const set = new Set(dates);
  const today = todayKey();
  const yesterday = addDays(today, -1);
  let cursor = set.has(today) ? today : set.has(yesterday) ? yesterday : '';
  if (!cursor) return 0;
  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function loadState(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      solvedChallenges: Array.isArray(parsed.solvedChallenges) ? parsed.solvedChallenges : [],
      completedPlayground: Array.isArray(parsed.completedPlayground) ? parsed.completedPlayground : [],
      completedMilestones: Array.isArray(parsed.completedMilestones) ? parsed.completedMilestones : [],
      previewRuns: Array.isArray(parsed.previewRuns) ? parsed.previewRuns : [],
      activityDates: Array.isArray(parsed.activityDates) ? parsed.activityDates : [],
      landingVariant: parsed.landingVariant === 'classic' ? 'classic' : 'bento',
      playgroundStars:
        parsed.playgroundStars && typeof parsed.playgroundStars === 'object'
          ? parsed.playgroundStars
          : {},
      claimedQuests:
        parsed.claimedQuests && typeof parsed.claimedQuests === 'object'
          ? parsed.claimedQuests
          : {},
      dailyActivity:
        parsed.dailyActivity && typeof parsed.dailyActivity === 'object'
          ? parsed.dailyActivity
          : {},
      pomodorosCompleted:
        typeof parsed.pomodorosCompleted === 'number' ? parsed.pomodorosCompleted : 0,
      sandboxRuns: typeof parsed.sandboxRuns === 'number' ? parsed.sandboxRuns : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function bumpDailyCounter(
  map: Record<string, DailyActivityEntry>,
  day: string,
  field: keyof DailyActivityEntry,
): Record<string, DailyActivityEntry> {
  const prev = map[day] ?? EMPTY_DAILY_ACTIVITY;
  return {
    ...map,
    [day]: {
      ...prev,
      [field]: prev[field] + 1,
    },
  };
}

export default function App() {
  const { locale, setLocale, hasChosenLocale } = useLocale();
  const t = TRANSLATIONS[locale];
  const [route, setRoute] = useState<RouteKey>('home');
  const [progress, setProgress] = useState<ProgressState>(loadState);
  const [isLofiPlaying, setIsLofiPlaying] = useState(false);
  const [targetChallengeId, setTargetChallengeId] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(() => lofiAudio.getSfxEnabled());
  const [toasts, setToasts] = useState<CelebrationToastItem[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);

  const pushToast = useCallback((toast: Omit<CelebrationToastItem, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    if (toast.confetti) {
      setConfettiKey((k) => k + 1);
    }
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    return () => {
      lofiAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (!hasChosenLocale) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasChosenLocale]);

  const beginnerLessonIds = useMemo(() => ZERO_TO_ONE_LESSONS.map((l) => l.id), []);
  const advancedLessonIds = useMemo(() => ADVANCED_LESSONS.map((l) => l.id), []);
  const allLessonIds = useMemo(
    () => new Set([...beginnerLessonIds, ...advancedLessonIds]),
    [beginnerLessonIds, advancedLessonIds],
  );

  const completedLessonsCount = useMemo(
    () =>
      progress.completedMilestones.filter((id) => {
        const baseId = id.split(':')[0];
        return allLessonIds.has(baseId);
      }).length,
    [progress.completedMilestones, allLessonIds],
  );

  const streakDays = useMemo(
    () => computeStreak(progress.activityDates),
    [progress.activityDates],
  );
  const rankInfo = useMemo(() => getRankInfo(progress.xp, locale), [progress.xp, locale]);

  const achievements = useMemo(
    () =>
      evaluateAchievements(
        {
          xp: progress.xp,
          streakDays,
          solvedChallenges: progress.solvedChallenges,
          completedPlayground: progress.completedPlayground,
          completedMilestones: progress.completedMilestones,
          playgroundStars: progress.playgroundStars,
          pomodorosCompleted: progress.pomodorosCompleted,
          sandboxRuns: progress.sandboxRuns,
          totalPlaygroundLevels: PLAYGROUND_LEVELS.length,
          totalNoAiChallenges: NO_AI_CHALLENGES.length,
          beginnerLessonIds,
          advancedLessonIds,
        },
        locale,
      ),
    [
      progress.xp,
      streakDays,
      progress.solvedChallenges,
      progress.completedPlayground,
      progress.completedMilestones,
      progress.playgroundStars,
      progress.pomodorosCompleted,
      progress.sandboxRuns,
      beginnerLessonIds,
      advancedLessonIds,
      locale,
    ],
  );

  const unlockedBadgesCount = useMemo(
    () => achievements.filter((a) => a.unlocked).length,
    [achievements],
  );

  const totalPlaygroundStars = useMemo(
    () => PLAYGROUND_LEVELS.reduce((sum, lv) => sum + (progress.playgroundStars[lv.id] ?? 0), 0),
    [progress.playgroundStars],
  );

  // Detect Rank-Up & Newly Unlocked Badges after initial hydration
  const initializedRef = useRef(false);
  const prevRankLevelRef = useRef(rankInfo.current.level);
  const prevBadgeIdsRef = useRef<Set<string>>(
    new Set(achievements.filter((a) => a.unlocked).map((a) => a.def.id)),
  );
  const skipNextCelebrationRef = useRef(false);

  useEffect(() => {
    const currentBadges = new Set(achievements.filter((a) => a.unlocked).map((a) => a.def.id));
    if (!initializedRef.current) {
      initializedRef.current = true;
      prevRankLevelRef.current = rankInfo.current.level;
      prevBadgeIdsRef.current = currentBadges;
      return;
    }
    if (skipNextCelebrationRef.current) {
      skipNextCelebrationRef.current = false;
      prevRankLevelRef.current = rankInfo.current.level;
      prevBadgeIdsRef.current = currentBadges;
      return;
    }

    if (rankInfo.current.level > prevRankLevelRef.current) {
      lofiAudio.playLevelUp();
      pushToast({
        title: t.toasts.rankUpTitle(rankInfo.current.level),
        subtitle: t.toasts.rankUpSub(rankInfo.current.title),
        tone: 'amber',
        kind: 'rank',
        confetti: true,
      });
    }
    prevRankLevelRef.current = rankInfo.current.level;

    const newBadge = achievements.find((a) => a.unlocked && !prevBadgeIdsRef.current.has(a.def.id));
    if (newBadge) {
      lofiAudio.playUnlock();
      pushToast({
        title: t.toasts.newBadgeTitle(newBadge.def.title),
        subtitle: newBadge.def.description,
        tone: newBadge.def.tone,
        kind: 'badge',
        confetti: true,
      });
    }
    prevBadgeIdsRef.current = currentBadges;
  }, [rankInfo.current.level, rankInfo.current.title, achievements, pushToast, t.toasts]);

  const today = todayKey();
  const dailyQuests = useMemo(
    () => getDailyQuests(progress.dailyActivity[today], progress.claimedQuests[today] ?? [], locale),
    [progress.dailyActivity, progress.claimedQuests, today, locale],
  );
  const recentActivityDays = useMemo(
    () => getRecentActivityDays(today, progress.activityDates, progress.dailyActivity, 14),
    [today, progress.activityDates, progress.dailyActivity],
  );

  const withTodayActivity = (dates: string[]): string[] => {
    const d = todayKey();
    return dates.includes(d) ? dates : [...dates, d].slice(-90);
  };

  const handleToggleLofi = () => {
    setIsLofiPlaying((prev) => {
      const next = !prev;
      if (next) {
        lofiAudio.start();
      } else {
        lofiAudio.stop();
      }
      return next;
    });
  };

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      lofiAudio.setSfxEnabled(next);
      if (next) lofiAudio.playSuccess();
      return next;
    });
  };

  const handleOpenPath = (path: PathKey) => {
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeVariant = (variant: LandingVariant) => {
    setProgress((prev) => ({ ...prev, landingVariant: variant }));
  };

  const handleAwardPreviewXp = (path: PathKey): boolean => {
    if (progress.previewRuns.includes(path)) {
      lofiAudio.playSuccess();
      return false;
    }
    lofiAudio.playSuccess();
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + 25,
      previewRuns: [...prev.previewRuns, path],
      activityDates: withTodayActivity(prev.activityDates),
    }));
    return true;
  };

  const handleSolveChallenge = (id: string, xp: number) => {
    lofiAudio.playSuccess();
    const day = todayKey();
    setProgress((prev) => {
      const nextDates = withTodayActivity(prev.activityDates);
      const nextDaily = bumpDailyCounter(prev.dailyActivity, day, 'challenges');
      if (prev.solvedChallenges.includes(id)) {
        return { ...prev, activityDates: nextDates, dailyActivity: nextDaily };
      }
      pushToast({
        title: t.toasts.challengeSolved(xp),
        tone: 'emerald',
        kind: 'success',
        confetti: true,
      });
      return {
        ...prev,
        xp: prev.xp + xp,
        solvedChallenges: [...prev.solvedChallenges, id],
        activityDates: nextDates,
        dailyActivity: nextDaily,
      };
    });
  };

  const handleCompletePlayground = (id: string, xp: number, stars: 1 | 2 | 3) => {
    lofiAudio.playSuccess();
    const day = todayKey();
    setProgress((prev) => {
      const nextDates = withTodayActivity(prev.activityDates);
      const nextDaily = bumpDailyCounter(prev.dailyActivity, day, 'playground');
      const prevStars = prev.playgroundStars[id] ?? 0;
      const nextStars = { ...prev.playgroundStars, [id]: Math.max(prevStars, stars) };
      if (prev.completedPlayground.includes(id)) {
        if (stars > prevStars) {
          pushToast({
            title: t.toasts.playgroundRecord(stars),
            subtitle: t.toasts.playgroundRecordSub,
            tone: 'amber',
            kind: 'success',
            confetti: stars === 3,
          });
        }
        return {
          ...prev,
          activityDates: nextDates,
          dailyActivity: nextDaily,
          playgroundStars: nextStars,
        };
      }
      pushToast({
        title: t.toasts.playgroundComplete(xp),
        subtitle: t.toasts.playgroundCompleteSub(stars),
        tone: 'amber',
        kind: 'success',
        confetti: true,
      });
      return {
        ...prev,
        xp: prev.xp + xp,
        completedPlayground: [...prev.completedPlayground, id],
        playgroundStars: nextStars,
        activityDates: nextDates,
        dailyActivity: nextDaily,
      };
    });
  };

  const handleToggleMilestone = (id: string, xp: number) => {
    const day = todayKey();
    const baseId = id.split(':')[0];
    const isExam = id.startsWith('exam:');
    const isLesson = isExam || allLessonIds.has(baseId);
    setProgress((prev) => {
      const exists = prev.completedMilestones.includes(id);
      if (exists) {
        return {
          ...prev,
          xp: Math.max(0, prev.xp - xp),
          completedMilestones: prev.completedMilestones.filter((item) => item !== id),
        };
      }
      if (isExam) {
        lofiAudio.playUnlock();
        pushToast({
          title: t.toasts.examPassed(xp),
          subtitle: t.toasts.examPassedSub,
          tone: 'violet',
          kind: 'success',
          confetti: true,
        });
      } else {
        lofiAudio.playSuccess();
      }
      return {
        ...prev,
        xp: prev.xp + xp,
        completedMilestones: [...prev.completedMilestones, id],
        activityDates: withTodayActivity(prev.activityDates),
        dailyActivity: isLesson
          ? bumpDailyCounter(prev.dailyActivity, day, 'lessons')
          : prev.dailyActivity,
      };
    });
  };

  const handleCompletePomodoro = useCallback(() => {
    const day = todayKey();
    lofiAudio.playUnlock();
    pushToast({
      title: t.toasts.pomodoroDone,
      subtitle: t.toasts.pomodoroSub,
      tone: 'violet',
      kind: 'success',
    });
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + 15,
      pomodorosCompleted: prev.pomodorosCompleted + 1,
      activityDates: withTodayActivity(prev.activityDates),
      dailyActivity: bumpDailyCounter(prev.dailyActivity, day, 'pomodoros'),
    }));
  }, [pushToast, t.toasts]);

  const handleSandboxRun = useCallback(() => {
    const day = todayKey();
    lofiAudio.playSuccess();
    setProgress((prev) => ({
      ...prev,
      sandboxRuns: prev.sandboxRuns + 1,
      activityDates: withTodayActivity(prev.activityDates),
      dailyActivity: bumpDailyCounter(prev.dailyActivity, day, 'sandboxRuns'),
    }));
  }, []);

  const handleClaimQuest = (questId: string, rewardXp: number) => {
    const day = todayKey();
    lofiAudio.playUnlock();
    pushToast({
      title: t.toasts.questReward(rewardXp),
      tone: 'amber',
      kind: 'quest',
      confetti: true,
    });
    setProgress((prev) => {
      const existing = prev.claimedQuests[day] ?? [];
      if (existing.includes(questId)) return prev;
      return {
        ...prev,
        xp: prev.xp + rewardXp,
        claimedQuests: {
          ...prev.claimedQuests,
          [day]: [...existing, questId],
        },
      };
    });
  };

  const handleNavigateQuest = (target: DailyQuest['targetRoute']) => {
    if (target === 'sandbox') {
      setSandboxOpen(true);
      return;
    }
    handleOpenPath(target);
  };

  const handleExportBackup = () => {
    let sandboxDrafts: Record<string, string> = {};
    let lessonDrafts: Record<string, string> = {};
    let vscodeDrafts: Record<string, string> = {};
    let noAiDrafts: Record<string, string> = {};
    let customTracks: unknown[] = [];
    try {
      const sRaw = window.localStorage.getItem(SANDBOX_DRAFTS_KEY);
      if (sRaw) sandboxDrafts = JSON.parse(sRaw) as Record<string, string>;
      const lRaw =
        window.localStorage.getItem(Z2O_DRAFTS_KEY) ??
        window.localStorage.getItem(LEGACY_Z2O_DRAFTS_KEY);
      if (lRaw) lessonDrafts = JSON.parse(lRaw) as Record<string, string>;
      const vRaw = window.localStorage.getItem(VSCODE_DRAFTS_KEY);
      if (vRaw) vscodeDrafts = JSON.parse(vRaw) as Record<string, string>;
      const nRaw = window.localStorage.getItem(NO_AI_DRAFTS_KEY);
      if (nRaw) noAiDrafts = JSON.parse(nRaw) as Record<string, string>;
      const cRaw = window.localStorage.getItem(CUSTOM_TRACKS_KEY);
      if (cRaw) {
        const parsedTracks = JSON.parse(cRaw);
        if (Array.isArray(parsedTracks)) customTracks = parsedTracks;
      }
    } catch {
      // Ignore draft parse errors
    }

    const payload: BackupPayload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: {
        xp: progress.xp,
        solvedChallenges: progress.solvedChallenges,
        completedPlayground: progress.completedPlayground,
        completedMilestones: progress.completedMilestones,
        previewRuns: progress.previewRuns,
        activityDates: progress.activityDates,
        landingVariant: progress.landingVariant,
        playgroundStars: progress.playgroundStars,
        claimedQuests: progress.claimedQuests,
        dailyActivity: progress.dailyActivity,
        pomodorosCompleted: progress.pomodorosCompleted,
        sandboxRuns: progress.sandboxRuns,
      },
      sandboxDrafts,
      lessonDrafts,
      vscodeDrafts,
      noAiDrafts,
      customTracks,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `godwap-backup-${todayKey()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    lofiAudio.playSuccess();
  };

  const handleImportBackup = (payload: BackupPayload) => {
    skipNextCelebrationRef.current = true;
    setProgress(payload.progress);
    try {
      if (payload.sandboxDrafts && Object.keys(payload.sandboxDrafts).length > 0) {
        window.localStorage.setItem(SANDBOX_DRAFTS_KEY, JSON.stringify(payload.sandboxDrafts));
      }
      if (payload.lessonDrafts && Object.keys(payload.lessonDrafts).length > 0) {
        window.localStorage.setItem(Z2O_DRAFTS_KEY, JSON.stringify(payload.lessonDrafts));
      }
      if (payload.vscodeDrafts && Object.keys(payload.vscodeDrafts).length > 0) {
        window.localStorage.setItem(VSCODE_DRAFTS_KEY, JSON.stringify(payload.vscodeDrafts));
      }
      if (payload.noAiDrafts && Object.keys(payload.noAiDrafts).length > 0) {
        window.localStorage.setItem(NO_AI_DRAFTS_KEY, JSON.stringify(payload.noAiDrafts));
      }
      if (payload.customTracks && payload.customTracks.length > 0) {
        window.localStorage.setItem(CUSTOM_TRACKS_KEY, JSON.stringify(payload.customTracks));
      }
    } catch {
      // Ignore storage errors
    }
    lofiAudio.playUnlock();
  };

  const handleResetAll = () => {
    skipNextCelebrationRef.current = true;
    setProgress(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(SANDBOX_DRAFTS_KEY);
      window.localStorage.removeItem(Z2O_DRAFTS_KEY);
      window.localStorage.removeItem(LEGACY_Z2O_DRAFTS_KEY);
      window.localStorage.removeItem(VSCODE_DRAFTS_KEY);
      window.localStorage.removeItem(NO_AI_DRAFTS_KEY);
      window.localStorage.removeItem(CUSTOM_TRACKS_KEY);
      window.localStorage.removeItem(Z2O_LANG_KEY);
      window.localStorage.removeItem(NO_AI_LANG_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handlePaletteAction = (action: PaletteActionId) => {
    switch (action) {
      case 'home':
        handleGoHome();
        break;
      case 'no-ai':
      case 'playground':
      case 'compass':
        handleOpenPath(action);
        break;
      case 'sandbox':
        setSandboxOpen(true);
        break;
      case 'profile':
        setProfileOpen(true);
        break;
      case 'lofi':
        handleToggleLofi();
        break;
      case 'toggle-lang':
        setLocale(locale === 'fa' ? 'en' : 'fa');
        break;
    }
  };

  const handlePracticeFromCompass = (challengeId: string) => {
    setTargetChallengeId(challengeId);
    setRoute('no-ai');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearTargetChallenge = useCallback(() => {
    setTargetChallengeId(null);
  }, []);

  const bgClass =
    route === 'no-ai'
      ? 'cyber-grid-bg-emerald'
      : route === 'playground'
      ? 'cyber-grid-bg-amber'
      : route === 'compass'
      ? 'cyber-grid-bg-violet'
      : 'cyber-grid-bg';

  const totalLessonsPerLang = ZERO_TO_ONE_LESSONS.length + ADVANCED_LESSONS.length;
  const pathStats = useMemo(
    () => ({
      noAi: { done: progress.solvedChallenges.length, total: NO_AI_CHALLENGES.length },
      playground: { done: progress.completedPlayground.length, total: PLAYGROUND_LEVELS.length },
      compass: { done: completedLessonsCount, total: totalLessonsPerLang * BEGINNER_LANGUAGES.length, perLang: totalLessonsPerLang },
    }),
    [progress.solvedChallenges.length, progress.completedPlayground.length, completedLessonsCount, totalLessonsPerLang],
  );

  const dailyQuestsSlot = (
    <DailyQuestsCard
      quests={dailyQuests}
      onClaimQuest={handleClaimQuest}
      onNavigateQuest={handleNavigateQuest}
    />
  );

  if (!hasChosenLocale) {
    return <LanguageGateModal />;
  }

  return (
    <div className={`min-h-screen ${bgClass} flex flex-col`}>
      <Navbar
        xp={progress.xp}
        streakDays={streakDays}
        rankTitle={rankInfo.current.title}
        unlockedBadgesCount={unlockedBadgesCount}
        isLofiPlaying={isLofiPlaying}
        onToggleLofi={handleToggleLofi}
        onCompletePomodoro={handleCompletePomodoro}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenSandbox={() => setSandboxOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onGoHome={handleGoHome}
      />

      {route === 'home' && progress.landingVariant === 'bento' && (
        <BentoLanding
          variant={progress.landingVariant}
          pathStats={pathStats}
          dailyQuestsSlot={dailyQuestsSlot}
          onChangeVariant={handleChangeVariant}
          onOpenPath={handleOpenPath}
          onAwardPreviewXp={handleAwardPreviewXp}
          onOpenSandbox={() => setSandboxOpen(true)}
        />
      )}

      {route === 'home' && progress.landingVariant === 'classic' && (
        <ClassicLanding
          variant={progress.landingVariant}
          pathStats={pathStats}
          dailyQuestsSlot={dailyQuestsSlot}
          onChangeVariant={handleChangeVariant}
          onOpenPath={handleOpenPath}
          onAwardPreviewXp={handleAwardPreviewXp}
          onOpenSandbox={() => setSandboxOpen(true)}
        />
      )}

      {route === 'no-ai' && (
        <NoAiZone
          solvedIds={progress.solvedChallenges}
          streakDays={streakDays}
          initialChallengeId={targetChallengeId}
          onClearInitialChallenge={clearTargetChallenge}
          onSolveChallenge={handleSolveChallenge}
          onBack={handleGoHome}
        />
      )}

      {route === 'playground' && (
        <PlaygroundZone
          completedIds={progress.completedPlayground}
          starsMap={progress.playgroundStars}
          onCompleteLevel={handleCompletePlayground}
          onCrash={() => lofiAudio.playError()}
          onBack={handleGoHome}
        />
      )}

      {route === 'compass' && (
        <CompassZone
          completedMilestones={progress.completedMilestones}
          onToggleMilestone={handleToggleMilestone}
          onPracticeChallenge={handlePracticeFromCompass}
          onBack={handleGoHome}
        />
      )}

      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        xp={progress.xp}
        streakDays={streakDays}
        rankInfo={rankInfo}
        achievements={achievements}
        stats={{
          solvedChallenges: progress.solvedChallenges.length,
          totalChallenges: NO_AI_CHALLENGES.length,
          completedPlayground: progress.completedPlayground.length,
          totalPlayground: PLAYGROUND_LEVELS.length,
          totalStars: totalPlaygroundStars,
          maxStars: PLAYGROUND_LEVELS.length * 3,
          completedLessons: completedLessonsCount,
          pomodorosCompleted: progress.pomodorosCompleted,
          sandboxRuns: progress.sandboxRuns,
        }}
        recentDays={recentActivityDays}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
        onResetAll={handleResetAll}
      />

      <SandboxModal
        open={sandboxOpen}
        onClose={() => setSandboxOpen(false)}
        onRunExecuted={handleSandboxRun}
        onError={() => lofiAudio.playError()}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onAction={handlePaletteAction}
      />

      <CelebrationToast
        toasts={toasts}
        confettiKey={confettiKey}
        onDismiss={dismissToast}
      />

      <footer className="mt-auto border-t border-outline/60 bg-surface-container-low/55 backdrop-blur-sm">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-page-margin py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-on-surface-variant">
          <div className="flex flex-wrap items-center justify-center gap-1.5 font-body">
            <span>{TRANSLATIONS[locale].common.builtByPrefix}</span>
            <a
              href="https://holop.ir"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-code font-semibold text-primary hover:underline"
            >
              holop.ir
            </a>
          </div>
          <span className="font-body text-[11px] text-on-surface-variant/85">
            {TRANSLATIONS[locale].common.freeOpenSource}
          </span>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
