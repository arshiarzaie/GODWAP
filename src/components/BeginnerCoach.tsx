import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Compass,
  HelpCircle,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Trophy,
  Unlock,
  Wand2,
  XCircle,
} from 'lucide-react';
import {
  BEGINNER_LANGUAGES,
  ZERO_TO_ONE_LESSONS,
  type LanguageMeta,
} from '../data/beginnerLessons';
import { ADVANCED_LESSONS } from '../data/advancedLessons';
import { ADVANCED_LESSONS_EN } from '../data/advancedLessonsEn';
import {
  BEGINNER_LESSONS_EN,
  applyLineMeanings,
  type LessonEnOverlay,
} from '../data/beginnerLessonsEn';
import { CHAPTER_EXAMS } from '../data/chapterExams';
import { CHAPTER_EXAMS_EN } from '../data/chapterExamsEn';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  translateErrorForLocale,
  type BeginnerEvaluation,
  type BeginnerLanguage,
} from '../utils/beginnerEvaluator';
import {
  ADVANCED_CHAPTERS,
  BEGINNER_CHAPTERS,
  examMilestoneId,
  isAdvancedTierUnlockedForLang,
  isChapterExamPassed,
  isChapterExamUnlocked,
  isChapterLessonsCompleted,
  isChapterUnlocked,
  isLessonUnlockedInChapter,
  type ChapterDefinition,
  type CurriculumTier,
} from '../utils/progression';
import { CHAPTERS_EN } from '../utils/progressionEn';
import { BeginnerVisualAid } from './BeginnerVisualAid';
import { ChapterExamPanel } from './ChapterExamPanel';
import { CodeEditor } from './CodeEditor';

type CourseTier = CurriculumTier;
type CoachViewMode = 'lesson' | 'exam';

interface LockBannerState {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

const TOTAL_LESSONS_PER_LANG = ZERO_TO_ONE_LESSONS.length + ADVANCED_LESSONS.length;

interface BeginnerCoachProps {
  completedMilestones: string[];
  onCompleteMilestone: (id: string, xp: number) => void;
  onFinishCourse: (language: BeginnerLanguage, trackId: string) => void;
  onPracticeNoAi?: () => void;
  onBackHome: () => void;
}

const DRAFTS_KEY = 'codevibe_z2o_drafts_v2';
const LANG_KEY = 'codevibe_z2o_lang_v2';

const LANG_META_EN: Record<
  BeginnerLanguage,
  { badge: string; description: string; bestFor: string }
> = {
  python: {
    badge: 'Recommended to start from zero',
    description: 'The cleanest, most English-like programming language — zero extra symbol noise.',
    bestFor: 'Beginners, automation, data & AI',
  },
  javascript: {
    badge: 'Language of the web & browser',
    description: 'The core language for interactive websites and apps; see your results instantly.',
    bestFor: 'Frontend, full-stack web & Node.js',
  },
  typescript: {
    badge: 'Type-safe JavaScript',
    description: 'Just like JavaScript, with explicit types (number, string, boolean) for safer code.',
    bestFor: 'Large web apps, React & team projects',
  },
  go: {
    badge: 'Modern cloud & concurrent language',
    description: 'Simple, clean syntax backed by Google — ideal for fast servers, APIs, and CLI tools.',
    bestFor: 'Backend, microservices & DevOps',
  },
  rust: {
    badge: 'Memory safety & blazing speed',
    description: 'C/C++ speed without a garbage collector — strict compiler guarantees zero crashes.',
    bestFor: 'Systems, WebAssembly & high-performance engines',
  },
};

const PERSIAN_TEXT_RE = /[آ-ی]/;

function getLessonEnOverlay(lessonId: string): LessonEnOverlay | undefined {
  return BEGINNER_LESSONS_EN[lessonId] ?? ADVANCED_LESSONS_EN[lessonId];
}

function localizeEvaluationForEn(
  result: BeginnerEvaluation,
  lang: BeginnerLanguage,
  langLabel: string,
  code: string,
): BeginnerEvaluation {
  const hasBadJsBool = lang !== 'python' && /\b(True|False)\b/.test(code);
  const hasBadPyBool = lang === 'python' && /\b(true|false)\b/.test(code);

  let friendlyTip = result.friendlyTip;
  if (!result.allPassed) {
    if (hasBadJsBool && (!friendlyTip || PERSIAN_TEXT_RE.test(friendlyTip) || /True|False/.test(friendlyTip))) {
      friendlyTip = `In ${langLabel}, booleans must be lowercase (true / false), not True / False.`;
    } else if (hasBadPyBool && (!friendlyTip || PERSIAN_TEXT_RE.test(friendlyTip) || /true|false/.test(friendlyTip))) {
      friendlyTip = 'In Python, booleans must be capitalized (True / False), not true / false.';
    } else if (friendlyTip && PERSIAN_TEXT_RE.test(friendlyTip)) {
      const cleaned = friendlyTip
        .replace(/^خطا در کد:\s*/i, '')
        .replace(/^خطای نحوی[^:]*:\s*/i, '');
      const translated = translateErrorForLocale(cleaned, lang, 'en');
      friendlyTip = PERSIAN_TEXT_RE.test(translated)
        ? `Check your ${langLabel} syntax, quotes, variable names, and expected values, then run again.`
        : translated;
    }
  } else {
    friendlyTip = undefined;
  }

  const tests = result.tests.map((test, idx) => {
    const label = PERSIAN_TEXT_RE.test(test.label) ? `Test ${idx + 1}` : test.label;
    const detail = PERSIAN_TEXT_RE.test(test.detail)
      ? test.passed
        ? 'Requirement met.'
        : 'Not satisfied yet — review the instructions and check your code.'
      : test.detail;
    return { ...test, label, detail };
  });

  const stdout = PERSIAN_TEXT_RE.test(result.stdout)
    ? result.allPassed
      ? 'All tests passed! Great job — ready for the next step.'
      : hasBadJsBool
      ? `Check your boolean casing: ${langLabel} uses lowercase true / false.`
      : hasBadPyBool
      ? 'Check your boolean casing: Python uses capitalized True / False.'
      : 'Not quite yet — check the test results and error tip above.'
    : result.stdout;

  return {
    ...result,
    tests,
    stdout,
    friendlyTip,
  };
}

function loadDrafts(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(DRAFTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function loadSavedLang(): BeginnerLanguage | null {
  try {
    const val = window.localStorage.getItem(LANG_KEY);
    if (
      val === 'python' ||
      val === 'javascript' ||
      val === 'typescript' ||
      val === 'go' ||
      val === 'rust'
    ) {
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

function findChapterFrontier(
  chapters: ChapterDefinition[],
  lessons: typeof ZERO_TO_ONE_LESSONS,
  lang: BeginnerLanguage,
  completedMilestones: string[],
): { chapterIdx: number; lessonIdx: number; viewMode: CoachViewMode } {
  for (let chIdx = 0; chIdx < chapters.length; chIdx += 1) {
    const ch = chapters[chIdx];
    const firstIncompleteLessonId = ch.lessonIds.find(
      (id) => !completedMilestones.includes(`${id}:${lang}`),
    );
    if (firstIncompleteLessonId) {
      const globalIdx = lessons.findIndex((ls) => ls.id === firstIncompleteLessonId);
      return {
        chapterIdx: chIdx,
        lessonIdx: Math.max(0, globalIdx),
        viewMode: 'lesson',
      };
    }
    if (!isChapterExamPassed(ch.id, lang, completedMilestones)) {
      const lastLessonId = ch.lessonIds[ch.lessonIds.length - 1];
      const globalIdx = lessons.findIndex((ls) => ls.id === lastLessonId);
      return {
        chapterIdx: chIdx,
        lessonIdx: Math.max(0, globalIdx),
        viewMode: 'exam',
      };
    }
  }
  return {
    chapterIdx: 0,
    lessonIdx: 0,
    viewMode: 'lesson',
  };
}

export function BeginnerCoach({
  completedMilestones,
  onCompleteMilestone,
  onFinishCourse,
  onPracticeNoAi,
  onBackHome,
}: BeginnerCoachProps) {
  const { locale, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].beginner;
  const tc = TRANSLATIONS[locale].common;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const FwdArrow = isRtl ? ArrowLeft : ArrowRight;
  const PrevChevron = isRtl ? ChevronRight : ChevronLeft;
  const NextChevron = isRtl ? ChevronLeft : ChevronRight;
  const getLangName = (meta: LanguageMeta) => (locale === 'en' ? meta.label : meta.persianName);
  const getChapterText = (ch: ChapterDefinition) =>
    locale === 'en' && CHAPTERS_EN[ch.id]
      ? CHAPTERS_EN[ch.id]
      : { title: ch.title, shortTitle: ch.shortTitle, subtitle: ch.subtitle };
  const isEn = locale === 'en';
  const getLessonShortTitle = (ls: (typeof ZERO_TO_ONE_LESSONS)[number]) =>
    isEn ? getLessonEnOverlay(ls.id)?.shortTitle ?? ls.shortTitle : ls.shortTitle;

  const initialLang = loadSavedLang();
  const initialTier: CourseTier =
    initialLang && isAdvancedTierUnlockedForLang(initialLang, completedMilestones)
      ? 'advanced'
      : 'beginner';
  const initialPos = initialLang
    ? findChapterFrontier(
        initialTier === 'advanced' ? ADVANCED_CHAPTERS : BEGINNER_CHAPTERS,
        initialTier === 'advanced' ? ADVANCED_LESSONS : ZERO_TO_ONE_LESSONS,
        initialLang,
        completedMilestones,
      )
    : { chapterIdx: 0, lessonIdx: 0, viewMode: 'lesson' as CoachViewMode };

  const [selectedLang, setSelectedLang] = useState<BeginnerLanguage | null>(initialLang);
  const [activeTier, setActiveTier] = useState<CourseTier>(initialTier);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(initialPos.chapterIdx);
  const [viewMode, setViewMode] = useState<CoachViewMode>(initialPos.viewMode);
  const [lockBanner, setLockBanner] = useState<LockBannerState | null>(null);
  const [lessonIdx, setLessonIdx] = useState<number>(initialPos.lessonIdx);
  const [drafts, setDrafts] = useState<Record<string, string>>(loadDrafts);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [evaluation, setEvaluation] = useState<BeginnerEvaluation | null>(null);
  const [mobileClassroomTab, setMobileClassroomTab] = useState<'learn' | 'practice'>('learn');
  const mobileClassroomTabRef = useRef<HTMLDivElement>(null);

  const langMeta: LanguageMeta | null = useMemo(
    () => BEGINNER_LANGUAGES.find((l) => l.id === selectedLang) ?? null,
    [selectedLang],
  );

  const beginnerDoneInLang = (lang: BeginnerLanguage) =>
    ZERO_TO_ONE_LESSONS.filter((ls) => completedMilestones.includes(`${ls.id}:${lang}`)).length;

  const advancedDoneInLang = (lang: BeginnerLanguage) =>
    ADVANCED_LESSONS.filter((ls) => completedMilestones.includes(`${ls.id}:${lang}`)).length;

  const beginnerDone = selectedLang ? beginnerDoneInLang(selectedLang) : 0;
  const advancedDone = selectedLang ? advancedDoneInLang(selectedLang) : 0;
  const isAdvancedUnlocked = selectedLang
    ? isAdvancedTierUnlockedForLang(selectedLang, completedMilestones)
    : false;
  const allBeginnerCompleted =
    beginnerDone === ZERO_TO_ONE_LESSONS.length && isAdvancedUnlocked;
  const allAdvancedCompleted =
    advancedDone === ADVANCED_LESSONS.length &&
    (selectedLang
      ? isChapterExamPassed(
          ADVANCED_CHAPTERS[ADVANCED_CHAPTERS.length - 1].id,
          selectedLang,
          completedMilestones,
        )
      : false);

  const effectiveTier: CourseTier =
    activeTier === 'advanced' && isAdvancedUnlocked ? 'advanced' : 'beginner';
  const activeLessons =
    effectiveTier === 'advanced' ? ADVANCED_LESSONS : ZERO_TO_ONE_LESSONS;
  const activeChapters =
    effectiveTier === 'advanced' ? ADVANCED_CHAPTERS : BEGINNER_CHAPTERS;
  const safeChapterIdx = Math.min(
    Math.max(0, activeChapterIdx),
    Math.max(0, activeChapters.length - 1),
  );
  const activeChapter = activeChapters[safeChapterIdx] ?? activeChapters[0];
  const safeLessonIdx = Math.min(
    Math.max(0, lessonIdx),
    Math.max(0, activeLessons.length - 1),
  );
  const lesson = activeLessons[safeLessonIdx] ?? activeLessons[0];
  const lessonEn = isEn ? getLessonEnOverlay(lesson.id) : undefined;
  const proseDir = isEn && !lessonEn ? 'rtl' : undefined;
  const langContent = selectedLang ? lesson.byLanguage[selectedLang] : null;
  const langEnOverride = selectedLang && lessonEn?.byLanguage ? lessonEn.byLanguage[selectedLang] : undefined;
  const localizedLesson = {
    title: lessonEn?.title ?? lesson.title,
    subtitle: lessonEn?.subtitle ?? lesson.subtitle,
    analogy: lessonEn?.analogy ?? lesson.analogy,
    explanation: lessonEn?.explanation ?? lesson.explanation,
    keyRules: lessonEn?.keyRules ?? lesson.keyRules,
    traceSteps: lessonEn?.traceSteps ?? lesson.traceSteps,
  };
  const localizedLangContent = langContent
    ? {
        taskTitle: langEnOverride?.taskTitle ?? lessonEn?.defaultTask.taskTitle ?? langContent.taskTitle,
        taskDesc: langEnOverride?.taskDesc ?? lessonEn?.defaultTask.taskDesc ?? langContent.taskDesc,
        steps: langEnOverride?.steps ?? lessonEn?.defaultTask.steps ?? langContent.steps,
        pitfall: langEnOverride?.pitfall ?? lessonEn?.defaultTask.pitfall ?? langContent.pitfall,
        lineBreakdown: isEn
          ? applyLineMeanings(langContent.lineBreakdown, langEnOverride?.lineMeanings).filter(
              (item) => !PERSIAN_TEXT_RE.test(item.meaning) || langEnOverride?.lineMeanings,
            )
          : langContent.lineBreakdown,
        hasTranslatedBreakdown: !isEn || Boolean(langEnOverride?.lineMeanings?.length),
      }
    : null;
  const draftKey = selectedLang ? `${selectedLang}:${lesson.id}` : '';
  const code = draftKey ? drafts[draftKey] ?? langContent?.starterCode ?? '' : '';

  const isLessonDone = selectedLang
    ? completedMilestones.includes(`${lesson.id}:${selectedLang}`)
    : false;
  const tierDoneCount = effectiveTier === 'advanced' ? advancedDone : beginnerDone;
  const tierExamsPassed = selectedLang
    ? activeChapters.filter((ch) =>
        isChapterExamPassed(ch.id, selectedLang, completedMilestones),
      ).length
    : 0;
  const quizList = useMemo(() => {
    const base = lesson.quizzes && lesson.quizzes.length > 0 ? lesson.quizzes : [lesson.quiz];
    if (!lessonEn) return base;
    return base.map((q, idx) => {
      const ov = idx === 0 ? lessonEn.quiz : idx === 1 ? lessonEn.extraQuiz : undefined;
      if (!ov) return q;
      return {
        ...q,
        question: ov.question,
        options: ov.options,
        explanation: ov.explanation,
      };
    });
  }, [lesson, lessonEn]);
  const quizCorrectCount = quizList.filter(
    (q, qIdx) => quizAnswers[`${lesson.id}:${qIdx}`] === q.correctIndex,
  ).length;

  const saveDraft = (key: string, value: string) => {
    setDrafts((prev) => {
      const next = { ...prev, [key]: value };
      try {
        window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  };

  const resetLessonUi = () => {
    setEvaluation(null);
    setShowHint(false);
    setShowSolution(false);
    setMobileClassroomTab('learn');
  };

  const jumpToTierFrontier = (tier: CourseTier, lang: BeginnerLanguage) => {
    const chapters = tier === 'advanced' ? ADVANCED_CHAPTERS : BEGINNER_CHAPTERS;
    const lessons = tier === 'advanced' ? ADVANCED_LESSONS : ZERO_TO_ONE_LESSONS;
    const pos = findChapterFrontier(chapters, lessons, lang, completedMilestones);
    setActiveTier(tier);
    setActiveChapterIdx(pos.chapterIdx);
    setLessonIdx(pos.lessonIdx);
    setViewMode(pos.viewMode);
    setLockBanner(null);
    resetLessonUi();
  };

  const handleSelectLanguage = (lang: BeginnerLanguage) => {
    setSelectedLang(lang);
    setLockBanner(null);
    resetLessonUi();
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }

    const tier: CourseTier = isAdvancedTierUnlockedForLang(lang, completedMilestones)
      ? 'advanced'
      : 'beginner';
    jumpToTierFrontier(tier, lang);
  };

  const handleSwitchTier = (tier: CourseTier) => {
    if (!selectedLang) return;
    if (tier === 'advanced' && !isAdvancedUnlocked) {
      const remainingBeginnerLessons = ZERO_TO_ONE_LESSONS.length - beginnerDone;
      const lastBegCh = BEGINNER_CHAPTERS[BEGINNER_CHAPTERS.length - 1];
      const lastBegChText = getChapterText(lastBegCh);
      const msg = isEn
        ? remainingBeginnerLessons > 0
          ? `The ${langMeta?.label ?? ''} Advanced tier is still locked. Finish the remaining ${remainingBeginnerLessons} beginner lessons and the Chapter 5 exam first.`
          : `All beginner lessons are done! Pass the ${lastBegChText.shortTitle} exam to unlock the Advanced tier.`
        : remainingBeginnerLessons > 0
        ? `مقطع پیشرفته ${langMeta?.persianName ?? ''} هنوز قفل است. ابتدا ${remainingBeginnerLessons} درس باقی‌مانده و امتحان پایان فصل ۵ مقدماتی را کامل کن.`
        : `تمام دروس مقدماتی انجام شده‌اند! فقط امتحان پایان ${lastBegCh.shortTitle} باقی مانده تا مقطع پیشرفته باز شود.`;
      setLockBanner({
        message: msg,
        actionLabel: isEn
          ? remainingBeginnerLessons > 0
            ? 'Go to Open Beginner Lesson'
            : 'Start Chapter 5 Exam'
          : remainingBeginnerLessons > 0
          ? 'رفتن به درس باز مقدماتی'
          : 'شروع امتحان فصل ۵',
        onAction: () => jumpToTierFrontier('beginner', selectedLang),
      });
      return;
    }
    jumpToTierFrontier(tier, selectedLang);
  };

  const handleSwitchLanguage = () => {
    setSelectedLang(null);
    setLockBanner(null);
    resetLessonUi();
  };

  const handleSelectChapter = (chIdx: number) => {
    if (!selectedLang) return;
    const unlocked = isChapterUnlocked(
      chIdx,
      activeChapters,
      selectedLang,
      completedMilestones,
      true,
    );
    if (!unlocked) {
      const prevCh = activeChapters[chIdx - 1];
      const prevChShort = prevCh
        ? getChapterText(prevCh).shortTitle
        : isEn
        ? 'the previous chapter'
        : 'فصل قبل';
      setLockBanner({
        message: isEn
          ? `This chapter is still locked. Complete all 4 lessons and the exam for "${prevChShort}" first.`
          : `این فصل هنوز قفل است. ابتدا همه ۴ درس «${prevChShort}» و امتحان پایان آن فصل را با موفقیت بگذران.`,
        actionLabel: isEn ? 'Go to Current Open Step' : 'رفتن به مرحله باز فعلی',
        onAction: () => jumpToTierFrontier(effectiveTier, selectedLang),
      });
      return;
    }

    const ch = activeChapters[chIdx];
    const firstIncompleteId = ch.lessonIds.find(
      (id) => !completedMilestones.includes(`${id}:${selectedLang}`),
    );
    setActiveChapterIdx(chIdx);
    setLockBanner(null);
    resetLessonUi();

    if (firstIncompleteId) {
      const gIdx = activeLessons.findIndex((ls) => ls.id === firstIncompleteId);
      setLessonIdx(Math.max(0, gIdx));
      setViewMode('lesson');
    } else if (!isChapterExamPassed(ch.id, selectedLang, completedMilestones)) {
      const lastId = ch.lessonIds[ch.lessonIds.length - 1];
      const gIdx = activeLessons.findIndex((ls) => ls.id === lastId);
      setLessonIdx(Math.max(0, gIdx));
      setViewMode('exam');
    } else {
      const firstId = ch.lessonIds[0];
      const gIdx = activeLessons.findIndex((ls) => ls.id === firstId);
      setLessonIdx(Math.max(0, gIdx));
      setViewMode('lesson');
    }
  };

  const handleGoLesson = (
    globalIdx: number,
    chapterIdxOverride?: number,
    bypassLock = false,
  ) => {
    if (!selectedLang) return;
    const targetChapterIdx = chapterIdxOverride ?? safeChapterIdx;
    const targetChapter = activeChapters[targetChapterIdx];
    const targetLesson = activeLessons[globalIdx];
    if (!targetChapter || !targetLesson) return;

    const idxInCh = targetChapter.lessonIds.indexOf(targetLesson.id);
    if (idxInCh < 0) return;

    const unlocked =
      bypassLock ||
      isLessonUnlockedInChapter(
        idxInCh,
        targetChapterIdx,
        activeChapters,
        selectedLang,
        completedMilestones,
        true,
      );

    if (!unlocked) {
      const prevLessonId = targetChapter.lessonIds[idxInCh - 1];
      const prevGlobalIdx = activeLessons.findIndex((ls) => ls.id === prevLessonId);
      const prevLesson = activeLessons[prevGlobalIdx];
      setLockBanner({
        message: isEn
          ? `Lesson "${getLessonShortTitle(targetLesson)}" is locked. Complete the previous lesson (${prevLesson ? getLessonShortTitle(prevLesson) : 'previous'}) first.`
          : `درس «${targetLesson.shortTitle}» قفل است. ابتدا درس قبلی (${prevLesson?.shortTitle ?? 'درس قبل'}) را با موفقیت حل کن.`,
        actionLabel: isEn ? 'Go to Previous Open Lesson' : 'رفتن به درس قبلی باز',
        onAction: () => {
          if (prevGlobalIdx >= 0) {
            setLessonIdx(prevGlobalIdx);
            setViewMode('lesson');
            setLockBanner(null);
            resetLessonUi();
          }
        },
      });
      return;
    }

    setActiveChapterIdx(targetChapterIdx);
    setLessonIdx(globalIdx);
    setViewMode('lesson');
    setLockBanner(null);
    resetLessonUi();
  };

  const handleOpenChapterExam = (bypassLock = false) => {
    if (!selectedLang) return;
    const unlocked =
      bypassLock ||
      isChapterExamUnlocked(activeChapter, selectedLang, completedMilestones);
    if (!unlocked) {
      const firstOpenId = activeChapter.lessonIds.find(
        (id) => !completedMilestones.includes(`${id}:${selectedLang}`),
      );
      const firstOpenIdx = firstOpenId
        ? activeLessons.findIndex((ls) => ls.id === firstOpenId)
        : -1;
      const chShort = getChapterText(activeChapter).shortTitle;
      setLockBanner({
        message: isEn
          ? `The exam for ${chShort} is still locked. Complete all 4 lessons in this chapter to unlock it.`
          : `امتحان پایان ${chShort} هنوز قفل است. برای باز شدن امتحان، هر ۴ درس این فصل را با موفقیت تکمیل کن.`,
        actionLabel: isEn ? 'Go to Remaining Lesson' : 'رفتن به درس باقی‌مانده فصل',
        onAction: () => {
          if (firstOpenIdx >= 0) {
            setLessonIdx(firstOpenIdx);
            setViewMode('lesson');
            setLockBanner(null);
            resetLessonUi();
          }
        },
      });
      return;
    }

    setViewMode('exam');
    setLockBanner(null);
    resetLessonUi();
  };

  const handleInsertStarter = () => {
    if (!langContent || !draftKey) return;
    saveDraft(draftKey, langContent.starterCode);
    setEvaluation(null);
  };

  const handleResetCode = () => {
    if (!draftKey) return;
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[draftKey];
      try {
        window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    setEvaluation(null);
  };

  const handleRun = () => {
    if (!langContent || !selectedLang || !langMeta) return;
    const rawResult = langContent.evaluate(code);
    const result = isEn
      ? localizeEvaluationForEn(rawResult, selectedLang, langMeta.label, code)
      : rawResult;
    setEvaluation(result);
    if (result.allPassed) {
      const milestoneId = `${lesson.id}:${selectedLang}`;
      if (!completedMilestones.includes(milestoneId)) {
        onCompleteMilestone(milestoneId, lesson.xp);
      }
    }
  };

  // STEP 1: Language Selection Screen (zero-to-one entry!)
  if (!selectedLang || !langMeta || !langContent) {
    return (
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-page-margin py-6 sm:py-10 lg:py-14 flex flex-col gap-6 sm:gap-10">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-violet-neon font-body text-sm font-semibold transition-colors cursor-pointer"
          >
            <BackArrow className="w-4 h-4" aria-hidden="true" />
            <span>{tc.backToHome}</span>
          </button>

          <button
            type="button"
            onClick={() => onFinishCourse('typescript', 'typescript')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] bg-surface-container-low border border-outline hover:border-violet-neon/50 text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
          >
            <Compass className="w-4 h-4 text-violet-neon" aria-hidden="true" />
            <span>{locale === 'en' ? 'Already code? Skip to 80/20 Roadmap' : 'قبلاً کدنویسی بلدم — رفتن به مسیر تسلط ۸۰/۲۰'}</span>
            <FwdArrow className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <section className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container/80 border border-violet-neon/45 text-on-tertiary-container font-label text-xs font-medium">
            <BookOpen className="w-3.5 h-3.5 text-violet-neon" aria-hidden="true" />
            <span>{t.eyebrow}</span>
          </span>
          <h1 className="font-display text-[28px] leading-[40px] md:text-[40px] md:leading-[54px] font-extrabold text-on-surface text-balance">
            {t.heading}
          </h1>
          <p className="font-body text-[15px] leading-[26px] text-on-surface-variant text-pretty">
            {t.subtext(BEGINNER_CHAPTERS.length, ZERO_TO_ONE_LESSONS.length, ADVANCED_CHAPTERS.length, ADVANCED_LESSONS.length)}
          </p>
        </section>

        <section
          aria-label={t.selectLangAria}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
        >
          {BEGINNER_LANGUAGES.map((lang, langIdx) => {
            const begDone = beginnerDoneInLang(lang.id);
            const advDone = advancedDoneInLang(lang.id);
            const advUnlocked = isAdvancedTierUnlockedForLang(lang.id, completedMilestones);
            const advCompleted =
              advDone === ADVANCED_LESSONS.length &&
              isChapterExamPassed(
                ADVANCED_CHAPTERS[ADVANCED_CHAPTERS.length - 1].id,
                lang.id,
                completedMilestones,
              );
            const totalDone = begDone + advDone;
            const pct = Math.round((totalDone / TOTAL_LESSONS_PER_LANG) * 100);
            const ctaText =
              totalDone === TOTAL_LESSONS_PER_LANG && advCompleted
                ? (locale === 'en' ? `Review ${lang.label}` : `مرور دوره ${lang.persianName}`)
                : advUnlocked
                ? t.continueAdv
                : begDone > 0
                ? t.continueBeg
                : t.startBeg;
            const isFullWidthMobileOdd = langIdx === BEGINNER_LANGUAGES.length - 1 && BEGINNER_LANGUAGES.length % 2 === 1;

            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => handleSelectLanguage(lang.id)}
                className={`${isFullWidthMobileOdd ? 'col-span-2 lg:col-span-1' : ''} group text-start rounded-[18px] sm:rounded-[24px] bg-surface-container-low/90 border ${lang.borderClass} p-3.5 sm:p-6 flex flex-col justify-between gap-3.5 sm:gap-5 transition-all duration-200 hover:-translate-y-1 cursor-pointer min-w-0`}
              >
                <div className="flex flex-col gap-2.5 sm:gap-3">
                  <div className="flex items-center justify-between gap-1.5 sm:gap-2 flex-wrap">
                    <span dir="ltr" className={`font-code text-[11px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 rounded-full ${lang.bgClass} ${lang.accentClass}`}>
                      .{lang.extension}
                    </span>
                    <span className="font-body text-[10px] sm:text-[11px] text-on-surface-variant truncate">
                      {isEn ? LANG_META_EN[lang.id].badge : lang.badge}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-[17px] sm:text-2xl font-bold text-on-surface flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span>{getLangName(lang)}</span>
                      {locale === 'fa' && (
                        <span dir="ltr" className={`font-code text-xs sm:text-sm font-medium ${lang.accentClass}`}>
                          {lang.label}
                        </span>
                      )}
                    </h2>
                    <p className="font-body text-[11.5px] sm:text-sm leading-relaxed text-on-surface-variant mt-1.5 sm:mt-2 line-clamp-2 sm:line-clamp-none">
                      {isEn ? LANG_META_EN[lang.id].description : lang.description}
                    </p>
                  </div>

                  <p className="hidden sm:block font-body text-xs text-on-surface-variant/85 pt-1">
                    {isEn ? 'Best for:' : 'مناسب برای:'}{' '}
                    <span className="text-on-surface font-medium">
                      {isEn ? LANG_META_EN[lang.id].bestFor : lang.bestFor}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:gap-3 pt-3 sm:pt-4 border-t border-outline">
                  <div className={`grid ${isFullWidthMobileOdd ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'} gap-1.5 sm:gap-2`}>
                    <div
                      className={`rounded-[10px] border px-2 sm:px-2.5 py-1 sm:py-1.5 flex items-center justify-between gap-1 text-[10px] sm:text-[11px] ${
                        advUnlocked
                          ? 'bg-primary-container/25 border-primary/40 text-primary'
                          : 'bg-surface border-outline text-on-surface-variant'
                      }`}
                    >
                      <span className="font-body font-medium truncate">{locale === 'en' ? 'Beginner' : 'مقدماتی'}</span>
                      <span className="font-code tabular-nums inline-flex items-center gap-1 shrink-0" dir="ltr">
                        {advUnlocked && <CheckCircle2 className="w-3 h-3" aria-hidden="true" />}
                        {begDone}/{ZERO_TO_ONE_LESSONS.length}
                      </span>
                    </div>
                    <div
                      className={`rounded-[10px] border px-2 sm:px-2.5 py-1 sm:py-1.5 flex items-center justify-between gap-1 text-[10px] sm:text-[11px] ${
                        advCompleted
                          ? 'bg-primary-container/25 border-primary/40 text-primary'
                          : advUnlocked
                          ? 'bg-tertiary-container/40 border-violet-neon/40 text-violet-neon'
                          : 'bg-surface border-outline/80 text-on-surface-variant/75'
                      }`}
                    >
                      <span className="font-body font-medium truncate">{t.advancedLabel}</span>
                      <span className="font-code tabular-nums inline-flex items-center gap-1 shrink-0" dir="ltr">
                        {!advUnlocked ? (
                          <Lock className="w-3 h-3" aria-hidden="true" />
                        ) : advCompleted ? (
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        ) : null}
                        {advUnlocked ? `${advDone}/${ADVANCED_LESSONS.length}` : tc.locked}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs">
                    <span className="font-body text-on-surface-variant truncate">
                      {totalDone > 0 ? t.totalProgress(totalDone, TOTAL_LESSONS_PER_LANG) : t.idleLessonsCount(TOTAL_LESSONS_PER_LANG)}
                    </span>
                    <span className={`font-code font-semibold tabular-nums shrink-0 ${lang.accentClass}`} dir="ltr">
                      {pct}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-violet-neon to-primary transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className={`inline-flex items-center gap-1 sm:gap-1.5 font-label text-xs sm:text-sm font-semibold ${lang.accentClass} pt-0.5 sm:pt-1`}>
                    <span className="truncate">{ctaText}</span>
                    <FwdArrow className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform ${isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        <section className="rounded-[20px] bg-surface-container-low/80 border border-outline p-4 sm:p-5 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-start">
          {(locale === 'en'
            ? [
                { step: '1', title: 'Learn by Analogy', desc: 'Every concept is introduced with an everyday mental model.' },
                { step: '2', title: 'Visual & Interactive', desc: 'Touch data types, conditions, arrays, and loops live.' },
                { step: '3', title: 'Quick Concept Check', desc: 'A quick multiple-choice check before coding.' },
                { step: '4', title: 'Real Code Practice', desc: 'Write code in your chosen language with instant checks.' },
              ]
            : [
                { step: '۱', title: 'درک با تشبیه', desc: 'هر مفهوم با مثال روزمره توضیح داده می‌شود.' },
                { step: '۲', title: 'تصویر و آزمایش', desc: 'نوع داده، شرط، آرایه و حلقه را زنده لمس می‌کنی.' },
                { step: '۳', title: 'چک سریع یادگیری', desc: 'یک سؤال چندگزینه‌ای قبل از شروع کدنویسی.' },
                { step: '۴', title: 'کدنویسی واقعی', desc: 'در همان زبان انتخابی کد می‌زنی و خطای فارسی می‌گیری.' },
              ]
          ).map((it) => (
            <div key={it.step} className="flex items-start gap-2.5 sm:gap-3">
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-tertiary-container border border-violet-neon/40 text-violet-neon font-display text-xs font-bold flex items-center justify-center shrink-0">
                {it.step}
              </span>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-display text-xs sm:text-sm font-bold text-on-surface">{it.title}</span>
                <span className="font-body text-[11px] sm:text-xs text-on-surface-variant leading-relaxed">{it.desc}</span>
              </div>
            </div>
          ))}
        </section>
      </main>
    );
  }

  // STEP 2: Interactive Chapter-Based Two-Tier Classroom
  const passedCount = evaluation ? evaluation.tests.filter((t) => t.passed).length : 0;
  const totalTests = evaluation ? evaluation.tests.length : 2;
  const progressPct = Math.round((tierDoneCount / activeLessons.length) * 100);
  const isAdvancedTier = effectiveTier === 'advanced';
  const activeExam = CHAPTER_EXAMS[activeChapter.id] ?? null;
  const isActiveExamPassed = isChapterExamPassed(
    activeChapter.id,
    selectedLang,
    completedMilestones,
  );
  const isActiveExamUnlocked = isChapterExamUnlocked(
    activeChapter,
    selectedLang,
    completedMilestones,
  );
  const activeChapterLessonIndex = Math.max(
    0,
    activeChapter.lessonIds.indexOf(lesson.id),
  );
  const isLastLessonOfChapter =
    activeChapterLessonIndex === activeChapter.lessonIds.length - 1;
  const hasNextChapterInTier = safeChapterIdx < activeChapters.length - 1;
  const isLastBeginnerChapter =
    !isAdvancedTier && safeChapterIdx === activeChapters.length - 1;
  const canPassCurrentLesson = isLessonDone || Boolean(evaluation?.allPassed);

  const examDraftKey = `${selectedLang}:exam:${activeChapter.id}`;
  const examTask = activeExam ? activeExam.byLanguage[selectedLang] : null;
  const examEnStarter = isEn
    ? CHAPTER_EXAMS_EN[activeChapter.id]?.starterCode?.[selectedLang]
    : undefined;
  const examDraftCode = examTask
    ? drafts[examDraftKey] ?? examEnStarter ?? examTask.starterCode
    : '';

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-page-margin py-4 sm:py-8 lg:py-10 flex flex-col gap-4 sm:gap-6">
      {/* Header Strip */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4 border-b border-outline pb-4 sm:pb-6">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={handleSwitchLanguage}
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-violet-neon font-body text-sm font-semibold transition-colors cursor-pointer"
            >
              <BackArrow className="w-4 h-4" aria-hidden="true" />
              <span>{locale === 'en' ? `Switch Language (${langMeta.label})` : `تغییر زبان (${langMeta.persianName})`}</span>
            </button>
            <span className="text-outline-variant" aria-hidden="true">/</span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-outline ${langMeta.bgClass} ${langMeta.accentClass} font-code text-xs font-medium`}
              dir="ltr"
            >
              {langMeta.label} • {isAdvancedTier ? 'ADV' : '0 → 1'}
            </span>
          </div>

          <h1
            dir={isEn ? 'ltr' : undefined}
            className="font-display text-[20px] leading-[29px] sm:text-[26px] md:text-[34px] md:leading-[46px] font-bold text-on-surface text-balance"
          >
            {viewMode === 'exam' ? (
              t.tierHeadingExam(
                isAdvancedTier ? t.advancedName : t.beginnerName,
                getChapterText(activeChapter).shortTitle,
              )
            ) : isEn ? (
              <>
                <span className="inline-block me-2">
                  {`${isAdvancedTier ? t.advancedName : t.beginnerName} — Lesson ${lesson.order} of ${activeLessons.length}:`}
                </span>
                <span dir={proseDir} className="inline-block">
                  {localizedLesson.title}
                </span>
              </>
            ) : (
              t.tierHeadingLesson(
                isAdvancedTier ? t.advancedName : t.beginnerName,
                lesson.order,
                activeLessons.length,
                lesson.title,
              )
            )}
          </h1>
          <p
            dir={viewMode === 'lesson' ? proseDir : undefined}
            className="font-body text-[13.5px] sm:text-[15px] leading-[22px] sm:leading-[25px] text-on-surface-variant text-start"
          >
            {viewMode === 'exam' ? getChapterText(activeChapter).subtitle : localizedLesson.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3.5 py-2 rounded-[14px] bg-surface-container-low/90 border border-outline flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-violet-neon shrink-0" aria-hidden="true" />
            <span className="font-body text-xs text-on-surface-variant">
              {t.tierProgress(isAdvancedTier)}
            </span>
            <span className="font-code text-xs font-medium text-on-surface tabular-nums" dir="ltr">
              {tierDoneCount}/{activeLessons.length} ({progressPct}%)
            </span>
            <span className="text-outline-variant" aria-hidden="true">•</span>
            <span className="font-code text-xs font-medium text-secondary tabular-nums" dir="ltr">
              {tierExamsPassed}/{activeChapters.length} Exams
            </span>
          </div>

          <button
            type="button"
            onClick={() => onFinishCourse(selectedLang, langMeta.trackId)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-[14px] text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
              allAdvancedCompleted
                ? 'bg-primary text-on-primary shadow-lg hover:brightness-110'
                : 'bg-tertiary-container/80 border border-violet-neon/45 text-on-tertiary-container hover:border-violet-neon'
            }`}
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>{locale === 'en' ? 'I know this — Open Roadmap' : 'این زبان را بلدم — ورود به مسیر تسلط'}</span>
            <FwdArrow className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Two-Tier Switcher */}
      <section aria-label={t.tierSectionAria} className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => handleSwitchTier('beginner')}
            aria-pressed={!isAdvancedTier}
            className={`rounded-[14px] sm:rounded-[16px] border px-2.5 py-2.5 sm:px-4 sm:py-3.5 text-start flex items-center justify-between gap-2 sm:gap-3 transition-all cursor-pointer min-w-0 ${
              !isAdvancedTier
                ? 'bg-tertiary-container/70 border-violet-neon text-on-surface'
                : 'bg-surface-container-low/80 border-outline text-on-surface-variant hover:border-violet-neon/40 hover:text-on-surface'
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span
                className={`w-7 h-7 sm:w-9 sm:h-9 rounded-[10px] sm:rounded-[12px] border flex items-center justify-center shrink-0 ${
                  allBeginnerCompleted
                    ? 'bg-primary-container/35 border-primary/45 text-primary'
                    : 'bg-surface border-outline text-violet-neon'
                }`}
              >
                {allBeginnerCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                ) : (
                  <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                )}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-xs sm:text-sm font-bold text-on-surface truncate">
                  {t.beginnerName}
                </span>
                <span className="hidden sm:block font-body text-[11px] text-on-surface-variant truncate">
                  {t.begSub(BEGINNER_CHAPTERS.length)}
                </span>
              </div>
            </div>
            <span className="font-code text-[11px] sm:text-xs font-semibold tabular-nums shrink-0 text-primary" dir="ltr">
              {beginnerDone}/{ZERO_TO_ONE_LESSONS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchTier('advanced')}
            aria-pressed={isAdvancedTier}
            className={`rounded-[14px] sm:rounded-[16px] border px-2.5 py-2.5 sm:px-4 sm:py-3.5 text-start flex items-center justify-between gap-2 sm:gap-3 transition-all cursor-pointer min-w-0 ${
              isAdvancedTier
                ? 'bg-tertiary-container/70 border-violet-neon text-on-surface'
                : isAdvancedUnlocked
                ? 'bg-surface-container-low/80 border-primary/35 text-on-surface hover:border-primary'
                : 'bg-surface-container-low/50 border-outline/80 text-on-surface-variant/85 hover:border-secondary/45'
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span
                className={`w-7 h-7 sm:w-9 sm:h-9 rounded-[10px] sm:rounded-[12px] border flex items-center justify-center shrink-0 ${
                  allAdvancedCompleted
                    ? 'bg-primary-container/35 border-primary/45 text-primary'
                    : isAdvancedUnlocked
                    ? 'bg-secondary-container/25 border-secondary/40 text-secondary'
                    : 'bg-surface border-outline text-on-surface-variant'
                }`}
              >
                {allAdvancedCompleted ? (
                  <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                ) : isAdvancedUnlocked ? (
                  <Unlock className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                ) : (
                  <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                )}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-xs sm:text-sm font-bold text-on-surface flex items-center gap-1 min-w-0">
                  <span className="truncate">{t.advancedName}</span>
                  {!isAdvancedUnlocked && (
                    <span className="hidden sm:inline font-body text-[11px] font-medium text-secondary">
                      ({tc.locked})
                    </span>
                  )}
                </span>
                <span className="hidden sm:block font-body text-[11px] text-on-surface-variant truncate">
                  {isAdvancedUnlocked
                    ? t.advSubUnlocked(ADVANCED_CHAPTERS.length)
                    : t.advSubLocked}
                </span>
              </div>
            </div>
            <span
              className={`font-code text-[11px] sm:text-xs font-semibold tabular-nums shrink-0 ${
                isAdvancedUnlocked ? 'text-primary' : 'text-on-surface-variant'
              }`}
              dir="ltr"
            >
              {isAdvancedUnlocked
                ? `${advancedDone}/${ADVANCED_LESSONS.length}`
                : `${beginnerDone}/${ZERO_TO_ONE_LESSONS.length}`}
            </span>
          </button>
        </div>

        {/* Inline Lock Notice Banner (Tier / Chapter / Lesson / Exam locks) */}
        {lockBanner && (
          <div
            role="status"
            className="rounded-[14px] bg-secondary-container/20 border border-secondary/40 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-body text-xs leading-relaxed text-on-surface">
                {lockBanner.message}
              </p>
            </div>
            {lockBanner.actionLabel && lockBanner.onAction && (
              <button
                type="button"
                onClick={lockBanner.onAction}
                className="px-3.5 py-1.5 rounded-[10px] bg-secondary text-on-secondary font-label text-xs font-semibold hover:brightness-110 shrink-0 cursor-pointer"
              >
                {lockBanner.actionLabel}
              </button>
            )}
          </div>
        )}
      </section>

      {/* Chapter Selector Strip (horizontal snap on mobile, grid on sm+) */}
      <section aria-label={isEn ? 'Course chapters' : 'فصل‌های مقطع آموزشی'} className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant">
          <span className="font-display font-bold text-on-surface">
            {t.chaptersTitle(isAdvancedTier ? t.advancedName : t.beginnerName)}
          </span>
          <span className="font-body hidden sm:inline">
            {t.chaptersHint}
          </span>
        </div>
        <div
          className={`flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 no-scrollbar sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 ${
            activeChapters.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          } sm:gap-2.5`}
        >
          {activeChapters.map((ch, chIdx) => {
            const chUnlocked = isChapterUnlocked(
              chIdx,
              activeChapters,
              selectedLang,
              completedMilestones,
              true,
            );
            const chLessonsDone = ch.lessonIds.filter((id) =>
              completedMilestones.includes(`${id}:${selectedLang}`),
            ).length;
            const chExamPassed = isChapterExamPassed(
              ch.id,
              selectedLang,
              completedMilestones,
            );
            const chActive = chIdx === safeChapterIdx;

            const chText = getChapterText(ch);

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChapter(chIdx)}
                aria-current={chActive ? 'true' : undefined}
                className={`w-[42vw] min-w-[140px] max-w-[175px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none rounded-[14px] border px-3 py-2 sm:py-2.5 text-start transition-all cursor-pointer flex flex-col gap-1 sm:gap-1.5 ${
                  !chUnlocked
                    ? 'bg-surface border-outline/60 text-on-surface-variant/65 hover:border-secondary/45'
                    : chActive
                    ? 'bg-tertiary-container/75 border-violet-neon text-on-surface'
                    : chExamPassed
                    ? 'bg-primary-container/20 border-primary/40 text-on-surface hover:border-primary'
                    : 'bg-surface-container-low border-outline text-on-surface hover:border-violet-neon/45'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold truncate">
                    {!chUnlocked ? (
                      <Lock className="w-3.5 h-3.5 text-on-surface-variant shrink-0" aria-hidden="true" />
                    ) : chExamPassed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5 text-violet-neon shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{chText.shortTitle}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-body text-on-surface-variant inline-flex items-center gap-1">
                    <span className="font-code tabular-nums" dir="ltr">
                      {chLessonsDone}/{ch.lessonIds.length}
                    </span>
                    <span>{isEn ? 'lessons' : 'درس'}</span>
                  </span>
                  <span
                    className={`font-body font-medium ${
                      !chUnlocked
                        ? 'text-on-surface-variant/70'
                        : chExamPassed
                        ? 'text-primary'
                        : chLessonsDone === ch.lessonIds.length
                        ? 'text-violet-neon font-semibold'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {!chUnlocked
                      ? tc.locked
                      : chExamPassed
                      ? t.examPassedShort
                      : chLessonsDone === ch.lessonIds.length
                      ? t.examReadyShort
                      : isEn
                      ? 'In progress'
                      : 'در حال یادگیری'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Chapter Strip: 4 Sequential Lessons + End-of-Chapter Exam */}
      <nav
        aria-label={
          isEn
            ? `Lessons and exam for ${getChapterText(activeChapter).title}`
            : `دروس و امتحان ${activeChapter.title}`
        }
        className="rounded-[18px] bg-surface-container-low/75 border border-outline p-3 flex flex-col gap-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="font-display text-xs font-bold text-on-surface">
            {getChapterText(activeChapter).title}
          </span>
          <span className="font-body text-[11px] text-on-surface-variant">
            {getChapterText(activeChapter).subtitle}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {activeChapter.lessonIds.map((lessonId, idxInCh) => {
            const gIdx = activeLessons.findIndex((ls) => ls.id === lessonId);
            const ls = activeLessons[gIdx];
            if (!ls) return null;

            const active = viewMode === 'lesson' && gIdx === safeLessonIdx;
            const done = completedMilestones.includes(`${ls.id}:${selectedLang}`);
            const unlocked = isLessonUnlockedInChapter(
              idxInCh,
              safeChapterIdx,
              activeChapters,
              selectedLang,
              completedMilestones,
              true,
            );

            return (
              <button
                key={ls.id}
                type="button"
                onClick={() => handleGoLesson(gIdx, safeChapterIdx)}
                aria-current={active ? 'step' : undefined}
                className={`rounded-[12px] border px-2.5 py-2 min-h-[40px] text-start transition-all cursor-pointer flex items-center gap-1.5 min-w-0 ${
                  !unlocked
                    ? 'bg-surface border-outline/60 text-on-surface-variant/65 hover:border-secondary/45'
                    : active
                    ? 'bg-tertiary-container/75 border-violet-neon text-on-surface'
                    : done
                    ? 'bg-primary-container/25 border-primary/40 text-on-surface hover:border-primary'
                    : 'bg-surface-container-low border-outline text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                ) : !unlocked ? (
                  <Lock className="w-3.5 h-3.5 text-on-surface-variant/75 shrink-0" aria-hidden="true" />
                ) : (
                  <span className="font-code text-[11px] font-bold opacity-85 shrink-0 tabular-nums">
                    {ls.order}
                  </span>
                )}
                <span className="font-body text-[11px] font-medium truncate">
                  {getLessonShortTitle(ls)}
                </span>
              </button>
            );
          })}

          {/* 5th Slot: End-of-Chapter Exam */}
          <button
            type="button"
            onClick={() => handleOpenChapterExam()}
            aria-current={viewMode === 'exam' ? 'step' : undefined}
            className={`rounded-[12px] border px-2.5 py-2 min-h-[40px] text-start transition-all cursor-pointer flex items-center justify-between gap-1.5 min-w-0 col-span-2 sm:col-span-1 ${
              !isActiveExamUnlocked
                ? 'bg-surface border-outline/60 text-on-surface-variant/70 hover:border-secondary/45'
                : viewMode === 'exam'
                ? 'bg-tertiary-container border-violet-neon text-on-surface'
                : isActiveExamPassed
                ? 'bg-primary-container/25 border-primary/45 text-primary hover:border-primary'
                : 'bg-secondary-container/20 border-secondary/50 text-secondary hover:brightness-110'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 min-w-0">
              {isActiveExamPassed ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              ) : isActiveExamUnlocked ? (
                <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="font-display text-[11px] font-bold truncate">
                {t.chapterExamTab}
              </span>
            </span>
            <span className="font-code text-[10px] shrink-0 tabular-nums" dir="ltr">
              {isActiveExamPassed ? 'PASS' : `+${activeChapter.examXp}`}
            </span>
          </button>
        </div>
      </nav>

      {/* Tier Transition Banner: Beginner Completed -> Unlock Advanced */}
      {!isAdvancedTier && allBeginnerCompleted && (
        <div className="rounded-[20px] bg-primary-container/30 border border-primary/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-lg font-bold text-primary flex items-center gap-2">
              <Unlock className="w-5 h-5" aria-hidden="true" />
              <span>{t.advUnlockedTitle(getLangName(langMeta))}</span>
            </h2>
            <p className="font-body text-sm text-on-surface-variant">
              {t.advUnlockedDesc(ZERO_TO_ONE_LESSONS.length, ADVANCED_LESSONS.length)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onFinishCourse(selectedLang, langMeta.trackId)}
              className="px-4 py-2 rounded-[12px] bg-surface border border-primary/40 text-primary text-xs font-semibold hover:brightness-110 cursor-pointer"
            >
              {locale === 'en' ? '80/20 Roadmap' : 'مسیر تسلط ۸۰/۲۰'}
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTier('advanced')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[12px] bg-primary text-on-primary text-xs font-semibold hover:brightness-110 cursor-pointer"
            >
              <span>{t.enterAdvanced}</span>
              <FwdArrow className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Graduation Banner when all Advanced chapters + exams completed */}
      {isAdvancedTier && allAdvancedCompleted && (
        <div className="rounded-[20px] bg-primary-container/30 border border-primary/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-lg font-bold text-primary flex items-center gap-2">
              <Trophy className="w-5 h-5" aria-hidden="true" />
              <span>{t.allCompleteTitle(getLangName(langMeta))}</span>
            </h2>
            <p className="font-body text-sm text-on-surface-variant">
              {t.allCompleteDesc(ZERO_TO_ONE_LESSONS.length, ADVANCED_LESSONS.length)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onPracticeNoAi && (
              <button
                type="button"
                onClick={onPracticeNoAi}
                className="px-4 py-2 rounded-[12px] bg-surface border border-primary/40 text-primary text-xs font-semibold hover:brightness-110 cursor-pointer"
              >
                {locale === 'en' ? 'Practice in Pure Code Club' : 'تمرین در باشگاه کد خالص'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onFinishCourse(selectedLang, langMeta.trackId)}
              className="px-4 py-2 rounded-[12px] bg-primary text-on-primary text-xs font-semibold hover:brightness-110 cursor-pointer"
            >
              {locale === 'en' ? 'Open 80/20 Roadmap' : 'ورود به مسیر تسلط ۸۰/۲۰'}
            </button>
          </div>
        </div>
      )}

      {/* Main Content: Either Chapter Exam Studio or Split Lesson Classroom */}
      {viewMode === 'exam' && activeExam ? (
        <ChapterExamPanel
          key={`${selectedLang}:${activeChapter.id}`}
          chapter={activeChapter}
          exam={activeExam}
          language={selectedLang}
          langMeta={langMeta}
          draftCode={examDraftCode}
          isPassed={isActiveExamPassed}
          hasNextChapter={hasNextChapterInTier}
          isLastBeginnerChapter={isLastBeginnerChapter}
          onChangeCode={(val) => saveDraft(examDraftKey, val)}
          onResetCode={() => {
            setDrafts((prev) => {
              const next = { ...prev };
              delete next[examDraftKey];
              try {
                window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(next));
              } catch {
                // Ignore
              }
              return next;
            });
          }}
          onPassExam={(chId, xp) => {
            const mId = examMilestoneId(chId, selectedLang);
            if (!completedMilestones.includes(mId)) {
              onCompleteMilestone(mId, xp);
            }
          }}
          onGoNextChapter={() => {
            const nextIdx = safeChapterIdx + 1;
            const nextCh = activeChapters[nextIdx];
            if (!nextCh) return;
            const firstId = nextCh.lessonIds[0];
            const firstGlobalIdx = activeLessons.findIndex((ls) => ls.id === firstId);
            setActiveChapterIdx(nextIdx);
            setLessonIdx(Math.max(0, firstGlobalIdx));
            setViewMode('lesson');
            setLockBanner(null);
            resetLessonUi();
          }}
          onGoAdvancedTier={() => jumpToTierFrontier('advanced', selectedLang)}
          onFinishCourse={() => onFinishCourse(selectedLang, langMeta.trackId)}
          onBackToLessons={() => {
            const firstId = activeChapter.lessonIds[0];
            const firstGlobalIdx = activeLessons.findIndex((ls) => ls.id === firstId);
            setLessonIdx(Math.max(0, firstGlobalIdx));
            setViewMode('lesson');
          }}
        />
      ) : (
        <>
          {/* Sticky Mobile Classroom Switcher: Learn & Quiz vs Code Practice */}
          <div
            role="tablist"
            aria-label={isEn ? 'Classroom panels' : 'بخش‌های کلاس درس'}
            className="lg:hidden sticky top-[58px] z-20 rounded-[14px] bg-surface-container/95 backdrop-blur-md border border-outline p-1 grid grid-cols-2 gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileClassroomTab === 'learn'}
              onClick={() => setMobileClassroomTab('learn')}
              className={`min-h-[42px] px-2.5 py-1.5 rounded-[10px] text-xs font-display font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                mobileClassroomTab === 'learn'
                  ? 'bg-tertiary-container border border-violet-neon/55 text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{isEn ? '1. Learn & Quiz' : '۱. آموزش و آزمونک'}</span>
              <span dir="ltr" className="font-code text-[10px] px-1.5 py-0.5 rounded-full bg-surface/80 text-primary shrink-0">
                {quizCorrectCount}/{quizList.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileClassroomTab === 'practice'}
              onClick={() => setMobileClassroomTab('practice')}
              className={`min-h-[42px] px-2.5 py-1.5 rounded-[10px] text-xs font-display font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                mobileClassroomTab === 'practice'
                  ? 'bg-primary-container border border-primary/55 text-on-primary-container'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{isEn ? '2. Code Practice' : '۲. تمرین کدنویسی'}</span>
              <span dir="ltr" className="font-code text-[10px] px-1.5 py-0.5 rounded-full bg-surface/80 text-secondary shrink-0">
                {evaluation ? `${passedCount}/${totalTests}` : `+${lesson.xp}`}
              </span>
            </button>
          </div>

          <div ref={mobileClassroomTabRef} className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start scroll-mt-[114px]">
          {/* RTL Start Column (5 cols): Visual Teaching Card */}
          <section className={`${mobileClassroomTab === 'learn' ? 'flex' : 'hidden lg:flex'} lg:col-span-5 min-w-0 rounded-[20px] sm:rounded-[24px] bg-surface-container-low/90 border border-outline p-3.5 sm:p-6 card-glow-violet flex-col gap-4 sm:gap-5`}>
          {/* Step badge */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-body text-xs font-semibold text-violet-neon">
              {isEn ? 'Step 1 — Learn the Concept' : 'گام ۱ — یادگیری مفهوم'}
            </span>
            {isLessonDone && (
              <span className="inline-flex items-center gap-1 font-code text-xs text-primary">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{isEn ? `Completed (+${lesson.xp} XP)` : `تکمیل‌شده (+${lesson.xp} XP)`}</span>
              </span>
            )}
          </div>

          {/* Real-world analogy */}
          <div className="rounded-[16px] bg-secondary-container/20 border border-secondary/35 p-4 flex flex-col gap-1.5">
            <span className="font-display text-xs font-bold text-secondary">
              {isEn ? 'Real-World Analogy:' : 'تشبیه دنیای واقعی:'}
            </span>
            <p dir={proseDir} className="font-body text-sm leading-relaxed text-on-surface text-start">
              {localizedLesson.analogy}
            </p>
          </div>

          {/* Plain explanation */}
          <p dir={proseDir} className="font-body text-sm leading-[26px] text-on-surface-variant text-pretty text-start">
            {localizedLesson.explanation}
          </p>

          {/* Interactive Visual Aid */}
          {lesson.visualAid && (
            <BeginnerVisualAid type={lesson.visualAid} language={selectedLang} />
          )}

          {/* Code snippet + Line-by-line breakdown */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-body text-xs font-semibold text-on-surface flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>{isEn ? `Live Example in ${langMeta.label}:` : `مثال واقعی در ${langMeta.persianName}:`}</span>
              </span>
              <span dir="ltr" className="font-code text-[11px] text-on-surface-variant">
                example.{langMeta.extension}
              </span>
            </div>
            <pre
              dir="ltr"
              className="rounded-[14px] bg-surface border border-outline p-3.5 font-code text-xs text-on-surface overflow-x-auto leading-6"
            >
              {langContent.codeSnippet}
            </pre>
            <div className="rounded-[10px] bg-surface border border-outline/80 px-3 py-2 flex items-start justify-between gap-2">
              <pre dir="ltr" className="font-code text-[11px] text-primary whitespace-pre-wrap">
                {langContent.snippetOutput}
              </pre>
              <span className="font-code text-[10px] text-on-surface-variant shrink-0" dir="ltr">
                OUTPUT
              </span>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-body text-xs font-semibold text-on-surface">
                {isEn
                  ? localizedLangContent?.hasTranslatedBreakdown
                    ? 'Line-by-Line Breakdown:'
                    : 'Key Syntax Tokens:'
                  : 'ترجمه خط‌به‌خط این کد:'}
              </span>
              {langContent.lineBreakdown.map((item, idx) => {
                const rawMeaning =
                  isEn && langEnOverride?.lineMeanings?.[idx]
                    ? langEnOverride.lineMeanings[idx]
                    : !isEn
                    ? item.meaning
                    : null;
                const safeMeaning =
                  rawMeaning && (!isEn || !PERSIAN_TEXT_RE.test(rawMeaning)) ? rawMeaning : null;
                return (
                  <div
                    key={item.token}
                    className="rounded-[10px] bg-surface border border-outline px-3 py-2 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3"
                  >
                    <code dir="ltr" className="font-code text-[11px] font-semibold text-violet-neon shrink-0">
                      {item.token}
                    </code>
                    {safeMeaning && (
                      <span dir={proseDir} className="font-body text-xs text-on-surface-variant text-start">
                        {safeMeaning}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Rules */}
          {localizedLesson.keyRules && localizedLesson.keyRules.length > 0 && (
            <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-2">
              <span className="font-display text-xs font-bold text-primary">
                {isEn ? 'Golden Rules' : 'قوانین طلایی این مبحث'}
              </span>
              <ul dir={proseDir} className="flex flex-col gap-1.5 list-disc list-inside text-start">
                {localizedLesson.keyRules.map((rule, idx) => (
                  <li key={idx} className="font-body text-xs leading-relaxed text-on-surface-variant">
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Dry-run Step-by-Step Trace */}
          {localizedLesson.traceSteps && localizedLesson.traceSteps.length > 0 && (
            <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-2.5">
              <span className="font-display text-xs font-bold text-secondary">
                {isEn ? 'Step-by-Step Trace (Dry Run)' : 'ردیابی قدم‌به‌قدم اجرا (Dry Run)'}
              </span>
              <div className="flex flex-col gap-1.5">
                {localizedLesson.traceSteps.map((tr, idx) => (
                  <div
                    key={idx}
                    className="rounded-[10px] bg-surface-container-low border border-outline px-3 py-2 flex flex-col gap-0.5"
                  >
                    <code dir="ltr" className="font-code text-[11px] font-semibold text-on-surface">
                      {idx + 1}. {tr.step}
                    </code>
                    <span dir={proseDir} className="font-body text-[11px] text-primary text-start">
                      → {tr.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Common beginner pitfall */}
          <div className="rounded-[14px] bg-error/10 border border-error/30 p-3.5 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-error shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-xs font-bold text-error">
                {isEn ? 'Common Beginner Mistake' : 'اشتباه رایج تازه‌کارها'}
              </span>
              <p dir={proseDir} className="font-body text-xs leading-relaxed text-on-surface-variant text-start">
                {localizedLangContent?.pitfall ?? langContent.pitfall}
              </p>
            </div>
          </div>

          {/* Step 2: Understanding Check Quizzes */}
          <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-violet-neon shrink-0" aria-hidden="true" />
                <span className="font-display text-xs font-bold text-violet-neon">
                  {isEn ? 'Step 2 — Quick Concept Check' : 'گام ۲ — چک سریع درک مطلب'}
                </span>
              </div>
              <span className="font-code text-[11px] text-primary tabular-nums" dir="ltr">
                {quizCorrectCount}/{quizList.length} OK
              </span>
            </div>

            {quizList.map((qItem, qIdx) => {
              const qKey = `${lesson.id}:${qIdx}`;
              const pickedOpt = quizAnswers[qKey];
              const isCorrectQ = pickedOpt === qItem.correctIndex;
              return (
                <div
                  key={qKey}
                  className={`flex flex-col gap-2.5 ${qIdx > 0 ? 'pt-3 border-t border-outline/70' : ''}`}
                >
                  <p dir={proseDir} className="font-body text-xs font-semibold leading-relaxed text-on-surface text-start">
                    {quizList.length > 1 ? `${qIdx + 1}) ` : ''}
                    {qItem.question}
                  </p>
                  <div className="flex flex-col gap-2">
                    {qItem.options.map((opt, idx) => {
                      const isPicked = pickedOpt === idx;
                      const isCorrectOpt = idx === qItem.correctIndex;
                      let style =
                        'bg-surface-container-low border-outline text-on-surface-variant hover:border-violet-neon/50 hover:text-on-surface';
                      if (isPicked) {
                        style = isCorrectOpt
                          ? 'bg-primary-container/40 border-primary text-primary'
                          : 'bg-error/15 border-error/50 text-error';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          dir={proseDir}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [qKey]: idx }))}
                          className={`w-full text-start px-3 py-2.5 min-h-[42px] rounded-[10px] border text-xs font-body transition-colors cursor-pointer ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {pickedOpt !== undefined && (
                    <p
                      dir={proseDir}
                      className={`font-body text-xs leading-relaxed px-3 py-2 rounded-[10px] border text-start ${
                        isCorrectQ
                          ? 'bg-primary-container/20 border-primary/35 text-primary'
                          : 'bg-secondary-container/20 border-secondary/35 text-secondary'
                      }`}
                    >
                      {isCorrectQ
                        ? isEn
                          ? 'Spot on! '
                          : 'درست گفتی! '
                        : isEn
                        ? 'Close — '
                        : 'نزدیک بود — '}
                      {qItem.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Primary CTA to Jump from Lesson to Coding Studio */}
          <button
            type="button"
            onClick={() => {
              setMobileClassroomTab('practice');
              window.requestAnimationFrame(() => {
                mobileClassroomTabRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }}
            className="lg:hidden w-full justify-center inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[12px] bg-primary text-on-primary font-display text-xs font-bold hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>{isEn ? 'Ready — Go to Coding Practice' : 'آماده‌ام — رفتن به تمرین کدنویسی'}</span>
            <FwdArrow className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>

        {/* RTL End Column (7 cols): Hands-on Practice Studio */}
        <section className={`${mobileClassroomTab === 'practice' ? 'flex' : 'hidden lg:flex'} lg:col-span-7 min-w-0 rounded-[20px] sm:rounded-[24px] bg-surface-container-low/90 border border-outline p-3.5 sm:p-6 backdrop-blur-md flex-col gap-4 sm:gap-5 lg:sticky lg:top-20`}>
          <div className="flex flex-col gap-3 pb-4 border-b border-outline">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-body text-xs font-semibold text-primary">
                {isEn
                  ? `Step 3 — Hands-on Practice in ${langMeta.label}`
                  : `گام ۳ — تمرین عملی در ${langMeta.persianName}`}
              </span>
              <span className="font-code text-xs text-secondary tabular-nums" dir="ltr">
                +{lesson.xp} XP
              </span>
            </div>

            <h2 dir={proseDir} className="font-display text-xl font-bold text-on-surface text-start">
              {localizedLangContent?.taskTitle ?? langContent.taskTitle}
            </h2>
            <p dir={proseDir} className="font-body text-sm leading-relaxed text-on-surface-variant text-start">
              {localizedLangContent?.taskDesc ?? langContent.taskDesc}
            </p>

            {/* Numbered action steps */}
            <ol dir={proseDir} className="rounded-[14px] bg-surface border border-outline p-3.5 flex flex-col gap-1.5 list-decimal list-inside text-start">
              {(localizedLangContent?.steps ?? langContent.steps).map((step, i) => (
                <li key={i} className="font-body text-xs leading-relaxed text-on-surface-variant">
                  {step}
                </li>
              ))}
            </ol>

            {/* Help controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2 text-on-surface-variant min-w-0">
                <span className="text-xs shrink-0">{isEn ? 'Target:' : 'هدف:'}</span>
                <code
                  dir="ltr"
                  className="px-2 py-0.5 rounded bg-surface border border-outline font-code text-[11px] text-on-surface truncate"
                >
                  {langContent.exampleHint}
                </code>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleInsertStarter}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-[8px] bg-surface border border-outline text-xs text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5 text-violet-neon" aria-hidden="true" />
                  <span>{isEn ? 'Starter Code' : 'الگوی اولیه'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-[8px] bg-secondary-container/30 border border-secondary/35 text-xs font-semibold text-secondary cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showHint ? t.closeHint : t.showHint}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-[8px] bg-primary-container/30 border border-primary/35 text-xs font-semibold text-primary cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showSolution ? t.closeSolution : t.showSolution}</span>
                </button>
              </div>
            </div>

            {showHint && (
              <pre
                dir="ltr"
                className="rounded-[12px] bg-secondary-container/25 border border-secondary/35 p-3 font-code text-xs text-on-surface overflow-x-auto leading-relaxed"
              >
                {langContent.hint}
              </pre>
            )}

            {showSolution && (
              <div className="rounded-[12px] bg-primary-container/25 border border-primary/40 p-3 flex flex-col gap-2">
                <span className="font-body text-xs font-semibold text-primary">
                  {t.solutionLabel(getLangName(langMeta))}
                </span>
                <pre
                  dir="ltr"
                  className="p-2.5 rounded bg-surface border border-outline font-code text-xs text-on-surface overflow-x-auto leading-relaxed"
                >
                  {langContent.referenceSolution}
                </pre>
              </div>
            )}
          </div>

          {/* Reusable Syntax-Highlighted CodeEditor */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-on-surface-variant" dir="ltr">
              <span className="font-code">
                {isAdvancedTier ? 'adv' : 'lesson'}_{String(lesson.order).padStart(2, '0')}.{langMeta.extension}
              </span>
              <span className="font-code">Ctrl + Enter to run</span>
            </div>

            <CodeEditor
              value={code}
              onChange={(val) => saveDraft(draftKey, val)}
              onRun={handleRun}
              placeholder={langContent.placeholder}
              ariaLabel={t.editorAria(lesson.order)}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleResetCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[12px] bg-surface-container border border-outline text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resetCode}</span>
              </button>

              <button
                type="button"
                onClick={handleRun}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-[12px] bg-primary text-on-primary font-label text-xs font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <span>{locale === 'en' ? 'Run & Check' : 'اجرا و بررسی کد'}</span>
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Friendly Evaluation & Live Output */}
          <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-body text-xs font-semibold text-on-surface">
                {isEn ? 'Check Results' : 'نتیجه بررسی'}
              </span>
              <span
                dir="ltr"
                className={`font-code text-xs font-medium tabular-nums ${
                  evaluation
                    ? evaluation.allPassed
                      ? 'text-primary'
                      : 'text-error'
                    : 'text-on-surface-variant'
                }`}
              >
                {evaluation ? `${passedCount} / ${totalTests} Passed` : 'Ready'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(evaluation
                ? evaluation.tests
                : [
                    {
                      label: isEn ? 'Test 1' : 'تست اول',
                      passed: null,
                      detail: isEn ? 'Ready to run' : 'آماده اجرا',
                    },
                    {
                      label: isEn ? 'Test 2' : 'تست دوم',
                      passed: null,
                      detail: isEn ? 'Ready to run' : 'آماده اجرا',
                    },
                  ]
              ).map((tc, i) => (
                <div
                  key={i}
                  className={`px-3 py-2 rounded-[10px] bg-surface-container-low border flex flex-col gap-1 ${
                    tc.passed === true
                      ? 'border-primary/45'
                      : tc.passed === false
                      ? 'border-error/45'
                      : 'border-outline'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-xs text-on-surface-variant">{tc.label}</span>
                    <span
                      dir="ltr"
                      className={`font-code text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 ${
                        tc.passed === true
                          ? 'text-primary'
                          : tc.passed === false
                          ? 'text-error'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {tc.passed === true && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                      {tc.passed === false && <XCircle className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>{tc.passed === null ? 'IDLE' : tc.passed ? 'PASS' : 'FAIL'}</span>
                    </span>
                  </div>
                  <span className="font-body text-[11px] text-on-surface-variant leading-snug">
                    {tc.detail}
                  </span>
                </div>
              ))}
            </div>

            {/* Live print/console output */}
            {evaluation && evaluation.logs.length > 0 && (
              <div
                dir="ltr"
                className="rounded-[10px] bg-surface-container-low border border-secondary/35 px-3 py-2 flex flex-col gap-0.5"
              >
                <span className="font-code text-[10px] font-semibold text-secondary">
                  CONSOLE OUTPUT:
                </span>
                {evaluation.logs.map((line, i) => (
                  <div key={i} className="font-code text-xs text-on-surface break-all">
                    <span className="text-on-surface-variant mr-2">&gt;</span>
                    {line}
                  </div>
                ))}
              </div>
            )}

            {/* Friendly Persian error explanation */}
            {evaluation?.friendlyTip && (
              <div className="rounded-[10px] bg-error/10 border border-error/35 px-3.5 py-2.5 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-error shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-xs leading-relaxed text-on-surface">
                  {evaluation.friendlyTip}
                </p>
              </div>
            )}

            <div className="rounded-[10px] bg-surface-container-low border border-outline px-3 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Terminal className="w-4 h-4 text-violet-neon shrink-0" aria-hidden="true" />
                <span
                  className={`font-body text-xs ${
                    evaluation
                      ? evaluation.allPassed
                        ? 'text-primary font-semibold'
                        : 'text-on-surface'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {evaluation
                    ? evaluation.stdout
                    : isEn
                    ? 'Complete the code above and click "Run & Check".'
                    : 'کد بالا را تکمیل کن و روی «اجرا و بررسی کد» بزن.'}
                </span>
              </div>
              {evaluation?.allPassed && (
                !isLastLessonOfChapter ? (
                  <button
                    type="button"
                    onClick={() => handleGoLesson(safeLessonIdx + 1, safeChapterIdx, true)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-[8px] bg-primary text-on-primary text-[11px] font-semibold hover:brightness-110 cursor-pointer shrink-0"
                  >
                    <span>{t.nextLesson}</span>
                    <NextChevron className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOpenChapterExam(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-tertiary text-on-tertiary text-[11px] font-semibold hover:brightness-110 cursor-pointer shrink-0"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.startChapterExam}</span>
                    <NextChevron className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Prev / Next Chapter-Aware Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <button
              type="button"
              disabled={safeChapterIdx === 0 && activeChapterLessonIndex === 0}
              onClick={() => {
                if (activeChapterLessonIndex > 0) {
                  handleGoLesson(Math.max(0, safeLessonIdx - 1), safeChapterIdx, true);
                } else if (safeChapterIdx > 0) {
                  const prevCh = activeChapters[safeChapterIdx - 1];
                  const lastId = prevCh.lessonIds[prevCh.lessonIds.length - 1];
                  const gIdx = activeLessons.findIndex((ls) => ls.id === lastId);
                  if (gIdx >= 0) {
                    handleGoLesson(gIdx, safeChapterIdx - 1, true);
                  }
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-[12px] bg-surface border border-outline text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer disabled:opacity-40 shrink-0"
            >
              <PrevChevron className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.prevLesson}</span>
            </button>

            {!isLastLessonOfChapter ? (
              <button
                type="button"
                onClick={() =>
                  handleGoLesson(safeLessonIdx + 1, safeChapterIdx, canPassCurrentLesson)
                }
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 min-h-[40px] max-w-full min-w-0 rounded-[12px] text-xs font-semibold transition-all cursor-pointer ${
                  canPassCurrentLesson
                    ? 'bg-primary text-on-primary hover:brightness-110'
                    : 'bg-surface-container border border-outline text-on-surface-variant hover:border-secondary/45'
                }`}
              >
                {!canPassCurrentLesson && (
                  <Lock className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">
                  {t.nextLessonWithTitle(
                    activeLessons[safeLessonIdx + 1]
                      ? getLessonShortTitle(activeLessons[safeLessonIdx + 1])
                      : '',
                  )}
                </span>
                <NextChevron className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleOpenChapterExam(canPassCurrentLesson && isActiveExamUnlocked)}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 min-h-[40px] max-w-full min-w-0 rounded-[12px] text-xs font-semibold transition-all cursor-pointer ${
                  isActiveExamPassed
                    ? 'bg-primary text-on-primary hover:brightness-110'
                    : isActiveExamUnlocked || canPassCurrentLesson
                    ? 'bg-tertiary text-on-tertiary hover:brightness-110'
                    : 'bg-surface-container border border-outline text-on-surface-variant hover:border-secondary/45'
                }`}
              >
                {isActiveExamPassed || isActiveExamUnlocked || canPassCurrentLesson ? (
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">
                  {isActiveExamPassed
                    ? t.reviewExam
                    : t.takeExam}
                </span>
                <NextChevron className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      </div>
      </>
      )}
    </main>
  );
}
