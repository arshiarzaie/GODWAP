import {
  evaluateBeginnerFunction,
  type BeginnerEvaluation,
  type LessonLanguage,
} from '../utils/beginnerEvaluator';
import type { CoreLessonLanguage } from './beginnerLessons';
import { GO_RUST_CHAPTER_EXAMS } from './goRustChapterExams';

export interface ChapterExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  reviewTopic: string;
  explanation: string;
}

export interface ChapterExamLangTask {
  taskTitle: string;
  taskDesc: string;
  requirements: string[];
  starterCode: string;
  placeholder: string;
  exampleHint: string;
  referenceSolution: string;
  evaluate: (code: string) => BeginnerEvaluation;
}

export interface ChapterExam {
  chapterId: string;
  title: string;
  subtitle: string;
  xp: number;
  questions: ChapterExamQuestion[];
  byLanguage: Record<LessonLanguage, ChapterExamLangTask>;
}

type RawChapterExam = Omit<ChapterExam, 'byLanguage'> & {
  byLanguage: Record<CoreLessonLanguage, ChapterExamLangTask>;
};

const BASE_CHAPTER_EXAMS: Record<string, RawChapterExam> = {
  'beg-ch-1': {
    chapterId: 'beg-ch-1',
    title: 'امتحان پایان فصل ۱: متغیرها و رشته‌ها',
    subtitle: 'قبل از ورود به عملگرهای ریاضی و تبدیل نوع، نشان بده چاپ، انواع داده، قالب‌بندی و متدهای رشته را کامل یاد گرفته‌ای.',
    xp: 50,
    questions: [
      {
        id: 'beg-ch-1-q1',
        question: 'اگر name = "  ali " باشد، حاصل عبارت تمیزکاری فاصله‌ها و تبدیل به حروف بزرگ چیست؟',
        options: ['"ALI"', '"  ALI "', '"ali"'],
        correctIndex: 0,
        reviewTopic: 'درس ۴ (متدهای متن)',
        explanation: 'strip/trim فاصله‌های ابتدا و انتها را پاک می‌کند و upper/toUpperCase همه حروف را بزرگ می‌کند.',
      },
      {
        id: 'beg-ch-1-q2',
        question: 'کدام مقدار از نوع رشته (String) است و برای جمع ریاضی بدون تبدیل مناسب نیست؟',
        options: ['42', '"42"', '42.0'],
        correctIndex: 1,
        reviewTopic: 'درس ۲ (متغیر و انواع داده)',
        explanation: 'هر مقداری که داخل گیومه ("...") نوشته شود رشته است؛ حتی اگر ظاهرش شبیه عدد باشد.',
      },
      {
        id: 'beg-ch-1-q3',
        question: 'کدام ویژگی درباره متدهای متن (.strip / .trim / .lower) درست است؟',
        options: [
          'مقدار متغیر قبلی را خودکار تغییر می‌دهند',
          'یک رشته جدید تمیز برمی‌گردانند و رشته قبلی تغییر نمی‌کند',
          'فقط روی اعداد صحیح کار می‌کنند',
        ],
        correctIndex: 1,
        reviewTopic: 'درس ۴ (متدهای متن)',
        explanation: 'در پایتون و JS/TS رشته‌ها تغییرناپذیرند و خروجی متد باید return یا در متغیر جدید ذخیره شود.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'ساخت شناسه کاربری (format_badge)',
        taskDesc: 'تابعی به نام format_badge(name, level) بنویس که فاصله‌های ابتدا و انتهای name را پاک کند، حروف آن را بزرگ کند و با # به level بچسباند.',
        requirements: [
          'ورودی ("  sara ", 5) باید خروجی "SARA#5" بدهد.',
          'از strip و upper و قالب‌بندی رشته (f-string یا +) استفاده کن.',
        ],
        starterCode: `def format_badge(name, level):\n    # فاصله‌ها را حذف کن، حروف را بزرگ کن و به شکل NAME#level برگردان\n    `,
        placeholder: 'return f"{name.strip().upper()}#{level}"',
        exampleHint: '("  sara ", 5) → "SARA#5"',
        referenceSolution: `def format_badge(name, level):\n    clean = name.strip().upper()\n    return f"{clean}#{level}"`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['format_badge'], [
            { label: 'پاکسازی فاصله و حروف بزرگ', input: ['  sara ', 5], expected: 'SARA#5', multiArg: true },
            { label: 'نام بدون فاصله', input: ['ali', 12], expected: 'ALI#12', multiArg: true },
          ]),
      },
      javascript: {
        taskTitle: 'ساخت شناسه کاربری (formatBadge)',
        taskDesc: 'تابع formatBadge(name, level) را طوری بنویس که فاصله‌های دو طرف name را حذف، حروف را بزرگ و به شکل "NAME#level" برگرداند.',
        requirements: [
          'ورودی ("  sara ", 5) باید خروجی "SARA#5" بدهد.',
          'از trim()، toUpperCase() و template literal استفاده کن.',
        ],
        starterCode: `function formatBadge(name, level) {\n  // فاصله‌ها را حذف کن، حروف را بزرگ کن و NAME#level برگردان\n}`,
        placeholder: 'return `${name.trim().toUpperCase()}#${level}`;',
        exampleHint: '("  sara ", 5) → "SARA#5"',
        referenceSolution: `function formatBadge(name, level) {\n  const clean = name.trim().toUpperCase();\n  return \`\${clean}#\${level}\`;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['formatBadge'], [
            { label: 'پاکسازی فاصله و حروف بزرگ', input: ['  sara ', 5], expected: 'SARA#5', multiArg: true },
            { label: 'نام بدون فاصله', input: ['ali', 12], expected: 'ALI#12', multiArg: true },
          ]),
      },
      typescript: {
        taskTitle: 'ساخت شناسه کاربری (formatBadge)',
        taskDesc: 'تابع تایپ‌شده formatBadge(name: string, level: number): string را پیاده‌سازی کن تا فاصله‌های اضافی را پاک و شناسه "NAME#level" بسازد.',
        requirements: [
          'ورودی ("  sara ", 5) باید خروجی "SARA#5" بدهد.',
        ],
        starterCode: `function formatBadge(name: string, level: number): string {\n  // trim + toUpperCase + template string\n  return "";\n}`,
        placeholder: 'return `${name.trim().toUpperCase()}#${level}`;',
        exampleHint: '("  sara ", 5) → "SARA#5"',
        referenceSolution: `function formatBadge(name: string, level: number): string {\n  const clean = name.trim().toUpperCase();\n  return \`\${clean}#\${level}\`;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['formatBadge'], [
            { label: 'پاکسازی فاصله و حروف بزرگ', input: ['  sara ', 5], expected: 'SARA#5', multiArg: true },
            { label: 'نام بدون فاصله', input: ['ali', 12], expected: 'ALI#12', multiArg: true },
          ]),
      },
    },
  },

  'beg-ch-2': {
    chapterId: 'beg-ch-2',
    title: 'امتحان پایان فصل ۲: تبدیل نوع، ریاضی و مقایسه',
    subtitle: 'بررسی تسلط بر تبدیل رشته به عدد، تقسیم صحیح، باقی‌مانده (%) و مقایسه منطقی.',
    xp: 50,
    questions: [
      {
        id: 'beg-ch-2-q1',
        question: 'اگر x = "10" و y = 5 باشد، چرا جمع مستقیم بدون تبدیل به عدد خطرناک است؟',
        options: [
          'چون خروجی می‌تواند به جای 15 تبدیل به رشته "105" یا خطای نوع شود',
          'چون علامت + روی رشته‌ها کار نمی‌کند',
          'چون عدد 5 تبدیل به صفر می‌شود',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۵ (تبدیل نوع داده)',
        explanation: 'جمع متن با عدد باعث چسباندن رشته یا TypeError می‌شود؛ ابتدا باید رشته را به عدد تبدیل کرد.',
      },
      {
        id: 'beg-ch-2-q2',
        question: 'خروجی تقسیم صحیح ۱۷ بر ۵ و باقی‌مانده ۱۷ بر ۵ به ترتیب کدام است؟',
        options: ['3 و 2', '3.4 و 2', '2 و 3'],
        correctIndex: 0,
        reviewTopic: 'درس ۷ (تقسیم و باقی‌مانده)',
        explanation: 'سه تا ۵ تا می‌شود ۱۵ (خارج‌قسمت صحیح ۳) و ۲ عدد باقی می‌ماند.',
      },
      {
        id: 'beg-ch-2-q3',
        question: 'نتیجه مقایسه (8 >= 8) و (4 != 4) به ترتیب کدام است؟',
        options: ['صحیح (True) و غلط (False)', 'غلط (False) و صحیح (True)', 'هر دو غلط (False)'],
        correctIndex: 0,
        reviewTopic: 'درس ۸ (مقایسه و بولین)',
        explanation: '۸ بزرگ‌تر یا مساوی ۸ درست است، و ۴ نامساوی ۴ نادرست است.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'بسته‌بندی کالا (calc_packs)',
        taskDesc: 'تعداد کل کالا به صورت رشته (items_str) و ظرفیت هر جعبه (pack_size) داده شده؛ یک لیست دوتایی [تعداد جعبه کامل, تعداد کالای باقی‌مانده] برگردان.',
        requirements: [
          'ابتدا items_str را با int(...) به عدد تبدیل کن.',
          'با // تعداد بسته کامل و با % باقی‌مانده را حساب کن.',
        ],
        starterCode: `def calc_packs(items_str, pack_size):\n    # 1. تبدیل رشته به عدد\n    # 2. return [full_packs, leftover]\n    `,
        placeholder: 'n = int(items_str)\nreturn [n // pack_size, n % pack_size]',
        exampleHint: '("27", 6) → [4, 3]',
        referenceSolution: `def calc_packs(items_str, pack_size):\n    n = int(items_str)\n    return [n // pack_size, n % pack_size]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['calc_packs'], [
            { label: 'تقسیم با باقی‌مانده', input: ['27', 6], expected: [4, 3], multiArg: true },
            { label: 'تقسیم بدون باقی‌مانده', input: ['10', 5], expected: [2, 0], multiArg: true },
          ]),
      },
      javascript: {
        taskTitle: 'بسته‌بندی کالا (calcPacks)',
        taskDesc: 'تعداد کل کالا به صورت رشته (itemsStr) و ظرفیت جعبه (packSize) داده شده؛ آرایه [تعداد جعبه کامل, باقی‌مانده] را برگردان.',
        requirements: [
          'itemsStr را به عدد تبدیل کن (Number).',
          'از Math.floor(n / packSize) و عملگر % استفاده کن.',
        ],
        starterCode: `function calcPacks(itemsStr, packSize) {\n  // return [fullPacks, leftover]\n}`,
        placeholder: 'const n = Number(itemsStr);\nreturn [Math.floor(n / packSize), n % packSize];',
        exampleHint: '("27", 6) → [4, 3]',
        referenceSolution: `function calcPacks(itemsStr, packSize) {\n  const n = Number(itemsStr);\n  return [Math.floor(n / packSize), n % packSize];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['calcPacks'], [
            { label: 'تقسیم با باقی‌مانده', input: ['27', 6], expected: [4, 3], multiArg: true },
            { label: 'تقسیم بدون باقی‌مانده', input: ['10', 5], expected: [2, 0], multiArg: true },
          ]),
      },
      typescript: {
        taskTitle: 'بسته‌بندی کالا (calcPacks)',
        taskDesc: 'تابع calcPacks(itemsStr: string, packSize: number): number[] را پیاده‌سازی کن تا [تعداد بسته کامل, باقی‌مانده] را برگرداند.',
        requirements: [
          'تبدیل رشته به عدد و محاسبه صحیح خارج‌قسمت و باقی‌مانده.',
        ],
        starterCode: `function calcPacks(itemsStr: string, packSize: number): number[] {\n  // return [fullPacks, leftover]\n  return [0, 0];\n}`,
        placeholder: 'const n = Number(itemsStr);\nreturn [Math.floor(n / packSize), n % packSize];',
        exampleHint: '("27", 6) → [4, 3]',
        referenceSolution: `function calcPacks(itemsStr: string, packSize: number): number[] {\n  const n = Number(itemsStr);\n  return [Math.floor(n / packSize), n % packSize];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['calcPacks'], [
            { label: 'تقسیم با باقی‌مانده', input: ['27', 6], expected: [4, 3], multiArg: true },
            { label: 'تقسیم بدون باقی‌مانده', input: ['10', 5], expected: [2, 0], multiArg: true },
          ]),
      },
    },
  },

  'beg-ch-3': {
    chapterId: 'beg-ch-3',
    title: 'امتحان پایان فصل ۳: شرط‌ها و لیست‌ها',
    subtitle: 'سنجش درک ساختار شرطی، عملگرهای منطقی (AND/OR)، ایندکس‌گذاری صفرمحور و برش لیست.',
    xp: 55,
    questions: [
      {
        id: 'beg-ch-3-q1',
        question: 'در آرایه ["A", "B", "C", "D"]، مقدار ایندکس ۱ و آخرین عنصر به ترتیب چیست؟',
        options: ['"A" و "C"', '"B" و "D"', '"B" و "C"'],
        correctIndex: 1,
        reviewTopic: 'درس ۱۱ (لیست و آرایه)',
        explanation: 'شمارش ایندکس همیشه از صفر شروع می‌شود؛ پس ایندکس ۱ عنصر دوم ("B") و آخرین عنصر "D" است.',
      },
      {
        id: 'beg-ch-3-q2',
        question: 'اگر بخواهیم شرط فقط وقتی درست شود که «هم کاربر لاگین باشد و هم اشتراک فعال داشته باشد»، کدام عملگر لازم است؟',
        options: ['OR (یا ||)', 'AND (و &&)', 'NOT (نقیض !)'],
        correctIndex: 1,
        reviewTopic: 'درس ۱۰ (شرط‌های ترکیبی)',
        explanation: 'عملگر AND (&&) فقط زمانی True می‌شود که هر دو شرط هم‌زمان برقرار باشند.',
      },
      {
        id: 'beg-ch-3-q3',
        question: 'اگر بخواهیم قبل از خواندن اولین و آخرین خانه یک لیست جلوی خطا را بگیریم، اول چه شرطی بررسی می‌کنیم؟',
        options: ['طول لیست حداقل ۱ یا ۲ باشد', 'جمع اعداد منفی نباشد', 'آخرین عدد زوج باشد'],
        correctIndex: 0,
        reviewTopic: 'درس ۱۲ (برش و آخر لیست)',
        explanation: 'دسترسی به خانه اول یا آخر یک لیست خالی باعث خطا یا مقدار undefined می‌شود؛ همیشه ابتدا طول لیست را چک کن.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'بررسی ابتدا و انتهای لیست (check_endpoints)',
        taskDesc: 'لیست نمرات scores و حداقل نمره min_score داده می‌شود. اگر لیست حداقل ۲ عضو داشته باشد و هم اولین نمره و هم آخرین نمره بزرگ‌تر یا مساوی min_score باشد True، وگرنه False برگردان.',
        requirements: [
          'از len(scores) >= 2، ایندکس 0 و -1 و عملگر and استفاده کن.',
        ],
        starterCode: `def check_endpoints(scores, min_score):\n    # حداقل ۲ عضو داشته باشد و ابتدا و انتها >= min_score باشد\n    `,
        placeholder: 'return len(scores) >= 2 and scores[0] >= min_score and scores[-1] >= min_score',
        exampleHint: '([80, 40, 90], 70) → True | ([90], 70) → False',
        referenceSolution: `def check_endpoints(scores, min_score):\n    if len(scores) < 2:\n        return False\n    return scores[0] >= min_score and scores[-1] >= min_score`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['check_endpoints'], [
            { label: 'هر دو سمت قبول', input: [[80, 40, 90], 70], expected: true, multiArg: true },
            { label: 'انتها زیر حد نصاب', input: [[80, 95, 50], 70], expected: false, multiArg: true },
            { label: 'لیست تک‌عضوی', input: [[90], 70], expected: false, multiArg: true },
          ]),
      },
      javascript: {
        taskTitle: 'بررسی ابتدا و انتهای لیست (checkEndpoints)',
        taskDesc: 'اگر آرایه scores حداقل ۲ عضو داشته باشد و هم عنصر اول و هم عنصر آخر >= minScore باشد true، وگرنه false برگردان.',
        requirements: [
          'scores.length >= 2 و دسترسی به scores[0] و scores[scores.length - 1].',
        ],
        starterCode: `function checkEndpoints(scores, minScore) {\n  // return true only if length >= 2 and first & last >= minScore\n}`,
        placeholder: 'return scores.length >= 2 && scores[0] >= minScore && scores[scores.length - 1] >= minScore;',
        exampleHint: '([80, 40, 90], 70) → true | ([90], 70) → false',
        referenceSolution: `function checkEndpoints(scores, minScore) {\n  if (scores.length < 2) return false;\n  return scores[0] >= minScore && scores[scores.length - 1] >= minScore;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['checkEndpoints'], [
            { label: 'هر دو سمت قبول', input: [[80, 40, 90], 70], expected: true, multiArg: true },
            { label: 'انتها زیر حد نصاب', input: [[80, 95, 50], 70], expected: false, multiArg: true },
            { label: 'لیست تک‌عضوی', input: [[90], 70], expected: false, multiArg: true },
          ]),
      },
      typescript: {
        taskTitle: 'بررسی ابتدا و انتهای لیست (checkEndpoints)',
        taskDesc: 'تابع checkEndpoints(scores: number[], minScore: number): boolean را پیاده‌سازی کن.',
        requirements: [
          'طول آرایه >= 2 و اولین و آخرین عضو >= minScore.',
        ],
        starterCode: `function checkEndpoints(scores: number[], minScore: number): boolean {\n  // check length >= 2 and first & last\n  return false;\n}`,
        placeholder: 'return scores.length >= 2 && scores[0] >= minScore && scores[scores.length - 1] >= minScore;',
        exampleHint: '([80, 40, 90], 70) → true | ([90], 70) → false',
        referenceSolution: `function checkEndpoints(scores: number[], minScore: number): boolean {\n  if (scores.length < 2) return false;\n  return scores[0] >= minScore && scores[scores.length - 1] >= minScore;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['checkEndpoints'], [
            { label: 'هر دو سمت قبول', input: [[80, 40, 90], 70], expected: true, multiArg: true },
            { label: 'انتها زیر حد نصاب', input: [[80, 95, 50], 70], expected: false, multiArg: true },
            { label: 'لیست تک‌عضوی', input: [[90], 70], expected: false, multiArg: true },
          ]),
      },
    },
  },

  'beg-ch-4': {
    chapterId: 'beg-ch-4',
    title: 'امتحان پایان فصل ۴: حلقه‌ها و کنترل جریان',
    subtitle: 'سنجش تسلط بر حلقه پیمایش، متغیر انباشتگر (Accumulator) و استفاده صحیح از continue و break.',
    xp: 60,
    questions: [
      {
        id: 'beg-ch-4-q1',
        question: 'تفاوت دستور break و continue در حلقه چیست؟',
        options: [
          'break کل حلقه را متوقف می‌کند، اما continue فقط به تکرار بعدی می‌پرد',
          'continue کل حلقه را متوقف می‌کند، اما break یکی در میان رد می‌کند',
          'هیچ فرقی ندارند',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۱۶ (break و continue)',
        explanation: 'break از حلقه خارج می‌شود و continue ادامه همان دور را رها کرده و سراغ آیتم بعدی می‌رود.',
      },
      {
        id: 'beg-ch-4-q2',
        question: 'چرا در جمع زدن عناصر یک لیست باید total = 0 را بیرون از حلقه بنویسیم؟',
        options: [
          'تا کد کوتاه‌تر شود',
          'چون اگر داخل حلقه باشد در هر تکرار دوباره صفر می‌شود',
          'چون داخل حلقه متغیر تعریف نمی‌شود',
        ],
        correctIndex: 1,
        reviewTopic: 'درس ۱۴ (شمارش در حلقه)',
        explanation: 'متغیر انباشتگر باید بیرون حلقه مقداردهی اولیه شود تا نتیجه دورهای قبلی حفظ گردد.',
      },
      {
        id: 'beg-ch-4-q3',
        question: 'در حلقه while چه خطایی می‌تواند باعث گیر کردن برنامه در حلقه بی‌نهایت شود؟',
        options: [
          'تغییر ندادن متغیر شرط داخل بدنه حلقه',
          'استفاده از print داخل حلقه',
          'داشتن کمتر از ۵ تکرار',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۱۵ (حلقه while)',
        explanation: 'در while تا زمانی که شرط True است تکرار ادامه دارد؛ پس متغیر کنترل باید به سمت پایان تغییر کند.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'جمع تا رسیدن به صفر (sum_until_stop)',
        taskDesc: 'روی لیست nums حلقه بزن: اگر به عدد 0 رسیدی با break حلقه را متوقف کن؛ اعداد منفی را با continue نادیده بگیر؛ بقیه اعداد مثبت را جمع بزن و برگردان.',
        requirements: [
          '[5, -2, 10, 0, 100] → 15 (چون -2 رد شده و در 0 متوقف می‌شود).',
        ],
        starterCode: `def sum_until_stop(nums):\n    total = 0\n    # for n in nums -> break on 0, continue on < 0, else add\n    `,
        placeholder: 'for n in nums:\n    if n == 0:\n        break\n    if n < 0:\n        continue\n    total += n\nreturn total',
        exampleHint: '[5, -2, 10, 0, 100] → 15',
        referenceSolution: `def sum_until_stop(nums):\n    total = 0\n    for n in nums:\n        if n == 0:\n            break\n        if n < 0:\n            continue\n        total += n\n    return total`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['sum_until_stop'], [
            { label: 'رد کردن منفی و توقف در صفر', input: [5, -2, 10, 0, 100], expected: 15 },
            { label: 'بدون صفر با منفی', input: [-1, -3, 4, 6], expected: 10 },
            { label: 'شروع با صفر', input: [0, 50], expected: 0 },
          ]),
      },
      javascript: {
        taskTitle: 'جمع تا رسیدن به صفر (sumUntilStop)',
        taskDesc: 'روی آرایه nums حلقه بزن: با دیدن 0 حلقه را break کن، اعداد منفی را با continue رد کن و مجموع مثبت‌های قبل از 0 را برگردان.',
        requirements: [
          '[5, -2, 10, 0, 100] → 15.',
        ],
        starterCode: `function sumUntilStop(nums) {\n  let total = 0;\n  // break on 0, continue on n < 0\n  return total;\n}`,
        placeholder: 'for (const n of nums) {\n  if (n === 0) break;\n  if (n < 0) continue;\n  total += n;\n}\nreturn total;',
        exampleHint: '[5, -2, 10, 0, 100] → 15',
        referenceSolution: `function sumUntilStop(nums) {\n  let total = 0;\n  for (const n of nums) {\n    if (n === 0) break;\n    if (n < 0) continue;\n    total += n;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['sumUntilStop'], [
            { label: 'رد کردن منفی و توقف در صفر', input: [5, -2, 10, 0, 100], expected: 15 },
            { label: 'بدون صفر با منفی', input: [-1, -3, 4, 6], expected: 10 },
            { label: 'شروع با صفر', input: [0, 50], expected: 0 },
          ]),
      },
      typescript: {
        taskTitle: 'جمع تا رسیدن به صفر (sumUntilStop)',
        taskDesc: 'تابع sumUntilStop(nums: number[]): number را طوری بنویس که در 0 متوقف شود، منفی‌ها را نادیده بگیرد و مجموع مثبت‌ها را برگرداند.',
        requirements: [
          '[5, -2, 10, 0, 100] → 15.',
        ],
        starterCode: `function sumUntilStop(nums: number[]): number {\n  let total = 0;\n  // break on 0, continue on n < 0\n  return total;\n}`,
        placeholder: 'for (const n of nums) {\n  if (n === 0) break;\n  if (n < 0) continue;\n  total += n;\n}\nreturn total;',
        exampleHint: '[5, -2, 10, 0, 100] → 15',
        referenceSolution: `function sumUntilStop(nums: number[]): number {\n  let total = 0;\n  for (const n of nums) {\n    if (n === 0) break;\n    if (n < 0) continue;\n    total += n;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['sumUntilStop'], [
            { label: 'رد کردن منفی و توقف در صفر', input: [5, -2, 10, 0, 100], expected: 15 },
            { label: 'بدون صفر با منفی', input: [-1, -3, 4, 6], expected: 10 },
            { label: 'شروع با صفر', input: [0, 50], expected: 0 },
          ]),
      },
    },
  },

  'beg-ch-5': {
    chapterId: 'beg-ch-5',
    title: 'امتحان جامع پایان مقدماتی (فصل ۵)',
    subtitle: 'با قبولی در این امتحان نهایی، نشان می‌دهی مبانی توابع، پارامتر پیش‌فرض و منطق را بلدی و مقطع پیشرفته باز می‌شود!',
    xp: 75,
    questions: [
      {
        id: 'beg-ch-5-q1',
        question: 'تفاوت کلیدی دستور return و چاپ (print/console.log) داخل یک تابع چیست؟',
        options: [
          'return خروجی واقعی را برای استفاده بعدی در برنامه برمی‌گرداند، اما print فقط نمایش می‌دهد',
          'print مقدار را ذخیره می‌کند اما return پاک می‌کند',
          'هر دو دقیقاً یک کار انجام می‌دهند',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۱۷ (توابع و return)',
        explanation: 'توابعی که فقط چاپ می‌کنند خروجی None/undefined دارند و نمی‌توان روی نتیجه آن‌ها محاسبه کرد.',
      },
      {
        id: 'beg-ch-5-q2',
        question: 'اگر در تعریف تابع یک پارامتر مقدار پیش‌فرض داشته باشد (مثلاً fee=5)، چه زمانی مقدار ۵ استفاده می‌شود؟',
        options: [
          'همیشه حتی اگر آرگومان دوم ارسال شود',
          'وقتی هنگام صدا زدن تابع آرگومان دوم فرستاده نشود',
          'فقط زمانی که لیست خالی باشد',
        ],
        correctIndex: 1,
        reviewTopic: 'درس ۱۸ (پارامتر پیش‌فرض)',
        explanation: 'مقدار پیش‌فرض فقط زمانی جایگزین می‌شود که فراخوانی تابع آن آرگومان را ارسال نکند.',
      },
      {
        id: 'beg-ch-5-q3',
        question: 'متغیری که داخل یک تابع تعریف می‌شود (Local Variable) کجا در دسترس است؟',
        options: [
          'در تمام فایل‌های پروژه',
          'فقط در محدوده (Scope) همان تابع',
          'بعد از اجرای برنامه برای همیشه ذخیره می‌ماند',
        ],
        correctIndex: 1,
        reviewTopic: 'درس ۱۹ (محدوده متغیرها)',
        explanation: 'متغیرهای محلی داخل تابع ساخته می‌شوند و بیرون از همان تابع قابل دسترسی نیستند.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'محاسبه فاکتور با کارمزد پیش‌فرض (calc_bill)',
        taskDesc: 'تابع calc_bill(amounts, fee=5) را بنویس: اگر amounts خالی بود یا مجموع آن صفر/کمتر بود 0 برگردان؛ در غیر این صورت مجموع مقادیر مثبت به علاوه fee را برگردان.',
        requirements: [
          'پارامتر fee باید مقدار پیش‌فرض 5 داشته باشد.',
          'calc_bill([40, 60]) → 105 و calc_bill([40, 60], 12) → 112 و calc_bill([]) → 0.',
        ],
        starterCode: `def calc_bill(amounts, fee=5):\n    # جمع مقادیر مثبت + fee (اگر مجموع <= 0 بود خروجی 0)\n    `,
        placeholder: 'total = 0\nfor x in amounts:\n    if x > 0:\n        total += x\nif total == 0:\n    return 0\nreturn total + fee',
        exampleHint: '([40, 60]) → 105  |  ([40, 60], 12) → 112',
        referenceSolution: `def calc_bill(amounts, fee=5):\n    total = 0\n    for x in amounts:\n        if x > 0:\n            total += x\n    if total <= 0:\n        return 0\n    return total + fee`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['calc_bill'], [
            { label: 'استفاده از کارمزد پیش‌فرض (۵)', input: [40, 60], expected: 105 },
            { label: 'کارمزد دلخواه (۱۲)', input: [[40, 60], 12], expected: 112, multiArg: true },
            { label: 'سبد خالی', input: [], expected: 0 },
          ]),
      },
      javascript: {
        taskTitle: 'محاسبه فاکتور با کارمزد پیش‌فرض (calcBill)',
        taskDesc: 'تابع calcBill(amounts, fee = 5) را طوری بنویس که مجموع اعداد مثبت آرایه را حساب کرده و اگر > 0 بود به علاوه fee کند، وگرنه 0 برگرداند.',
        requirements: [
          'fee = 5 به عنوان مقدار پیش‌فرض تعریف شود.',
        ],
        starterCode: `function calcBill(amounts, fee = 5) {\n  // sum positive amounts; return 0 if total <= 0 else total + fee\n}`,
        placeholder: 'let total = 0;\nfor (const x of amounts) if (x > 0) total += x;\nreturn total > 0 ? total + fee : 0;',
        exampleHint: '([40, 60]) → 105  |  ([40, 60], 12) → 112',
        referenceSolution: `function calcBill(amounts, fee = 5) {\n  let total = 0;\n  for (const x of amounts) {\n    if (x > 0) total += x;\n  }\n  return total > 0 ? total + fee : 0;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['calcBill'], [
            { label: 'استفاده از کارمزد پیش‌فرض (۵)', input: [40, 60], expected: 105 },
            { label: 'کارمزد دلخواه (۱۲)', input: [[40, 60], 12], expected: 112, multiArg: true },
            { label: 'سبد خالی', input: [], expected: 0 },
          ]),
      },
      typescript: {
        taskTitle: 'محاسبه فاکتور با کارمزد پیش‌فرض (calcBill)',
        taskDesc: 'تابع تایپ‌شده calcBill(amounts: number[], fee: number = 5): number را پیاده‌سازی کن.',
        requirements: [
          'مقدار پیش‌فرض fee = 5 و کنترل سبد خالی (خروجی 0).',
        ],
        starterCode: `function calcBill(amounts: number[], fee: number = 5): number {\n  // sum positive amounts; return 0 if empty\n  return 0;\n}`,
        placeholder: 'let total = 0;\nfor (const x of amounts) if (x > 0) total += x;\nreturn total > 0 ? total + fee : 0;',
        exampleHint: '([40, 60]) → 105  |  ([40, 60], 12) → 112',
        referenceSolution: `function calcBill(amounts: number[], fee: number = 5): number {\n  let total = 0;\n  for (const x of amounts) {\n    if (x > 0) total += x;\n  }\n  return total > 0 ? total + fee : 0;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['calcBill'], [
            { label: 'استفاده از کارمزد پیش‌فرض (۵)', input: [40, 60], expected: 105 },
            { label: 'کارمزد دلخواه (۱۲)', input: [[40, 60], 12], expected: 112, multiArg: true },
            { label: 'سبد خالی', input: [], expected: 0 },
          ]),
      },
    },
  },

  'adv-ch-1': {
    chapterId: 'adv-ch-1',
    title: 'امتحان پایان فصل ۱ پیشرفته: دیکشنری و تبدیل داده',
    subtitle: 'ارزیابی کار با آبجکت‌ها/دیکشنری‌ها، داده‌های تودرتو و جمع‌بندی Map/Filter/Reduce.',
    xp: 70,
    questions: [
      {
        id: 'adv-ch-1-q1',
        question: 'مزیت اصلی دسترسی ایمن با get(key, default) یا ?? 0 چیست؟',
        options: [
          'سرعت اینترنت را بیشتر می‌کند',
          'جلوی خطای KeyError یا اضافه شدن NaN هنگام نبودن کلید را می‌گیرد',
          'کلیدها را خودکار حذف می‌کند',
        ],
        correctIndex: 1,
        reviewTopic: 'درس ۱ پیشرفته (دیکشنری و دسترسی ایمن)',
        explanation: 'وقتی کلیدی وجود ندارد، با مقدار پیش‌فرض امن برنامه بدون کرش مقدار درست برمی‌گرداند.',
      },
      {
        id: 'adv-ch-1-q2',
        question: 'اگر آرایه اولیه را تغییر ندهیم و فقط آیتم‌های واجد شرایط را در یک آرایه جدید بگذاریم، به چه مفهومی پایبند بوده‌ایم؟',
        options: ['Immutability (تغییرناپذیری داده ورودی)', 'Infinite Loop', 'Global Scope'],
        correctIndex: 0,
        reviewTopic: 'درس ۳ پیشرفته (Filter و Map)',
        explanation: 'در معماری تمیز، ورودی تابع دستکاری نمی‌شود و نتیجه جدید ساخته می‌شود.',
      },
      {
        id: 'adv-ch-1-q3',
        question: 'چرا در reduce همیشه مقدار اولیه آکومولاتور (مثلاً 0) را صریح می‌دهیم؟',
        options: [
          'تا اگر آرایه ورودی خالی بود هم خروجی معتبر 0 برگردد و خطا ندهد',
          'تا اولین آیتم آرایه دو بار حساب شود',
          'فقط برای زیبایی کد است',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۴ پیشرفته (تجمیع Reduce)',
        explanation: 'فراخوانی reduce روی آرایه خالی بدون مقدار اولیه باعث TypeError می‌شود.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'جمع خرید مشتریان ویژه (total_vip_spend)',
        taskDesc: 'لیستی از سفارش‌ها دارید که هر سفارش فیلدهای tier، price و qty دارد. مجموع مبلغ (price * qty) سفارش‌هایی را برگردان که tier آن‌ها دقیقاً "vip" است.',
        requirements: [
          'از پیمایش فیلترشده روی سفارش‌ها و ضرب price در qty استفاده کن.',
        ],
        starterCode: `def total_vip_spend(orders):\n    # فقط سفارش‌های tier == "vip" را در قیمت*تعداد جمع بزن\n    `,
        placeholder: 'return sum(o["price"] * o["qty"] for o in orders if o.get("tier") == "vip")',
        exampleHint: '[{tier:"vip",price:50,qty:2}, {tier:"free",price:90,qty:1}] → 100',
        referenceSolution: `def total_vip_spend(orders):\n    total = 0\n    for o in orders:\n        if o.get("tier") == "vip":\n            total += o["price"] * o["qty"]\n    return total`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['total_vip_spend'], [
            {
              label: 'ترکیب VIP و عادی',
              input: [
                { tier: 'vip', price: 50, qty: 2 },
                { tier: 'free', price: 90, qty: 1 },
                { tier: 'vip', price: 30, qty: 3 },
              ],
              expected: 190,
            },
            { label: 'بدون سفارش VIP', input: [{ tier: 'free', price: 20, qty: 2 }], expected: 0 },
          ]),
      },
      javascript: {
        taskTitle: 'جمع خرید مشتریان ویژه (totalVipSpend)',
        taskDesc: 'مجموع price * qty را برای سفارش‌هایی که tier آن‌ها برابر "vip" است محاسبه و برگردان.',
        requirements: [
          'از filter و reduce یا حلقه تمیز استفاده کن.',
        ],
        starterCode: `function totalVipSpend(orders) {\n  // sum price * qty for orders where tier === 'vip'\n}`,
        placeholder: 'return orders.filter((o) => o.tier === "vip").reduce((s, o) => s + o.price * o.qty, 0);',
        exampleHint: '[{tier:"vip",price:50,qty:2}, {tier:"free",price:90,qty:1}] → 100',
        referenceSolution: `function totalVipSpend(orders) {\n  return orders\n    .filter((o) => o.tier === 'vip')\n    .reduce((sum, o) => sum + o.price * o.qty, 0);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['totalVipSpend'], [
            {
              label: 'ترکیب VIP و عادی',
              input: [
                { tier: 'vip', price: 50, qty: 2 },
                { tier: 'free', price: 90, qty: 1 },
                { tier: 'vip', price: 30, qty: 3 },
              ],
              expected: 190,
            },
            { label: 'بدون سفارش VIP', input: [{ tier: 'free', price: 20, qty: 2 }], expected: 0 },
          ]),
      },
      typescript: {
        taskTitle: 'جمع خرید مشتریان ویژه (totalVipSpend)',
        taskDesc: 'تابع تایپ‌شده totalVipSpend(orders) را برای جمع سفارش‌های "vip" بنویس.',
        requirements: [
          'پشتیبانی از آرایه خالی یا بدون VIP (خروجی 0).',
        ],
        starterCode: `function totalVipSpend(orders: Array<{ tier: string; price: number; qty: number }>): number {\n  // filter vip & sum price * qty\n  return 0;\n}`,
        placeholder: 'return orders.filter((o) => o.tier === "vip").reduce((s, o) => s + o.price * o.qty, 0);',
        exampleHint: '[{tier:"vip",price:50,qty:2}] → 100',
        referenceSolution: `function totalVipSpend(orders: Array<{ tier: string; price: number; qty: number }>): number {\n  return orders\n    .filter((o) => o.tier === 'vip')\n    .reduce((sum, o) => sum + o.price * o.qty, 0);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['totalVipSpend'], [
            {
              label: 'ترکیب VIP و عادی',
              input: [
                { tier: 'vip', price: 50, qty: 2 },
                { tier: 'free', price: 90, qty: 1 },
                { tier: 'vip', price: 30, qty: 3 },
              ],
              expected: 190,
            },
            { label: 'بدون سفارش VIP', input: [{ tier: 'free', price: 20, qty: 2 }], expected: 0 },
          ]),
      },
    },
  },

  'adv-ch-2': {
    chapterId: 'adv-ch-2',
    title: 'امتحان پایان فصل ۲ پیشرفته: مرتب‌سازی، رشته و ماتریس',
    subtitle: 'ترکیب فیلترکردن، مرتب‌سازی نزولی روی اشیا و تمیزسازی متن برای ساخت گزارش تمیز.',
    xp: 75,
    questions: [
      {
        id: 'adv-ch-2-q1',
        question: 'در جاوااسکریپت و تایپ‌اسکریپت متد .sort() بدون کپی کردن آرایه چه اثری دارد؟',
        options: [
          'آرایه اصلی را درجا (In-place) تغییر می‌دهد، پس بهتر است روی کپی یا بعد از .filter() صدا زده شود',
          'همیشه یک آرایه جدید می‌سازد',
          'فقط رشته‌ها را مرتب می‌کند',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۵ پیشرفته (مرتب‌سازی چندکلیدی)',
        explanation: '.sort() در JS آرایه را mutate می‌کند، برعکس sorted() در پایتون که لیست جدید برمی‌گرداند.',
      },
      {
        id: 'adv-ch-2-q2',
        question: 'اگر در جستجو و اعتبارسنجی رمز یا برچسب چند شرط لازم باشد، چه الگویی خواناترین کد را می‌سازد؟',
        options: [
          'شکستن شرط‌ها یا استفاده از متدهای استاندارد رشته قبل از مقایسه',
          'نوشتن ۱۰ if تو در تو در یک خط',
          'چاپ کردن خطا و نادیده گرفتن خروجی',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۷ پیشرفته (اعتبارسنجی)',
        explanation: 'تجزیه شرط‌ها به گام‌های شفاف، خوانایی و نگهداری کد را بالا می‌برد.',
      },
      {
        id: 'adv-ch-2-q3',
        question: 'در پیمایش یک ماتریس (لیستِ لیست‌ها)، ترتیب حلقه‌های تودرتو چطور است؟',
        options: [
          'حلقه بیرونی روی سطرها (row) و حلقه درونی روی ستون‌ها (cell)',
          'فقط یک حلقه روی ستون اول',
          'ابتدا آخرین سطر چاپ می‌شود',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۸ پیشرفته (ماتریس ۲بعدی)',
        explanation: 'هر عنصر آرایه بیرونی یک سطر است و با حلقه داخلی به تک‌تک خانه‌های آن سطر دسترسی داریم.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'برترین‌های آزمون (high_scorers)',
        taskDesc: 'لیست students (دارای name و score) و min_score داده می‌شود. دانش‌آموزانی با score >= min_score را انتخاب کن، بر اساس score از زیاد به کم مرتب کن و فقط name تمیزشده (strip) آن‌ها را برگردان.',
        requirements: [
          'خط لوله: فیلتر → مرتب نزولی (sorted با key و reverse=True) → استخراج name.strip().',
        ],
        starterCode: `def high_scorers(students, min_score):\n    # فیلتر >= min_score، مرتب نزولی بر اساس score، خروجی لیست نام‌های تمیز\n    `,
        placeholder: 'passed = [s for s in students if s["score"] >= min_score]\nordered = sorted(passed, key=lambda s: s["score"], reverse=True)\nreturn [s["name"].strip() for s in ordered]',
        exampleHint: '([{name:" Ali ",score:92},{name:"Reza",score:85}], 80) → ["Ali","Reza"]',
        referenceSolution: `def high_scorers(students, min_score):\n    passed = [s for s in students if s["score"] >= min_score]\n    ordered = sorted(passed, key=lambda s: s["score"], reverse=True)\n    return [s["name"].strip() for s in ordered]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['high_scorers'], [
            {
              label: 'فیلتر، مرتب‌سازی و تمیزکاری نام',
              input: [
                [
                  { name: '  Ali ', score: 92 },
                  { name: 'Sara', score: 65 },
                  { name: ' Reza ', score: 85 },
                ],
                80,
              ],
              expected: ['Ali', 'Reza'],
              multiArg: true,
            },
            { label: 'هیچ‌کس قبول نشده', input: [[{ name: 'Nima', score: 50 }], 70], expected: [], multiArg: true },
          ]),
      },
      javascript: {
        taskTitle: 'برترین‌های آزمون (highScorers)',
        taskDesc: 'دانش‌آموزانی با score >= minScore را فیلتر کن، به ترتیب نزولی score مرتب کن و نام‌های trim‌شده آن‌ها را برگردان.',
        requirements: [
          'ترکیب filter → sort((a, b) => b.score - a.score) → map.',
        ],
        starterCode: `function highScorers(students, minScore) {\n  // filter >= minScore, sort desc by score, map trimmed name\n}`,
        placeholder: 'return students.filter((s) => s.score >= minScore).sort((a, b) => b.score - a.score).map((s) => s.name.trim());',
        exampleHint: '([{name:" Ali ",score:92},{name:"Reza",score:85}], 80) → ["Ali","Reza"]',
        referenceSolution: `function highScorers(students, minScore) {\n  return students\n    .filter((s) => s.score >= minScore)\n    .sort((a, b) => b.score - a.score)\n    .map((s) => s.name.trim());\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['highScorers'], [
            {
              label: 'فیلتر، مرتب‌سازی و تمیزکاری نام',
              input: [
                [
                  { name: '  Ali ', score: 92 },
                  { name: 'Sara', score: 65 },
                  { name: ' Reza ', score: 85 },
                ],
                80,
              ],
              expected: ['Ali', 'Reza'],
              multiArg: true,
            },
            { label: 'هیچ‌کس قبول نشده', input: [[{ name: 'Nima', score: 50 }], 70], expected: [], multiArg: true },
          ]),
      },
      typescript: {
        taskTitle: 'برترین‌های آزمون (highScorers)',
        taskDesc: 'تابع highScorers(students, minScore): string[] را برای استخراج نام برترین‌ها پیاده‌سازی کن.',
        requirements: [
          'فیلتر، مرتب نزولی بر اساس امتیاز، trim نام‌ها.',
        ],
        starterCode: `function highScorers(students: Array<{ name: string; score: number }>, minScore: number): string[] {\n  // filter -> sort desc -> map trim\n  return [];\n}`,
        placeholder: 'return students.filter((s) => s.score >= minScore).sort((a, b) => b.score - a.score).map((s) => s.name.trim());',
        exampleHint: '([{name:" Ali ",score:92}], 80) → ["Ali"]',
        referenceSolution: `function highScorers(students: Array<{ name: string; score: number }>, minScore: number): string[] {\n  return students\n    .filter((s) => s.score >= minScore)\n    .sort((a, b) => b.score - a.score)\n    .map((s) => s.name.trim());\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['highScorers'], [
            {
              label: 'فیلتر، مرتب‌سازی و تمیزکاری نام',
              input: [
                [
                  { name: '  Ali ', score: 92 },
                  { name: 'Sara', score: 65 },
                  { name: ' Reza ', score: 85 },
                ],
                80,
              ],
              expected: ['Ali', 'Reza'],
              multiArg: true,
            },
            { label: 'هیچ‌کس قبول نشده', input: [[{ name: 'Nima', score: 50 }], 70], expected: [], multiArg: true },
          ]),
      },
    },
  },

  'adv-ch-3': {
    chapterId: 'adv-ch-3',
    title: 'امتحان پایان فصل ۳ پیشرفته: مجموعه، فراوانی و گروه‌بندی',
    subtitle: 'سنجش استفاده از جدول هش (دیکشنری/آبجکت) برای شمارش فراوانی و عملیات سریع O(1).',
    xp: 80,
    questions: [
      {
        id: 'adv-ch-3-q1',
        question: 'مزیت اصلی Set نسبت به جستجوی تکراری درون آرایه چیست؟',
        options: [
          'بررسی عضویت در Set از مرتبه O(1) و بسیار سریع‌تر از O(n) در آرایه است',
          'Set ترتیب را همیشه برعکس می‌کند',
          'Set فقط اعداد منفی ذخیره می‌کند',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۹ پیشرفته (Set و حذف تکرار)',
        explanation: 'Set بر پایه ساختار هش کار می‌کند و بررسی وجود یک مقدار در آن در زمان ثابت انجام می‌شود.',
      },
      {
        id: 'adv-ch-3-q2',
        question: 'اگر بخواهیم با حفظ ترتیب اولیه، موارد تکراری را حذف کنیم کدام ترکیب درست است؟',
        options: [
          'یک Set برای seen نگه داریم و هنگام پیدا شدن آیتم جدید آن را به آرایه خروجی اضافه کنیم',
          'فقط لیست را مرتب کنیم',
          'هر دو خانه را یکی در میان پاک کنیم',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۱۰ پیشرفته (حذف تکرار با حفظ ترتیب)',
        explanation: 'Set چک کردن تکراری را سریع می‌کند و لیست خروجی ترتیب اصلی را حفظ می‌نماید.',
      },
      {
        id: 'adv-ch-3-q3',
        question: 'در الگوی Frequency Map برای شمارش تکرار کلمات از چه ساختاری استفاده می‌کنیم؟',
        options: [
          'دیکشنری / آبجکت که کلید آن کلمه و مقدارش تعداد تکرار است',
          'دو حلقه تو در تو برای هر کلمه',
          'یک متغیر بولین',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۱۱ پیشرفته (شمارشگر فراوانی)',
        explanation: 'جدول فراوانی با یک بار پیمایش O(n) تمام تکرارها را ثبت می‌کند.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'پرتکرارترین برچسب (most_frequent_tag)',
        taskDesc: 'لیستی از رشته‌های برچسب (tags) داده می‌شود؛ پرتکرارترین برچسب را پیدا کن و برگردان. اگر لیست خالی بود رشته خالی "" برگردان.',
        requirements: [
          'از دیکشنری counts برای شمارش و سپس پیدا کردن کلید با بیشترین مقدار استفاده کن.',
        ],
        starterCode: `def most_frequent_tag(tags):\n    # با دیکشنری تعداد هر تگ را بشمار و پرتکرارترین را برگردان\n    `,
        placeholder: 'if not tags:\n    return ""\ncounts = {}\nfor t in tags:\n    counts[t] = counts.get(t, 0) + 1\nbest_tag = ""\nbest_count = 0\nfor k, v in counts.items():\n    if v > best_count:\n        best_count = v\n        best_tag = k\nreturn best_tag',
        exampleHint: '["js", "py", "js", "ts", "js"] → "js"',
        referenceSolution: `def most_frequent_tag(tags):\n    if not tags:\n        return ""\n    counts = {}\n    for t in tags:\n        counts[t] = counts.get(t, 0) + 1\n    best_tag = ""\n    best_count = 0\n    for k, v in counts.items():\n        if v > best_count:\n            best_count = v\n            best_tag = k\n    return best_tag`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['most_frequent_tag'], [
            { label: 'پرتکرارترین تگ', input: ['js', 'py', 'js', 'ts', 'js'], expected: 'js' },
            { label: 'تگ دوم بیشتر', input: ['api', 'db', 'db'], expected: 'db' },
            { label: 'لیست خالی', input: [], expected: '' },
          ]),
      },
      javascript: {
        taskTitle: 'پرتکرارترین برچسب (mostFrequentTag)',
        taskDesc: 'پرتکرارترین برچسب در آرایه tags را پیدا کرده و برگردان (در صورت خالی بودن آرایه، "" برگردان).',
        requirements: [
          'شمارش با آبجکت یا Map و یافتن بیشترین تکرار.',
        ],
        starterCode: `function mostFrequentTag(tags) {\n  // return the most frequent tag or "" if empty\n}`,
        placeholder: 'const counts = {};\nlet best = "";\nlet max = 0;\nfor (const t of tags) {\n  counts[t] = (counts[t] ?? 0) + 1;\n  if (counts[t] > max) { max = counts[t]; best = t; }\n}\nreturn best;',
        exampleHint: '["js", "py", "js", "ts", "js"] → "js"',
        referenceSolution: `function mostFrequentTag(tags) {\n  const counts = {};\n  let best = '';\n  let max = 0;\n  for (const t of tags) {\n    counts[t] = (counts[t] ?? 0) + 1;\n    if (counts[t] > max) {\n      max = counts[t];\n      best = t;\n    }\n  }\n  return best;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['mostFrequentTag'], [
            { label: 'پرتکرارترین تگ', input: ['js', 'py', 'js', 'ts', 'js'], expected: 'js' },
            { label: 'تگ دوم بیشتر', input: ['api', 'db', 'db'], expected: 'db' },
            { label: 'لیست خالی', input: [], expected: '' },
          ]),
      },
      typescript: {
        taskTitle: 'پرتکرارترین برچسب (mostFrequentTag)',
        taskDesc: 'تابع تایپ‌شده mostFrequentTag(tags: string[]): string را پیاده‌سازی کن.',
        requirements: [
          'شمارش فراوانی و بازگرداندن پرتکرارترین برچسب یا "".',
        ],
        starterCode: `function mostFrequentTag(tags: string[]): string {\n  // return most frequent tag or ""\n  return "";\n}`,
        placeholder: 'const counts: Record<string, number> = {};\nlet best = "";\nlet max = 0;\nfor (const t of tags) {\n  counts[t] = (counts[t] ?? 0) + 1;\n  if (counts[t] > max) { max = counts[t]; best = t; }\n}\nreturn best;',
        exampleHint: '["js", "py", "js", "ts", "js"] → "js"',
        referenceSolution: `function mostFrequentTag(tags: string[]): string {\n  const counts: Record<string, number> = {};\n  let best = '';\n  let max = 0;\n  for (const t of tags) {\n    counts[t] = (counts[t] ?? 0) + 1;\n    if (counts[t] > max) {\n      max = counts[t];\n      best = t;\n    }\n  }\n  return best;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['mostFrequentTag'], [
            { label: 'پرتکرارترین تگ', input: ['js', 'py', 'js', 'ts', 'js'], expected: 'js' },
            { label: 'تگ دوم بیشتر', input: ['api', 'db', 'db'], expected: 'db' },
            { label: 'لیست خالی', input: [], expected: '' },
          ]),
      },
    },
  },

  'adv-ch-4': {
    chapterId: 'adv-ch-4',
    title: 'امتحان نهایی پیشرفته (فصل ۴): الگوهای مهندسی',
    subtitle: 'آزمون پایانی GODWAP — ترکیب Guard Clauses، اعتبارسنجی تراکنش‌ها و پیاده‌سازی یک موتور حالت واقعی.',
    xp: 100,
    questions: [
      {
        id: 'adv-ch-4-q1',
        question: 'الگوی Guard Clause (خروج زودهنگام) در اول تابع چه کمکی می‌کند؟',
        options: [
          'موارد نامعتبر یا مرزی را همان ابتدا رد می‌کند تا کد اصلی تمیز و بدون تودرتویی باشد',
          'سرعت تایپ کردن را کم می‌کند',
          'تمام خطاها را پنهان می‌سازد',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۱۳ پیشرفته (نگهبان خطا)',
        explanation: 'با بررسی سریع حالات مرزی در ابتدای حلقه یا تابع، کد اصلی بسیار خواناتر می‌شود.',
      },
      {
        id: 'adv-ch-4-q2',
        question: 'الگوی Two Pointers روی آرایه مرتب شده معمولاً پیچیدگی زمانی را به چه مرتبه‌ای کاهش می‌دهد؟',
        options: ['O(n²)', 'O(n)', 'O(2ⁿ)'],
        correctIndex: 1,
        reviewTopic: 'درس ۱۴ پیشرفته (اشاره‌گر دوتایی)',
        explanation: 'دو اشاره‌گر از دو طرف آرایه به سمت هم می‌آیند و مسئله را در یک گذر O(n) حل می‌کنند.',
      },
      {
        id: 'adv-ch-4-q3',
        question: 'در طراحی یک موتور کیف‌پول (Wallet Engine) چرا باید تراکنش‌های برداشت بیش از موجودی را مسدود کرد؟',
        options: [
          'برای حفظ وضعیت معتبر سیستم (Invariant) تا موجودی هرگز منفی نشود',
          'چون جمع کردن اعداد مثبت سخت‌تر است',
          'برای اینکه موجودی همیشه دو برابر شود',
        ],
        correctIndex: 0,
        reviewTopic: 'درس ۱۵ و ۱۶ پیشرفته (پردازشگر رویداد و موتور)',
        explanation: 'حفظ قوانین تجاری مثل غیرمنفی بودن موجودی، قلب منطق بک‌اند است.',
      },
    ],
    byLanguage: {
      python: {
        taskTitle: 'موتور کیف پول مالی (process_wallet)',
        taskDesc: 'لیست تراکنش‌های txs (شامل type و amount) و موجودی اولیه initial_balance=0 داده می‌شود: تراکنش با amount <= 0 نادیده بگیر؛ deposit را به موجودی اضافه کن؛ و withdraw را فقط وقتی کم کن که balance >= amount باشد.',
        requirements: [
          'initial_balance دارای مقدار پیش‌فرض 0 باشد.',
          'موجودی هرگز نباید منفی شود و مبلغ‌های <= 0 باید رد شوند.',
        ],
        starterCode: `def process_wallet(txs, initial_balance=0):\n    balance = initial_balance\n    # handle deposit, guarded withdraw, ignore amount <= 0\n    `,
        placeholder: 'for tx in txs:\n    amt = tx.get("amount", 0)\n    if amt <= 0:\n        continue\n    if tx.get("type") == "deposit":\n        balance += amt\n    elif tx.get("type") == "withdraw" and balance >= amt:\n        balance -= amt\nreturn balance',
        exampleHint: '([{type:"deposit",amount:100},{type:"withdraw",amount:40}], 10) → 70',
        referenceSolution: `def process_wallet(txs, initial_balance=0):\n    balance = initial_balance\n    for tx in txs:\n        amt = tx.get("amount", 0)\n        if amt <= 0:\n            continue\n        if tx.get("type") == "deposit":\n            balance += amt\n        elif tx.get("type") == "withdraw" and balance >= amt:\n            balance -= amt\n    return balance`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['process_wallet'], [
            {
              label: 'واریز، برداشت و نادیده‌گرفتن مبلغ نامعتبر',
              input: [
                [
                  { type: 'deposit', amount: 100 },
                  { type: 'withdraw', amount: 40 },
                  { type: 'withdraw', amount: 80 },
                  { type: 'deposit', amount: -20 },
                ],
                10,
              ],
              expected: 70,
              multiArg: true,
            },
            { label: 'جلوگیری از برداشت بیش از موجودی با پیش‌فرض ۰', input: [{ type: 'withdraw', amount: 25 }], expected: 0 },
          ]),
      },
      javascript: {
        taskTitle: 'موتور کیف پول مالی (processWallet)',
        taskDesc: 'تراکنش‌های txs را از روی initialBalance = 0 پردازش کن: مبلغ <= 0 نادیده گرفته شود، deposit اضافه شود و withdraw فقط در صورت کافی بودن موجودی کم شود.',
        requirements: [
          'initialBalance = 0 به عنوان پیش‌فرض.',
        ],
        starterCode: `function processWallet(txs, initialBalance = 0) {\n  let balance = initialBalance;\n  // process deposit & guarded withdraw\n  return balance;\n}`,
        placeholder: 'for (const tx of txs) {\n  if (tx.amount <= 0) continue;\n  if (tx.type === "deposit") balance += tx.amount;\n  else if (tx.type === "withdraw" && balance >= tx.amount) balance -= tx.amount;\n}\nreturn balance;',
        exampleHint: '([{type:"deposit",amount:100},{type:"withdraw",amount:40}], 10) → 70',
        referenceSolution: `function processWallet(txs, initialBalance = 0) {\n  let balance = initialBalance;\n  for (const tx of txs) {\n    if (tx.amount <= 0) continue;\n    if (tx.type === 'deposit') {\n      balance += tx.amount;\n    } else if (tx.type === 'withdraw' && balance >= tx.amount) {\n      balance -= tx.amount;\n    }\n  }\n  return balance;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['processWallet'], [
            {
              label: 'واریز، برداشت و نادیده‌گرفتن مبلغ نامعتبر',
              input: [
                [
                  { type: 'deposit', amount: 100 },
                  { type: 'withdraw', amount: 40 },
                  { type: 'withdraw', amount: 80 },
                  { type: 'deposit', amount: -20 },
                ],
                10,
              ],
              expected: 70,
              multiArg: true,
            },
            { label: 'جلوگیری از برداشت بیش از موجودی با پیش‌فرض ۰', input: [{ type: 'withdraw', amount: 25 }], expected: 0 },
          ]),
      },
      typescript: {
        taskTitle: 'موتور کیف پول مالی (processWallet)',
        taskDesc: 'تابع processWallet را با تایپ تراکنش‌ها و محافظ جلوگیری از موجودی منفی پیاده‌سازی کن.',
        requirements: [
          'مقدار پیش‌فرض initialBalance = 0 و نگهبان amount <= 0.',
        ],
        starterCode: `function processWallet(txs: Array<{ type: string; amount: number }>, initialBalance: number = 0): number {\n  let balance = initialBalance;\n  // process deposit & guarded withdraw\n  return balance;\n}`,
        placeholder: 'for (const tx of txs) {\n  if (tx.amount <= 0) continue;\n  if (tx.type === "deposit") balance += tx.amount;\n  else if (tx.type === "withdraw" && balance >= tx.amount) balance -= tx.amount;\n}\nreturn balance;',
        exampleHint: '([{type:"deposit",amount:100},{type:"withdraw",amount:40}], 10) → 70',
        referenceSolution: `function processWallet(txs: Array<{ type: string; amount: number }>, initialBalance: number = 0): number {\n  let balance = initialBalance;\n  for (const tx of txs) {\n    if (tx.amount <= 0) continue;\n    if (tx.type === 'deposit') {\n      balance += tx.amount;\n    } else if (tx.type === 'withdraw' && balance >= tx.amount) {\n      balance -= tx.amount;\n    }\n  }\n  return balance;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['processWallet'], [
            {
              label: 'واریز، برداشت و نادیده‌گرفتن مبلغ نامعتبر',
              input: [
                [
                  { type: 'deposit', amount: 100 },
                  { type: 'withdraw', amount: 40 },
                  { type: 'withdraw', amount: 80 },
                  { type: 'deposit', amount: -20 },
                ],
                10,
              ],
              expected: 70,
              multiArg: true,
            },
            { label: 'جلوگیری از برداشت بیش از موجودی با پیش‌فرض ۰', input: [{ type: 'withdraw', amount: 25 }], expected: 0 },
          ]),
      },
    },
  },
};

export const CHAPTER_EXAMS: Record<string, ChapterExam> = Object.fromEntries(
  Object.entries(BASE_CHAPTER_EXAMS).map(([chapterId, raw]) => {
    const extra = GO_RUST_CHAPTER_EXAMS[chapterId];
    const merged: ChapterExam = {
      ...raw,
      byLanguage: {
        ...raw.byLanguage,
        go: extra.go,
        rust: extra.rust,
      },
    };
    return [chapterId, merged];
  }),
);
