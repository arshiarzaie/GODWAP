import {
  stripTypeScriptTypes,
  translateErrorToPersian,
  type BeginnerLanguage,
} from '../utils/beginnerEvaluator';
import { compileGoFunction, compileRustFunction } from '../utils/goRustRunner';
import { compilePythonFunction } from '../utils/pythonRunner';

export type NoAiMode = 'challenge' | 'debug' | 'data' | 'project';

export interface NoAiModeMeta {
  id: NoAiMode;
  title: string;
  subtitle: string;
  targetAudience: string;
  shortTag: string;
  accentText: string;
  accentBorder: string;
  accentBg: string;
}

export const NO_AI_MODES: NoAiModeMeta[] = [
  {
    id: 'debug',
    title: 'شکار باگ و دیباگ',
    subtitle: 'کد خراب آماده تحویل می‌گیری — اشتباه منطقی یا مرزی را پیدا کن و اصلاحش کن.',
    targetAudience: 'مخاطب: تازه‌کارها و تثبیت تفکر دیباگ',
    shortTag: '8 Debug Labs',
    accentText: 'text-error',
    accentBorder: 'border-error/40 hover:border-error',
    accentBg: 'bg-error/15',
  },
  {
    id: 'challenge',
    title: 'الگوریتم و منطق',
    subtitle: '۱۰ چالش الگوریتمی کلاسیک و مصاحبه‌ای — ویرایشگر خالی است، فقط صورت مسئله و تست داری.',
    targetAudience: 'مخاطب: آماده مصاحبه فنی و حل مسئله',
    shortTag: '10 Algorithms',
    accentText: 'text-primary',
    accentBorder: 'border-primary/40 hover:border-primary',
    accentBg: 'bg-primary-container/40',
  },
  {
    id: 'data',
    title: 'داده و اتوماسیون',
    subtitle: '۸ سناریوی تحلیل داده، پارسینگ CSV و لاگ، نرمال‌سازی ورودی و گزارش‌گیری آمار.',
    targetAudience: 'مخاطب: علاقه‌مندان دیتا، بک‌اند و اسکریپت‌نویسی',
    shortTag: '8 Data Tasks',
    accentText: 'text-violet-neon',
    accentBorder: 'border-violet-neon/40 hover:border-violet-neon',
    accentBg: 'bg-tertiary-container/40',
  },
  {
    id: 'project',
    title: 'پروژه و معماری محصول',
    subtitle: '۱۰ ماژول واقعی نرم‌افزار: سبد خرید، جستجو، صفحه‌بندی، کش LRU، ریت‌لیمیتر و کنترل دسترسی.',
    targetAudience: 'مخاطب: توسعه‌دهندگان وب و محصول',
    shortTag: '10 Systems',
    accentText: 'text-secondary',
    accentBorder: 'border-secondary/40 hover:border-secondary',
    accentBg: 'bg-secondary-container/40',
  },
];

export interface ChallengeTestPreview {
  label: string;
  inputSummary: string;
  expectedSummary: string;
}

export interface ChallengeTestResult {
  label: string;
  passed: boolean;
  detail: string;
}

export interface ChallengeEvaluation {
  tests: ChallengeTestResult[];
  stdout: string;
  logs: string[];
  allPassed: boolean;
  friendlyTip?: string;
}

export interface CustomRunResult {
  ok: boolean;
  outputSummary: string;
  logs: string[];
  friendlyTip?: string;
}

export interface CodingChallenge {
  id: string;
  mode: NoAiMode;
  title: string;
  filename: string;
  difficultyLabel: string;
  xp: number;
  xpColorClass: string;
  pill: string;
  desc: string;
  signatureJs: string;
  signatureTs: string;
  signaturePy: string;
  fnNames: string[];
  multiArg?: boolean;
  sampleInputJson: string;
  testPreviews: ChallengeTestPreview[];
  example: string;
  hint: string;
  starterCode: string;
  evaluate: (code: string, lang?: BeginnerLanguage) => ChallengeEvaluation;
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (typeof a === 'number' && typeof b === 'number' && Number.isFinite(a) && Number.isFinite(b)) {
    return Math.abs(a - b) < 1e-9;
  }
  return JSON.stringify(a) === JSON.stringify(b);
}

function formatLogArg(v: unknown): string {
  if (typeof v === 'string') return v;
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

function formatCompactValue(v: unknown): string {
  if (v === undefined) return 'undefined';
  try {
    const s = JSON.stringify(v);
    return s.length > 64 ? `${s.slice(0, 61)}...` : s;
  } catch {
    return String(v);
  }
}

function extractJsReturn(
  code: string,
  fnNames: string[],
  logSink: (line: string) => void,
  lang: 'javascript' | 'typescript',
): { fn: ((...args: unknown[]) => unknown) | null; error?: string } {
  const cleaned = lang === 'typescript' ? stripTypeScriptTypes(code) : code;
  const lookupExpr = fnNames
    .map((n) => `(typeof ${n} === 'function' ? ${n} : null)`)
    .join(' || ');
  const safeConsole = {
    log: (...args: unknown[]) => logSink(args.map(formatLogArg).join(' ')),
    warn: (...args: unknown[]) => logSink(args.map(formatLogArg).join(' ')),
    error: (...args: unknown[]) => logSink(args.map(formatLogArg).join(' ')),
  };
  try {
    const factory = new Function('console', `${cleaned}\nreturn ${lookupExpr};`);
    const fn = factory(safeConsole);
    if (typeof fn !== 'function') {
      return { fn: null, error: `ReferenceError: تابع ${fnNames[0]} تعریف نشده است` };
    }
    return { fn: fn as (...args: unknown[]) => unknown };
  } catch (err) {
    return {
      fn: null,
      error: `SyntaxError: ${err instanceof Error ? err.message : 'Invalid syntax'}`,
    };
  }
}

function detectLanguage(code: string, explicitLang?: BeginnerLanguage): BeginnerLanguage {
  if (/^\s*def\s+[A-Za-z_]\w*\s*\(/m.test(code)) {
    return 'python';
  }
  if (/^\s*func\s+[A-Za-z_]\w*\s*\(/m.test(code)) {
    return 'go';
  }
  if (/^\s*(?:pub\s+)?fn\s+[A-Za-z_]\w*\s*\(/m.test(code)) {
    return 'rust';
  }
  if (explicitLang) {
    return explicitLang;
  }
  return 'typescript';
}

export function runAutoCases<TInput, TExpected>(
  code: string,
  fnNames: string[],
  cases: Array<{ label: string; input: TInput; expected: TExpected }>,
  xp: number,
  multiArg = false,
  explicitLang?: BeginnerLanguage,
): ChallengeEvaluation {
  const lang = detectLanguage(code, explicitLang);

  if (!code.trim()) {
    return {
      allPassed: false,
      logs: [],
      tests: cases.map((c) => ({ label: c.label, passed: false, detail: 'Empty' })),
      stdout: `ویرایشگر خالی است — تابع ${lang === 'python' || lang === 'rust' ? fnNames[1] ?? fnNames[0] : fnNames[0]} را بنویس و دوباره اجرا کن`,
    };
  }

  // Guard if user switched selector to Python but left JS syntax (or vice versa)
  if (explicitLang === 'python' && /^\s*function\s+/m.test(code) && !/^\s*def\s+/m.test(code)) {
    return {
      allPassed: false,
      logs: [],
      tests: cases.map((c) => ({ label: c.label, passed: false, detail: 'Wrong language' })),
      stdout: 'حالت زبان روی Python است اما کد JavaScript وارد شده است.',
      friendlyTip: `در حالت پایتون تابع را با «def ${fnNames[1] ?? fnNames[0]}(...):» بنویس یا زبان ویرایشگر را به JS/TS تغییر بده.`,
    };
  }

  const logs: string[] = [];
  const logSink = (line: string) => {
    if (logs.length < 30) logs.push(line);
  };

  const useJsFallback =
    (lang === 'go' || lang === 'rust') &&
    /^\s*(?:function\s+|const\s+|let\s+[A-Za-z_]\w*\s*=)/m.test(code) &&
    !/^\s*(?:func|pub\s+fn|fn)\s+/m.test(code);

  const compiled =
    lang === 'python'
      ? compilePythonFunction(code, fnNames, logSink)
      : lang === 'go' && !useJsFallback
      ? compileGoFunction(code, fnNames, logSink)
      : lang === 'rust' && !useJsFallback
      ? compileRustFunction(code, fnNames, logSink)
      : extractJsReturn(code, fnNames, logSink, lang === 'javascript' ? 'javascript' : 'typescript');

  if (!compiled.fn) {
    const errMsg = compiled.error ?? `Error: تابع ${fnNames[0]} پیدا نشد`;
    const targetName = lang === 'python' || lang === 'rust' ? fnNames[1] ?? fnNames[0] : fnNames[0];
    return {
      allPassed: false,
      logs,
      tests: cases.map((c) => ({ label: c.label, passed: false, detail: 'Error' })),
      stdout: errMsg,
      friendlyTip: errMsg.includes('تعریف نشده') || errMsg.includes('is not defined')
        ? `نام تابع باید دقیقاً «${targetName}» باشد. در صورت نیاز از دکمه «درج اسکلت تابع» در راهنما استفاده کن.`
        : translateErrorToPersian(errMsg, lang),
    };
  }

  const fn = compiled.fn;
  let firstActual: unknown = null;
  let runtimeErr: string | null = null;

  const cloneValue = <T,>(val: T): T =>
    typeof structuredClone === 'function' ? structuredClone(val) : (JSON.parse(JSON.stringify(val)) as T);

  const tests = cases.map((tc, idx) => {
    try {
      const safeInput = cloneValue(tc.input);
      const actual = multiArg && Array.isArray(safeInput) ? fn(...safeInput) : fn(safeInput);
      if (idx === 0) firstActual = actual;
      const passed = deepEqual(actual, tc.expected);
      return {
        label: tc.label,
        passed,
        detail: passed
          ? `OK (${formatCompactValue(actual)})`
          : `خروجی: ${formatCompactValue(actual)} · انتظار: ${formatCompactValue(tc.expected)}`,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'RuntimeError';
      if (idx === 0) runtimeErr = msg;
      return {
        label: tc.label,
        passed: false,
        detail: msg,
      };
    }
  });

  const allPassed = tests.every((t) => t.passed);
  const failedFirst = tests.find((t) => !t.passed);
  return {
    tests,
    logs,
    allPassed,
    stdout: allPassed
      ? `${formatCompactValue(cases[0].expected)}  (All ${cases.length} tests passed • +${xp} XP)`
      : runtimeErr
      ? `RuntimeError: ${runtimeErr}`
      : `${formatCompactValue(firstActual)}  (${failedFirst?.label}: ${failedFirst?.detail})`,
    friendlyTip: runtimeErr ? translateErrorToPersian(runtimeErr, lang) : undefined,
  };
}

export function runCustomChallengeInput(
  challenge: CodingChallenge,
  code: string,
  rawArgsJson: string,
  lang: BeginnerLanguage,
): CustomRunResult {
  if (!code.trim()) {
    return {
      ok: false,
      logs: [],
      outputSummary: 'ابتدا کد تابع را در ویرایشگر بنویس.',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawArgsJson);
  } catch {
    return {
      ok: false,
      logs: [],
      outputSummary: 'فرمت ورودی JSON نامعتبر است.',
      friendlyTip: challenge.multiArg
        ? 'برای چند آرگومان، آرایه‌ای از آرگومان‌ها بفرست؛ مثال: ' + challenge.sampleInputJson
        : 'ورودی را به شکل JSON معتبر وارد کن؛ مثال: ' + challenge.sampleInputJson,
    };
  }

  const logs: string[] = [];
  const logSink = (line: string) => {
    if (logs.length < 30) logs.push(line);
  };

  const effectiveLang = detectLanguage(code, lang);
  const useJsFallback =
    (effectiveLang === 'go' || effectiveLang === 'rust') &&
    /^\s*(?:function\s+|const\s+|let\s+[A-Za-z_]\w*\s*=)/m.test(code) &&
    !/^\s*(?:func|pub\s+fn|fn)\s+/m.test(code);
  const compiled =
    effectiveLang === 'python'
      ? compilePythonFunction(code, challenge.fnNames, logSink)
      : effectiveLang === 'go' && !useJsFallback
      ? compileGoFunction(code, challenge.fnNames, logSink)
      : effectiveLang === 'rust' && !useJsFallback
      ? compileRustFunction(code, challenge.fnNames, logSink)
      : extractJsReturn(
          code,
          challenge.fnNames,
          logSink,
          effectiveLang === 'typescript' ? 'typescript' : 'javascript',
        );

  if (!compiled.fn) {
    const errMsg = compiled.error ?? `تابع ${challenge.fnNames[0]} تعریف نشده است.`;
    return {
      ok: false,
      logs,
      outputSummary: errMsg,
      friendlyTip: translateErrorToPersian(errMsg, effectiveLang),
    };
  }

  try {
    const result =
      challenge.multiArg && Array.isArray(parsed)
        ? compiled.fn(...parsed)
        : compiled.fn(parsed);
    return {
      ok: true,
      logs,
      outputSummary: JSON.stringify(result),
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'RuntimeError';
    return {
      ok: false,
      logs,
      outputSummary: `RuntimeError: ${msg}`,
      friendlyTip: translateErrorToPersian(msg, effectiveLang),
    };
  }
}

interface RawChallengeSpec<TInput, TExpected> {
  id: string;
  mode: NoAiMode;
  title: string;
  filename: string;
  difficultyLabel: string;
  xp: number;
  xpColorClass: string;
  pill: string;
  desc: string;
  signatureJs: string;
  signatureTs: string;
  signaturePy: string;
  fnNames: string[];
  multiArg?: boolean;
  example: string;
  hint: string;
  cases: Array<{ label: string; input: TInput; expected: TExpected }>;
}

function buildChallenge<TInput, TExpected>(spec: RawChallengeSpec<TInput, TExpected>): CodingChallenge {
  const firstInput = spec.cases[0]?.input;
  const sampleInputJson = JSON.stringify(firstInput);
  return {
    id: spec.id,
    mode: spec.mode,
    title: spec.title,
    filename: spec.filename,
    difficultyLabel: spec.difficultyLabel,
    xp: spec.xp,
    xpColorClass: spec.xpColorClass,
    pill: spec.pill,
    desc: spec.desc,
    signatureJs: spec.signatureJs,
    signatureTs: spec.signatureTs,
    signaturePy: spec.signaturePy,
    fnNames: spec.fnNames,
    multiArg: spec.multiArg,
    sampleInputJson,
    testPreviews: spec.cases.map((tc) => ({
      label: tc.label,
      inputSummary:
        spec.multiArg && Array.isArray(tc.input)
          ? tc.input.map((arg) => formatCompactValue(arg)).join(', ')
          : formatCompactValue(tc.input),
      expectedSummary: formatCompactValue(tc.expected),
    })),
    example: spec.example,
    hint: spec.hint,
    starterCode: '',
    evaluate: (code, lang) =>
      runAutoCases(code, spec.fnNames, spec.cases, spec.xp, Boolean(spec.multiArg), lang),
  };
}

export const NO_AI_CHALLENGES: CodingChallenge[] = [
  // ================= CHALLENGE MODE (10 ALGORITHMIC QUESTIONS) =================
  buildChallenge({
    id: 'ch-sum-positives',
    mode: 'challenge',
    title: 'جمع اعداد مثبت',
    filename: 'sum_positives',
    difficultyLabel: 'Challenge • Easy',
    xp: 20,
    xpColorClass: 'text-primary',
    pill: 'CH 01 • +20 XP',
    desc: 'آرایه‌ای از اعداد صحیح می‌گیری؛ فقط اعداد بزرگ‌تر از صفر را با هم جمع بزن و نتیجه را برگردان.',
    signatureJs: 'function sumPositives(nums)',
    signatureTs: 'function sumPositives(nums: number[]): number',
    signaturePy: 'def sum_positives(nums):',
    fnNames: ['sumPositives', 'sum_positives'],
    example: '[-3, 4, 0, 7, -1] → 11',
    hint: 'یک متغیر مجموع با مقدار ۰ بساز؛ روی لیست حلقه بزن و هر عددی که > 0 بود به مجموع اضافه کن.',
    cases: [
      { label: 'ورودی ترکیبی', input: [-3, 4, 0, 7, -1], expected: 11 },
      { label: 'همه منفی و صفر', input: [-5, -2, 0], expected: 0 },
      { label: 'لیست خالی', input: [], expected: 0 },
    ],
  }),
  buildChallenge({
    id: 'ch-second-largest',
    mode: 'challenge',
    title: 'دومین عدد بزرگ',
    filename: 'second_largest',
    difficultyLabel: 'Challenge • Easy',
    xp: 25,
    xpColorClass: 'text-primary',
    pill: 'CH 02 • +25 XP',
    desc: 'از لیست اعداد، دومین عدد بزرگِ یکتا را برگردان. اگر کمتر از ۲ عدد یکتا وجود داشت، null (یا None در پایتون) برگردان.',
    signatureJs: 'function secondLargest(nums)',
    signatureTs: 'function secondLargest(nums: number[]): number | null',
    signaturePy: 'def second_largest(nums):',
    fnNames: ['secondLargest', 'second_largest'],
    example: '[10, 5, 20, 20, 8] → 10',
    hint: 'ابتدا تکراری‌ها را با Set حذف کن، سپس به صورت نزولی مرتب کن و اگر طول کمتر از ۲ بود null/None برگردان؛ وگرنه عنصر دوم را برگردان.',
    cases: [
      { label: 'تکراری ماکزیمم', input: [10, 5, 20, 20, 8], expected: 10 },
      { label: 'یک مقدار یکتا', input: [7, 7, 7], expected: null },
      { label: 'اعداد منفی', input: [-1, -5, -2], expected: -2 },
    ],
  }),
  buildChallenge({
    id: 'ch-reverse-words',
    mode: 'challenge',
    title: 'معکوس کلمات جمله',
    filename: 'reverse_words',
    difficultyLabel: 'Challenge • Easy',
    xp: 30,
    xpColorClass: 'text-primary',
    pill: 'CH 03 • +30 XP',
    desc: 'جمله‌ای دریافت کن، فاصله‌های اضافه ابتدا و انتها و بین کلمات را نرمال کن و ترتیب کلمات را برعکس کن.',
    signatureJs: 'function reverseWords(sentence)',
    signatureTs: 'function reverseWords(sentence: string): string',
    signaturePy: 'def reverse_words(sentence):',
    fnNames: ['reverseWords', 'reverse_words'],
    example: '"code vibe cafe" → "cafe vibe code"',
    hint: 'رشته را trim/strip کن، اگر خالی بود "" برگردان، کلمات را با فاصله جدا کن، معکوس کن و دوباره با یک فاصله به هم بچسبان.',
    cases: [
      { label: 'جمله عادی', input: 'code vibe cafe', expected: 'cafe vibe code' },
      { label: 'فاصله اضافه', input: '  hello world  ', expected: 'world hello' },
      { label: 'تک کلمه', input: 'TypeScript', expected: 'TypeScript' },
    ],
  }),
  buildChallenge({
    id: 'ch-codevibe-seq',
    mode: 'challenge',
    title: 'دنباله ۳ و ۵',
    filename: 'code_vibe_seq',
    difficultyLabel: 'Challenge • Easy',
    xp: 35,
    xpColorClass: 'text-primary',
    pill: 'CH 04 • +35 XP',
    desc: 'عددی مثل n بگیر و آرایه‌ای از 1 تا n بساز: مضارب ۳ به "Code"، مضارب ۵ به "Vibe"، مضارب هر دو به "CodeVibe" و بقیه به خود عدد تبدیل شوند.',
    signatureJs: 'function codeVibeSeq(n)',
    signatureTs: 'function codeVibeSeq(n: number): Array<number | string>',
    signaturePy: 'def code_vibe_seq(n):',
    fnNames: ['codeVibeSeq', 'code_vibe_seq'],
    example: '5 → [1, 2, "Code", 4, "Vibe"]',
    hint: 'اول شرط بخش‌پذیری همزمان بر ۱۵ (یا ۳ و ۵) را چک کن، بعد ۳، بعد ۵ و در غیر این صورت خود عدد را اضافه کن.',
    cases: [
      { label: 'تا ۵', input: 5, expected: [1, 2, 'Code', 4, 'Vibe'] },
      {
        label: 'شامل ۱۵',
        input: 15,
        expected: [1, 2, 'Code', 4, 'Vibe', 'Code', 7, 8, 'Code', 'Vibe', 11, 'Code', 13, 14, 'CodeVibe'],
      },
      { label: 'صفر', input: 0, expected: [] },
    ],
  }),
  buildChallenge({
    id: 'ch-missing-number',
    mode: 'challenge',
    title: 'یافتن عدد گم‌شده',
    filename: 'find_missing',
    difficultyLabel: 'Challenge • Medium',
    xp: 45,
    xpColorClass: 'text-secondary',
    pill: 'CH 05 • +45 XP',
    desc: 'آرایه‌ای به طول n داری که شامل اعداد یکتای بازه 0 تا n است ولی یک عدد کم دارد. عدد گم‌شده را پیدا کن.',
    signatureJs: 'function findMissing(nums)',
    signatureTs: 'function findMissing(nums: number[]): number',
    signaturePy: 'def find_missing(nums):',
    fnNames: ['findMissing', 'find_missing'],
    example: '[3, 0, 1] → 2',
    hint: 'مجموع مورد انتظار اعداد 0 تا n برابر n * (n + 1) / 2 است؛ کافیست مجموع واقعی آرایه را از آن کم کنی.',
    cases: [
      { label: 'لیست کوتاه', input: [3, 0, 1], expected: 2 },
      { label: 'گم‌شده انتها', input: [0, 1], expected: 2 },
      { label: 'لیست بزرگ‌تر', input: [9, 6, 4, 2, 3, 5, 7, 0, 1], expected: 8 },
    ],
  }),
  buildChallenge({
    id: 'ch-anagram',
    mode: 'challenge',
    title: 'تشخیص هم‌حروف (Anagram)',
    filename: 'is_anagram',
    difficultyLabel: 'Challenge • Medium',
    xp: 50,
    xpColorClass: 'text-secondary',
    pill: 'CH 06 • +50 XP',
    desc: 'بررسی کن آیا دو رشته (با حذف فاصله و نادیده‌گرفتن حروف بزرگ/کوچک) دقیقاً حروف یکسانی با تعداد برابر دارند یا نه.',
    signatureJs: 'function isAnagram(a, b)',
    signatureTs: 'function isAnagram(a: string, b: string): boolean',
    signaturePy: 'def is_anagram(a, b):',
    fnNames: ['isAnagram', 'is_anagram'],
    multiArg: true,
    example: '("Listen", "Silent") → true',
    hint: 'هر دو رشته را کوچک کن، فاصله‌ها را بردار، کاراکترهایشان را مرتب کن و نتیجه نهایی را با هم مقایسه کن.',
    cases: [
      { label: 'هم‌حروف معتبر', input: ['Listen', 'Silent'], expected: true },
      { label: 'هم‌حروف با فاصله', input: ['dormitory', 'dirty room'], expected: true },
      { label: 'نامعتبر', input: ['hello', 'world'], expected: false },
    ],
  }),
  buildChallenge({
    id: 'ch-compress-text',
    mode: 'challenge',
    title: 'فشرده‌سازی رشته (RLE)',
    filename: 'compress_text',
    difficultyLabel: 'Challenge • Medium',
    xp: 55,
    xpColorClass: 'text-secondary',
    pill: 'CH 07 • +55 XP',
    desc: 'کاراکترهای تکراری پشت‌سرهم را به صورت حرف به همراه تعداد تکرار فشرده کن (برای رشته خالی "" برگردان).',
    signatureJs: 'function compressText(text)',
    signatureTs: 'function compressText(text: string): string',
    signaturePy: 'def compress_text(text):',
    fnNames: ['compressText', 'compress_text'],
    example: '"aaabbc" → "a3b2c1"',
    hint: 'روی کاراکترها حرکت کن و تعداد تکرار متوالی را بشمار؛ هر وقت حرف تغییر کرد یا به انتها رسیدی، حرف + شمارنده را به نتیجه اضافه کن.',
    cases: [
      { label: 'رشته استاندارد', input: 'aaabbc', expected: 'a3b2c1' },
      { label: 'تکرار غیرمتوالی', input: 'aabaa', expected: 'a2b1a2' },
      { label: 'رشته خالی', input: '', expected: '' },
    ],
  }),
  buildChallenge({
    id: 'ch-two-sum',
    mode: 'challenge',
    title: 'جفت هدف (Two Sum)',
    filename: 'two_sum',
    difficultyLabel: 'Challenge • Medium',
    xp: 65,
    xpColorClass: 'text-secondary',
    pill: 'CH 08 • +65 XP',
    desc: 'ایندکس دو عنصر متفاوت از آرایه را (به ترتیب صعودی) برگردان که مجموعشان برابر target شود.',
    signatureJs: 'function twoSum(nums, target)',
    signatureTs: 'function twoSum(nums: number[], target: number): number[]',
    signaturePy: 'def two_sum(nums, target):',
    fnNames: ['twoSum', 'two_sum'],
    multiArg: true,
    example: '([2, 7, 11, 15], 9) → [0, 1]',
    hint: 'یک دیکشنری یا Map برای نگهداری عددهای دیده‌شده و ایندکسشان بساز؛ برای هر عدد، مکمل (target - num) را جستجو کن.',
    cases: [
      { label: 'ابتدای آرایه', input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { label: 'وسط آرایه', input: [[3, 2, 4], 6], expected: [1, 2] },
      { label: 'اعداد برابر', input: [[3, 3], 6], expected: [0, 1] },
    ],
  }),
  buildChallenge({
    id: 'ch-valid-brackets',
    mode: 'challenge',
    title: 'توازن پرانتزها',
    filename: 'valid_brackets',
    difficultyLabel: 'Challenge • Hard',
    xp: 75,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'CH 09 • +75 XP',
    desc: 'بررسی کن رشته‌ای شامل (), {} و [] از نظر ترتیب باز و بسته شدن کاملاً معتبر است یا نه.',
    signatureJs: 'function isValidBrackets(s)',
    signatureTs: 'function isValidBrackets(s: string): boolean',
    signaturePy: 'def is_valid_brackets(s):',
    fnNames: ['isValidBrackets', 'is_valid_brackets'],
    example: '"({[]})" → true',
    hint: 'از یک پشته (Stack) استفاده کن: پرانتز باز را push کن، هنگام دیدن پرانتز بسته چک کن بالای پشته دقیقاً جفت خودش باشد.',
    cases: [
      { label: 'تودرتوی معتبر', input: '({[]})', expected: true },
      { label: 'ترتیب غلط', input: '([)]', expected: false },
      { label: 'تک‌پرانتز باز', input: '(((', expected: false },
    ],
  }),
  buildChallenge({
    id: 'ch-binary-search',
    mode: 'challenge',
    title: 'جستجوی دودویی',
    filename: 'binary_search',
    difficultyLabel: 'Challenge • Hard',
    xp: 85,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'CH 10 • +85 XP',
    desc: 'در آرایه مرتب صعودی nums، ایندکس مقدار target را پیدا کن؛ اگر وجود نداشت -1 برگردان.',
    signatureJs: 'function binarySearch(nums, target)',
    signatureTs: 'function binarySearch(nums: number[], target: number): number',
    signaturePy: 'def binary_search(nums, target):',
    fnNames: ['binarySearch', 'binary_search'],
    multiArg: true,
    example: '([1, 4, 7, 9, 12], 9) → 3',
    hint: 'دو اشاره‌گر left=0 و right=len-1 بگذار؛ هر بار mid را حساب کن و بر اساس بزرگ‌تر یا کوچک‌تر بودن، نصف بازه را حذف کن.',
    cases: [
      { label: 'موجود در آرایه', input: [[1, 4, 7, 9, 12], 9], expected: 3 },
      { label: 'ناموجود', input: [[1, 4, 7, 9, 12], 5], expected: -1 },
      { label: 'آرایه خالی', input: [[], 3], expected: -1 },
    ],
  }),

  // ================= PROJECT-BASED MODE (8 REAL MODULES) =================
  buildChallenge({
    id: 'pj-password-strength',
    mode: 'project',
    title: 'پروژه ۱: اعتبارسنج رمز عبور',
    filename: 'auth_validator',
    difficultyLabel: 'Project • Easy',
    xp: 35,
    xpColorClass: 'text-primary',
    pill: 'PROJ 01 • +35 XP',
    desc: 'برای ماژول ثبت‌نام، تابعی بنویس که فقط زمانی true برگرداند که رمز حداقل ۸ کاراکتر، حداقل ۱ عدد و حداقل ۱ حرف بزرگ انگلیسی داشته باشد.',
    signatureJs: 'function isStrongPassword(pwd)',
    signatureTs: 'function isStrongPassword(pwd: string): boolean',
    signaturePy: 'def is_strong_password(pwd):',
    fnNames: ['isStrongPassword', 'is_strong_password'],
    example: '"CodeVibe9" → true',
    hint: 'ابتدا طول >= 8 را چک کن، سپس با حلقه یا Regex وجود حداقل یک رقم (0-9) و یک حرف بزرگ (A-Z) را بررسی کن.',
    cases: [
      { label: 'رمز قوی', input: 'CodeVibe9', expected: true },
      { label: 'بدون عدد', input: 'CodeVibePass', expected: false },
      { label: 'کوتاه‌تر از ۸', input: 'Ab12', expected: false },
    ],
  }),
  buildChallenge({
    id: 'pj-cart-calculator',
    mode: 'project',
    title: 'پروژه ۲: موتور سبد خرید',
    filename: 'cart_engine',
    difficultyLabel: 'Project • Easy',
    xp: 45,
    xpColorClass: 'text-primary',
    pill: 'PROJ 02 • +45 XP',
    desc: 'آرایه‌ای از آیتم‌های سبد خرید { price, qty } و درصد تخفیف discountPercent می‌گیری. مجموع (price * qty) را بعد از کسر تخفیف برگردان.',
    signatureJs: 'function calcCartTotal(items, discountPercent)',
    signatureTs: 'function calcCartTotal(items: Array<{ price: number; qty: number }>, discountPercent: number): number',
    signaturePy: 'def calc_cart_total(items, discount_percent):',
    fnNames: ['calcCartTotal', 'calc_cart_total'],
    multiArg: true,
    example: '([{price: 100, qty: 2}], 10) → 180',
    hint: 'ابتدا مجموع قیمت * تعداد همه آیتم‌ها را حساب کن، سپس آن را در (1 - discountPercent / 100) ضرب کن.',
    cases: [
      { label: 'با تخفیف ۱۰٪', input: [[{ price: 100, qty: 2 }], 10], expected: 180 },
      {
        label: 'چند آیتم بدون تخفیف',
        input: [[{ price: 50, qty: 3 }, { price: 25, qty: 2 }], 0],
        expected: 200,
      },
      { label: 'سبد خالی', input: [[], 20], expected: 0 },
    ],
  }),
  buildChallenge({
    id: 'pj-slug-generator',
    mode: 'project',
    title: 'پروژه ۳: سازنده لینک سئو (Slug)',
    filename: 'seo_slug',
    difficultyLabel: 'Project • Easy',
    xp: 45,
    xpColorClass: 'text-secondary',
    pill: 'PROJ 03 • +45 XP',
    desc: 'عنوان مقاله را به slug استاندارد تبدیل کن: حروف کوچک، حذف علائم غیرحرفی/غیرعددی، تبدیل فاصله‌ها به "-" بدون خط تیره تکراری یا ابتدا/انتها.',
    signatureJs: 'function createSlug(title)',
    signatureTs: 'function createSlug(title: string): string',
    signaturePy: 'def create_slug(title):',
    fnNames: ['createSlug', 'create_slug'],
    example: '"Hello, Code Vibe! 2026" → "hello-code-vibe-2026"',
    hint: 'رشته را کوچک و trim کن، علائم غیرحرفی/عددی را به فاصله تبدیل کن و بعد بخش‌ها را با "-" به هم وصل کن.',
    cases: [
      { label: 'عنوان با علامت', input: 'Hello, Code Vibe! 2026', expected: 'hello-code-vibe-2026' },
      { label: 'فاصله‌های اضافه', input: '  Learn   TypeScript  ', expected: 'learn-typescript' },
      { label: 'تک کلمه', input: 'CodeVibe', expected: 'codevibe' },
    ],
  }),
  buildChallenge({
    id: 'pj-query-parser',
    mode: 'project',
    title: 'پروژه ۴: پارس پارامترهای URL',
    filename: 'url_query_parser',
    difficultyLabel: 'Project • Medium',
    xp: 55,
    xpColorClass: 'text-secondary',
    pill: 'PROJ 04 • +55 XP',
    desc: 'رشته کوئری مثل "?tab=projects&level=2" را بگیر و به آبجکت کلید-مقدار تبدیل کن (اگر رشته خالی یا فقط "?" بود آبجکت خالی برگردان).',
    signatureJs: 'function parseQuery(query)',
    signatureTs: 'function parseQuery(query: string): Record<string, string>',
    signaturePy: 'def parse_query(query):',
    fnNames: ['parseQuery', 'parse_query'],
    example: '"?tab=projects&level=2" → {tab:"projects", level:"2"}',
    hint: 'علامت "?" ابتدا را حذف کن، اگر خالی بود {} برگردان؛ وگرنه روی "&" جدا کن و هر بخش را با "=" به کلید و مقدار بشکن.',
    cases: [
      { label: 'کوئری استاندارد', input: '?tab=projects&level=2', expected: { tab: 'projects', level: '2' } },
      { label: 'بدون علامت سوال', input: 'sort=xp', expected: { sort: 'xp' } },
      { label: 'رشته خالی', input: '?', expected: {} },
    ],
  }),
  buildChallenge({
    id: 'pj-paginator',
    mode: 'project',
    title: 'پروژه ۵: موتور صفحه‌بندی',
    filename: 'paginator',
    difficultyLabel: 'Project • Medium',
    xp: 60,
    xpColorClass: 'text-secondary',
    pill: 'PROJ 05 • +60 XP',
    desc: 'لیست items، شماره صفحه (page شروع از ۱) و تعداد در هر صفحه (perPage) را بگیر و آیتم‌های همان صفحه را برگردان.',
    signatureJs: 'function paginate(items, page, perPage)',
    signatureTs: 'function paginate<T>(items: T[], page: number, perPage: number): T[]',
    signaturePy: 'def paginate(items, page, per_page):',
    fnNames: ['paginate'],
    multiArg: true,
    example: '(["a","b","c","d","e"], 2, 2) → ["c","d"]',
    hint: 'اندیس شروع برابر (page - 1) * perPage و اندیس پایان برابر start + perPage است؛ اگر page < 1 بود آرایه خالی برگردان.',
    cases: [
      { label: 'صفحه دوم', input: [['a', 'b', 'c', 'd', 'e'], 2, 2], expected: ['c', 'd'] },
      { label: 'صفحه آخر ناقص', input: [['a', 'b', 'c', 'd', 'e'], 3, 2], expected: ['e'] },
      { label: 'خارج از محدوده', input: [['a', 'b'], 5, 2], expected: [] },
    ],
  }),
  buildChallenge({
    id: 'pj-rate-limiter',
    mode: 'project',
    title: 'پروژه ۶: محدودکننده درخواست API',
    filename: 'rate_limiter',
    difficultyLabel: 'Project • Medium',
    xp: 70,
    xpColorClass: 'text-secondary',
    pill: 'PROJ 06 • +70 XP',
    desc: 'در بک‌اند، لیست زمان درخواست‌های قبلی (ثانیه)، زمان فعلی now و سقف limit را داری. اگر تعداد درخواست‌های ۶۰ ثانیه اخیر (بزرگ‌تر از now - 60) کمتر از limit بود true وگرنه false برگردان.',
    signatureJs: 'function allowRequest(timestamps, now, limit)',
    signatureTs: 'function allowRequest(timestamps: number[], now: number, limit: number): boolean',
    signaturePy: 'def allow_request(timestamps, now, limit):',
    fnNames: ['allowRequest', 'allow_request'],
    multiArg: true,
    example: '([10, 20, 30], 50, 3) → false',
    hint: 'فقط زمان‌هایی که t > now - 60 هستند را بشمار؛ اگر تعدادشان < limit بود true برگردان.',
    cases: [
      { label: 'سقف پر شده', input: [[10, 20, 30], 50, 3], expected: false },
      { label: 'درخواست‌های قدیمی منقضی', input: [[5, 10, 65], 80, 2], expected: true },
      { label: 'بدون سابقه', input: [[], 100, 1], expected: true },
    ],
  }),
  buildChallenge({
    id: 'pj-search-ranker',
    mode: 'project',
    title: 'پروژه ۷: رتبه‌بندی جستجوی فروشگاه',
    filename: 'search_ranker',
    difficultyLabel: 'Project • Hard',
    xp: 80,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'PROJ 07 • +80 XP',
    desc: 'لیست محصولات { name, price, rating } و کلمه keyword را بگیر؛ محصولاتی که keyword در نامشان است (بدون حساسیت به بزرگی و کوچکی) را بر اساس rating از زیاد به کم مرتب کن و فقط name را برگردان.',
    signatureJs: 'function searchProducts(products, keyword)',
    signatureTs: 'function searchProducts(products: Array<{ name: string; price: number; rating: number }>, keyword: string): string[]',
    signaturePy: 'def search_products(products, keyword):',
    fnNames: ['searchProducts', 'search_products'],
    multiArg: true,
    example: '([{name:"Latte",rating:4.8},{name:"Iced Latte",rating:4.9}], "lat") → ["Iced Latte","Latte"]',
    hint: 'اول محصولاتی که شامل keyword هستند را جدا کن، بعد بر اساس rating نزولی مرتب کن و در آخر نام محصولات را برگردان.',
    cases: [
      {
        label: 'جستجو و مرتب‌سازی',
        input: [
          [
            { name: 'Latte', price: 5, rating: 4.7 },
            { name: 'Tea', price: 3, rating: 4.9 },
            { name: 'Iced Latte', price: 6, rating: 4.9 },
          ],
          'lat',
        ],
        expected: ['Iced Latte', 'Latte'],
      },
      {
        label: 'بدون نتیجه',
        input: [[{ name: 'Espresso', price: 4, rating: 4.8 }], 'matcha'],
        expected: [],
      },
      {
        label: 'کلمه خالی (همه)',
        input: [
          [
            { name: 'A', price: 1, rating: 3 },
            { name: 'B', price: 2, rating: 5 },
          ],
          '',
        ],
        expected: ['B', 'A'],
      },
    ],
  }),
  buildChallenge({
    id: 'pj-merge-inventory',
    mode: 'project',
    title: 'پروژه ۸: همگام‌سازی موجودی انبار',
    filename: 'inventory_sync',
    difficultyLabel: 'Project • Hard',
    xp: 90,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'PROJ 08 • +90 XP',
    desc: 'دو آبجکت موجودی current و incoming می‌گیری؛ یک آبجکت جدید برگردان که مجموع موجودی هر کالا را داشته باشد (بدون تغییر آبجکت‌های ورودی).',
    signatureJs: 'function mergeInventory(current, incoming)',
    signatureTs: 'function mergeInventory(current: Record<string, number>, incoming: Record<string, number>): Record<string, number>',
    signaturePy: 'def merge_inventory(current, incoming):',
    fnNames: ['mergeInventory', 'merge_inventory'],
    multiArg: true,
    example: '({coffee: 5, tea: 2}, {coffee: 3, milk: 4}) → {coffee: 8, tea: 2, milk: 4}',
    hint: 'ابتدا یک کپی از current بساز، سپس روی کلیدهای incoming حلقه بزن و مقدارش را به مقدار قبلی در کپی اضافه کن.',
    cases: [
      {
        label: 'ادغام استاندارد',
        input: [{ coffee: 5, tea: 2 }, { coffee: 3, milk: 4 }],
        expected: { coffee: 8, tea: 2, milk: 4 },
      },
      {
        label: 'ورودی دوم خالی',
        input: [{ espresso: 10 }, {}],
        expected: { espresso: 10 },
      },
      { label: 'هر دو خالی', input: [{}, {}], expected: {} },
    ],
  }),
  buildChallenge({
    id: 'pj-lru-cache',
    mode: 'project',
    title: 'پروژه ۹: شبیه‌ساز حافظه نهان LRU',
    filename: 'lru_cache',
    difficultyLabel: 'Project • Hard',
    xp: 95,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'PROJ 09 • +95 XP',
    desc: 'ظرفیت capacity و لیستی از عملیات مثل ["put", key, val] یا ["get", key] را بگیر؛ خروجی هر get را برگردان (اگر کلید نبود -1). با پر شدن ظرفیت، کم‌استفاده‌ترین کلید (LRU) حذف می‌شود.',
    signatureJs: 'function simulateLru(capacity, ops)',
    signatureTs: 'function simulateLru(capacity: number, ops: Array<[string, string, number?]>): number[]',
    signaturePy: 'def simulate_lru(capacity, ops):',
    fnNames: ['simulateLru', 'simulate_lru'],
    multiArg: true,
    example: '(2, [["put","a",1],["put","b",2],["get","a"],["put","c",3],["get","b"]]) → [1, -1]',
    hint: 'ترتیب استفاده از کلیدها را در یک لیست (یا Map مرتب) نگه دار؛ هر get موفق یا put کلید را به انتها (تازه‌ترین) می‌برد و با سرریز ظرفیت، اولین کلید (قدیمی‌ترین) حذف می‌شود.',
    cases: [
      {
        label: 'حذف قدیمی‌ترین کلید',
        input: [
          2,
          [
            ['put', 'a', 1],
            ['put', 'b', 2],
            ['get', 'a'],
            ['put', 'c', 3],
            ['get', 'b'],
            ['get', 'c'],
          ],
        ],
        expected: [1, -1, 3],
      },
      {
        label: 'به‌روزرسانی مقدار کلید',
        input: [
          1,
          [
            ['put', 'x', 10],
            ['put', 'x', 20],
            ['get', 'x'],
            ['put', 'y', 30],
            ['get', 'x'],
          ],
        ],
        expected: [20, -1],
      },
      { label: 'کلید ناموجود', input: [2, [['get', 'missing']]], expected: [-1] },
    ],
  }),
  buildChallenge({
    id: 'pj-permission-guard',
    mode: 'project',
    title: 'پروژه ۱۰: موتور کنترل دسترسی (RBAC)',
    filename: 'rbac_guard',
    difficultyLabel: 'Project • Hard',
    xp: 100,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'PROJ 10 • +100 XP',
    desc: 'نقشه مجوزهای roleMap، نام نقش کاربر role و لیست عملیات درخواستی actions را بگیر؛ فقط اگر نقش در roleMap وجود داشت و تمام actions در مجوزهای آن بود true برگردان.',
    signatureJs: 'function checkPermissions(roleMap, role, actions)',
    signatureTs: 'function checkPermissions(roleMap: Record<string, string[]>, role: string, actions: string[]): boolean',
    signaturePy: 'def check_permissions(role_map, role, actions):',
    fnNames: ['checkPermissions', 'check_permissions'],
    multiArg: true,
    example: '({viewer:["read"]}, "viewer", ["read","write"]) → false',
    hint: 'ابتدا وجود role را در roleMap چک کن (اگر نبود false)؛ سپس مطمئن شو تک‌تک عناصر actions در لیست مجوزهای آن نقش حضور دارند.',
    cases: [
      {
        label: 'دسترسی مجاز',
        input: [{ admin: ['read', 'write', 'delete'], viewer: ['read'] }, 'viewer', ['read']],
        expected: true,
      },
      {
        label: 'کمبود یک مجوز',
        input: [{ admin: ['read', 'write'], viewer: ['read'] }, 'viewer', ['read', 'write']],
        expected: false,
      },
      {
        label: 'نقش ناشناخته',
        input: [{ viewer: ['read'] }, 'guest', ['read']],
        expected: false,
      },
    ],
  }),

  // ================= DEBUG LAB MODE (8 BUG-HUNTING CHALLENGES) =================
  buildChallenge({
    id: 'dbg-even-average',
    mode: 'debug',
    title: 'باگ ۱: میانگین اعداد زوج',
    filename: 'fix_even_avg',
    difficultyLabel: 'Debug • Easy',
    xp: 25,
    xpColorClass: 'text-error',
    pill: 'DBG 01 • +25 XP',
    desc: 'کد آماده قرار است میانگین اعداد زوج لیست را حساب کند و اگر لیست خالی بود یا عدد زوجی نداشت 0 برگرداند؛ اما دو باگ در شمارش و تقسیم بر صفر دارد. پیدایش کن و اصلاحش کن!',
    signatureJs: 'function averageEvens(nums)',
    signatureTs: 'function averageEvens(nums: number[]): number',
    signaturePy: 'def average_evens(nums):',
    fnNames: ['averageEvens', 'average_evens'],
    example: '[2, 4, 5, 6] → 4',
    hint: 'شرط زوج بودن `n % 2 === 0` است (نه `== 1`!) و تقسیم باید بر تعداد اعداد زوج (`count`) انجام شود، نه کل طول آرایه!',
    cases: [
      { label: 'ترکیب زوج و فرد', input: [2, 4, 5, 6], expected: 4 },
      { label: 'بدون عدد زوج', input: [1, 3, 5], expected: 0 },
      { label: 'زوج منفی', input: [-2, -6, 3], expected: -4 },
    ],
  }),
  buildChallenge({
    id: 'dbg-discount-tier',
    mode: 'debug',
    title: 'باگ ۲: تخفیف پلکانی فروشگاه',
    filename: 'fix_discount',
    difficultyLabel: 'Debug • Easy',
    xp: 30,
    xpColorClass: 'text-error',
    pill: 'DBG 02 • +30 XP',
    desc: 'قانون فروشگاه: خریدهای >= 500 شامل ۲۰٪ تخفیف، خریدهای >= 200 شامل ۱۰٪ تخفیف، و کمتر از 200 بدون تخفیف است (ورودی منفی باید 0 برگرداند). کد فعلی به خاطر ترتیب اشتباه شرط‌ها تخفیف ۲۰٪ را خراب می‌کند!',
    signatureJs: 'function calcTierDiscount(amount)',
    signatureTs: 'function calcTierDiscount(amount: number): number',
    signaturePy: 'def calc_tier_discount(amount):',
    fnNames: ['calcTierDiscount', 'calc_tier_discount'],
    example: '600 → 480',
    hint: 'در زنجیره if/elif همیشه شرط بزرگ‌تر (`>= 500`) را قبل از شرط کوچک‌تر (`>= 200`) بنویس تا مبلغ ۶۰۰ وارد شاخه ۱۰٪ نشود.',
    cases: [
      { label: 'تخفیف ۲۰ درصد', input: 600, expected: 480 },
      { label: 'مرز تخفیف ۱۰ درصد', input: 200, expected: 180 },
      { label: 'بدون تخفیف و منفی', input: 150, expected: 150 },
    ],
  }),
  buildChallenge({
    id: 'dbg-unique-order',
    mode: 'debug',
    title: 'باگ ۳: حذف تکراری با حفظ ترتیب',
    filename: 'fix_unique_order',
    difficultyLabel: 'Debug • Easy',
    xp: 35,
    xpColorClass: 'text-error',
    pill: 'DBG 03 • +35 XP',
    desc: 'تابع قرار است عناصر تکراری لیست را حذف کند و ترتیب اولین حضور هر عنصر را دقیق نگه دارد؛ اما کد باگ‌دار فعلی یا ترتیب را خراب می‌کند یا شرط برعکس دارد!',
    signatureJs: 'function uniqueOrdered(items)',
    signatureTs: 'function uniqueOrdered<T>(items: T[]): T[]',
    signaturePy: 'def unique_ordered(items):',
    fnNames: ['uniqueOrdered', 'unique_ordered'],
    example: '[3, 1, 3, 2, 1] → [3, 1, 2]',
    hint: 'شرط بررسی حضور در لیست `result` باید منفی باشد (`not in result` یا `!result.includes(item)`). همچنین `sorted()` ترتیب اصلی را به هم می‌ریزد.',
    cases: [
      { label: 'اعداد با ترتیب اصلی', input: [3, 1, 3, 2, 1], expected: [3, 1, 2] },
      { label: 'رشته‌ها', input: ['a', 'b', 'a'], expected: ['a', 'b'] },
      { label: 'لیست خالی', input: [], expected: [] },
    ],
  }),
  buildChallenge({
    id: 'dbg-safe-divide',
    mode: 'debug',
    title: 'باگ ۴: تقسیم امن با گرد کردن',
    filename: 'fix_safe_divide',
    difficultyLabel: 'Debug • Easy',
    xp: 35,
    xpColorClass: 'text-error',
    pill: 'DBG 04 • +35 XP',
    desc: 'باید a را بر b تقسیم کند و تا ۲ رقم اعشار گرد کند؛ اگر b برابر 0 بود null/None برگرداند. کد فعلی هنگام مخرج صفر خطا می‌دهد یا مقدار اعشاری را اشتباه گرد می‌کند.',
    signatureJs: 'function safeDivide(a, b)',
    signatureTs: 'function safeDivide(a: number, b: number): number | null',
    signaturePy: 'def safe_divide(a, b):',
    fnNames: ['safeDivide', 'safe_divide'],
    multiArg: true,
    example: '(7, 3) → 2.33',
    hint: 'اولین خط تابع باید `if b == 0: return None` (یا `if (b === 0) return null;`) باشد؛ سپس برای ۲ رقم اعشار از `round(a / b, 2)` یا `Math.round((a / b) * 100) / 100` استفاده کن.',
    cases: [
      { label: 'تقسیم دقیق', input: [10, 4], expected: 2.5 },
      { label: 'مخرج صفر', input: [10, 0], expected: null },
      { label: 'گرد کردن دو رقم', input: [7, 3], expected: 2.33 },
    ],
  }),
  buildChallenge({
    id: 'dbg-word-counter',
    mode: 'debug',
    title: 'باگ ۵: شمارشگر دقیق کلمات',
    filename: 'fix_word_counter',
    difficultyLabel: 'Debug • Medium',
    xp: 45,
    xpColorClass: 'text-secondary',
    pill: 'DBG 05 • +45 XP',
    desc: 'شمارش تکرار کلمات در جمله: حروف کوچک/بزرگ نباید فرقی داشته باشد و فاصله‌های اضافه نباید باعث ثبت کلمه خالی "" شوند!',
    signatureJs: 'function countWords(sentence)',
    signatureTs: 'function countWords(sentence: string): Record<string, number>',
    signaturePy: 'def count_words(sentence):',
    fnNames: ['countWords', 'count_words'],
    example: '"  Hi  HI  " → {hi: 2}',
    hint: 'قبل از شمارش جمله را `.lower()`/`.toLowerCase()` و `.strip()`/`.trim()` کن، با `.split()` بدون آرگومان (یا فیلتر کلمات غیرخالی) جدا کن و حواست به مقداردهی اولیه `counts[w] = 1` باشد!',
    cases: [
      { label: 'حروف کوچک و بزرگ', input: 'Code  vibe code', expected: { code: 2, vibe: 1 } },
      { label: 'فاصله اضافه اطراف', input: '  Hi  HI  ', expected: { hi: 2 } },
      { label: 'فقط فاصله', input: '   ', expected: {} },
    ],
  }),
  buildChallenge({
    id: 'dbg-clamp-range',
    mode: 'debug',
    title: 'باگ ۶: محدودسازی بازه عدد (Clamp)',
    filename: 'fix_clamp',
    difficultyLabel: 'Debug • Medium',
    xp: 50,
    xpColorClass: 'text-secondary',
    pill: 'DBG 06 • +50 XP',
    desc: 'عدد val باید بین minVal و maxVal محدود شود: اگر کمتر از minVal بود minVal، اگر بیشتر از maxVal بود maxVal، وگرنه خود val. در کد آماده مقایسه min و max جابه‌جا نوشته شده است!',
    signatureJs: 'function clampValue(val, minVal, maxVal)',
    signatureTs: 'function clampValue(val: number, minVal: number, maxVal: number): number',
    signaturePy: 'def clamp_value(val, min_val, max_val):',
    fnNames: ['clampValue', 'clamp_value'],
    multiArg: true,
    example: '(15, 0, 10) → 10',
    hint: 'اگر `val < minVal` باید `minVal` برگردد و اگر `val > maxVal` باید `maxVal` برگردد (نه برعکس!).',
    cases: [
      { label: 'بیش از سقف', input: [15, 0, 10], expected: 10 },
      { label: 'کمتر از کف', input: [-5, 0, 10], expected: 0 },
      { label: 'داخل بازه', input: [7, 0, 10], expected: 7 },
    ],
  }),
  buildChallenge({
    id: 'dbg-immutable-add',
    mode: 'debug',
    title: 'باگ ۷: افزودن امن تگ بدون دستکاری ورودی',
    filename: 'fix_immutable_add',
    difficultyLabel: 'Debug • Medium',
    xp: 55,
    xpColorClass: 'text-secondary',
    pill: 'DBG 07 • +55 XP',
    desc: 'تگ جدید را trim و حروف کوچک کن؛ اگر خالی نبود و در لیست tags وجود نداشت، به انتهای یک لیست کپی‌شده اضافه کن تا خود لیست tags دستکاری نشود.',
    signatureJs: 'function addTagSafe(tags, newTag)',
    signatureTs: 'function addTagSafe(tags: string[], newTag: string): string[]',
    signaturePy: 'def add_tag_safe(tags, new_tag):',
    fnNames: ['addTagSafe', 'add_tag_safe'],
    multiArg: true,
    example: '(["js"], " React ") → ["js", "react"]',
    hint: 'ابتدا یک کپی از `tags` بساز (`[...tags]` یا `list(tags)`)، بعد `clean = newTag.strip().lower()` را بساز و چک کن هم خالی نباشد و هم تکراری نباشد.',
    cases: [
      { label: 'تگ با فاصله و حروف بزرگ', input: [['js'], ' React '], expected: ['js', 'react'] },
      { label: 'تگ تکراری', input: [['py', 'ts'], 'py'], expected: ['py', 'ts'] },
      { label: 'تگ خالی', input: [[], '  '], expected: [] },
    ],
  }),
  buildChallenge({
    id: 'dbg-window-max',
    mode: 'debug',
    title: 'باگ ۸: بیشترین مجموع پنجره k تایی',
    filename: 'fix_window_max',
    difficultyLabel: 'Debug • Hard',
    xp: 70,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'DBG 08 • +70 XP',
    desc: 'بیشترین مجموع k عنصر متوالی از لیست اعداد را برگردان (اگر k <= 0 یا k > len(nums) بود null/None). کد باگ‌دار فعلی یا آخرین پنجره را جا می‌اندازد (Off-by-one) یا با اعداد منفی خراب می‌شود!',
    signatureJs: 'function maxWindowSum(nums, k)',
    signatureTs: 'function maxWindowSum(nums: number[], k: number): number | null',
    signaturePy: 'def max_window_sum(nums, k):',
    fnNames: ['maxWindowSum', 'max_window_sum'],
    multiArg: true,
    example: '([2, 1, 5, 1, 3, 2], 3) → 9',
    hint: 'حلقه شروع پنجره باید تا `len(nums) - k` (شامل خود آن) یعنی `range(len(nums) - k + 1)` برود و مقدار اولیه `best` را برابر مجموع پنجره اول بگذار، نه `0`!',
    cases: [
      { label: 'پنجره سه‌تایی', input: [[2, 1, 5, 1, 3, 2], 3], expected: 9 },
      { label: 'اعداد منفی', input: [[-4, -2, -1], 2], expected: -3 },
      { label: 'k بزرگ‌تر از طول', input: [[1, 2], 5], expected: null },
    ],
  }),

  // ================= DATA & AUTOMATION MODE (8 TASKS) =================
  buildChallenge({
    id: 'dt-csv-parser',
    mode: 'data',
    title: 'داده ۱: پارس کردن CSV کاربران',
    filename: 'csv_parser',
    difficultyLabel: 'Data • Easy',
    xp: 35,
    xpColorClass: 'text-violet-neon',
    pill: 'DATA 01 • +35 XP',
    desc: 'متن CSV با سطر اول هدر "name,score" را بگیر و سطرهای غیرخالی بعدی را به آرایه‌ای از آبجکت‌های { name, score } تبدیل کن (نام را trim و score را به عدد تبدیل کن).',
    signatureJs: 'function parseCsvUsers(csv)',
    signatureTs: 'function parseCsvUsers(csv: string): Array<{ name: string; score: number }>',
    signaturePy: 'def parse_csv_users(csv):',
    fnNames: ['parseCsvUsers', 'parse_csv_users'],
    example: '"name,score\\nAli,85" → [{name:"Ali", score:85}]',
    hint: 'رشته را با "\\n" بشکن، سطر اول (ایندکس 0) را رد کن، سطرهای خالی را نادیده بگیر و هر سطر را با "," به دو قسمت تبدیل کن.',
    cases: [
      {
        label: 'دو ردیف با فاصله',
        input: 'name,score\nAli,85\n Sara ,92',
        expected: [
          { name: 'Ali', score: 85 },
          { name: 'Sara', score: 92 },
        ],
      },
      {
        label: 'ردیف خالی میانی',
        input: 'name,score\n\nReza,100\n',
        expected: [{ name: 'Reza', score: 100 }],
      },
      { label: 'فقط هدر', input: 'name,score', expected: [] },
    ],
  }),
  buildChallenge({
    id: 'dt-sales-summary',
    mode: 'data',
    title: 'داده ۲: گزارش فروش دسته‌بندی‌ها',
    filename: 'sales_summary',
    difficultyLabel: 'Data • Easy',
    xp: 40,
    xpColorClass: 'text-violet-neon',
    pill: 'DATA 02 • +40 XP',
    desc: 'لیستی از رکوردهای فروش { category, amount } دریافت کن و مجموع فروش هر دسته‌بندی را در قالب یک دیکشنری/آبجکت برگردان.',
    signatureJs: 'function salesByCategory(records)',
    signatureTs: 'function salesByCategory(records: Array<{ category: string; amount: number }>): Record<string, number>',
    signaturePy: 'def sales_by_category(records):',
    fnNames: ['salesByCategory', 'sales_by_category'],
    example: '[{category:"coffee",amount:50},{category:"coffee",amount:30}] → {coffee:80}',
    hint: 'یک دیکشنری خالی بساز؛ برای هر رکورد، مقدار فعلی کلید `category` (پیش‌فرض ۰) را با `amount` جمع بزن.',
    cases: [
      {
        label: 'چند دسته‌بندی',
        input: [
          { category: 'coffee', amount: 50 },
          { category: 'tea', amount: 20 },
          { category: 'coffee', amount: 30 },
        ],
        expected: { coffee: 80, tea: 20 },
      },
      { label: 'یک رکورد', input: [{ category: 'cake', amount: 45 }], expected: { cake: 45 } },
      { label: 'داده خالی', input: [], expected: {} },
    ],
  }),
  buildChallenge({
    id: 'dt-log-errors',
    mode: 'data',
    title: 'داده ۳: شمارشگر سطوح لاگ سرور',
    filename: 'log_analyzer',
    difficultyLabel: 'Data • Easy',
    xp: 40,
    xpColorClass: 'text-violet-neon',
    pill: 'DATA 03 • +40 XP',
    desc: 'لیستی از خطوط لاگ می‌گیری؛ تعداد وقوع کلیدواژه‌های "INFO"، "WARN" و "ERROR" را بشمار و همیشه آبجکتی با هر سه کلید برگردان.',
    signatureJs: 'function countLogLevels(lines)',
    signatureTs: 'function countLogLevels(lines: string[]): { INFO: number; WARN: number; ERROR: number }',
    signaturePy: 'def count_log_levels(lines):',
    fnNames: ['countLogLevels', 'count_log_levels'],
    example: '["[INFO] Up","[ERROR] 500"] → {INFO:1, WARN:0, ERROR:1}',
    hint: 'ابتدا آبجکت `{ INFO: 0, WARN: 0, ERROR: 0 }` را بساز؛ روی خطوط حلقه بزن و وجود هر سطح را در متن خط بررسی کن.',
    cases: [
      {
        label: 'لاگ‌های ترکیبی',
        input: ['[INFO] Boot', '[ERROR] Timeout', '[ERROR] 500', '[WARN] Slow'],
        expected: { INFO: 1, WARN: 1, ERROR: 2 },
      },
      { label: 'بدون برچسب سطح', input: ['OK'], expected: { INFO: 0, WARN: 0, ERROR: 0 } },
      { label: 'لاگ خالی', input: [], expected: { INFO: 0, WARN: 0, ERROR: 0 } },
    ],
  }),
  buildChallenge({
    id: 'dt-normalize-phones',
    mode: 'data',
    title: 'داده ۴: استانداردسازی شماره تماس',
    filename: 'phone_cleaner',
    difficultyLabel: 'Data • Medium',
    xp: 50,
    xpColorClass: 'text-secondary',
    pill: 'DATA 04 • +50 XP',
    desc: 'شماره‌های نامرتب را پاکسازی کن: فاصله‌ها و "-" را حذف کن، فقط شماره‌های ۱۱ رقمی که با "09" شروع می‌شوند و تمام کاراکترهایشان رقم است را بدون تکرار به همان ترتیب برگردان.',
    signatureJs: 'function normalizePhones(rawList)',
    signatureTs: 'function normalizePhones(rawList: string[]): string[]',
    signaturePy: 'def normalize_phones(raw_list):',
    fnNames: ['normalizePhones', 'normalize_phones'],
    example: '["0912-345-6789", "1234"] → ["09123456789"]',
    hint: 'ابتدا فاصله و خط تیره را حذف کن؛ بعد طول `== 11`، شروع با `"09"`، عددی بودن و تکراری نبودن را چک کن.',
    cases: [
      {
        label: 'پاکسازی و حذف تکراری',
        input: ['0912-345-6789', '0912 345 6789', '12345', '09351112233'],
        expected: ['09123456789', '09351112233'],
      },
      { label: 'همه نامعتبر', input: ['021-8888', 'abc'], expected: [] },
      { label: 'لیست خالی', input: [], expected: [] },
    ],
  }),
  buildChallenge({
    id: 'dt-top-performers',
    mode: 'data',
    title: 'داده ۵: استخراج N کاربر برتر',
    filename: 'top_performers',
    difficultyLabel: 'Data • Medium',
    xp: 55,
    xpColorClass: 'text-secondary',
    pill: 'DATA 05 • +55 XP',
    desc: 'لیست کاربران { name, xp } و عدد n را بگیر؛ بر اساس xp نزولی (و در تساوی بر اساس name صعودی الفبایی) مرتب کن و فقط name حداکثر n نفر اول را برگردان.',
    signatureJs: 'function topPerformers(users, n)',
    signatureTs: 'function topPerformers(users: Array<{ name: string; xp: number }>, n: number): string[]',
    signaturePy: 'def top_performers(users, n):',
    fnNames: ['topPerformers', 'top_performers'],
    multiArg: true,
    example: '([{name:"Ali",xp:200},{name:"Sara",xp:350}], 1) → ["Sara"]',
    hint: 'اگر `n <= 0` بود `[]` برگردان؛ یک کپی را با کلید `xp` نزولی و در صورت تساوی `name` صعودی مرتب کن و `n` تای اول را جدا کن.',
    cases: [
      {
        label: 'تساوی امتیاز و ترتیب نام',
        input: [
          [
            { name: 'Ali', xp: 200 },
            { name: 'Sara', xp: 350 },
            { name: 'Nima', xp: 350 },
          ],
          2,
        ],
        expected: ['Nima', 'Sara'],
      },
      { label: 'تعداد بیشتر از کاربران', input: [[{ name: 'Zed', xp: 10 }], 5], expected: ['Zed'] },
      { label: 'n برابر صفر', input: [[{ name: 'A', xp: 10 }], 0], expected: [] },
    ],
  }),
  buildChallenge({
    id: 'dt-moving-average',
    mode: 'data',
    title: 'داده ۶: میانگین متحرک داده‌ها',
    filename: 'moving_avg',
    difficultyLabel: 'Data • Medium',
    xp: 60,
    xpColorClass: 'text-secondary',
    pill: 'DATA 06 • +60 XP',
    desc: 'لیست اعداد values و اندازه پنجره w را بگیر و میانگین هر پنجره متوالی با طول w (گردشده تا ۲ رقم اعشار) را برگردان. برای w نامعتبر [] برگردان.',
    signatureJs: 'function movingAverage(values, w)',
    signatureTs: 'function movingAverage(values: number[], w: number): number[]',
    signaturePy: 'def moving_average(values, w):',
    fnNames: ['movingAverage', 'moving_average'],
    multiArg: true,
    example: '([10, 20, 30, 40], 2) → [15, 25, 35]',
    hint: 'اگر `w <= 0` یا `w > len(values)` بود `[]` برگردان؛ برای هر اندیس `i` از 0 تا `len(values) - w` میانگین برش `[i : i + w]` را با ۲ رقم اعشار ذخیره کن.',
    cases: [
      { label: 'میانگین متحرک دوگانه', input: [[10, 20, 30, 40], 2], expected: [15, 25, 35] },
      { label: 'گرد کردن ۲ رقم اعشار', input: [[1, 2, 4], 3], expected: [2.33] },
      { label: 'پنجره بزرگ‌تر از لیست', input: [[5, 6], 4], expected: [] },
    ],
  }),
  buildChallenge({
    id: 'dt-group-month',
    mode: 'data',
    title: 'داده ۷: تجمیع تراکنش‌های ماهانه',
    filename: 'monthly_report',
    difficultyLabel: 'Data • Hard',
    xp: 70,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'DATA 07 • +70 XP',
    desc: 'لیست تراکنش‌ها { date, amount } با تاریخ "YYYY-MM-DD" می‌گیری؛ مجموع amount هر ماه را با کلید "YYYY-MM" برگردان.',
    signatureJs: 'function sumByMonth(txs)',
    signatureTs: 'function sumByMonth(txs: Array<{ date: string; amount: number }>): Record<string, number>',
    signaturePy: 'def sum_by_month(txs):',
    fnNames: ['sumByMonth', 'sum_by_month'],
    example: '[{date:"2026-01-05",amount:100},{date:"2026-01-20",amount:50}] → {"2026-01":150}',
    hint: '۷ کاراکتر اول تاریخ (`date.slice(0, 7)` یا `tx["date"][:7]`) دقیقاً بخش `"YYYY-MM"` است؛ از آن به عنوان کلید دیکشنری جمع استفاده کن.',
    cases: [
      {
        label: 'دو ماه مختلف',
        input: [
          { date: '2026-01-05', amount: 100 },
          { date: '2026-01-20', amount: 50 },
          { date: '2026-02-01', amount: 80 },
        ],
        expected: { '2026-01': 150, '2026-02': 80 },
      },
      { label: 'یک تراکنش', input: [{ date: '2025-12-10', amount: 40 }], expected: { '2025-12': 40 } },
      { label: 'لیست خالی', input: [], expected: {} },
    ],
  }),
  buildChallenge({
    id: 'dt-above-average',
    mode: 'data',
    title: 'داده ۸: استخراج مقادیر بالای میانگین',
    filename: 'above_average',
    difficultyLabel: 'Data • Hard',
    xp: 75,
    xpColorClass: 'text-on-tertiary-container',
    pill: 'DATA 08 • +75 XP',
    desc: 'آرایه‌ای از اعداد را بگیر، میانگین کل را محاسبه کن و فقط اعدادی که اکیداً بزرگ‌تر از میانگین هستند را با حفظ ترتیب برگردان.',
    signatureJs: 'function filterAboveAverage(nums)',
    signatureTs: 'function filterAboveAverage(nums: number[]): number[]',
    signaturePy: 'def filter_above_average(nums):',
    fnNames: ['filterAboveAverage', 'filter_above_average'],
    example: '[10, 20, 30, 40] → [30, 40]',
    hint: 'اول چک کن لیست خالی نباشد (`[]`)؛ سپس `avg = sum(nums) / len(nums)` را حساب کن و اعداد `> avg` را فیلتر کن.',
    cases: [
      { label: 'فیلتر استاندارد', input: [10, 20, 30, 40], expected: [30, 40] },
      { label: 'همه برابر', input: [5, 5, 5], expected: [] },
      { label: 'لیست خالی', input: [], expected: [] },
    ],
  }),
];
