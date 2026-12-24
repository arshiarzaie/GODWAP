import type { PlaygroundBlock, PlaygroundLevel } from '../data/playgroundLevels';

export interface RankTier {
  level: number;
  minXp: number;
  title: string;
  accent: 'emerald' | 'amber' | 'violet';
}

export const RANKS: RankTier[] = [
  { level: 1, minXp: 0, title: 'تازه‌وارد کافه', accent: 'emerald' },
  { level: 2, minXp: 75, title: 'کُدنواز کافه', accent: 'emerald' },
  { level: 3, minXp: 200, title: 'سازنده مستقل', accent: 'amber' },
  { level: 4, minXp: 400, title: 'معمار وایب', accent: 'amber' },
  { level: 5, minXp: 700, title: 'استاد کد خالص', accent: 'violet' },
  { level: 6, minXp: 1100, title: 'قهرمان کیمیاگر', accent: 'violet' },
  { level: 7, minXp: 1600, title: 'افسانه GODWAP', accent: 'amber' },
];

export interface RankInfo {
  current: RankTier;
  next: RankTier | null;
  progressPct: number;
  xpIntoLevel: number;
  xpForNext: number | null;
  xpRemaining: number;
}

export const RANKS_EN: Record<number, string> = {
  1: 'Café Newcomer',
  2: 'Code Bard',
  3: 'Independent Builder',
  4: 'Vibe Architect',
  5: 'Pure Code Master',
  6: 'Alchemist Champion',
  7: 'GODWAP Legend',
};

export function getRankInfo(xp: number, locale: 'fa' | 'en' = 'fa'): RankInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  let idx = 0;
  for (let i = 0; i < RANKS.length; i += 1) {
    if (safeXp >= RANKS[i].minXp) {
      idx = i;
    }
  }
  const localizeTier = (tier: RankTier): RankTier =>
    locale === 'en' ? { ...tier, title: RANKS_EN[tier.level] ?? tier.title } : tier;
  const current = localizeTier(RANKS[idx]);
  const next = idx + 1 < RANKS.length ? localizeTier(RANKS[idx + 1]) : null;
  if (!next) {
    return {
      current,
      next: null,
      progressPct: 100,
      xpIntoLevel: safeXp - current.minXp,
      xpForNext: null,
      xpRemaining: 0,
    };
  }
  const span = next.minXp - current.minXp;
  const into = safeXp - current.minXp;
  const pct = Math.max(0, Math.min(100, Math.round((into / span) * 100)));
  return {
    current,
    next,
    progressPct: pct,
    xpIntoLevel: into,
    xpForNext: span,
    xpRemaining: Math.max(0, next.minXp - safeXp),
  };
}

export interface DailyActivityEntry {
  lessons: number;
  challenges: number;
  playground: number;
  sandboxRuns: number;
  pomodoros: number;
}

export const EMPTY_DAILY_ACTIVITY: DailyActivityEntry = {
  lessons: 0,
  challenges: 0,
  playground: 0,
  sandboxRuns: 0,
  pomodoros: 0,
};

export interface ProgressSnapshot {
  xp: number;
  streakDays: number;
  solvedChallenges: string[];
  completedPlayground: string[];
  completedMilestones: string[];
  playgroundStars: Record<string, number>;
  pomodorosCompleted: number;
  sandboxRuns: number;
  totalPlaygroundLevels: number;
  totalNoAiChallenges: number;
  beginnerLessonIds: string[];
  advancedLessonIds: string[];
}

export type AchievementTone = 'emerald' | 'amber' | 'violet';

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  tone: AchievementTone;
  iconKey:
    | 'sparkles'
    | 'flame'
    | 'rocket'
    | 'star'
    | 'code'
    | 'shield'
    | 'award'
    | 'crown'
    | 'coffee'
    | 'terminal'
    | 'zap'
    | 'trophy';
  isUnlocked: (s: ProgressSnapshot) => boolean;
}

type CurriculumLang = 'python' | 'javascript' | 'typescript' | 'go' | 'rust';
const ALL_CURRICULUM_LANGS: readonly CurriculumLang[] = ['python', 'javascript', 'typescript', 'go', 'rust'];

function completedBeginnerCountForLang(s: ProgressSnapshot, lang: CurriculumLang): number {
  const set = new Set(s.completedMilestones);
  return s.beginnerLessonIds.filter((id) => set.has(`${id}:${lang}`)).length;
}

function completedAdvancedCountForLang(s: ProgressSnapshot, lang: CurriculumLang): number {
  const set = new Set(s.completedMilestones);
  return s.advancedLessonIds.filter((id) => set.has(`${id}:${lang}`)).length;
}

function totalUniqueLessonsCompleted(s: ProgressSnapshot): number {
  const all = new Set([...s.beginnerLessonIds, ...s.advancedLessonIds]);
  return s.completedMilestones.filter((m) => all.has(m.split(':')[0])).length;
}

function countThreeStarLevels(s: ProgressSnapshot): number {
  return Object.values(s.playgroundStars).filter((stars) => stars >= 3).length;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-spark',
    title: 'جرقه اول',
    description: 'اولین XP خود را در GODWAP به دست بیاور.',
    tone: 'emerald',
    iconKey: 'sparkles',
    isUnlocked: (s) => s.xp > 0,
  },
  {
    id: 'pure-coder',
    title: 'کدنویس خالص',
    description: 'حداقل ۱ چالش در باشگاه کد خالص حل کن.',
    tone: 'emerald',
    iconKey: 'code',
    isUnlocked: (s) => s.solvedChallenges.length >= 1,
  },
  {
    id: 'no-ai-veteran',
    title: 'کهنه‌کار بدون AI',
    description: '۵ چالش را کاملاً بدون کمک هوش مصنوعی حل کن.',
    tone: 'emerald',
    iconKey: 'shield',
    isUnlocked: (s) => s.solvedChallenges.length >= 5,
  },
  {
    id: 'rocket-pilot',
    title: 'خلبان تازه‌کار',
    description: '۳ مرحله از زمین بازی موشک را با موفقیت رد کن.',
    tone: 'amber',
    iconKey: 'rocket',
    isUnlocked: (s) => s.completedPlayground.length >= 3,
  },
  {
    id: 'star-optimizer',
    title: 'مهندس بهینه‌ساز',
    description: 'در ۵ مرحله زمین بازی امتیاز کامل ۳ ستاره بگیر.',
    tone: 'amber',
    iconKey: 'star',
    isUnlocked: (s) => countThreeStarLevels(s) >= 5,
  },
  {
    id: 'galaxy-master',
    title: 'فرمانده کهکشان',
    description: 'تمام مراحل زمین بازی را تکمیل کن.',
    tone: 'amber',
    iconKey: 'trophy',
    isUnlocked: (s) =>
      s.totalPlaygroundLevels > 0 && s.completedPlayground.length >= s.totalPlaygroundLevels,
  },
  {
    id: 'alchemist-initiate',
    title: 'کارآموز کیمیاگر',
    description: '۵ درس تعاملی در کیمیاگر زبان را بگذران.',
    tone: 'violet',
    iconKey: 'award',
    isUnlocked: (s) => totalUniqueLessonsCompleted(s) >= 5,
  },
  {
    id: 'tier-unlocker',
    title: 'فاتح مقدماتی',
    description: 'مقطع مقدماتی یکی از زبان‌ها را کامل کن و پیشرفته را باز کن.',
    tone: 'violet',
    iconKey: 'crown',
    isUnlocked: (s) =>
      s.beginnerLessonIds.length > 0 &&
      ALL_CURRICULUM_LANGS.some(
        (lang) => completedBeginnerCountForLang(s, lang) >= s.beginnerLessonIds.length,
      ),
  },
  {
    id: 'polyglot-advanced',
    title: 'کیمیاگر پیشرفته',
    description: 'مقطع پیشرفته یکی از زبان‌ها را کامل به پایان برسان.',
    tone: 'violet',
    iconKey: 'zap',
    isUnlocked: (s) =>
      s.advancedLessonIds.length > 0 &&
      ALL_CURRICULUM_LANGS.some(
        (lang) => completedAdvancedCountForLang(s, lang) >= s.advancedLessonIds.length,
      ),
  },
  {
    id: 'sandbox-explorer',
    title: 'کاشف آزمایشگاه',
    description: 'حداقل ۳ بار در آزمایشگاه آزاد کد اجرا کن.',
    tone: 'emerald',
    iconKey: 'terminal',
    isUnlocked: (s) => s.sandboxRuns >= 3,
  },
  {
    id: 'cafe-regular',
    title: 'مشتری ثابت کافه',
    description: 'زنجیره فعالیت روزانه‌ات را به ۳ روز متوالی برسان.',
    tone: 'amber',
    iconKey: 'flame',
    isUnlocked: (s) => s.streakDays >= 3,
  },
  {
    id: 'deep-focus',
    title: 'تمرکز عمیق',
    description: 'اولین جلسه ۲۵ دقیقه‌ای پومودورو را تمام کن.',
    tone: 'violet',
    iconKey: 'coffee',
    isUnlocked: (s) => s.pomodorosCompleted >= 1,
  },
];

export interface EvaluatedAchievement {
  def: AchievementDef;
  unlocked: boolean;
}

const ACHIEVEMENTS_EN: Record<string, { title: string; description: string }> = {
  'first-spark': { title: 'First Spark', description: 'Earn your very first XP in GODWAP.' },
  'pure-coder': { title: 'Pure Coder', description: 'Solve at least 1 challenge in Pure Code Club.' },
  'no-ai-veteran': { title: 'No-AI Veteran', description: 'Solve 5 challenges completely without AI help.' },
  'rocket-pilot': { title: 'Rookie Pilot', description: 'Complete 3 levels in the Rocket Playground.' },
  'star-optimizer': { title: 'Optimizer', description: 'Earn 3 full stars on 5 Playground levels.' },
  'galaxy-master': { title: 'Galaxy Commander', description: 'Complete every level in the Playground.' },
  'alchemist-initiate': { title: 'Alchemist Initiate', description: 'Complete 5 interactive lessons in Language Alchemist.' },
  'tier-unlocker': { title: 'Beginner Conqueror', description: 'Finish the Beginner tier of any language to unlock Advanced.' },
  'polyglot-advanced': { title: 'Advanced Alchemist', description: 'Complete the Advanced tier of any language.' },
  'sandbox-explorer': { title: 'Lab Explorer', description: 'Run code at least 3 times inside the free Sandbox.' },
  'cafe-regular': { title: 'Café Regular', description: 'Keep your daily coding streak alive for 3 consecutive days.' },
  'deep-focus': { title: 'Deep Focus', description: 'Finish your first 25-minute Pomodoro session.' },
};

export function evaluateAchievements(
  snapshot: ProgressSnapshot,
  locale: 'fa' | 'en' = 'fa',
): EvaluatedAchievement[] {
  return ACHIEVEMENTS.map((def) => {
    const en = locale === 'en' ? ACHIEVEMENTS_EN[def.id] : undefined;
    return {
      def: en ? { ...def, title: en.title, description: en.description } : def,
      unlocked: def.isUnlocked(snapshot),
    };
  });
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  current: number;
  target: number;
  rewardXp: number;
  completed: boolean;
  claimed: boolean;
  targetRoute: 'compass' | 'playground' | 'sandbox' | 'no-ai';
}

export function getDailyQuests(
  todayEntry: DailyActivityEntry | undefined,
  claimedIds: string[] = [],
  locale: 'fa' | 'en' = 'fa',
): DailyQuest[] {
  const entry = todayEntry ?? EMPTY_DAILY_ACTIVITY;
  const claimedSet = new Set(claimedIds);

  const studyProgress = entry.lessons + entry.challenges;
  const isEn = locale === 'en';
  const quests: Array<Omit<DailyQuest, 'completed' | 'claimed'>> = [
    {
      id: 'q-study',
      title: isEn ? 'Daily Code Practice' : 'تمرین روزانه کد',
      description: isEn
        ? 'Finish one Alchemist lesson or Pure Code challenge'
        : 'یک درس کیمیاگر یا چالش کد خالص را حل کن',
      current: Math.min(1, studyProgress),
      target: 1,
      rewardXp: 25,
      targetRoute: 'compass',
    },
    {
      id: 'q-playground',
      title: isEn ? 'Rocket Flight' : 'پرواز موشک',
      description: isEn
        ? 'Complete one level in the Playground'
        : 'یک مرحله از زمین بازی را کامل کن',
      current: Math.min(1, entry.playground),
      target: 1,
      rewardXp: 20,
      targetRoute: 'playground',
    },
    {
      id: 'q-lab',
      title: isEn ? 'Lab or Focus Sprint' : 'آزمایش یا تمرکز کافه',
      description: isEn
        ? 'Run code in the Sandbox or finish a Pomodoro'
        : 'یک کد در آزمایشگاه اجرا کن یا پومودورو تمام کن',
      current: Math.min(1, entry.sandboxRuns + entry.pomodoros),
      target: 1,
      rewardXp: 15,
      targetRoute: 'sandbox',
    },
  ];

  return quests.map((q) => ({
    ...q,
    completed: q.current >= q.target,
    claimed: claimedSet.has(q.id),
  }));
}

export function computePlaygroundStars(usedBlocks: number, optimalBlocks: number): 1 | 2 | 3 {
  if (usedBlocks <= optimalBlocks) return 3;
  if (usedBlocks <= optimalBlocks + 2) return 2;
  return 1;
}

export interface SimulationResult {
  success: boolean;
  reachedGoal: boolean;
  collectedFuel: number;
  totalFuel: number;
  crashed: boolean;
  outOfBounds: boolean;
  finalPos: [number, number];
}

function coordKey(c: [number, number]): string {
  return `${c[0]},${c[1]}`;
}

export function simulatePlaygroundLevel(
  level: PlaygroundLevel,
  blocks: PlaygroundBlock[],
): SimulationResult {
  const obstaclesSet = new Set(level.obstacles.map(coordKey));
  const fuelsSet = new Set(level.fuels.map(coordKey));
  const grabbed = new Set<string>();
  let cur: [number, number] = [level.start[0], level.start[1]];

  for (const item of blocks) {
    const count = Math.max(1, Math.min(7, item.repeat ?? 1));
    for (let r = 0; r < count; r += 1) {
      if (item.cmd === 'COLLECT' || item.cmd === 'IF_FUEL_COLLECT') {
        const key = coordKey(cur);
        if (fuelsSet.has(key) && !grabbed.has(key)) {
          grabbed.add(key);
        }
      } else if (item.cmd === 'STEP_IF_CLEAR') {
        const next: [number, number] = [cur[0] + 1, cur[1]];
        const inBounds =
          next[0] >= 0 && next[1] >= 0 && next[0] < level.gridSize && next[1] < level.gridSize;
        if (inBounds && !obstaclesSet.has(coordKey(next))) {
          cur = next;
        }
      } else {
        let next: [number, number] = [cur[0], cur[1]];
        if (item.cmd === 'RIGHT') next = [cur[0] + 1, cur[1]];
        if (item.cmd === 'LEFT') next = [cur[0] - 1, cur[1]];
        if (item.cmd === 'UP') next = [cur[0], cur[1] - 1];
        if (item.cmd === 'DOWN') next = [cur[0], cur[1] + 1];

        if (
          next[0] < 0 ||
          next[1] < 0 ||
          next[0] >= level.gridSize ||
          next[1] >= level.gridSize
        ) {
          return {
            success: false,
            reachedGoal: false,
            collectedFuel: grabbed.size,
            totalFuel: level.fuels.length,
            crashed: false,
            outOfBounds: true,
            finalPos: cur,
          };
        }
        if (obstaclesSet.has(coordKey(next))) {
          return {
            success: false,
            reachedGoal: false,
            collectedFuel: grabbed.size,
            totalFuel: level.fuels.length,
            crashed: true,
            outOfBounds: false,
            finalPos: cur,
          };
        }
        cur = next;
      }
    }
  }

  const reachedGoal = cur[0] === level.goal[0] && cur[1] === level.goal[1];
  const allFuel = grabbed.size === level.fuels.length;
  return {
    success: reachedGoal && allFuel,
    reachedGoal,
    collectedFuel: grabbed.size,
    totalFuel: level.fuels.length,
    crashed: false,
    outOfBounds: false,
    finalPos: cur,
  };
}

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  progress: {
    xp: number;
    solvedChallenges: string[];
    completedPlayground: string[];
    completedMilestones: string[];
    previewRuns: string[];
    activityDates: string[];
    landingVariant: 'bento' | 'classic';
    playgroundStars: Record<string, number>;
    claimedQuests: Record<string, string[]>;
    dailyActivity: Record<string, DailyActivityEntry>;
    pomodorosCompleted: number;
    sandboxRuns: number;
  };
  sandboxDrafts?: Record<string, string>;
  lessonDrafts?: Record<string, string>;
  vscodeDrafts?: Record<string, string>;
  noAiDrafts?: Record<string, string>;
  customTracks?: unknown[];
}

function isStringArray(val: unknown): val is string[] {
  return Array.isArray(val) && val.every((item) => typeof item === 'string');
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

export interface BackupValidationResult {
  ok: boolean;
  error?: string;
  data?: BackupPayload;
}

export function validateBackupPayload(
  raw: unknown,
  locale: 'fa' | 'en' = 'fa',
): BackupValidationResult {
  const isEn = locale === 'en';
  if (!isPlainObject(raw)) {
    return { ok: false, error: isEn ? 'Invalid backup file format.' : 'فرمت فایل پشتیبان نامعتبر است.' };
  }
  const progressRaw = raw.progress;
  if (!isPlainObject(progressRaw)) {
    return {
      ok: false,
      error: isEn ? 'Progress data section not found in file.' : 'بخش اطلاعات پیشرفت در فایل یافت نشد.',
    };
  }
  if (typeof progressRaw.xp !== 'number' || !Number.isFinite(progressRaw.xp) || progressRaw.xp < 0) {
    return { ok: false, error: isEn ? 'XP value in backup file is invalid.' : 'مقدار XP در فایل پشتیبان معتبر نیست.' };
  }
  if (!isStringArray(progressRaw.solvedChallenges)) {
    return {
      ok: false,
      error: isEn ? 'Solved challenges list is invalid.' : 'لیست چالش‌های حل‌شده نامعتبر است.',
    };
  }
  if (!isStringArray(progressRaw.completedPlayground)) {
    return {
      ok: false,
      error: isEn ? 'Playground levels list is invalid.' : 'لیست مراحل زمین بازی نامعتبر است.',
    };
  }
  if (!isStringArray(progressRaw.completedMilestones)) {
    return {
      ok: false,
      error: isEn ? 'Completed lessons list is invalid.' : 'لیست درس‌های تکمیل‌شده نامعتبر است.',
    };
  }

  const playgroundStars: Record<string, number> = {};
  if (isPlainObject(progressRaw.playgroundStars)) {
    for (const [k, v] of Object.entries(progressRaw.playgroundStars)) {
      if (typeof v === 'number' && v >= 1 && v <= 3) {
        playgroundStars[k] = Math.round(v);
      }
    }
  }

  const claimedQuests: Record<string, string[]> = {};
  if (isPlainObject(progressRaw.claimedQuests)) {
    for (const [k, v] of Object.entries(progressRaw.claimedQuests)) {
      if (isStringArray(v)) {
        claimedQuests[k] = v;
      }
    }
  }

  const dailyActivity: Record<string, DailyActivityEntry> = {};
  if (isPlainObject(progressRaw.dailyActivity)) {
    for (const [k, v] of Object.entries(progressRaw.dailyActivity)) {
      if (isPlainObject(v)) {
        dailyActivity[k] = {
          lessons: typeof v.lessons === 'number' && v.lessons >= 0 ? Math.floor(v.lessons) : 0,
          challenges: typeof v.challenges === 'number' && v.challenges >= 0 ? Math.floor(v.challenges) : 0,
          playground: typeof v.playground === 'number' && v.playground >= 0 ? Math.floor(v.playground) : 0,
          sandboxRuns: typeof v.sandboxRuns === 'number' && v.sandboxRuns >= 0 ? Math.floor(v.sandboxRuns) : 0,
          pomodoros: typeof v.pomodoros === 'number' && v.pomodoros >= 0 ? Math.floor(v.pomodoros) : 0,
        };
      }
    }
  }

  const sandboxDrafts: Record<string, string> = {};
  if (isPlainObject(raw.sandboxDrafts)) {
    for (const [k, v] of Object.entries(raw.sandboxDrafts)) {
      if (typeof v === 'string') sandboxDrafts[k] = v;
    }
  }

  const lessonDrafts: Record<string, string> = {};
  if (isPlainObject(raw.lessonDrafts)) {
    for (const [k, v] of Object.entries(raw.lessonDrafts)) {
      if (typeof v === 'string') lessonDrafts[k] = v;
    }
  }

  const vscodeDrafts: Record<string, string> = {};
  if (isPlainObject(raw.vscodeDrafts)) {
    for (const [k, v] of Object.entries(raw.vscodeDrafts)) {
      if (typeof v === 'string') vscodeDrafts[k] = v;
    }
  }

  const noAiDrafts: Record<string, string> = {};
  if (isPlainObject(raw.noAiDrafts)) {
    for (const [k, v] of Object.entries(raw.noAiDrafts)) {
      if (typeof v === 'string') noAiDrafts[k] = v;
    }
  }

  const customTracks: unknown[] = Array.isArray(raw.customTracks)
    ? raw.customTracks.filter((item) => isPlainObject(item) && typeof item.id === 'string' && Array.isArray(item.milestones)).slice(0, 6)
    : [];

  return {
    ok: true,
    data: {
      version: 1,
      exportedAt: typeof raw.exportedAt === 'string' ? raw.exportedAt : new Date().toISOString(),
      progress: {
        xp: Math.floor(progressRaw.xp),
        solvedChallenges: Array.from(new Set(progressRaw.solvedChallenges)),
        completedPlayground: Array.from(new Set(progressRaw.completedPlayground)),
        completedMilestones: Array.from(new Set(progressRaw.completedMilestones)),
        previewRuns: isStringArray(progressRaw.previewRuns)
          ? Array.from(new Set(progressRaw.previewRuns))
          : [],
        activityDates: isStringArray(progressRaw.activityDates)
          ? Array.from(new Set(progressRaw.activityDates)).slice(-90)
          : [],
        landingVariant: progressRaw.landingVariant === 'classic' ? 'classic' : 'bento',
        playgroundStars,
        claimedQuests,
        dailyActivity,
        pomodorosCompleted:
          typeof progressRaw.pomodorosCompleted === 'number' && progressRaw.pomodorosCompleted >= 0
            ? Math.floor(progressRaw.pomodorosCompleted)
            : 0,
        sandboxRuns:
          typeof progressRaw.sandboxRuns === 'number' && progressRaw.sandboxRuns >= 0
            ? Math.floor(progressRaw.sandboxRuns)
            : 0,
      },
      sandboxDrafts,
      lessonDrafts,
      vscodeDrafts,
      noAiDrafts,
      customTracks,
    },
  };
}

export interface ActivityDayCell {
  dateKey: string;
  count: number;
  level: 0 | 1 | 2 | 3;
  isToday: boolean;
}

/**
 * Builds an ordered list of the last `days` calendar days using stored
 * activityDates and dailyActivity counters (real user data only).
 */
export function getRecentActivityDays(
  todayDateStr: string,
  activityDates: string[],
  dailyActivity: Record<string, DailyActivityEntry>,
  days = 14,
): ActivityDayCell[] {
  const safeDays = Math.max(1, Math.min(60, Math.floor(days)));
  const activeSet = new Set(activityDates);
  const [y, m, d] = todayDateStr.split('-').map(Number);
  const baseDate = new Date(y, (m ?? 1) - 1, d ?? 1);
  const cells: ActivityDayCell[] = [];

  for (let offset = safeDays - 1; offset >= 0; offset -= 1) {
    const dt = new Date(baseDate.getTime());
    dt.setDate(baseDate.getDate() - offset);
    const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    const entry = dailyActivity[key];
    const entryTotal = entry
      ? entry.lessons + entry.challenges + entry.playground + entry.sandboxRuns + entry.pomodoros
      : 0;
    const count = Math.max(entryTotal, activeSet.has(key) ? 1 : 0);
    const level: 0 | 1 | 2 | 3 =
      count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : 3;
    cells.push({
      dateKey: key,
      count,
      level,
      isToday: offset === 0,
    });
  }
  return cells;
}
