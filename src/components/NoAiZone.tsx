import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Database,
  Eye,
  Flame,
  FlaskConical,
  FolderGit2,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Terminal,
  Timer,
  Wand2,
  X,
  XCircle,
} from 'lucide-react';
import { CHALLENGE_EXTRAS } from '../data/challengeExtras';
import {
  GO_RUST_CHALLENGE_META,
  NO_AI_CHALLENGES_EN,
  NO_AI_MODES_EN,
} from '../data/noAiChallengesEn';
import {
  NO_AI_CHALLENGES,
  NO_AI_MODES,
  runCustomChallengeInput,
  type ChallengeEvaluation,
  type CustomRunResult,
  type NoAiMode,
} from '../data/noAiChallenges';
export type NoAiLanguage = 'python' | 'javascript' | 'typescript' | 'go' | 'rust';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import { translateErrorForLocale } from '../utils/beginnerEvaluator';
import type { BeginnerLanguage } from '../utils/beginnerEvaluator';
import { CodeEditor } from './CodeEditor';

const PERSIAN_TEXT_RE = /[آ-ی]/;

const DRAFTS_STORAGE_KEY = 'codevibe_noai_drafts_v1';
const LANG_STORAGE_KEY = 'codevibe_noai_lang_v1';

type StatusFilter = 'all' | 'unsolved' | 'solved';
type DifficultyFilter = 'all' | 'Easy' | 'Medium' | 'Hard';

function formatStopwatch(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getModeIcon(mode: NoAiMode) {
  switch (mode) {
    case 'debug':
      return Bug;
    case 'data':
      return Database;
    case 'project':
      return FolderGit2;
    default:
      return Code2;
  }
}

function getModeTabActiveClass(mode: NoAiMode): string {
  switch (mode) {
    case 'debug':
      return 'bg-error/15 text-error border border-error/45';
    case 'data':
      return 'bg-tertiary-container/50 text-violet-neon border border-violet-neon/45';
    case 'project':
      return 'bg-secondary-container text-on-secondary-container border border-secondary/40';
    default:
      return 'bg-primary-container text-on-primary-container border border-primary/40';
  }
}

function getSidebarListTitle(mode: NoAiMode, isEn: boolean): string {
  switch (mode) {
    case 'debug':
      return isEn ? 'Bug Hunt Labs' : 'آزمایشگاه‌های شکار باگ';
    case 'data':
      return isEn ? 'Data & Automation Tasks' : 'تسک‌های داده و اتوماسیون';
    case 'project':
      return isEn ? 'Project & System Modules' : 'ماژول‌های پروژه و سیستم';
    default:
      return isEn ? 'Algorithm Challenges' : 'فهرست چالش‌های الگوریتمی';
  }
}

interface NoAiZoneProps {
  solvedIds: string[];
  streakDays: number;
  initialChallengeId?: string | null;
  onClearInitialChallenge?: () => void;
  onSolveChallenge: (id: string, xp: number) => void;
  onBack: () => void;
}

const LANGUAGE_TABS: Array<{ id: BeginnerLanguage; label: string; ext: string }> = [
  { id: 'python', label: 'Python', ext: 'py' },
  { id: 'javascript', label: 'JavaScript', ext: 'js' },
  { id: 'typescript', label: 'TypeScript', ext: 'ts' },
  { id: 'go' as BeginnerLanguage, label: 'Go', ext: 'go' },
  { id: 'rust' as BeginnerLanguage, label: 'Rust', ext: 'rs' },
];

function loadDrafts(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(DRAFTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function loadSavedLang(): BeginnerLanguage {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'python' || raw === 'javascript' || raw === 'typescript' || raw === 'go' || raw === 'rust') return raw as BeginnerLanguage;
  } catch {
    // Ignore storage read errors
  }
  return 'python';
}

export function NoAiZone({
  solvedIds,
  streakDays,
  initialChallengeId,
  onClearInitialChallenge,
  onSolveChallenge,
  onBack,
}: NoAiZoneProps) {
  const { locale, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].noAi;
  const tc = TRANSLATIONS[locale].common;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const FwdArrow = isRtl ? ArrowLeft : ArrowRight;
  const [selectedMode, setSelectedMode] = useState<NoAiMode | null>(() => {
    if (initialChallengeId) {
      const target = NO_AI_CHALLENGES.find((c) => c.id === initialChallengeId);
      return target ? target.mode : null;
    }
    return null;
  });
  const [activeIndex, setActiveIndex] = useState(() => {
    if (initialChallengeId) {
      const target = NO_AI_CHALLENGES.find((c) => c.id === initialChallengeId);
      if (target) {
        const list = NO_AI_CHALLENGES.filter((c) => c.mode === target.mode);
        const idx = list.findIndex((c) => c.id === target.id);
        return idx >= 0 ? idx : 0;
      }
    }
    return 0;
  });

  const [selectedLang, setSelectedLang] = useState<BeginnerLanguage>(loadSavedLang);
  const [hintStep, setHintStep] = useState<0 | 1 | 2>(0);
  const [showSolution, setShowSolution] = useState(false);
  const [solutionTab, setSolutionTab] = useState<'python' | 'javascript'>(() =>
    loadSavedLang() === 'python' ? 'python' : 'javascript',
  );
  const [showPattern, setShowPattern] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [interviewMode, setInterviewMode] = useState(false);
  const [interviewElapsed, setInterviewElapsed] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, string>>(loadDrafts);
  const [evaluation, setEvaluation] = useState<ChallengeEvaluation | null>(null);
  const [showBasicsGuide, setShowBasicsGuide] = useState(false);
  const [showCustomSandbox, setShowCustomSandbox] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [customResult, setCustomResult] = useState<CustomRunResult | null>(null);
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'brief' | 'code'>('brief');
  const mobilePaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!initialChallengeId) return;
    const target = NO_AI_CHALLENGES.find((c) => c.id === initialChallengeId);
    if (target) {
      setSelectedMode(target.mode);
      const list = NO_AI_CHALLENGES.filter((c) => c.mode === target.mode);
      const idx = list.findIndex((c) => c.id === target.id);
      setActiveIndex(idx >= 0 ? idx : 0);
      setStatusFilter('all');
      setDifficultyFilter('all');
      setSearchQuery('');
      setEvaluation(null);
      setCustomResult(null);
      setCustomInput(target.sampleInputJson);
      setHintStep(0);
      setShowSolution(false);
      setShowPattern(false);
      setInterviewElapsed(0);
    }
    onClearInitialChallenge?.();
  }, [initialChallengeId, onClearInitialChallenge]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore quota errors
    }
  }, [drafts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, selectedLang);
    } catch {
      // Ignore quota errors
    }
  }, [selectedLang]);

  const modeChallenges = useMemo(
    () => (selectedMode ? NO_AI_CHALLENGES.filter((c) => c.mode === selectedMode) : []),
    [selectedMode],
  );

  const filteredChallenges = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return modeChallenges.filter((item) => {
      const isSolved = solvedIds.includes(item.id);
      if (statusFilter === 'solved' && !isSolved) return false;
      if (statusFilter === 'unsolved' && isSolved) return false;
      if (difficultyFilter !== 'all' && !item.difficultyLabel.includes(difficultyFilter)) {
        return false;
      }
      if (q) {
        const enMeta = NO_AI_CHALLENGES_EN[item.id];
        const hay = `${item.title} ${item.desc} ${enMeta?.title ?? ''} ${enMeta?.desc ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [modeChallenges, solvedIds, statusFilter, difficultyFilter, searchQuery]);

  const active = modeChallenges[activeIndex] ?? modeChallenges[0];
  const activeExtra = active ? CHALLENGE_EXTRAS[active.id] : undefined;
  const activeEn = active ? NO_AI_CHALLENGES_EN[active.id] : undefined;
  const activeGoRust = active ? GO_RUST_CHALLENGE_META[active.id] : undefined;
  const activeModeMeta = NO_AI_MODES.find((m) => m.id === selectedMode) ?? null;
  const isActiveSolved = active ? solvedIds.includes(active.id) : false;

  const isEn = locale === 'en';
  const getModeMetaText = (meta: (typeof NO_AI_MODES)[number]) =>
    isEn ? NO_AI_MODES_EN[meta.id] : meta;
  const getChallengeTitle = (item: (typeof NO_AI_CHALLENGES)[number]) =>
    isEn ? NO_AI_CHALLENGES_EN[item.id]?.title ?? item.title : item.title;
  const activeTitle = active ? getChallengeTitle(active) : '';
  const activeDesc = active ? (isEn ? activeEn?.desc ?? active.desc : active.desc) : '';
  const activeHint = active ? (isEn ? activeEn?.hint ?? active.hint : active.hint) : '';

  const activeSignature = !active
    ? ''
    : selectedLang === 'python'
    ? active.signaturePy
    : selectedLang === 'typescript'
    ? active.signatureTs
    : selectedLang === 'go'
    ? activeGoRust?.signatureGo ?? active.signatureJs
    : selectedLang === 'rust'
    ? activeGoRust?.signatureRust ?? active.signatureJs
    : active.signatureJs;

  const activeSkeleton = !activeExtra
    ? ''
    : selectedLang === 'python'
    ? activeExtra.skeletonPy
    : selectedLang === 'typescript'
    ? activeExtra.skeletonTs
    : selectedLang === 'go'
    ? activeGoRust?.skeletonGo ?? activeExtra.skeletonJs
    : selectedLang === 'rust'
    ? activeGoRust?.skeletonRust ?? activeExtra.skeletonJs
    : activeExtra.skeletonJs;

  const activeDraftKey = active ? `${active.id}:${selectedLang}` : '';
  const code = useMemo(() => {
    if (!active) return '';
    const scoped = drafts[activeDraftKey];
    if (scoped !== undefined) return scoped;
    const legacy = drafts[active.id];
    if (legacy) {
      const legacyIsPy = /^\s*def\s+/m.test(legacy);
      if ((selectedLang === 'python' && legacyIsPy) || (selectedLang !== 'python' && !legacyIsPy)) {
        return legacy;
      }
    }
    // Debug tracks start preloaded with realistic buggy code so beginners immediately debug it.
    return active.mode === 'debug' ? activeSkeleton : '';
  }, [active, activeDraftKey, activeSkeleton, drafts, selectedLang]);

  const totalTests = active ? active.testPreviews.length : 3;
  const passedCount = evaluation ? evaluation.tests.filter((t) => t.passed).length : 0;
  const activeLangMeta = LANGUAGE_TABS.find((l) => l.id === selectedLang) ?? LANGUAGE_TABS[0];

  useEffect(() => {
    if (!interviewMode || selectedMode === null || evaluation?.allPassed) return;
    const timerId = window.setInterval(() => {
      setInterviewElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [interviewMode, selectedMode, evaluation?.allPassed, active?.id]);

  useEffect(() => {
    if (!showBasicsGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBasicsGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showBasicsGuide]);

  const handleToggleInterviewMode = () => {
    setInterviewMode((prev) => {
      const next = !prev;
      setInterviewElapsed(0);
      if (next) {
        setHintStep(0);
        setShowPattern(false);
      }
      return next;
    });
  };

  const resetChallengeUi = (nextChallenge?: typeof active) => {
    setEvaluation(null);
    setCustomResult(null);
    setCustomInput(nextChallenge?.sampleInputJson ?? '');
    setHintStep(0);
    setShowSolution(false);
    setShowPattern(false);
    setInterviewElapsed(0);
    setMobilePane('brief');
  };

  const handleSelectMode = (mode: NoAiMode) => {
    setSelectedMode(mode);
    setActiveIndex(0);
    setStatusFilter('all');
    setDifficultyFilter('all');
    setSearchQuery('');
    setMobileListOpen(false);
    const first = NO_AI_CHALLENGES.find((c) => c.mode === mode);
    resetChallengeUi(first);
  };

  const handleSelectChallengeById = (id: string) => {
    const idx = modeChallenges.findIndex((c) => c.id === id);
    if (idx >= 0) {
      setActiveIndex(idx);
      setMobileListOpen(false);
      resetChallengeUi(modeChallenges[idx]);
    }
  };

  const handleNextChallenge = () => {
    if (activeIndex < modeChallenges.length - 1) {
      const nextIdx = activeIndex + 1;
      setActiveIndex(nextIdx);
      resetChallengeUi(modeChallenges[nextIdx]);
    }
  };

  const handleSwitchLanguage = (lang: BeginnerLanguage) => {
    setSelectedLang(lang);
    setSolutionTab(lang === 'python' ? 'python' : 'javascript');
    setEvaluation(null);
    setCustomResult(null);
  };

  const handleCodeChange = (value: string) => {
    if (!activeDraftKey) return;
    setDrafts((prev) => ({ ...prev, [activeDraftKey]: value }));
  };

  const handleInsertSkeleton = () => {
    if (!activeDraftKey || !activeSkeleton) return;
    setDrafts((prev) => ({ ...prev, [activeDraftKey]: activeSkeleton }));
    setEvaluation(null);
  };

  const handleReset = () => {
    if (!active || !activeDraftKey) return;
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[activeDraftKey];
      delete next[active.id];
      return next;
    });
    setEvaluation(null);
    setCustomResult(null);
  };

  const localizeChallengeEval = (raw: ChallengeEvaluation): ChallengeEvaluation => {
    if (!isEn) return raw;
    const hasBadJsBool = selectedLang !== 'python' && /\b(True|False)\b/.test(code);
    const hasBadPyBool = selectedLang === 'python' && /\b(true|false)\b/.test(code);
    let friendlyTip = raw.friendlyTip;
    if (!raw.allPassed) {
      if (hasBadJsBool) {
        friendlyTip = `In ${activeLangMeta.label}, booleans must be lowercase (true / false), not True / False.`;
      } else if (hasBadPyBool) {
        friendlyTip = 'In Python, booleans must be capitalized (True / False), not true / false.';
      } else if (friendlyTip && PERSIAN_TEXT_RE.test(friendlyTip)) {
        const cleaned = friendlyTip
          .replace(/^خطا در کد:\s*/i, '')
          .replace(/^خطای نحوی[^:]*:\s*/i, '');
        const translated = translateErrorForLocale(cleaned, selectedLang, 'en');
        friendlyTip = PERSIAN_TEXT_RE.test(translated)
          ? `Check your ${activeLangMeta.label} syntax, edge cases, and return value, then run again.`
          : translated;
      }
    } else {
      friendlyTip = undefined;
    }
    const tests = raw.tests.map((tc, idx) => ({
      ...tc,
      label: PERSIAN_TEXT_RE.test(tc.label) ? `Test ${idx + 1}` : tc.label,
      detail: PERSIAN_TEXT_RE.test(tc.detail)
        ? tc.passed
          ? 'Passed.'
          : 'Output did not match expected value.'
        : tc.detail,
    }));
    const stdout = PERSIAN_TEXT_RE.test(raw.stdout)
      ? raw.allPassed
        ? 'All tests passed!'
        : 'Not all tests passed yet — inspect each test result above.'
      : raw.stdout;
    return { ...raw, tests, stdout, friendlyTip };
  };

  const handleRun = () => {
    if (!active) return;
    const result = localizeChallengeEval(active.evaluate(code, selectedLang));
    setEvaluation(result);
    if (result.allPassed) {
      onSolveChallenge(active.id, active.xp);
      setSolutionTab(selectedLang === 'python' ? 'python' : 'javascript');
    }
  };

  const handleRunCustom = () => {
    if (!active) return;
    const inputText = customInput.trim() || active.sampleInputJson;
    if (!customInput.trim()) setCustomInput(active.sampleInputJson);
    const raw = runCustomChallengeInput(active, code, inputText, selectedLang);
    if (isEn && raw.friendlyTip && PERSIAN_TEXT_RE.test(raw.friendlyTip)) {
      const cleaned = raw.friendlyTip
        .replace(/^خطا در کد:\s*/i, '')
        .replace(/^خطای نحوی[^:]*:\s*/i, '');
      const translated = translateErrorForLocale(cleaned, selectedLang, 'en');
      setCustomResult({
        ...raw,
        friendlyTip: PERSIAN_TEXT_RE.test(translated)
          ? `Check your JSON input format and ${activeLangMeta.label} code, then try again.`
          : translated,
      });
      return;
    }
    setCustomResult(raw);
  };

  const nextUnsolvedOrNext = activeIndex < modeChallenges.length - 1 ? modeChallenges[activeIndex + 1] : null;

  return (
    <div className="flex-1 flex flex-col w-full">
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-page-margin py-5 sm:py-8 lg:py-10 flex flex-col gap-5 sm:gap-6">
        {/* Compact Page Header Strip */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-outline pb-6">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary font-body text-sm font-semibold transition-colors duration-150 cursor-pointer"
              >
                <BackArrow className="w-4 h-4" aria-hidden="true" />
                <span>{tc.backToHome}</span>
              </button>
              <span className="text-outline-variant" aria-hidden="true">
                /
              </span>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container/80 border border-primary/40 text-on-primary-container font-code text-xs font-medium"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>No-AI Dojo</span>
              </span>
              {activeModeMeta && (
                <>
                  <span className="text-outline-variant" aria-hidden="true">
                    /
                  </span>
                  <span className={`font-body text-xs font-semibold ${activeModeMeta.accentText}`}>
                    {getModeMetaText(activeModeMeta).title}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-[24px] leading-[34px] md:text-[36px] md:leading-[48px] font-bold text-on-surface text-balance">
              {locale === 'en' ? 'Pure Code Club' : 'باشگاه کد خالص'}
            </h1>
            <p className="font-body text-[15px] leading-[25px] text-on-surface-variant text-pretty">
              {locale === 'en'
                ? 'AI assistants and starter solutions are turned off here — solve real problems in Python, JavaScript, TypeScript, Go, or Rust and verify with automated tests.'
                : 'اینجا دستیار هوشمند و کد آماده خاموش است — مسئله را تحلیل کن، در Python، JavaScript یا TypeScript پیاده‌سازی کن و با تست‌های خودکار و ورودی دلخواه محک بزن.'}
            </p>
          </div>

          {/* Compact Bento Stats & Guide Button */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowBasicsGuide(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[16px] bg-primary-container/80 border border-primary/40 text-on-primary-container font-body text-xs font-semibold hover:brightness-110 cursor-pointer shadow-sm"
            >
              <BookOpen className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>{t.rulesBtn}</span>
            </button>
            <div className="px-3.5 py-2 rounded-[16px] bg-surface-container-low/90 border border-outline flex items-center gap-2">
              <Award className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="font-body text-xs text-on-surface-variant">{locale === 'en' ? 'Solved:' : 'حل‌شده:'}</span>
              <span className="font-code text-xs font-medium text-on-surface tabular-nums" dir="ltr">
                {solvedIds.length} / {NO_AI_CHALLENGES.length}
              </span>
            </div>
            <div className="px-3.5 py-2 rounded-[16px] bg-surface-container-low/90 border border-outline flex items-center gap-2">
              <Flame className="w-4 h-4 text-secondary fill-secondary shrink-0" aria-hidden="true" />
              <span className="font-body text-xs text-on-surface-variant">{locale === 'en' ? 'Streak:' : 'زنجیره فعال:'}</span>
              <span className="font-code text-xs font-medium text-on-surface tabular-nums" dir="ltr">
                {streakDays} {streakDays === 1 ? 'Day' : 'Days'}
              </span>
            </div>
          </div>
        </section>

        {/* STEP 1: 4-Track Dojo Picker */}
        {selectedMode === null ? (
          <section aria-label={t.chooseModeAria} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-[22px] leading-[32px] font-bold text-on-surface">
                {t.chooseModeTitle}
              </h2>
              <p className="font-body text-sm text-on-surface-variant">
                {locale === 'en'
                  ? '4 specialized tracks: Bug Hunt Labs for beginners, Interview Algorithms, Data & Automation, and Project Systems.'
                  : '۴ شاخه تخصصی برای طیف کامل مخاطبان: از شکار باگ کد آماده (تازه‌کارها) تا الگوریتم مصاحبه، پردازش داده و معماری سیستم.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {NO_AI_MODES.map((modeMeta) => {
                const items = NO_AI_CHALLENGES.filter((c) => c.mode === modeMeta.id);
                const solvedCount = items.filter((c) => solvedIds.includes(c.id)).length;
                const totalXp = items.reduce((acc, c) => acc + c.xp, 0);
                const Icon = getModeIcon(modeMeta.id);

                return (
                  <button
                    key={modeMeta.id}
                    type="button"
                    onClick={() => handleSelectMode(modeMeta.id)}
                    className={`group text-start rounded-[18px] sm:rounded-[24px] bg-surface-container-low/90 border ${modeMeta.accentBorder} backdrop-blur-md p-3.5 sm:p-6 md:p-7 flex flex-col justify-between gap-3.5 sm:gap-5 transition-all duration-200 hover:-translate-y-1 cursor-pointer min-w-0`}
                  >
                    <div className="flex flex-col gap-2.5 sm:gap-4">
                      <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                        <div
                          className={`w-9 h-9 sm:w-12 sm:h-12 rounded-[10px] sm:rounded-[14px] ${modeMeta.accentBg} border border-outline flex items-center justify-center shrink-0 ${modeMeta.accentText}`}
                        >
                          <Icon className="w-4 h-4 sm:w-6 sm:h-6" aria-hidden="true" />
                        </div>
                        <span
                          dir="ltr"
                          className={`font-code text-[10px] sm:text-xs font-medium ${modeMeta.accentText} tabular-nums truncate`}
                        >
                          {modeMeta.shortTag}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1 sm:gap-2">
                        <h3 className="font-display text-[15px] leading-[22px] sm:text-[22px] sm:leading-[32px] font-bold text-on-surface">
                          {getModeMetaText(modeMeta).title}
                        </h3>
                        <p className="font-body text-[11px] leading-[17px] sm:text-[14px] sm:leading-[24px] text-on-surface-variant line-clamp-3 sm:line-clamp-none">
                          {getModeMetaText(modeMeta).subtitle}
                        </p>
                      </div>

                      <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-[10px] bg-surface/85 border border-outline font-body text-[11px] font-medium text-on-surface-variant self-start">
                        {getModeMetaText(modeMeta).targetAudience}
                      </span>
                    </div>

                    <div className="pt-2.5 sm:pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 w-full">
                      <div
                        className="flex items-center gap-1.5 sm:gap-3 text-[10px] sm:text-xs font-code text-on-surface-variant tabular-nums"
                        dir="ltr"
                      >
                        <span>
                          {solvedCount}/{items.length}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-secondary">+{totalXp} XP</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 sm:gap-1.5 font-label text-xs sm:text-sm font-semibold ${modeMeta.accentText} ${isRtl ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'} transition-transform shrink-0`}
                      >
                        <span>{locale === 'en' ? 'Enter' : 'ورود'}</span>
                        <FwdArrow className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Pure Dojo Principle Notice Card */}
            <div className="rounded-[24px] bg-surface-container-low/85 border border-outline p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[12px] bg-primary-container border border-primary/40 flex items-center justify-center shrink-0 text-primary">
                  <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-sm font-semibold text-on-surface">{t.rule1Title}</span>
                  <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                    {t.rule1Desc}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[12px] bg-secondary-container/35 border border-secondary/40 flex items-center justify-center shrink-0 text-secondary">
                  <Lightbulb className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-sm font-semibold text-on-surface">{t.rule2Title}</span>
                  <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                    {t.rule2Desc}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[12px] bg-tertiary-container/45 border border-violet-neon/40 flex items-center justify-center shrink-0 text-violet-neon">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-sm font-semibold text-on-surface">{t.rule3Title}</span>
                  <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                    {t.rule3Desc}
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : (
          /* STEP 2: Mode-Filtered Coding Arena */
          <>
            {/* Mode Switcher Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <div
                className="flex overflow-x-auto flex-nowrap sm:inline-flex sm:flex-wrap max-w-full no-scrollbar items-center gap-1 p-1 rounded-[14px] bg-surface-container-low/90 border border-outline"
                role="group"
                aria-label={t.switchModeAria}
              >
                {NO_AI_MODES.map((modeMeta) => {
                  const isSelected = modeMeta.id === selectedMode;
                  return (
                    <button
                      key={modeMeta.id}
                      type="button"
                      onClick={() => handleSelectMode(modeMeta.id)}
                      className={`px-3 sm:px-3.5 py-1.5 min-h-[38px] rounded-[10px] font-body text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? getModeTabActiveClass(modeMeta.id)
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {getModeMetaText(modeMeta).title}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedMode(null);
                  setEvaluation(null);
                  setCustomResult(null);
                  setInterviewElapsed(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[12px] bg-surface-container-low border border-outline hover:border-outline-variant text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <BackArrow className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.backToModes}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Right Column (RTL Start, 4 cols): Filter + Question List */}
              <aside className="lg:col-span-4 min-w-0 flex flex-col gap-4">
                <div className="rounded-[24px] bg-surface-container-low/85 border border-outline backdrop-blur-md p-3.5 sm:p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 px-1">
                    <div className="flex flex-col min-w-0">
                      <h2 className="font-display text-[16px] sm:text-[17px] leading-[24px] sm:leading-[26px] font-semibold text-on-surface truncate">
                        {selectedMode
                          ? getSidebarListTitle(selectedMode, locale === 'en')
                          : (locale === 'en' ? 'Challenges' : 'فهرست تمرین‌ها')}
                      </h2>
                      {active && !mobileListOpen && (
                        <span className="lg:hidden font-body text-[11px] text-primary truncate">
                          {activeTitle}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-code text-xs font-medium text-primary tabular-nums" dir="ltr">
                        {filteredChallenges.length} / {modeChallenges.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setMobileListOpen((v) => !v)}
                        aria-expanded={mobileListOpen}
                        className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] bg-surface border border-outline text-[11px] font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
                      >
                        <span>
                          {mobileListOpen
                            ? (locale === 'en' ? 'Hide' : 'بستن')
                            : (locale === 'en' ? 'Browse' : 'انتخاب تمرین')}
                        </span>
                        {mobileListOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Search, Status & Difficulty Filters */}
                  <div className={`${mobileListOpen ? 'flex' : 'hidden lg:flex'} flex-col gap-2`}>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-on-surface-variant absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.searchPlaceholder}
                        className="w-full rounded-[12px] bg-surface border border-outline ps-8 pe-3 py-1.5 text-xs text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-[10px] bg-surface border border-outline">
                      {(
                        [
                          { id: 'all', label: locale === 'en' ? 'All' : 'همه' },
                          { id: 'unsolved', label: locale === 'en' ? 'Todo' : 'باقی‌مانده' },
                          { id: 'solved', label: locale === 'en' ? 'Solved' : 'حل‌شده' },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setStatusFilter(f.id)}
                          className={`py-1 rounded-[8px] text-[11px] font-medium transition-colors cursor-pointer ${
                            statusFilter === f.id
                              ? 'bg-primary-container/60 text-on-primary-container'
                              : 'text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-4 gap-1 p-1 rounded-[10px] bg-surface border border-outline" dir="ltr">
                      {(
                        [
                          { id: 'all', label: 'All' },
                          { id: 'Easy', label: 'Easy' },
                          { id: 'Medium', label: 'Medium' },
                          { id: 'Hard', label: 'Hard' },
                        ] as const
                      ).map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setDifficultyFilter(d.id)}
                          className={`py-1 rounded-[8px] font-code text-[11px] font-medium transition-colors cursor-pointer ${
                            difficultyFilter === d.id
                              ? 'bg-secondary-container/70 text-on-secondary-container'
                              : 'text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`${mobileListOpen ? 'flex' : 'hidden lg:flex'} flex-col gap-2 max-h-[280px] lg:max-h-[540px] overflow-y-auto pe-1`}
                    role="tablist"
                    aria-label={t.listAria}
                  >
                    {filteredChallenges.length === 0 ? (
                      <div className="flex flex-col items-center gap-2 py-6">
                        <p className="text-xs text-on-surface-variant text-center">
                          {t.emptyFilter}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setStatusFilter('all');
                            setDifficultyFilter('all');
                            setSearchQuery('');
                          }}
                          className="px-3 py-1 rounded-[8px] bg-surface border border-outline hover:border-primary/50 text-[11px] font-medium text-primary cursor-pointer"
                        >
                          {locale === 'en' ? 'Reset filters' : 'پاک کردن فیلترها'}
                        </button>
                      </div>
                    ) : (
                      filteredChallenges.map((item) => {
                        const isActive = active?.id === item.id;
                        const isSolved = solvedIds.includes(item.id);
                        const hasScopedDraft = Boolean(
                          drafts[`${item.id}:python`]?.trim() ||
                            drafts[`${item.id}:javascript`]?.trim() ||
                            drafts[`${item.id}:typescript`]?.trim() ||
                            drafts[`${item.id}:go`]?.trim() ||
                            drafts[`${item.id}:rust`]?.trim() ||
                            drafts[item.id]?.trim(),
                        );
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleSelectChallengeById(item.id)}
                            className={`w-full text-start p-3.5 rounded-[16px] border transition-colors duration-150 flex flex-col gap-1.5 cursor-pointer ${
                              isActive
                                ? 'bg-primary-container/40 border-primary/50'
                                : 'bg-surface-container/60 border-outline hover:border-outline-variant'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-semibold text-on-surface flex items-center gap-1.5 min-w-0">
                                {isSolved && (
                                  <CheckCircle2
                                    className="w-4 h-4 text-primary shrink-0"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="truncate">{getChallengeTitle(item)}</span>
                              </span>
                              <span
                                className={`font-code text-xs font-medium tabular-nums shrink-0 ${item.xpColorClass}`}
                                dir="ltr"
                              >
                                +{item.xp} XP
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-code text-xs text-on-surface-variant" dir="ltr">
                                {item.difficultyLabel}
                              </span>
                              <span
                                className={`font-body text-xs ${
                                  isSolved
                                    ? 'text-primary'
                                    : hasScopedDraft
                                    ? 'text-secondary'
                                    : isActive
                                    ? 'text-on-primary-container'
                                    : 'text-on-surface-variant'
                                }`}
                              >
                                {isSolved
                                  ? (locale === 'en' ? 'Solved' : 'حل‌شده')
                                  : hasScopedDraft
                                  ? (locale === 'en' ? 'Has draft' : 'پیش‌نویس دارد')
                                  : isActive
                                  ? (locale === 'en' ? 'Active' : 'در حال حل')
                                  : (locale === 'en' ? 'Ready' : 'آماده')}
                              </span>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </aside>

              {/* Left Column (RTL End, 8 cols): IDE Code Editor + Non-Spoiler Dojo Tools */}
              {active && (
                <section
                  aria-label={t.ideAria}
                  className="lg:col-span-8 min-w-0 rounded-[24px] bg-surface-container-low/90 border border-outline backdrop-blur-md overflow-hidden card-glow-emerald flex flex-col"
                >
                  {/* macOS Window Bar with Explicit Language Switcher */}
                  <div
                    className="min-h-12 px-3 sm:px-4 py-2 bg-surface-container border-b border-outline flex flex-wrap items-center justify-between gap-2.5 sm:gap-3"
                    dir="ltr"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
                        <span className="w-3 h-3 rounded-full bg-error/85" />
                        <span className="w-3 h-3 rounded-full bg-secondary/85" />
                        <span className="w-3 h-3 rounded-full bg-primary/85" />
                      </div>

                      <div className="px-2.5 sm:px-3 py-1 rounded-md bg-surface/80 border border-outline flex items-center gap-2 min-w-0">
                        <Terminal className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span className="font-code text-xs text-on-surface-variant truncate">
                          {active.filename}.{activeLangMeta.ext}
                        </span>
                      </div>
                    </div>

                    {/* Explicit Language Tabs */}
                    <div
                      role="group"
                      aria-label={t.langSelectAria}
                      className="flex overflow-x-auto flex-nowrap sm:inline-flex max-w-full no-scrollbar items-center gap-1 p-0.5 rounded-[10px] bg-surface border border-outline"
                    >
                      {LANGUAGE_TABS.map((lang) => {
                        const activeTab = selectedLang === lang.id;
                        return (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => handleSwitchLanguage(lang.id)}
                            aria-pressed={activeTab}
                            className={`px-2.5 py-1 min-h-[34px] rounded-[8px] font-code text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              activeTab
                                ? 'bg-primary-container text-on-primary-container border border-primary/40'
                                : 'text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            {lang.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mobile Sticky Pane Switcher: Problem Brief vs Code & Tests */}
                  <div
                    role="tablist"
                    aria-label={isEn ? 'Workspace view' : 'بخش‌های فضای کدنویسی'}
                    className="lg:hidden sticky top-[58px] z-20 bg-surface-container/95 backdrop-blur-md border-b border-outline px-3 py-2 grid grid-cols-2 gap-1.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mobilePane === 'brief'}
                      onClick={() => setMobilePane('brief')}
                      className={`min-h-[40px] px-3 py-1.5 rounded-[10px] border text-xs font-display font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        mobilePane === 'brief'
                          ? 'bg-primary-container/70 border-primary/50 text-on-primary-container'
                          : 'bg-surface border-outline text-on-surface-variant'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{isEn ? '1. Brief & Hints' : '۱. صورت مسئله و راهنما'}</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mobilePane === 'code'}
                      onClick={() => setMobilePane('code')}
                      className={`min-h-[40px] px-3 py-1.5 rounded-[10px] border text-xs font-display font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        mobilePane === 'code'
                          ? 'bg-primary-container/70 border-primary/50 text-on-primary-container'
                          : 'bg-surface border-outline text-on-surface-variant'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{isEn ? '2. Code & Tests' : '۲. ویرایشگر و تست‌ها'}</span>
                      {evaluation && (
                        <span
                          dir="ltr"
                          className={`font-code text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ${
                            evaluation.allPassed
                              ? 'bg-primary/20 text-primary'
                              : 'bg-error/15 text-error'
                          }`}
                        >
                          {passedCount}/{totalTests}
                        </span>
                      )}
                    </button>
                  </div>

                  <div ref={mobilePaneRef} className="scroll-mt-[114px]" aria-hidden="true" />

                  {/* Problem Brief + Progressive Non-Spoiler Dojo Tools */}
                  <div className={`${mobilePane === 'brief' ? 'flex' : 'hidden lg:flex'} p-3.5 sm:p-5 border-b border-outline bg-surface-container-low/60 flex-col gap-3.5`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-[22px] leading-[32px] font-bold text-on-surface">
                        {activeTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleToggleInterviewMode}
                          aria-pressed={interviewMode}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                            interviewMode
                              ? 'bg-error/15 border-error/50 text-error'
                              : 'bg-surface border-outline text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {interviewMode
                              ? (locale === 'en' ? 'Exit Interview' : 'خروج از حالت مصاحبه')
                              : (locale === 'en' ? 'Interview Mode' : 'حالت مصاحبه')}
                          </span>
                          {interviewMode && (
                            <span dir="ltr" className="font-code tabular-nums px-1.5 py-0.5 rounded bg-surface/80 text-on-surface">
                              {formatStopwatch(interviewElapsed)}
                            </span>
                          )}
                        </button>
                        <span
                          dir="ltr"
                          className="px-2.5 py-0.5 rounded-full bg-primary-container border border-primary/40 text-on-primary-container font-code text-xs font-medium tabular-nums"
                        >
                          {active.pill}
                        </span>
                      </div>
                    </div>

                    <p className="font-body text-[15px] leading-[25px] text-on-surface-variant text-pretty">
                      {activeDesc}
                    </p>

                    {active.mode === 'debug' && (
                      <div className="rounded-[12px] bg-error/10 border border-error/35 px-3.5 py-2.5 flex items-start gap-2.5">
                        <Bug className="w-4 h-4 text-error shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="font-body text-xs leading-relaxed text-on-surface">
                          {t.bugBanner}
                        </p>
                      </div>
                    )}

                    {interviewMode && (
                      <div className="rounded-[12px] bg-error/10 border border-error/40 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Lock className="w-4 h-4 text-error shrink-0" aria-hidden="true" />
                          <span className="font-body text-xs font-medium text-on-surface">
                            {t.interviewBanner}
                          </span>
                        </div>
                        <span dir="ltr" className="font-code text-xs font-bold text-error tabular-nums">
                          {formatStopwatch(interviewElapsed)}
                        </span>
                      </div>
                    )}

                    {/* Target Signature + Example Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-[12px] bg-surface border border-outline px-3 py-2 flex flex-col gap-1">
                        <span className="font-body text-[11px] text-on-surface-variant">
                          {locale === 'en'
                            ? `Expected signature (${activeLangMeta.label}):`
                            : `امضای تابع مورد انتظار (${activeLangMeta.label}):`}
                        </span>
                        <code dir="ltr" className="font-code text-xs text-primary font-semibold break-all">
                          {activeSignature}
                        </code>
                      </div>
                      <div className="rounded-[12px] bg-surface border border-outline px-3 py-2 flex flex-col gap-1">
                        <span className="font-body text-[11px] text-on-surface-variant">
                          {locale === 'en' ? 'Sample input & output:' : 'نمونه ورودی و خروجی:'}
                        </span>
                        <code dir="ltr" className="font-code text-xs text-on-surface break-all">
                          {active.example}
                        </code>
                      </div>
                    </div>

                    {/* Concept Box (language-synced, non-spoiler, hidden in Interview Mode) */}
                    {!interviewMode && activeExtra?.conceptLesson && (
                      <div className="rounded-[16px] bg-primary-container/15 border border-primary/30 p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold text-primary flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4" aria-hidden="true" />
                            <span dir={isEn ? 'ltr' : 'rtl'} className="text-start">
                              {isEn ? 'Core Pattern Template' : activeExtra.conceptLesson.title}
                            </span>
                          </span>
                          <span className="font-code text-[11px] text-on-surface-variant" dir="ltr">
                            {activeLangMeta.label}
                          </span>
                        </div>
                        {!isEn && (
                          <p dir="rtl" className="font-body text-xs leading-relaxed text-on-surface-variant text-start">
                            {activeExtra.conceptLesson.definition}
                          </p>
                        )}
                        <pre
                          dir="ltr"
                          className="rounded-md bg-surface border border-outline p-2.5 font-code text-xs text-on-surface overflow-x-auto"
                        >
                          {selectedLang === 'python'
                            ? activeExtra.conceptLesson.codeExamplePy
                            : activeExtra.conceptLesson.codeExampleJs}
                        </pre>
                        {!isEn && (
                          <p dir="rtl" className="font-body text-[11px] text-primary font-medium text-start">
                            نکته: {activeExtra.conceptLesson.tip}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Controls Strip (Hints collapsed by default, locked in Interview Mode) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      {interviewMode ? (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-surface border border-outline text-xs text-on-surface-variant">
                          <Lock className="w-3.5 h-3.5 text-error" aria-hidden="true" />
                          <span>{t.interviewLocked}</span>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setHintStep((v) => (v === 0 ? 1 : v === 1 ? 2 : 0))}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] bg-secondary-container/35 border border-secondary/35 text-xs font-semibold text-secondary hover:brightness-110 cursor-pointer"
                          >
                            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {hintStep === 0
                                ? t.hintBtnOpen
                                : hintStep === 1
                                ? (locale === 'en' ? 'Show Pseudocode (Step 2)' : 'نمایش شبه‌کد (گام ۲)')
                                : t.hintBtnClose}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowPattern((v) => !v)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] bg-tertiary-container/40 border border-violet-neon/40 text-xs font-semibold text-violet-neon hover:brightness-110 cursor-pointer"
                          >
                            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{showPattern ? (locale === 'en' ? 'Hide Pattern' : 'بستن الگوی مشابه') : (locale === 'en' ? 'Similar Pattern' : 'الگوی مشابه تمرینی')}</span>
                          </button>

                          {activeSkeleton && (
                            <button
                              type="button"
                              onClick={handleInsertSkeleton}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] bg-surface border border-outline hover:border-outline-variant text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
                            >
                              <Wand2 className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                              <span>
                                {active.mode === 'debug'
                                  ? (locale === 'en' ? 'Restore Buggy Starter' : 'بازگردانی کد باگ‌دار اولیه')
                                  : (locale === 'en' ? 'Insert Blank Skeleton' : 'درج اسکلت خالی تابع')}
                              </span>
                            </button>
                          )}
                        </div>
                      )}

                      <button
                        type="button"
                        disabled={!isActiveSolved}
                        onClick={() => setShowSolution((v) => !v)}
                        title={
                          isActiveSolved
                            ? (locale === 'en' ? 'View reference solution & complexity' : 'مشاهده راه‌حل مرجع و پیچیدگی')
                            : t.unlockSolutionMsg
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border text-xs font-semibold transition-colors ${
                          isActiveSolved
                            ? 'bg-primary-container/45 border-primary/45 text-primary hover:brightness-110 cursor-pointer'
                            : 'bg-surface border-outline text-on-surface-variant/60 cursor-not-allowed'
                        }`}
                      >
                        {isActiveSolved ? (
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{showSolution ? (locale === 'en' ? 'Hide Solution' : 'مخفی کردن راه‌حل') : (locale === 'en' ? 'Solution + Big-O' : 'راه‌حل تمیز + Big-O')}</span>
                      </button>
                    </div>

                    {/* Non-Spoiler Analogous Pattern */}
                    {!interviewMode && showPattern && activeExtra?.analogousPattern && (
                      <div className="rounded-[14px] bg-tertiary-container/20 border border-violet-neon/40 p-3.5 flex flex-col gap-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span dir={isEn ? 'ltr' : 'rtl'} className="font-body text-xs font-semibold text-violet-neon text-start">
                            {isEn ? 'Analogous Pattern' : activeExtra.analogousPattern.title}
                          </span>
                          <span className="font-code text-[11px] text-on-surface-variant">
                            {isEn ? 'Similar pattern (non-spoiler)' : 'مسئله مشابه (بدون لو دادن جواب)'}
                          </span>
                        </div>
                        <pre
                          dir="ltr"
                          className="rounded-md bg-surface border border-outline p-3 font-code text-xs text-on-surface overflow-x-auto leading-relaxed"
                        >
                          {selectedLang === 'python'
                            ? activeExtra.analogousPattern.codePy
                            : activeExtra.analogousPattern.codeJs}
                        </pre>
                        {!isEn && (
                          <p dir="rtl" className="font-body text-xs leading-relaxed text-on-surface-variant text-start">
                            {activeExtra.analogousPattern.explanation}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Progressive Hints (Collapsed by Default) */}
                    {!interviewMode && hintStep > 0 && (
                      <div className="rounded-[14px] bg-secondary-container/25 border border-secondary/35 p-3.5 flex flex-col gap-2.5">
                        <div className="flex flex-col gap-1">
                          <span className="font-body text-xs font-semibold text-secondary">
                            {isEn ? 'Step 1 — Approach & Edge Cases:' : 'گام ۱ — ایده و حالات مرزی (Edge Cases):'}
                          </span>
                          <p className="font-body text-xs leading-relaxed text-on-surface">
                            {activeHint}
                          </p>
                        </div>

                        {!isEn && activeExtra?.edgeCases && activeExtra.edgeCases.length > 0 && (
                          <ul dir="rtl" className="flex flex-col gap-1 list-disc list-inside pt-1 text-start">
                            {activeExtra.edgeCases.map((edge, idx) => (
                              <li key={idx} className="font-body text-xs text-on-surface-variant leading-relaxed">
                                {edge}
                              </li>
                            ))}
                          </ul>
                        )}

                        {hintStep === 2 && (isEn || activeExtra?.pseudoHint) && (
                          <div className="pt-2 border-t border-secondary/25 flex flex-col gap-1">
                            <span className="font-body text-xs font-semibold text-secondary">
                              {isEn ? 'Step 2 — Structured Thinking:' : 'گام ۲ — شبه‌کد گام‌به‌گام:'}
                            </span>
                            {isEn ? (
                              <p className="font-body text-xs leading-relaxed text-on-surface text-start">
                                Break your solution into: 1) guard empty or edge-case inputs first, 2) loop or transform cleanly without mutating inputs, 3) verify boundary values against the test cases, and 4) return the final result.
                              </p>
                            ) : (
                              <pre dir="rtl" className="font-body text-xs leading-relaxed text-on-surface whitespace-pre-wrap text-start">
                                {activeExtra?.pseudoHint}
                              </pre>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Post-Solve Reference Solution & Big-O Analysis */}
                    {isActiveSolved && showSolution && activeExtra && (
                      <div className="rounded-[14px] bg-primary-container/25 border border-primary/40 p-4 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-body text-xs font-semibold text-primary">
                            {isEn ? 'Reference Solution (unlocked after passing)' : 'راه‌حل مرجع پیشنهادی (بازشده پس از حل موفق)'}
                          </span>
                          <span
                            dir="ltr"
                            className="font-code text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-surface border border-primary/35 text-primary"
                          >
                            {activeExtra.complexity}
                          </span>
                        </div>

                        <div className="inline-flex flex-wrap max-w-full items-center gap-1 p-0.5 rounded-[10px] bg-surface border border-outline self-start" dir="ltr">
                          <button
                            type="button"
                            onClick={() => setSolutionTab('python')}
                            className={`px-2.5 py-1 rounded-[8px] font-code text-[11px] cursor-pointer ${
                              solutionTab === 'python'
                                ? 'bg-primary-container text-on-primary-container font-semibold'
                                : 'text-on-surface-variant'
                            }`}
                          >
                            Python
                          </button>
                          <button
                            type="button"
                            onClick={() => setSolutionTab('javascript')}
                            className={`px-2.5 py-1 rounded-[8px] font-code text-[11px] cursor-pointer ${
                              solutionTab === 'javascript'
                                ? 'bg-primary-container text-on-primary-container font-semibold'
                                : 'text-on-surface-variant'
                            }`}
                          >
                            JavaScript / TS
                          </button>
                        </div>

                        <pre
                          dir="ltr"
                          className="rounded-md bg-surface border border-outline p-3 font-code text-xs text-on-surface overflow-x-auto leading-relaxed"
                        >
                          {solutionTab === 'python'
                            ? activeExtra.referenceSolutionPy
                            : activeExtra.referenceSolution}
                        </pre>
                      </div>
                    )}
                    {/* Mobile Jump-to-Editor Primary CTA */}
                    <button
                      type="button"
                      onClick={() => {
                        setMobilePane('code');
                        window.requestAnimationFrame(() => {
                          mobilePaneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        });
                      }}
                      className="lg:hidden w-full justify-center inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[12px] bg-primary text-on-primary font-display text-xs font-bold hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer mt-1"
                    >
                      <Code2 className="w-4 h-4" aria-hidden="true" />
                      <span>{isEn ? 'Open Code Editor & Tests' : 'رفتن به ویرایشگر کد و تست‌ها'}</span>
                      <FwdArrow className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* IDE Syntax-Highlighted Editor (Starts empty for Pure Dojo discipline) */}
                  <div className={`${mobilePane === 'code' ? 'flex' : 'hidden lg:flex'} p-3.5 sm:p-5 flex-col gap-3.5 sm:gap-4 bg-surface/60`}>
                    {/* Compact Mobile Signature Reminder so user can code without flipping back */}
                    <div className="lg:hidden rounded-[12px] bg-surface border border-outline px-3 py-2 flex items-center justify-between gap-2">
                      <div className="min-w-0 flex flex-col gap-0.5">
                        <span className="font-display text-xs font-bold text-on-surface truncate">
                          {activeTitle}
                        </span>
                        <code dir="ltr" className="font-code text-[11px] text-primary font-semibold truncate">
                          {activeSignature}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMobilePane('brief')}
                        className="px-2.5 py-1.5 min-h-[34px] rounded-[8px] bg-surface-container border border-outline text-[11px] font-medium text-on-surface-variant shrink-0 cursor-pointer"
                      >
                        {isEn ? 'Brief' : 'صورت مسئله'}
                      </button>
                    </div>
                    <CodeEditor
                      value={code}
                      onChange={handleCodeChange}
                      onRun={handleRun}
                      commentPrefix={selectedLang === 'python' ? '#' : '//'}
                      placeholder={
                        selectedLang === 'python'
                          ? `${active.signaturePy}\n    # ${isEn ? 'Write your solution without AI...' : 'کد را بدون کمک هوش مصنوعی بنویس...'}`
                          : selectedLang === 'go' || selectedLang === 'rust'
                          ? `${activeSignature} {\n    // ${isEn ? 'Write your solution without AI...' : 'کد را بدون کمک هوش مصنوعی بنویس...'}\n}`
                          : `// ${activeSignature} {\n//   ${isEn ? 'Write your solution without AI...' : 'کد را بدون کمک هوش مصنوعی بنویس...'}\n// }`
                      }
                    />

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[12px] bg-surface-container border border-outline hover:border-outline-variant text-on-surface-variant hover:text-on-surface font-body text-xs font-semibold transition-colors duration-150 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {active.mode === 'debug'
                              ? (locale === 'en' ? 'Restore buggy code' : 'بازگردانی کد باگ‌دار')
                              : (locale === 'en' ? 'Clear editor' : 'پاک کردن ویرایشگر')}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowCustomSandbox((v) => !v);
                            if (!customInput) setCustomInput(active.sampleInputJson);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-[12px] border text-xs font-semibold transition-colors cursor-pointer ${
                            showCustomSandbox
                              ? 'bg-tertiary-container/50 border-violet-neon text-violet-neon'
                              : 'bg-surface-container border-outline text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{locale === 'en' ? 'Custom Input Sandbox' : 'آزمایش با ورودی دلخواه'}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleRun}
                        className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-[12px] bg-primary text-on-primary hover:brightness-110 font-code text-xs font-medium transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                      >
                        <span dir="ltr">Run &amp; Test ({activeLangMeta.label})</span>
                        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Custom Input Sandbox Drawer */}
                    {showCustomSandbox && (
                      <div className="rounded-[16px] bg-surface-container-low border border-violet-neon/40 p-4 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold text-violet-neon flex items-center gap-1.5">
                            <FlaskConical className="w-4 h-4" aria-hidden="true" />
                            <span>{isEn ? 'Custom Input Test Sandbox (JSON)' : 'سندباکس تست با ورودی دلخواه (JSON)'}</span>
                          </span>
                          <span className="font-body text-[11px] text-on-surface-variant">
                            {active.multiArg
                              ? (isEn
                                  ? 'Multi-argument function: pass an array of arguments as JSON.'
                                  : 'این تابع چند آرگومان می‌گیرد؛ ورودی را به شکل آرایه آرگومان‌ها بده.')
                              : (isEn
                                  ? 'Enter a single valid JSON argument for this function.'
                                  : 'مقدار تک‌آرگومانی تابع را با فرمت JSON وارد کن.')}
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2" dir="ltr">
                          <input
                            type="text"
                            value={customInput}
                            onChange={(e) => setCustomInput(e.target.value)}
                            placeholder={active.sampleInputJson}
                            aria-label={t.customInputPlaceholderAria}
                            className="flex-1 rounded-[10px] bg-surface border border-outline px-3 py-2 font-code text-xs text-on-surface focus:outline-none focus:border-violet-neon"
                          />
                          <button
                            type="button"
                            onClick={handleRunCustom}
                            className="px-4 py-2 rounded-[10px] bg-tertiary text-on-tertiary font-code text-xs font-semibold hover:brightness-110 cursor-pointer shrink-0"
                          >
                            Execute Custom
                          </button>
                        </div>

                        {customResult && (
                          <div
                            className={`rounded-[10px] border px-3 py-2 flex flex-col gap-1 ${
                              customResult.ok
                                ? 'bg-primary-container/20 border-primary/40'
                                : 'bg-error/10 border-error/40'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-body text-[11px] text-on-surface-variant">
                                {isEn ? 'Return value:' : 'خروجی تابع:'}
                              </span>
                              <code
                                dir="ltr"
                                className={`font-code text-xs font-bold break-all ${
                                  customResult.ok ? 'text-primary' : 'text-error'
                                }`}
                              >
                                {customResult.outputSummary}
                              </code>
                            </div>
                            {customResult.friendlyTip && (
                              <p className="font-body text-[11px] text-on-surface leading-relaxed">
                                {customResult.friendlyTip}
                              </p>
                            )}
                            {customResult.logs.length > 0 && (
                              <div dir="ltr" className="font-code text-[11px] text-secondary pt-1">
                                logs: {customResult.logs.join(' | ')}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Test Cases & Live Output Footer */}
                  <div className={`${mobilePane === 'code' ? 'flex' : 'hidden lg:flex'} p-3.5 sm:p-5 bg-surface-container/70 border-t border-outline flex-col gap-3`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-body text-sm font-semibold text-on-surface">
                        {locale === 'en' ? 'Automated Tests' : 'تست‌های خودکار'}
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
                        {passedCount} / {totalTests} Passed
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {active.testPreviews.map((preview, i) => {
                        const tc = evaluation?.tests[i];
                        const status = tc ? tc.passed : null;
                        return (
                          <div
                            key={`${active.id}-tc-${i}`}
                            className={`px-3 py-2.5 rounded-[12px] bg-surface border flex flex-col gap-1.5 ${
                              status === true
                                ? 'border-primary/45'
                                : status === false
                                ? 'border-error/45'
                                : 'border-outline'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-body text-xs font-medium text-on-surface truncate">
                                {isEn && PERSIAN_TEXT_RE.test(preview.label)
                                  ? `Test Case ${i + 1}`
                                  : preview.label}
                              </span>
                              <span
                                dir="ltr"
                                className={`inline-flex items-center gap-1 font-code text-xs font-medium shrink-0 ${
                                  status === true
                                    ? 'text-primary'
                                    : status === false
                                    ? 'text-error'
                                    : 'text-on-surface-variant'
                                }`}
                              >
                                {status === true && (
                                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                {status === false && (
                                  <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                <span>{status === null ? 'IDLE' : status ? 'PASS' : 'FAIL'}</span>
                              </span>
                            </div>
                            <div className="flex flex-col gap-0.5 font-code text-[11px] text-on-surface-variant" dir="ltr">
                              <span className="truncate" title={preview.inputSummary}>
                                in: {preview.inputSummary}
                              </span>
                              <span className="truncate text-primary/90" title={preview.expectedSummary}>
                                exp: {preview.expectedSummary}
                              </span>
                            </div>
                            {tc && (
                              <span
                                dir="ltr"
                                className={`font-code text-[11px] truncate pt-0.5 border-t border-outline/60 ${
                                  tc.passed ? 'text-primary' : 'text-error'
                                }`}
                                title={tc.detail}
                              >
                                {tc.detail}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Friendly Persian Diagnostic on Syntax/Runtime Error */}
                    {evaluation?.friendlyTip && (
                      <div className="rounded-[12px] bg-error/10 border border-error/35 px-3.5 py-2.5 flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-error shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="font-body text-xs leading-relaxed text-on-surface">
                          {evaluation.friendlyTip}
                        </p>
                      </div>
                    )}

                    {/* Captured console.log / print() Logs */}
                    {evaluation && evaluation.logs.length > 0 && (
                      <div
                        dir="ltr"
                        className="rounded-md bg-surface border border-secondary/35 px-3.5 py-2.5 flex flex-col gap-1"
                      >
                        <span className="font-code text-[11px] font-semibold text-secondary">
                          DEBUG LOGS (print / console.log):
                        </span>
                        <div className="font-code text-xs text-on-surface max-h-28 overflow-y-auto flex flex-col gap-0.5">
                          {evaluation.logs.map((line, idx) => (
                            <div key={idx} className="break-all">
                              <span className="text-on-surface-variant mr-2">&gt;</span>
                              {line}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="rounded-md bg-surface border border-outline px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span
                        dir={evaluation ? 'ltr' : (isRtl ? 'rtl' : 'ltr')}
                        className={`font-code text-xs break-all ${
                          evaluation
                            ? evaluation.allPassed
                              ? 'text-primary'
                              : 'text-error'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {evaluation
                          ? evaluation.stdout
                          : (locale === 'en'
                              ? 'Editor ready — write your function and run with Ctrl+Enter...'
                              : 'ویرایشگر آماده است — تابع را در زبان دلخواهت بنویس و با Ctrl+Enter اجرا کن...')}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {(evaluation?.allPassed || isActiveSolved) && nextUnsolvedOrNext && (
                          <button
                            type="button"
                            onClick={handleNextChallenge}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-[8px] bg-primary text-on-primary font-body text-[11px] font-semibold hover:brightness-110 cursor-pointer"
                          >
                            <span>{isEn ? `Next: ${getChallengeTitle(nextUnsolvedOrNext)}` : `چالش بعدی: ${nextUnsolvedOrNext.title}`}</span>
                            <FwdArrow className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <span className="font-code text-xs text-on-surface-variant" dir="ltr">
                          STDOUT
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </div>
          </>
        )}
      </main>

      {/* Basics Guide Modal (Non-Spoiler Reference!) */}
      {showBasicsGuide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-surface/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowBasicsGuide(false);
          }}
        >
          <div className="relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-[22px] sm:rounded-[28px] bg-surface-container border border-outline shadow-2xl p-4 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-outline">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-[14px] bg-primary-container border border-primary/40 flex items-center justify-center text-primary shrink-0">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface">
                    {locale === 'en'
                      ? 'Pure Code Club Problem-Solving Rules'
                      : 'اصول حل مسئله در باشگاه کد خالص'}
                  </h2>
                  <p className="font-body text-xs text-on-surface-variant">
                    {locale === 'en'
                      ? 'How to think and ship clean code independently without AI'
                      : 'روش استاندارد فکر کردن و نوشتن کد بدون وابستگی به هوش مصنوعی'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBasicsGuide(false)}
                aria-label={locale === 'en' ? 'Close guide' : 'بستن راهنما'}
                className="w-10 h-10 shrink-0 rounded-full bg-surface border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 text-on-surface font-body text-sm leading-relaxed">
              <div className="p-4 rounded-[16px] bg-surface-container-low border border-outline flex flex-col gap-1.5">
                <h3 className="font-display text-base font-semibold text-primary">
                  {locale === 'en'
                    ? '1. Read inputs, outputs & edge cases first'
                    : '۱. اول ورودی، خروجی و حالات مرزی را بخوان'}
                </h3>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  {locale === 'en'
                    ? 'Before typing a single line, inspect the test cards below: what are the input types, and what should happen for empty lists, zeros, or negatives?'
                    : 'پیش از تایپ کردن حتی یک خط کد، به کارت‌های تست پایین صفحه نگاه کن: نوع ورودی چیست؟ اگر لیست خالی باشد یا عدد صفر/منفی بیاید چه باید برگردد؟'}
                </p>
              </div>

              <div className="p-4 rounded-[16px] bg-surface-container-low border border-outline flex flex-col gap-1.5">
                <h3 className="font-display text-base font-semibold text-primary">
                  {locale === 'en'
                    ? '2. Sketch pseudocode before implementing'
                    : '۲. با کاغذ یا شبه‌کد الگوریتم را بساز'}
                </h3>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  {locale === 'en'
                    ? 'Break the logic into plain steps (Input → Process → Guard → Output). Use progressive hints only when stuck.'
                    : 'مراحل حل را به فارسی ساده بشکن (ورودی ← پردازش ← شرط خروج ← خروجی). اگر گیر کردی فقط گام ۱ یا ۲ راهنما را باز کن تا منطق را خودت به کد تبدیل کنی.'}
                </p>
              </div>

              <div className="p-4 rounded-[16px] bg-surface-container-low border border-outline flex flex-col gap-1.5">
                <h3 className="font-display text-base font-semibold text-primary">
                  {locale === 'en'
                    ? '3. Return the result (print alone is not enough)'
                    : '۳. مقدار را با return برگردان (فقط print کافی نیست!)'}
                </h3>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  {locale === 'en' ? (
                    <>
                      Automated tests read the value returned by <code className="text-secondary font-code">return</code>. Use <code className="text-secondary font-code">print</code> / <code className="text-secondary font-code">console.log</code> only for debugging.
                    </>
                  ) : (
                    <>
                      تست‌های خودکار خروجی تابع را از دستور <code className="text-secondary font-code">return</code> می‌خوانند. از <code className="text-secondary font-code">print</code> / <code className="text-secondary font-code">console.log</code> فقط برای خطایابی استفاده کن.
                    </>
                  )}
                </p>
              </div>

              <div className="p-4 rounded-[16px] bg-surface-container-low border border-outline flex flex-col gap-2">
                <h3 className="font-display text-base font-semibold text-primary">
                  {locale === 'en'
                    ? '4. Standard function structure (example: count evens)'
                    : '۴. نمونه ساختار یک تابع استاندارد (مثال: شمارش اعداد زوج)'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1" dir="ltr">
                  <div className="p-3 rounded-lg bg-surface border border-outline">
                    <span className="text-xs text-violet-neon font-semibold">Python:</span>
                    <pre className="font-code text-xs text-on-surface mt-1 overflow-x-auto">
{`def count_evens(nums):
    count = 0
    for n in nums:
        if n % 2 == 0:
            count += 1
    return count`}
                    </pre>
                  </div>
                  <div className="p-3 rounded-lg bg-surface border border-outline">
                    <span className="text-xs text-secondary font-semibold">JavaScript / TS:</span>
                    <pre className="font-code text-xs text-on-surface mt-1 overflow-x-auto">
{`function countEvens(nums) {
  let count = 0;
  for (const n of nums) {
    if (n % 2 === 0) count += 1;
  }
  return count;
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-outline flex justify-end">
              <button
                type="button"
                onClick={() => setShowBasicsGuide(false)}
                className="px-6 py-2.5 rounded-[12px] bg-primary text-on-primary font-body text-sm font-semibold hover:brightness-110 cursor-pointer"
              >
                {locale === 'en' ? 'Got it, start coding' : 'متوجه شدم، شروع کدنویسی'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
