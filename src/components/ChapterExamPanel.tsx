import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  HelpCircle,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  Terminal,
  Trophy,
  Unlock,
  XCircle,
} from 'lucide-react';
import type { LanguageMeta } from '../data/beginnerLessons';
import type { ChapterExam } from '../data/chapterExams';
import { CHAPTER_EXAMS_EN } from '../data/chapterExamsEn';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  translateErrorForLocale,
  type BeginnerEvaluation,
  type BeginnerLanguage,
} from '../utils/beginnerEvaluator';
import type { ChapterDefinition } from '../utils/progression';
import { CHAPTERS_EN } from '../utils/progressionEn';
import { CodeEditor } from './CodeEditor';

const PERSIAN_RE = /[آ-ی]/;

interface ChapterExamPanelProps {
  chapter: ChapterDefinition;
  exam: ChapterExam;
  language: BeginnerLanguage;
  langMeta: LanguageMeta;
  draftCode: string;
  isPassed: boolean;
  hasNextChapter: boolean;
  isLastBeginnerChapter: boolean;
  onChangeCode: (val: string) => void;
  onResetCode: () => void;
  onPassExam: (chapterId: string, xp: number) => void;
  onGoNextChapter: () => void;
  onGoAdvancedTier: () => void;
  onFinishCourse: () => void;
  onBackToLessons: () => void;
}

export function ChapterExamPanel({
  chapter,
  exam,
  language,
  langMeta,
  draftCode,
  isPassed,
  hasNextChapter,
  isLastBeginnerChapter,
  onChangeCode,
  onResetCode,
  onPassExam,
  onGoNextChapter,
  onGoAdvancedTier,
  onFinishCourse,
  onBackToLessons,
}: ChapterExamPanelProps) {
  const { locale, isRtl } = useLocale();
  const isEn = locale === 'en';
  const t = TRANSLATIONS[locale].exam;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const FwdArrow = isRtl ? ArrowLeft : ArrowRight;
  const examEn = isEn ? CHAPTER_EXAMS_EN[chapter.id] : undefined;
  const chapterShort = isEn ? CHAPTERS_EN[chapter.id]?.shortTitle ?? chapter.shortTitle : chapter.shortTitle;
  const task = exam.byLanguage[language];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedAnswers, setCheckedAnswers] = useState<Record<string, number> | null>(null);
  const [codeEval, setCodeEval] = useState<BeginnerEvaluation | null>(null);
  const [examAttemptMsg, setExamAttemptMsg] = useState<{
    text: string;
    passed: boolean;
  } | null>(null);
  const [mobileExamTab, setMobileExamTab] = useState<'theory' | 'coding'>('theory');
  const mobileExamTabRef = useRef<HTMLDivElement>(null);

  const localizeEval = (raw: BeginnerEvaluation): BeginnerEvaluation => {
    if (!isEn) return raw;
    const hasBadJsBool = language !== 'python' && /\b(True|False)\b/.test(draftCode);
    const hasBadPyBool = language === 'python' && /\b(true|false)\b/.test(draftCode);
    let friendlyTip = raw.friendlyTip;
    if (!raw.allPassed) {
      if (hasBadJsBool) {
        friendlyTip = `In ${langMeta.label}, booleans must be lowercase (true / false), not True / False.`;
      } else if (hasBadPyBool) {
        friendlyTip = 'In Python, booleans must be capitalized (True / False), not true / false.';
      } else if (friendlyTip && PERSIAN_RE.test(friendlyTip)) {
        const cleaned = friendlyTip
          .replace(/^خطا در کد:\s*/i, '')
          .replace(/^خطای نحوی[^:]*:\s*/i, '');
        const translated = translateErrorForLocale(cleaned, language, 'en');
        friendlyTip = PERSIAN_RE.test(translated)
          ? `Check your ${langMeta.label} syntax, edge cases, and return value, then submit again.`
          : translated;
      }
    } else {
      friendlyTip = undefined;
    }
    const tests = raw.tests.map((tc, idx) => ({
      ...tc,
      label: PERSIAN_RE.test(tc.label) ? `Test ${idx + 1}` : tc.label,
      detail: PERSIAN_RE.test(tc.detail)
        ? tc.passed
          ? 'Passed.'
          : 'Not satisfied yet — review the task requirements and try again.'
        : tc.detail,
    }));
    const stdout = PERSIAN_RE.test(raw.stdout)
      ? raw.allPassed
        ? 'All coding tests passed!'
        : 'Not all coding tests passed yet — inspect the details above.'
      : raw.stdout;
    return { ...raw, tests, stdout, friendlyTip };
  };

  const handleSubmitExam = () => {
    const snapshot = { ...answers };
    setCheckedAnswers(snapshot);

    const evalResult = localizeEval(task.evaluate(draftCode));
    setCodeEval(evalResult);

    const correctQCount = exam.questions.filter(
      (q) => snapshot[q.id] === q.correctIndex,
    ).length;
    const allQPassed = correctQCount === exam.questions.length;

    if (allQPassed && evalResult.allPassed) {
      setExamAttemptMsg({
        text: t.allPassedMsg(exam.questions.length),
        passed: true,
      });
      onPassExam(chapter.id, exam.xp);
    } else if (!allQPassed && !evalResult.allPassed) {
      setExamAttemptMsg({
        text: t.nonePassedMsg(correctQCount, exam.questions.length),
        passed: false,
      });
    } else if (!allQPassed) {
      setExamAttemptMsg({
        text: t.codeOnlyMsg(correctQCount, exam.questions.length),
        passed: false,
      });
    } else {
      setExamAttemptMsg({
        text: t.theoryOnlyMsg(exam.questions.length),
        passed: false,
      });
    }
  };

  const checkedTheoryCorrect = checkedAnswers
    ? exam.questions.filter((q) => checkedAnswers[q.id] === q.correctIndex).length
    : 0;
  const codePassedCount = codeEval ? codeEval.tests.filter((t) => t.passed).length : 0;
  const codeTotalTests = codeEval ? codeEval.tests.length : 2;

  return (
    <section
      aria-label={examEn?.title ?? exam.title}
      className="flex flex-col gap-6"
    >
      {/* Exam Intro Header Card */}
      <div className="rounded-[24px] bg-surface-container-low/90 border border-violet-neon/45 p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 card-glow-violet">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackToLessons}
              className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant hover:text-violet-neon cursor-pointer"
            >
              <BackArrow className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.backToLessons}</span>
            </button>
            <span className="text-outline-variant" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-container/80 border border-violet-neon/45 text-violet-neon font-label text-xs font-medium">
              <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.badge}</span>
            </span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface">
            {examEn?.title ?? exam.title}
          </h2>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">
            {examEn?.subtitle ?? exam.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-3.5 py-2 rounded-[14px] bg-surface border border-outline flex items-center gap-2">
            <Award className="w-4 h-4 text-secondary" aria-hidden="true" />
            <span className="font-code text-xs font-bold text-secondary tabular-nums" dir="ltr">
              +{exam.xp} XP
            </span>
          </div>
          <div
            className={`px-3.5 py-2 rounded-[14px] border flex items-center gap-2 text-xs font-semibold ${
              isPassed
                ? 'bg-primary-container/30 border-primary/45 text-primary'
                : 'bg-surface border-outline text-on-surface-variant'
            }`}
          >
            {isPassed ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>{t.passedBadge}</span>
              </>
            ) : (
              <>
                <ShieldAlert className="w-4 h-4 text-violet-neon" aria-hidden="true" />
                <span>{t.pendingBadge}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Victory Banner if Passed */}
      {isPassed && (
        <div className="rounded-[20px] bg-primary-container/30 border border-primary/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Trophy className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-base font-bold text-primary">
                {t.victoryTitle(chapterShort)}
              </h3>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant">
                {hasNextChapter
                  ? t.victoryNext
                  : isLastBeginnerChapter
                  ? t.victoryAdv
                  : t.victoryDone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {hasNextChapter ? (
              <button
                type="button"
                onClick={onGoNextChapter}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-primary text-on-primary text-xs font-semibold hover:brightness-110 cursor-pointer"
              >
                <Unlock className="w-4 h-4" aria-hidden="true" />
                <span>{t.enterNextCh}</span>
                <FwdArrow className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : isLastBeginnerChapter ? (
              <button
                type="button"
                onClick={onGoAdvancedTier}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-primary text-on-primary text-xs font-semibold hover:brightness-110 cursor-pointer"
              >
                <Unlock className="w-4 h-4" aria-hidden="true" />
                <span>{t.enterAdv}</span>
                <FwdArrow className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onFinishCourse}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-primary text-on-primary text-xs font-semibold hover:brightness-110 cursor-pointer"
              >
                <span>{t.enterRoadmap}</span>
                <FwdArrow className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Sticky Mobile Exam Switcher: Theory vs Coding Task */}
      <div
        role="tablist"
        aria-label={isEn ? 'Exam sections' : 'بخش‌های امتحان فصل'}
        className="lg:hidden sticky top-[58px] z-20 rounded-[14px] bg-surface-container/95 backdrop-blur-md border border-outline p-1 grid grid-cols-2 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileExamTab === 'theory'}
          onClick={() => setMobileExamTab('theory')}
          className={`min-h-[42px] px-2.5 py-1.5 rounded-[10px] text-xs font-display font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            mobileExamTab === 'theory'
              ? 'bg-tertiary-container border border-violet-neon/55 text-on-surface'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{isEn ? '1. Theory Quiz' : '۱. سؤالات تئوری'}</span>
          <span dir="ltr" className="font-code text-[10px] px-1.5 py-0.5 rounded-full bg-surface/80 text-primary shrink-0">
            {Object.keys(answers).length}/{exam.questions.length}
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileExamTab === 'coding'}
          onClick={() => setMobileExamTab('coding')}
          className={`min-h-[42px] px-2.5 py-1.5 rounded-[10px] text-xs font-display font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            mobileExamTab === 'coding'
              ? 'bg-primary-container border border-primary/55 text-on-primary-container'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{isEn ? '2. Coding Task' : '۲. کدنویسی امتحان'}</span>
        </button>
      </div>

      {/* Split Exam Area */}
      <div ref={mobileExamTabRef} className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start scroll-mt-[114px]">
        {/* Part 1: Conceptual & Debugging Questions */}
        <section className={`${mobileExamTab === 'theory' ? 'flex' : 'hidden lg:flex'} lg:col-span-5 min-w-0 rounded-[20px] sm:rounded-[24px] bg-surface-container-low/90 border border-outline p-3.5 sm:p-6 flex-col gap-4`}>
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-violet-neon shrink-0" aria-hidden="true" />
              <h3 className="font-display text-sm font-bold text-on-surface">
                {t.part1Title(exam.questions.length)}
              </h3>
            </div>
            <span className="font-code text-xs text-primary tabular-nums" dir="ltr">
              {checkedAnswers
                ? `${checkedTheoryCorrect}/${exam.questions.length} OK`
                : t.selectedCount(Object.keys(answers).length, exam.questions.length)}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {exam.questions.map((q, qIdx) => {
              const qEn = examEn?.questions[q.id];
              const qText = qEn?.question ?? q.question;
              const qOptions = qEn?.options ?? q.options;
              const qExplanation = qEn?.explanation ?? q.explanation;
              const qReviewTopic =
                isEn && PERSIAN_RE.test(q.reviewTopic)
                  ? chapterShort
                  : q.reviewTopic;
              const selectedOpt = answers[q.id];
              const checkedOpt = checkedAnswers ? checkedAnswers[q.id] : undefined;
              const hasChecked = checkedAnswers !== null;
              const isQuestionRight = hasChecked && checkedOpt === q.correctIndex;
              const isQuestionWrong = hasChecked && checkedOpt !== q.correctIndex;

              return (
                <div
                  key={q.id}
                  className={`rounded-[16px] border p-3.5 flex flex-col gap-2.5 transition-colors ${
                    isQuestionRight
                      ? 'bg-primary-container/15 border-primary/45'
                      : isQuestionWrong
                      ? 'bg-error/10 border-error/40'
                      : 'bg-surface border-outline'
                  }`}
                >
                  <p className="font-body text-xs font-semibold leading-relaxed text-on-surface">
                    {qIdx + 1}) {qText}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {qOptions.map((opt, optIdx) => {
                      const picked = selectedOpt === optIdx;
                      const showRightMark = isQuestionRight && checkedOpt === optIdx;
                      const showWrongMark = isQuestionWrong && checkedOpt === optIdx;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`w-full text-start px-3 py-2.5 min-h-[42px] rounded-[10px] border text-xs font-body transition-colors cursor-pointer ${
                            showRightMark
                              ? 'bg-primary-container/40 border-primary text-primary'
                              : showWrongMark
                              ? 'bg-error/15 border-error/55 text-error'
                              : picked
                              ? 'bg-tertiary-container/60 border-violet-neon text-on-surface'
                              : 'bg-surface-container-low border-outline text-on-surface-variant hover:border-violet-neon/45 hover:text-on-surface'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isQuestionRight && (
                    <p className="font-body text-[11px] leading-relaxed text-primary">
                      {t.correctExplain(qExplanation)}
                    </p>
                  )}
                  {isQuestionWrong && (
                    <p className="font-body text-[11px] leading-relaxed text-error">
                      {t.wrongExplain(qReviewTopic)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileExamTab('coding');
              window.requestAnimationFrame(() => {
                mobileExamTabRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }}
            className="lg:hidden w-full justify-center inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[12px] bg-primary text-on-primary font-display text-xs font-bold hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>{isEn ? 'Continue to Coding Task' : 'رفتن به بخش کدنویسی امتحان'}</span>
            <FwdArrow className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>

        {/* Part 2: Practical Coding Synthesis (No Answer Button!) */}
        <section className={`${mobileExamTab === 'coding' ? 'flex' : 'hidden lg:flex'} lg:col-span-7 min-w-0 rounded-[20px] sm:rounded-[24px] bg-surface-container-low/90 border border-outline p-3.5 sm:p-6 flex-col gap-4`}>
          <div className="flex flex-col gap-2.5 pb-4 border-b border-outline">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-body text-xs font-semibold text-primary flex items-center gap-1.5">
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.part2Title(locale === 'en' ? langMeta.label : langMeta.persianName)}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-code text-[11px] text-secondary">
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span>{t.noAnswerBadge}</span>
              </span>
            </div>

            <h3 className="font-display text-lg font-bold text-on-surface">
              {examEn?.taskTitle ?? task.taskTitle}
            </h3>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant">
              {examEn?.taskDesc ?? task.taskDesc}
            </p>

            {(!isEn || task.requirements.some((req) => !PERSIAN_RE.test(req))) && (
              <ul className="rounded-[14px] bg-surface border border-outline p-3 flex flex-col gap-1.5 list-disc list-inside">
                {(isEn ? task.requirements.filter((req) => !PERSIAN_RE.test(req)) : task.requirements).map((req, idx) => (
                  <li key={idx} className="font-body text-xs text-on-surface-variant leading-relaxed">
                    {req}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
              <span className="shrink-0">{t.exampleLabel}</span>
              <code
                dir="ltr"
                className="px-2 py-0.5 rounded bg-surface border border-outline font-code text-[11px] text-on-surface truncate"
              >
                {task.exampleHint}
              </code>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-on-surface-variant" dir="ltr">
              <span className="font-code">
                exam_{chapter.id}.{langMeta.extension}
              </span>
              <span className="font-code">Ctrl + Enter to submit</span>
            </div>

            <CodeEditor
              value={draftCode}
              onChange={onChangeCode}
              onRun={handleSubmitExam}
              placeholder={task.placeholder}
              ariaLabel={t.editorAria(chapterShort)}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[12px] bg-surface-container border border-outline text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resetBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleSubmitExam}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-[12px] bg-tertiary text-on-tertiary font-label text-xs font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <span>{t.submitBtn}</span>
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Exam Evaluation Feedback */}
          <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-body text-xs font-semibold text-on-surface">
                {t.resultTitle}
              </span>
              <span
                dir="ltr"
                className={`font-code text-xs font-medium tabular-nums ${
                  codeEval
                    ? codeEval.allPassed
                      ? 'text-primary'
                      : 'text-error'
                    : 'text-on-surface-variant'
                }`}
              >
                {codeEval ? `${codePassedCount} / ${codeTotalTests} Passed` : 'Ready'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(codeEval
                ? codeEval.tests
                : [
                    { label: t.test1, passed: null, detail: t.readyDetail },
                    { label: t.test2, passed: null, detail: t.readyDetail },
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

            {codeEval?.friendlyTip && (
              <div className="rounded-[10px] bg-error/10 border border-error/35 px-3.5 py-2.5 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-error shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-xs leading-relaxed text-on-surface">
                  {codeEval.friendlyTip}
                </p>
              </div>
            )}

            <div className="rounded-[10px] bg-surface-container-low border border-outline px-3 py-2.5 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-violet-neon shrink-0" aria-hidden="true" />
              <span
                className={`font-body text-xs ${
                  examAttemptMsg
                    ? examAttemptMsg.passed
                      ? 'text-primary font-semibold'
                      : 'text-on-surface'
                    : 'text-on-surface-variant'
                }`}
              >
                {examAttemptMsg
                  ? examAttemptMsg.text
                  : t.initialPrompt(exam.questions.length)}
              </span>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
