import {
  evaluateBeginnerFunction,
  evaluateScriptStdout,
  evaluateScriptVariables,
  type BeginnerEvaluation,
  type BeginnerLanguage,
  type LessonLanguage,
} from '../utils/beginnerEvaluator';
import { EXTRA_BEGINNER_LESSONS } from './beginnerLessonsExtra';
import { GO_RUST_BEGINNER_CONTENT } from './goRustBeginnerLessons';
import { enrichLesson } from './lessonDepth';

export interface LanguageMeta {
  id: LessonLanguage;
  label: string;
  persianName: string;
  badge: string;
  description: string;
  bestFor: string;
  extension: string;
  trackId: string;
  accentClass: string;
  borderClass: string;
  bgClass: string;
}

export const BEGINNER_LANGUAGES: LanguageMeta[] = [
  {
    id: 'python',
    label: 'Python',
    persianName: 'پایتون',
    badge: 'پیشنهادی برای شروع از صفر',
    description: 'خواناترین و نزدیک‌ترین زبان به زبان انگلیسی؛ بدون علامت‌های اضافه.',
    bestFor: 'مبتدیان، اتوماسیون، داده و هوش مصنوعی',
    extension: 'py',
    trackId: 'python',
    accentClass: 'text-primary',
    borderClass: 'border-primary/45 hover:border-primary',
    bgClass: 'bg-primary-container/30',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    persianName: 'جاوااسکریپت',
    badge: 'زبان وب و مرورگر',
    description: 'زبان اصلی ساخت سایت‌ها و اپلیکیشن‌های تعاملی؛ نتیجه را همان لحظه می‌بینی.',
    bestFor: 'فرانت‌اند، وب‌اپلیکیشن و بک‌اند (Node.js)',
    extension: 'js',
    trackId: 'typescript',
    accentClass: 'text-secondary',
    borderClass: 'border-secondary/45 hover:border-secondary',
    bgClass: 'bg-secondary-container/30',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    persianName: 'تایپ‌اسکریپت',
    badge: 'جاوااسکریپت امن با نوع داده',
    description: 'مثل جاوااسکریپت است اما نوع هر داده (عدد، متن، بولین) را شفاف مشخص می‌کند.',
    bestFor: 'پروژه‌های بزرگ وب، React و کار تیمی',
    extension: 'ts',
    trackId: 'typescript',
    accentClass: 'text-violet-neon',
    borderClass: 'border-violet-neon/45 hover:border-violet-neon',
    bgClass: 'bg-tertiary-container/35',
  },
  {
    id: 'go',
    label: 'Go',
    persianName: 'گو (Golang)',
    badge: 'زبان مدرن ابری و همگام',
    description: 'سریع، مینیمال و قدرتمند برای سیستم‌های توزیع‌شده و میکروسرویس‌ها.',
    bestFor: 'بک‌اند، سیستم‌های مقیاس‌پذیر و ابزارهای ابری',
    extension: 'go',
    trackId: 'typescript',
    accentClass: 'text-cyan-400',
    borderClass: 'border-cyan-500/45 hover:border-cyan-400',
    bgClass: 'bg-cyan-950/30',
  },
  {
    id: 'rust',
    label: 'Rust',
    persianName: 'راست (Rust)',
    badge: 'امنیت حافظه و سرعت بالا',
    description: 'بدون زباله‌روب (Garbage Collector) با کنترل دقیق حافظه و عملکرد بی‌نظیر.',
    bestFor: 'سیستم‌های حیاتی، وب‌آسِمبلی و موتورهای بازی',
    extension: 'rs',
    trackId: 'typescript',
    accentClass: 'text-orange-400',
    borderClass: 'border-orange-500/45 hover:border-orange-400',
    bgClass: 'bg-orange-950/30',
  },
];

export interface LineBreakdownItem {
  token: string;
  meaning: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type VisualAidType =
  | 'types'
  | 'operators'
  | 'condition'
  | 'array'
  | 'loop'
  | 'function'
  | 'strings'
  | 'dict'
  | 'sorting';

export interface LanguageLessonContent {
  codeSnippet: string;
  snippetOutput: string;
  lineBreakdown: LineBreakdownItem[];
  pitfall: string;
  taskTitle: string;
  taskDesc: string;
  steps: string[];
  starterCode: string;
  placeholder: string;
  exampleHint: string;
  hint: string;
  referenceSolution: string;
  evaluate: (code: string) => BeginnerEvaluation;
}

export type CoreLessonLanguage = 'python' | 'javascript' | 'typescript';

export interface ZeroToOneLesson {
  id: string;
  order: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  analogy: string;
  explanation: string;
  visualAid?: VisualAidType;
  keyRules?: string[];
  traceSteps?: Array<{ step: string; state: string }>;
  quiz: QuizQuestion;
  quizzes?: QuizQuestion[];
  xp: number;
  byLanguage: Record<LessonLanguage, LanguageLessonContent>;
}

export type RawZeroToOneLesson = Omit<ZeroToOneLesson, 'byLanguage'> & {
  byLanguage: Record<CoreLessonLanguage, LanguageLessonContent>;
};

const checkType = (
  val: unknown,
  exists: boolean,
  expected: 'int' | 'float' | 'str' | 'bool',
  label: string,
) => {
  if (!exists) return { passed: false, detail: `متغیر ${label} ساخته نشده` };
  if (expected === 'int') {
    const ok = typeof val === 'number' && Number.isInteger(val);
    return {
      passed: ok,
      detail: ok ? `عدد صحیح (${val})` : `مقدار ${JSON.stringify(val)} عدد صحیح بدون اعشار نیست`,
    };
  }
  if (expected === 'float') {
    const ok = typeof val === 'number' && !Number.isInteger(val);
    return {
      passed: ok,
      detail: ok ? `عدد اعشاری (${val})` : `یک عدد اعشاری مثل 19.5 بده (فعلی: ${JSON.stringify(val)})`,
    };
  }
  if (expected === 'str') {
    const ok = typeof val === 'string' && val.trim().length > 0;
    return {
      passed: ok,
      detail: ok ? `رشته متنی ("${val}")` : `باید یک متن غیرخالی داخل گیومه ("...") باشد`,
    };
  }
  const ok = typeof val === 'boolean';
  return {
    passed: ok,
    detail: ok ? `بولین (${String(val)})` : `باید مقدار درست/نادرست (بدون گیومه) باشد`,
  };
};

const CORE_BEGINNER_LESSONS: RawZeroToOneLesson[] = [
  {
    id: 'z2o-1-output',
    order: 1,
    shortTitle: 'چاپ اولین کد',
    title: 'اولین خط کد و چاپ خروجی',
    subtitle: 'چطور با کامپیوتر حرف بزنیم و نتیجه را روی صفحه ببینیم؟',
    analogy:
      'کد نوشتن مثل نوشتن یادداشت کوتاه برای یک دستیار خیلی دقیق است. اگر بخواهی چیزی روی صفحه نمایش داده شود، از دستور «چاپ» استفاده می‌کنی.',
    explanation:
      'در هر زبان یک دستور ساده برای نمایش پیام وجود دارد. هر متنی که می‌خواهی عیناً چاپ شود باید داخل گیومه ("...") قرار بگیرد، وگرنه کامپیوتر فکر می‌کند نام یک دستور است! خط‌هایی که با علامت یادداشت (# یا //) شروع می‌شوند فقط توضیح برای خودت هستند و کامپیوتر آن‌ها را نادیده می‌گیرد.',
    quiz: {
      question: 'اگر بخواهیم کلمه Salam روی صفحه چاپ شود، کدام شکل درست است؟',
      options: ['چاپ بدون گیومه: print(Salam)', 'متن داخل گیومه: print("Salam")', 'فقط نوشتن Salam'],
      correctIndex: 1,
      explanation: 'متن‌ها (رشته‌ها) همیشه باید داخل گیومه دوتایی "..." یا تکی \'...\' قرار بگیرند تا کامپیوتر آن‌ها را با نام دستورات اشتباه نگیرد.',
    },
    xp: 20,
    byLanguage: {
      python: {
        codeSnippet: `# This line is a comment\nprint("Salam CodeVibe")\nprint(42)`,
        snippetOutput: 'Salam CodeVibe\n42',
        lineBreakdown: [
          { token: '#', meaning: 'شروع یادداشت (کامنت) — اجرا نمی‌شود.' },
          { token: 'print(...)', meaning: 'دستور چاپ مقدار داخل پرانتز در خروجی.' },
          { token: '"Salam CodeVibe"', meaning: 'یک متن (رشته) که حتماً باید داخل گیومه باشد.' },
          { token: '42', meaning: 'یک عدد است — عددها نیازی به گیومه ندارند.' },
        ],
        pitfall: 'اگر گیومه‌های دور متن را فراموش کنی، پایتون خطای NameError می‌دهد چون دنبال متغیری به نام Salam می‌گردد!',
        taskTitle: 'دو خط چاپ بنویس',
        taskDesc: 'یک پیام خوش‌آمدگویی که داخلش کلمه CodeVibe باشد چاپ کن، و در خط بعدی عدد 100 را چاپ کن.',
        steps: [
          'در خط اول از print("...") برای چاپ متنی شامل CodeVibe استفاده کن.',
          'در خط دوم عدد 100 را بدون گیومه با print(100) چاپ کن.',
        ],
        starterCode: `# Line 1: print text with CodeVibe\nprint("")\n# Line 2: print number 100\n`,
        placeholder: 'print("Salam CodeVibe")\nprint(100)',
        exampleHint: 'print("Salam CodeVibe") | print(100)',
        hint: 'print("Salam CodeVibe")\nprint(100)',
        referenceSolution: `print("Salam CodeVibe")\nprint(100)`,
        evaluate: (code) =>
          evaluateScriptStdout(code, 'python', [
            {
              label: 'چاپ متن شامل CodeVibe',
              validate: (logs) => {
                const ok = logs.some((l) => l.toLowerCase().includes('codevibe'));
                return { passed: ok, detail: ok ? 'متن پیدا شد' : 'خروجی شامل کلمه CodeVibe نبود' };
              },
            },
            {
              label: 'چاپ عدد 100',
              validate: (logs) => {
                const ok = logs.some((l) => l.trim() === '100');
                return { passed: ok, detail: ok ? 'عدد 100 چاپ شد' : 'عدد 100 در خروجی دیده نشد' };
              },
            },
          ]),
      },
      javascript: {
        codeSnippet: `// This line is a comment\nconsole.log("Salam CodeVibe");\nconsole.log(42);`,
        snippetOutput: 'Salam CodeVibe\n42',
        lineBreakdown: [
          { token: '//', meaning: 'شروع یادداشت (کامنت) — اجرا نمی‌شود.' },
          { token: 'console.log(...)', meaning: 'دستور چاپ مقدار داخل پرانتز در خروجی.' },
          { token: '"Salam CodeVibe"', meaning: 'یک متن (رشته) داخل گیومه.' },
          { token: ';', meaning: 'نقطه‌ویرگول پایان جمله (در JS اختیاری ولی استاندارد).' },
        ],
        pitfall: 'فراموش کردن گیومه دور متن باعث خطای ReferenceError می‌شود؛ و حروف کوچک و بزرگ در console.log مهم است.',
        taskTitle: 'دو خط چاپ بنویس',
        taskDesc: 'یک پیام که شامل کلمه CodeVibe باشد چاپ کن و در خط بعد عدد 100 را نمایش بده.',
        steps: [
          'با console.log("...") متنی شامل CodeVibe چاپ کن.',
          'در خط بعد console.log(100); را بنویس.',
        ],
        starterCode: `// Line 1: print text with CodeVibe\nconsole.log("");\n// Line 2: print number 100\n`,
        placeholder: 'console.log("Salam CodeVibe");\nconsole.log(100);',
        exampleHint: 'console.log("Salam CodeVibe");',
        hint: 'console.log("Salam CodeVibe");\nconsole.log(100);',
        referenceSolution: `console.log("Salam CodeVibe");\nconsole.log(100);`,
        evaluate: (code) =>
          evaluateScriptStdout(code, 'javascript', [
            {
              label: 'چاپ متن شامل CodeVibe',
              validate: (logs) => {
                const ok = logs.some((l) => l.toLowerCase().includes('codevibe'));
                return { passed: ok, detail: ok ? 'متن پیدا شد' : 'خروجی شامل CodeVibe نبود' };
              },
            },
            {
              label: 'چاپ عدد 100',
              validate: (logs) => {
                const ok = logs.some((l) => l.trim() === '100');
                return { passed: ok, detail: ok ? 'عدد 100 چاپ شد' : 'عدد 100 چاپ نشده' };
              },
            },
          ]),
      },
      typescript: {
        codeSnippet: `// TypeScript prints the same way as JS\nconsole.log("Salam CodeVibe");\nconsole.log(42);`,
        snippetOutput: 'Salam CodeVibe\n42',
        lineBreakdown: [
          { token: '//', meaning: 'یادداشت برای انسان؛ کامپیوتر اجرا نمی‌کند.' },
          { token: 'console.log(...)', meaning: 'چاپ پیام یا عدد در خروجی.' },
          { token: '"Salam CodeVibe"', meaning: 'رشته متنی داخل گیومه.' },
          { token: '42', meaning: 'مقدار عددی بدون گیومه.' },
        ],
        pitfall: 'در تایپ‌اسکریپت هم اگر متن را بدون گیومه بنویسی، خطای تعریف‌نشده می‌گیری.',
        taskTitle: 'دو خط چاپ بنویس',
        taskDesc: 'یک پیام شامل CodeVibe و در خط بعدی عدد 100 را در خروجی چاپ کن.',
        steps: [
          'با console.log("...") پیامی شامل CodeVibe بنویس.',
          'در خط بعد عدد 100 را بدون گیومه چاپ کن.',
        ],
        starterCode: `console.log("");\n// Print number 100 below\n`,
        placeholder: 'console.log("Salam CodeVibe");\nconsole.log(100);',
        exampleHint: 'console.log("Salam CodeVibe");',
        hint: 'console.log("Salam CodeVibe");\nconsole.log(100);',
        referenceSolution: `console.log("Salam CodeVibe");\nconsole.log(100);`,
        evaluate: (code) =>
          evaluateScriptStdout(code, 'typescript', [
            {
              label: 'چاپ متن شامل CodeVibe',
              validate: (logs) => {
                const ok = logs.some((l) => l.toLowerCase().includes('codevibe'));
                return { passed: ok, detail: ok ? 'متن پیدا شد' : 'خروجی شامل CodeVibe نبود' };
              },
            },
            {
              label: 'چاپ عدد 100',
              validate: (logs) => {
                const ok = logs.some((l) => l.trim() === '100');
                return { passed: ok, detail: ok ? 'عدد 100 چاپ شد' : 'عدد 100 چاپ نشده' };
              },
            },
          ]),
      },
    },
  },
  {
    id: 'z2o-2-types',
    order: 2,
    shortTitle: 'متغیر و انواع داده',
    title: 'متغیرها و انواع داده (اعداد صحیح، اعشاری، متن و...)',
    subtitle: 'اینجا دقیقاً یاد می‌گیری عدد صحیح، رشته، کاراکتر و بولین چیستند!',
    analogy:
      'متغیر مثل یک جعبه با برچسب روی آن است. مثلاً روی جعبه می‌نویسی age و عدد 22 را داخلش می‌گذاری. هر داده‌ای که داخل جعبه می‌گذاری یک «نوع» (Data Type) دارد.',
    explanation:
      'در دنیای برنامه‌نویسی چهار نوع داده پایه از همه مهم‌ترند: عدد صحیح (int — بدون اعشار مثل 20 یا -3)، عدد اعشاری (float — با نقطه مثل 18.5)، متن/رشته (string — داخل گیومه مثل "Ali"، و اگر یک حرف باشد کاراکتر است مثل "A")، و مقدار منطقی (boolean — فقط درست یا نادرست). علامت = یعنی «این مقدار را داخل آن جعبه بگذار».',
    visualAid: 'types',
    quiz: {
      question: 'کدام مقدار یک «عدد صحیح» (Integer / int) است؟',
      options: ['"42" (داخل گیومه)', '42 (بدون اعشار و بدون گیومه)', '42.5 (دارای اعشار)'],
      correctIndex: 1,
      explanation: 'عدد 42 بدون گیومه و بدون نقطه اعشار یک عدد صحیح (int) است. "42" داخل گیومه یک متن است و 42.5 یک عدد اعشاری (float) است.',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `age = 22          # int (integer)\nprice = 45.5      # float (decimal)\nname = "Sara"     # str (string)\nis_open = True    # bool (boolean)\nprint(name, age)`,
        snippetOutput: 'Sara 22',
        lineBreakdown: [
          { token: 'age = 22', meaning: 'جعبه age می‌سازد و عدد صحیح 22 را داخلش می‌گذارد.' },
          { token: 'price = 45.5', meaning: 'عدد اعشاری (ممیز با نقطه انگلیسی، نه ویرگول!).' },
          { token: 'name = "Sara"', meaning: 'رشته متنی داخل گیومه.' },
          { token: 'True / False', meaning: 'در پایتون با حرف بزرگ اول نوشته می‌شوند.' },
        ],
        pitfall: 'در پایتون True و False حتماً با حرف اول بزرگ هستند و اعشار را با نقطه (19.5) می‌نویسیم، نه با ممیز فارسی.',
        taskTitle: '۴ جعبه داده با نوع‌های مختلف بساز',
        taskDesc: 'چهار متغیر بساز: age (یک عدد صحیح)، score (یک عدد اعشاری)، name (یک متن) و active (یک بولین True یا False).',
        steps: [
          'age را برابر یک عدد بدون اعشار قرار بده (مثلاً 20).',
          'score را برابر یک عدد اعشاری قرار بده (مثلاً 18.5).',
          'name را داخل گیومه بنویس و active را برابر True یا False قرار بده.',
        ],
        starterCode: `age = \nscore = \nname = \nactive = \n`,
        placeholder: 'age = 20\nscore = 18.5\nname = "Ali"\nactive = True',
        exampleHint: 'age = 20 | score = 18.5 | name = "Ali" | active = True',
        hint: 'age = 20\nscore = 18.5\nname = "Ali"\nactive = True',
        referenceSolution: `age = 20\nscore = 18.5\nname = "Ali"\nactive = True`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'python', [
            { name: 'age', label: 'age (عدد صحیح)', validate: (v, e) => checkType(v, e, 'int', 'age') },
            { name: 'score', label: 'score (اعشاری)', validate: (v, e) => checkType(v, e, 'float', 'score') },
            { name: 'name', label: 'name (متن)', validate: (v, e) => checkType(v, e, 'str', 'name') },
            { name: 'active', label: 'active (بولین)', validate: (v, e) => checkType(v, e, 'bool', 'active') },
          ]),
      },
      javascript: {
        codeSnippet: `let age = 22;          // integer\nlet price = 45.5;      // decimal\nconst name = "Sara";   // string\nlet isOpen = true;     // boolean\nconsole.log(name, age);`,
        snippetOutput: 'Sara 22',
        lineBreakdown: [
          { token: 'let', meaning: 'ساخت متغیری که بعداً می‌توان مقدارش را عوض کرد.' },
          { token: 'const', meaning: 'ساخت متغیر ثابت که تغییر نمی‌کند.' },
          { token: 'true / false', meaning: 'در جاوااسکریپت با حروف کوچک نوشته می‌شوند.' },
          { token: '=', meaning: 'مقداردهی (سمت راست را داخل سمت چپ بریز).' },
        ],
        pitfall: 'اگر "true" را داخل گیومه بگذاری، دیگر بولین نیست بلکه تبدیل به یک رشته متنی می‌شود!',
        taskTitle: '۴ متغیر با نوع‌های مختلف بساز',
        taskDesc: 'متغیرهای age (عدد صحیح)، score (اعشاری)، name (رشته متنی) و active (بولین true/false) را تعریف کن.',
        steps: [
          'از let یا const برای تعریف هر چهار متغیر استفاده کن.',
          'برای score از عدد اعشاری با نقطه استفاده کن (مثلاً 18.5).',
          'برای active مقدار true یا false را بدون گیومه بنویس.',
        ],
        starterCode: `let age = ;\nlet score = ;\nconst name = ;\nlet active = ;\n`,
        placeholder: 'let age = 20;\nlet score = 18.5;\nconst name = "Ali";\nlet active = true;',
        exampleHint: 'let age = 20; let score = 18.5; const name = "Ali"; let active = true;',
        hint: 'let age = 20;\nlet score = 18.5;\nconst name = "Ali";\nlet active = true;',
        referenceSolution: `let age = 20;\nlet score = 18.5;\nconst name = "Ali";\nlet active = true;`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'javascript', [
            { name: 'age', label: 'age (عدد صحیح)', validate: (v, e) => checkType(v, e, 'int', 'age') },
            { name: 'score', label: 'score (اعشاری)', validate: (v, e) => checkType(v, e, 'float', 'score') },
            { name: 'name', label: 'name (متن)', validate: (v, e) => checkType(v, e, 'str', 'name') },
            { name: 'active', label: 'active (بولین)', validate: (v, e) => checkType(v, e, 'bool', 'active') },
          ]),
      },
      typescript: {
        codeSnippet: `let age: number = 22;\nlet price: number = 45.5;\nconst name: string = "Sara";\nlet isOpen: boolean = true;\nconsole.log(name, age);`,
        snippetOutput: 'Sara 22',
        lineBreakdown: [
          { token: ': number', meaning: 'به تایپ‌اسکریپت می‌گویی این جعبه فقط عدد می‌گیرد.' },
          { token: ': string', meaning: 'این جعبه فقط متن می‌گیرد.' },
          { token: ': boolean', meaning: 'این جعبه فقط true یا false می‌گیرد.' },
        ],
        pitfall: 'اگر بنویسی let age: number = "20"; نوع داده غلط است چون "20" یک متن است نه عدد!',
        taskTitle: '۴ متغیر تایپ‌دار بساز',
        taskDesc: 'متغیرهای age (عدد صحیح)، score (عدد اعشاری)، name (رشته) و active (بولین) را با نوع‌شان تعریف کن.',
        steps: [
          'بعد از نام هر متغیر دونقطه و نوعش را بنویس (: number، : string، : boolean).',
          'مقدار متناسب با همان نوع را بعد از = قرار بده.',
        ],
        starterCode: `let age: number = ;\nlet score: number = ;\nconst name: string = ;\nlet active: boolean = ;\n`,
        placeholder: 'let age: number = 20;\nlet score: number = 18.5;\nconst name: string = "Ali";\nlet active: boolean = true;',
        exampleHint: 'let age: number = 20;',
        hint: 'let age: number = 20;\nlet score: number = 18.5;\nconst name: string = "Ali";\nlet active: boolean = true;',
        referenceSolution: `let age: number = 20;\nlet score: number = 18.5;\nconst name: string = "Ali";\nlet active: boolean = true;`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'typescript', [
            { name: 'age', label: 'age (عدد صحیح)', validate: (v, e) => checkType(v, e, 'int', 'age') },
            { name: 'score', label: 'score (اعشاری)', validate: (v, e) => checkType(v, e, 'float', 'score') },
            { name: 'name', label: 'name (متن)', validate: (v, e) => checkType(v, e, 'str', 'name') },
            { name: 'active', label: 'active (بولین)', validate: (v, e) => checkType(v, e, 'bool', 'active') },
          ]),
      },
    },
  },
  {
    id: 'z2o-3-operators',
    order: 3,
    shortTitle: 'ریاضی و ترکیب متن',
    title: 'محاسبات ریاضی و چسباندن متن‌ها',
    subtitle: 'چطور با متغیرها جمع، ضرب، باقی‌مانده (%) و پیام بسازیم؟',
    analogy:
      'کامپیوتر مثل یک ماشین‌حساب فوق‌سریع است! علاوه بر چهار عمل اصلی، عملگر % (باقی‌مانده تقسیم) هم دارد که خیلی پرکاربرد است — مثلاً برای تشخیص زوج یا فرد بودن عدد.',
    explanation:
      'روی عددها می‌توانی +، -، * (ضرب)، / (تقسیم) و % (باقی‌مانده) انجام دهی. مثلاً 7 % 2 برابر 1 است (یعنی فرد) و 8 % 2 برابر 0 است (یعنی زوج). روی متن‌ها هم عملگر + دو متن را به هم می‌چسباند!',
    visualAid: 'operators',
    quiz: {
      question: 'حاصل عبارت 10 % 3 (باقی‌مانده تقسیم ۱۰ بر ۳) چیست؟',
      options: ['3', '1', '0'],
      correctIndex: 1,
      explanation: '۱۰ تقسیم بر ۳ می‌شود ۳ تا و ۱ باقی می‌ماند! پس 10 % 3 برابر 1 است.',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `cups = 3\nprice = 50\ntotal = cups * price\nremainder = 7 % 2\nprint("Total:", total)\nprint("Remainder:", remainder)`,
        snippetOutput: 'Total: 150\nRemainder: 1',
        lineBreakdown: [
          { token: '*', meaning: 'ضرب دو عدد در هم.' },
          { token: '%', meaning: 'باقی‌مانده تقسیم (7 تقسیم بر 2 باقی‌مانده 1 دارد).' },
          { token: '"Hi " + "Ali"', meaning: 'چسباندن دو رشته به هم.' },
        ],
        pitfall: 'در پایتون نمی‌توانی یک متن را مستقیم با عدد جمع کنی: "Age: " + 20 خطا می‌دهد؛ از print("Age:", 20) یا str(20) استفاده کن.',
        taskTitle: 'فاکتور کافه را حساب کن',
        taskDesc: 'سه لیوان قهوه با قیمت 40 تومان داریم. متغیر total را برابر حاصل‌ضربشان بگذار، is_even را برابر باقی‌مانده 10 % 2 قرار بده و greeting را برابر "Salam " + name بساز.',
        steps: [
          'price و count را در هم ضرب کن و داخل total بریز.',
          'باقی‌مانده 10 % 2 را داخل rem ذخیره کن.',
          'مقدار "Salam " + name را داخل greeting قرار بده.',
        ],
        starterCode: `price = 40\ncount = 3\nname = "Vibe"\n\ntotal = \nrem = \ngreeting = \n`,
        placeholder: 'total = price * count\nrem = 10 % 2\ngreeting = "Salam " + name',
        exampleHint: 'total = price * count',
        hint: 'total = price * count\nrem = 10 % 2\ngreeting = "Salam " + name',
        referenceSolution: `price = 40\ncount = 3\nname = "Vibe"\n\ntotal = price * count\nrem = 10 % 2\ngreeting = "Salam " + name`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'python', [
            { name: 'total', label: 'total برابر 120', validate: (v) => ({ passed: v === 120, detail: `مقدار: ${v}` }) },
            { name: 'rem', label: 'rem برابر 0', validate: (v) => ({ passed: v === 0, detail: `مقدار: ${v}` }) },
            { name: 'greeting', label: 'greeting برابر "Salam Vibe"', validate: (v) => ({ passed: v === 'Salam Vibe', detail: `مقدار: ${JSON.stringify(v)}` }) },
          ]),
      },
      javascript: {
        codeSnippet: `const cups = 3;\nconst price = 50;\nconst total = cups * price;\nconst remainder = 7 % 2;\nconsole.log("Total:", total);\nconsole.log("Remainder:", remainder);`,
        snippetOutput: 'Total: 150\nRemainder: 1',
        lineBreakdown: [
          { token: '*', meaning: 'عملگر ضرب.' },
          { token: '%', meaning: 'باقی‌مانده تقسیم.' },
          { token: '"Salam " + name', meaning: 'ترکیب دو متن (Concatenation).' },
        ],
        pitfall: 'دقت کن فاصله داخل "Salam " مهم است؛ اگر ننویسی "Salam" + "Vibe" می‌شود "SalamVibe" بدون فاصله!',
        taskTitle: 'فاکتور کافه را حساب کن',
        taskDesc: 'مقدار total را برابر price * count، مقدار rem را برابر 10 % 2 و مقدار greeting را برابر "Salam " + name قرار بده.',
        steps: [
          'ضرب دو متغیر را در total بنویس.',
          'باقی‌مانده 10 % 2 را در rem بگذار.',
          'دو متن را با + به هم بچسبان.',
        ],
        starterCode: `const price = 40;\nconst count = 3;\nconst name = "Vibe";\n\nconst total = ;\nconst rem = ;\nconst greeting = ;\n`,
        placeholder: 'const total = price * count;\nconst rem = 10 % 2;\nconst greeting = "Salam " + name;',
        exampleHint: 'const total = price * count;',
        hint: 'const total = price * count;\nconst rem = 10 % 2;\nconst greeting = "Salam " + name;',
        referenceSolution: `const price = 40;\nconst count = 3;\nconst name = "Vibe";\n\nconst total = price * count;\nconst rem = 10 % 2;\nconst greeting = "Salam " + name;`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'javascript', [
            { name: 'total', label: 'total برابر 120', validate: (v) => ({ passed: v === 120, detail: `مقدار: ${v}` }) },
            { name: 'rem', label: 'rem برابر 0', validate: (v) => ({ passed: v === 0, detail: `مقدار: ${v}` }) },
            { name: 'greeting', label: 'greeting برابر "Salam Vibe"', validate: (v) => ({ passed: v === 'Salam Vibe', detail: `مقدار: ${JSON.stringify(v)}` }) },
          ]),
      },
      typescript: {
        codeSnippet: `const cups: number = 3;\nconst price: number = 50;\nconst total: number = cups * price;\nconst remainder: number = 7 % 2;\nconsole.log("Total:", total);`,
        snippetOutput: 'Total: 150',
        lineBreakdown: [
          { token: '*', meaning: 'ضرب عددی.' },
          { token: '%', meaning: 'باقی‌مانده تقسیم.' },
          { token: '"Salam " + name', meaning: 'اتصال دو رشته.' },
        ],
        pitfall: 'تایپ‌اسکریپت اجازه نمی‌دهد نتیجه یک عدد را داخل متغیری از نوع string بریزی.',
        taskTitle: 'فاکتور کافه را حساب کن',
        taskDesc: 'متغیرهای total (ضرب price و count)، rem (باقی‌مانده 10 % 2) و greeting ("Salam " + name) را محاسبه کن.',
        steps: [
          'هر سه مقدار را با عملگرهای *، % و + بساز.',
        ],
        starterCode: `const price: number = 40;\nconst count: number = 3;\nconst name: string = "Vibe";\n\nconst total: number = ;\nconst rem: number = ;\nconst greeting: string = ;\n`,
        placeholder: 'const total: number = price * count;',
        exampleHint: 'const total: number = price * count;',
        hint: 'const total: number = price * count;\nconst rem: number = 10 % 2;\nconst greeting: string = "Salam " + name;',
        referenceSolution: `const price: number = 40;\nconst count: number = 3;\nconst name: string = "Vibe";\n\nconst total: number = price * count;\nconst rem: number = 10 % 2;\nconst greeting: string = "Salam " + name;`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'typescript', [
            { name: 'total', label: 'total برابر 120', validate: (v) => ({ passed: v === 120, detail: `مقدار: ${v}` }) },
            { name: 'rem', label: 'rem برابر 0', validate: (v) => ({ passed: v === 0, detail: `مقدار: ${v}` }) },
            { name: 'greeting', label: 'greeting برابر "Salam Vibe"', validate: (v) => ({ passed: v === 'Salam Vibe', detail: `مقدار: ${JSON.stringify(v)}` }) },
          ]),
      },
    },
  },
  {
    id: 'z2o-4-conditions',
    order: 4,
    shortTitle: 'شرط و تصمیم‌گیری',
    title: 'تصمیم‌گیری با شرط (If / Else)',
    subtitle: 'چطور به کامپیوتر یاد بدهیم خودش انتخاب کند؟',
    analogy:
      'در زندگی واقعی مدام تصمیم می‌گیری: «اگر هوا بارانی بود، چتر بردار؛ وگرنه عینک آفتابی بزن». در کدنویسی هم دقیقاً همین قانون را با if و else می‌نویسیم.',
    explanation:
      'برای مقایسه از این علامت‌ها استفاده می‌کنیم: > (بزرگتر)، < (کوچکتر)، >= (بزرگتر یا مساوی)، == یا === (برابر است؟) و != (مخالف است؟). دقت کن یک علامت = برای ذخیره مقدار است، دو/سه علامت == برای مقایسه!',
    visualAid: 'condition',
    quiz: {
      question: 'اگر بخواهیم بررسی کنیم آیا متغیر score برابر 100 هست یا نه، کدام علامت درست است؟',
      options: ['if score = 100', 'if score == 100 (یا === در JS)', 'if score -> 100'],
      correctIndex: 1,
      explanation: 'تک‌مساوی (=) یعنی مقدار را ذخیره کن! برای مقایسه دو مقدار همیشه از == (در پایتون) یا === (در جاوااسکریپت/تایپ‌اسکریپت) استفاده می‌کنیم.',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `temp = 30\nif temp > 25:\n    print("Warm")\nelse:\n    print("Cool")`,
        snippetOutput: 'Warm',
        lineBreakdown: [
          { token: 'if temp > 25:', meaning: 'اگر دما بیشتر از ۲۵ بود (دونقطه آخر خط فراموش نشود!).' },
          { token: '    print(...)', meaning: '۴ فاصله تورفتگی نشان می‌دهد این خط مال شرط بالا است.' },
          { token: 'else:', meaning: 'در غیر این صورت (اگر شرط درست نبود).' },
        ],
        pitfall: 'در پایتون دونقطه (:) آخر خط if/else و فاصله (تورفتگی) خط بعدی الزامی است.',
        taskTitle: 'بررسی قبولی یا تلاش بیشتر',
        taskDesc: 'متغیر score برابر 75 است. شرطی بنویس که اگر score >= 50 بود "PASS" را چاپ کند و در غیر این صورت "RETRY" را چاپ کند.',
        steps: [
          'یک شرط if score >= 50: بنویس.',
          'زیر آن با تورفتگی (Tab) بنویس print("PASS").',
          'بخش else: و زیر آن print("RETRY") را اضافه کن.',
        ],
        starterCode: `score = 75\n# Write your if/else below:\n`,
        placeholder: 'if score >= 50:\n    print("PASS")\nelse:\n    print("RETRY")',
        exampleHint: 'if score >= 50: print("PASS")',
        hint: 'score = 75\nif score >= 50:\n    print("PASS")\nelse:\n    print("RETRY")',
        referenceSolution: `score = 75\nif score >= 50:\n    print("PASS")\nelse:\n    print("RETRY")`,
        evaluate: (code) =>
          evaluateScriptStdout(code, 'python', [
            {
              label: 'استفاده از دستور شرطی if',
              validate: (_logs, src) => ({
                passed: /\bif\b/.test(src),
                detail: /\bif\b/.test(src) ? 'شرط if وجود دارد' : 'باید از if استفاده کنی',
              }),
            },
            {
              label: 'چاپ خروجی PASS برای امتیاز 75',
              validate: (logs) => {
                const ok = logs.some((l) => l.trim().toUpperCase() === 'PASS');
                return { passed: ok, detail: ok ? 'PASS چاپ شد' : 'باید PASS چاپ شود' };
              },
            },
          ]),
      },
      javascript: {
        codeSnippet: `const temp = 30;\nif (temp > 25) {\n  console.log("Warm");\n} else {\n  console.log("Cool");\n}`,
        snippetOutput: 'Warm',
        lineBreakdown: [
          { token: 'if (temp > 25)', meaning: 'شرط حتماً داخل پرانتز () قرار می‌گیرد.' },
          { token: '{ ... }', meaning: 'آکولادها مشخص می‌کنند کدام خطوط داخل شرط هستند.' },
          { token: 'else { ... }', meaning: 'اگر شرط برقرار نبود، این بخش اجرا می‌شود.' },
        ],
        pitfall: 'شرط باید داخل پرانتز () باشد و بدنه شرط داخل آکولاد { } قرار بگیرد.',
        taskTitle: 'بررسی قبولی یا تلاش بیشتر',
        taskDesc: 'اگر score >= 50 بود "PASS" و در غیر این صورت "RETRY" را با console.log چاپ کن.',
        steps: [
          'بنویس if (score >= 50) {',
          'داخلش console.log("PASS"); را بگذار.',
          'بخش else { console.log("RETRY"); } را اضافه کن.',
        ],
        starterCode: `const score = 75;\n// Write your if/else below:\n`,
        placeholder: 'if (score >= 50) {\n  console.log("PASS");\n} else {\n  console.log("RETRY");\n}',
        exampleHint: 'if (score >= 50) { console.log("PASS"); }',
        hint: 'const score = 75;\nif (score >= 50) {\n  console.log("PASS");\n} else {\n  console.log("RETRY");\n}',
        referenceSolution: `const score = 75;\nif (score >= 50) {\n  console.log("PASS");\n} else {\n  console.log("RETRY");\n}`,
        evaluate: (code) =>
          evaluateScriptStdout(code, 'javascript', [
            {
              label: 'استفاده از دستور شرطی if',
              validate: (_logs, src) => ({
                passed: /\bif\b/.test(src),
                detail: /\bif\b/.test(src) ? 'شرط if وجود دارد' : 'باید از if استفاده کنی',
              }),
            },
            {
              label: 'چاپ خروجی PASS برای امتیاز 75',
              validate: (logs) => {
                const ok = logs.some((l) => l.trim().toUpperCase() === 'PASS');
                return { passed: ok, detail: ok ? 'PASS چاپ شد' : 'باید PASS چاپ شود' };
              },
            },
          ]),
      },
      typescript: {
        codeSnippet: `const temp: number = 30;\nif (temp > 25) {\n  console.log("Warm");\n} else {\n  console.log("Cool");\n}`,
        snippetOutput: 'Warm',
        lineBreakdown: [
          { token: 'if (temp > 25)', meaning: 'شرط عددی داخل پرانتز.' },
          { token: '{ ... }', meaning: 'کدهایی که در صورت درستی شرط اجرا می‌شوند.' },
          { token: 'else { ... }', meaning: 'کد جایگزین.' },
        ],
        pitfall: 'مقایسه === دقیق‌تر از == است چون نوع داده را هم بررسی می‌کند.',
        taskTitle: 'بررسی قبولی یا تلاش بیشتر',
        taskDesc: 'با کمک شرط if/else اگر score >= 50 بود "PASS" وگرنه "RETRY" را چاپ کن.',
        steps: [
          'شرط if (score >= 50) را بنویس.',
          'در حالت درست "PASS" و در حالت else عبارت "RETRY" را چاپ کن.',
        ],
        starterCode: `const score: number = 75;\n// Write your if/else below:\n`,
        placeholder: 'if (score >= 50) {\n  console.log("PASS");\n} else {\n  console.log("RETRY");\n}',
        exampleHint: 'if (score >= 50) { console.log("PASS"); }',
        hint: 'const score: number = 75;\nif (score >= 50) {\n  console.log("PASS");\n} else {\n  console.log("RETRY");\n}',
        referenceSolution: `const score: number = 75;\nif (score >= 50) {\n  console.log("PASS");\n} else {\n  console.log("RETRY");\n}`,
        evaluate: (code) =>
          evaluateScriptStdout(code, 'typescript', [
            {
              label: 'استفاده از دستور شرطی if',
              validate: (_logs, src) => ({
                passed: /\bif\b/.test(src),
                detail: /\bif\b/.test(src) ? 'شرط if وجود دارد' : 'باید از if استفاده کنی',
              }),
            },
            {
              label: 'چاپ خروجی PASS برای امتیاز 75',
              validate: (logs) => {
                const ok = logs.some((l) => l.trim().toUpperCase() === 'PASS');
                return { passed: ok, detail: ok ? 'PASS چاپ شد' : 'باید PASS چاپ شود' };
              },
            },
          ]),
      },
    },
  },
  {
    id: 'z2o-5-arrays',
    order: 5,
    shortTitle: 'لیست و آرایه',
    title: 'لیست‌ها / آرایه‌ها و شمارش از صفر',
    subtitle: 'وقتی ۱۰ یا ۱۰۰ تا داده داریم، چطور همه را در یک متغیر نگه داریم؟',
    analogy:
      'آرایه یا لیست مثل یک ردیف قفسه شماره‌گذاری‌شده است. قانون طلایی برنامه‌نویسی این است که شماره اولین قفسه همیشه 0 است، نه 1!',
    explanation:
      'لیست داخل کروشه [...] نوشته می‌شود و اعضا با کاما (,) جدا می‌شوند. برای گرفتن اولین عضو از [0] استفاده می‌کنیم و برای دیدن تعداد کل اعضا در پایتون از len(list) و در JS/TS از list.length استفاده می‌کنیم.',
    visualAid: 'array',
    quiz: {
      question: 'در لیست menu = ["Latte", "Tea", "Mocha"] مقدار menu[1] چیست؟',
      options: ['"Latte"', '"Tea"', '"Mocha"'],
      correctIndex: 1,
      explanation: 'چون شماره‌گذاری از صفر شروع می‌شود: خانه 0 برابر "Latte"، خانه 1 برابر "Tea" و خانه 2 برابر "Mocha" است.',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `drinks = ["Latte", "Tea", "Mocha"]\nprint(drinks[0])    # Latte (index 0)\nprint(len(drinks))  # 3 items`,
        snippetOutput: 'Latte\n3',
        lineBreakdown: [
          { token: '[...]', meaning: 'ساخت یک لیست از چند آیتم.' },
          { token: 'drinks[0]', meaning: 'دسترسی به اولین آیتم (شمارش از صفر!).' },
          { token: 'len(drinks)', meaning: 'برگرداندن تعداد کل آیتم‌های لیست.' },
        ],
        pitfall: 'اگر لیستی ۳ عضو داشته باشد، بزرگترین ایندکس آن 2 است — نه 3!',
        taskTitle: 'کار با لیست اعداد صحیح',
        taskDesc: 'لیست numbers = [10, 20, 30, 40] داده شده. متغیر first را برابر اولین عضو و count را برابر تعداد اعضای لیست قرار بده.',
        steps: [
          'با numbers[0] اولین عضو را در first بگذار.',
          'با len(numbers) تعداد کل اعضا را در count بگذار.',
        ],
        starterCode: `numbers = [10, 20, 30, 40]\nfirst = \ncount = \n`,
        placeholder: 'first = numbers[0]\ncount = len(numbers)',
        exampleHint: 'first = numbers[0] | count = len(numbers)',
        hint: 'first = numbers[0]\ncount = len(numbers)',
        referenceSolution: `numbers = [10, 20, 30, 40]\nfirst = numbers[0]\ncount = len(numbers)`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'python', [
            { name: 'first', label: 'first برابر 10', validate: (v) => ({ passed: v === 10, detail: `مقدار: ${v}` }) },
            { name: 'count', label: 'count برابر 4', validate: (v) => ({ passed: v === 4, detail: `مقدار: ${v}` }) },
          ]),
      },
      javascript: {
        codeSnippet: `const drinks = ["Latte", "Tea", "Mocha"];\nconsole.log(drinks[0]);      // Latte\nconsole.log(drinks.length);  // 3`,
        snippetOutput: 'Latte\n3',
        lineBreakdown: [
          { token: '[...]', meaning: 'ساخت یک آرایه مرتب.' },
          { token: 'drinks[0]', meaning: 'اولین خانه آرایه (شمارش از صفر).' },
          { token: 'drinks.length', meaning: 'تعداد اعضای آرایه.' },
        ],
        pitfall: 'دقت کن length با حرف t قبل از h نوشته می‌شود (.length نه .lenght!).',
        taskTitle: 'کار با آرایه اعداد صحیح',
        taskDesc: 'آرایه numbers = [10, 20, 30, 40] داده شده. مقدار first را برابر اولین عضو و count را برابر طول آرایه بگذار.',
        steps: [
          'از numbers[0] برای گرفتن اولین عدد استفاده کن.',
          'از numbers.length برای گرفتن تعداد اعضا استفاده کن.',
        ],
        starterCode: `const numbers = [10, 20, 30, 40];\nconst first = ;\nconst count = ;\n`,
        placeholder: 'const first = numbers[0];\nconst count = numbers.length;',
        exampleHint: 'const first = numbers[0];',
        hint: 'const first = numbers[0];\nconst count = numbers.length;',
        referenceSolution: `const numbers = [10, 20, 30, 40];\nconst first = numbers[0];\nconst count = numbers.length;`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'javascript', [
            { name: 'first', label: 'first برابر 10', validate: (v) => ({ passed: v === 10, detail: `مقدار: ${v}` }) },
            { name: 'count', label: 'count برابر 4', validate: (v) => ({ passed: v === 4, detail: `مقدار: ${v}` }) },
          ]),
      },
      typescript: {
        codeSnippet: `const drinks: string[] = ["Latte", "Tea", "Mocha"];\nconsole.log(drinks[0]);      // Latte\nconsole.log(drinks.length);  // 3`,
        snippetOutput: 'Latte\n3',
        lineBreakdown: [
          { token: 'string[]', meaning: 'یعنی آرایه‌ای که همه‌ی اعضای آن رشته هستند.' },
          { token: 'number[]', meaning: 'آرایه‌ای از اعداد.' },
          { token: 'drinks[0]', meaning: 'اولین عضو آرایه.' },
        ],
        pitfall: 'در تایپ‌اسکریپت نوع آرایه را با [] جلوی نوع پایه مشخص می‌کنیم (مثلاً number[]).',
        taskTitle: 'کار با آرایه اعداد صحیح',
        taskDesc: 'متغیر first را برابر اولین عدد آرایه numbers و count را برابر تعداد اعضا قرار بده.',
        steps: [
          'first را با numbers[0] و count را با numbers.length پر کن.',
        ],
        starterCode: `const numbers: number[] = [10, 20, 30, 40];\nconst first: number = ;\nconst count: number = ;\n`,
        placeholder: 'const first: number = numbers[0];\nconst count: number = numbers.length;',
        exampleHint: 'const first: number = numbers[0];',
        hint: 'const first: number = numbers[0];\nconst count: number = numbers.length;',
        referenceSolution: `const numbers: number[] = [10, 20, 30, 40];\nconst first: number = numbers[0];\nconst count: number = numbers.length;`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'typescript', [
            { name: 'first', label: 'first برابر 10', validate: (v) => ({ passed: v === 10, detail: `مقدار: ${v}` }) },
            { name: 'count', label: 'count برابر 4', validate: (v) => ({ passed: v === 4, detail: `مقدار: ${v}` }) },
          ]),
      },
    },
  },
  {
    id: 'z2o-6-loops',
    order: 6,
    shortTitle: 'حلقه‌ها (For)',
    title: 'حلقه‌ها — تکرار خودکار روی اعداد و لیست‌ها',
    subtitle: 'وقتی می‌خواهیم کاری را ۱۰ یا ۱۰۰۰ بار انجام دهیم بدون کپی‌کاری!',
    analogy:
      'تصور کن صندوقدار کافه هستی و می‌خواهی قیمت همه‌ی اقلام داخل سبد خرید را با هم جمع بزنی. دانه به دانه هر قلم را برمی‌داری و روی یک کاغذ (متغیر total) اضافه می‌کنی — همین کار یک حلقه for است!',
    explanation:
      'حلقه for تک‌تک آیتم‌های یک لیست را برمی‌دارد و دستورات داخل خودش را یک‌بار برای هر آیتم اجرا می‌کند. الگوی بسیار مهمی که در ده‌ها چالش برنامه‌نویسی می‌بینی «الگوی انباشت» است: یک متغیر total = 0 قبل از حلقه می‌سازی، داخل حلقه += می‌کنی، و در پایان جواب را داری!',
    visualAid: 'loop',
    quiz: {
      question: 'اگر بخواهیم اعداد یک لیست را با هم جمع بزنیم، متغیر total = 0 را کجا باید بسازیم؟',
      options: ['قبل از شروع حلقه for', 'داخل حلقه for (در هر دور دوباره صفر شود)', 'بعد از تمام شدن حلقه'],
      correctIndex: 0,
      explanation: 'اگر total = 0 داخل حلقه باشد، در هر دور مقدار قبلی پاک شده و دوباره صفر می‌شود! باید یک‌بار قبل از حلقه ساخته شود.',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `nums = [4, 2, 7]\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)  # 13`,
        snippetOutput: '13',
        lineBreakdown: [
          { token: 'total = 0', meaning: 'جعبه جمع‌کن را قبل از حلقه با مقدار صفر می‌سازیم.' },
          { token: 'for n in nums:', meaning: 'به ازای هر عدد (که اسمش را n می‌گذاریم) در لیست nums.' },
          { token: 'total += n', meaning: 'مقدار n را به total اضافه کن (همان total = total + n).' },
        ],
        pitfall: 'هرگز total = 0 را داخل حلقه نگذار و فراموش نکن خط بعدی for باید تورفتگی داشته باشد.',
        taskTitle: 'جمع اعداد مثبت یک لیست',
        taskDesc: 'لیست nums = [-3, 5, 2, -1, 8] داده شده. با یک حلقه for فقط عددهای بزرگتر از صفر را در متغیر total جمع بزن!',
        steps: [
          'یک حلقه for n in nums: بنویس.',
          'داخل حلقه شرط if n > 0: بگذار.',
          'داخل شرط بنویس total += n.',
        ],
        starterCode: `nums = [-3, 5, 2, -1, 8]\ntotal = 0\n# Write loop and if below:\n`,
        placeholder: 'for n in nums:\n    if n > 0:\n        total += n',
        exampleHint: 'for n in nums: if n > 0: total += n',
        hint: 'for n in nums:\n    if n > 0:\n        total += n',
        referenceSolution: `nums = [-3, 5, 2, -1, 8]\ntotal = 0\nfor n in nums:\n    if n > 0:\n        total += n\nprint(total)`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'python', [
            {
              name: 'total',
              label: 'جمع اعداد مثبت برابر 15',
              validate: (v) => ({
                passed: v === 15,
                detail: v === 15 ? 'دقیقاً 5 + 2 + 8 = 15!' : `مقدار فعلی: ${v} (انتظار: 15)`,
              }),
            },
          ]),
      },
      javascript: {
        codeSnippet: `const nums = [4, 2, 7];\nlet total = 0;\nfor (const n of nums) {\n  total += n;\n}\nconsole.log(total); // 13`,
        snippetOutput: '13',
        lineBreakdown: [
          { token: 'let total = 0;', meaning: 'چون مقدارش قرار است عوض شود با let می‌سازیم نه const!' },
          { token: 'for (const n of nums)', meaning: 'به ازای هر عدد n درون آرایه nums.' },
          { token: 'total += n;', meaning: 'عدد n را به مقدار قبلی total اضافه کن.' },
        ],
        pitfall: 'اگر بنویسی const total = 0; موقع total += n خطا می‌گیری چون متغیر ثابت را نمی‌توان تغییر داد!',
        taskTitle: 'جمع اعداد مثبت یک آرایه',
        taskDesc: 'آرایه nums = [-3, 5, 2, -1, 8] داده شده. با یک حلقه for فقط اعداد بزرگتر از 0 را در total جمع بزن!',
        steps: [
          'بنویس for (const n of nums) {',
          'داخل حلقه بنویس if (n > 0) { total += n; }',
        ],
        starterCode: `const nums = [-3, 5, 2, -1, 8];\nlet total = 0;\n// Write loop and if below:\n`,
        placeholder: 'for (const n of nums) {\n  if (n > 0) {\n    total += n;\n  }\n}',
        exampleHint: 'for (const n of nums) { if (n > 0) total += n; }',
        hint: 'for (const n of nums) {\n  if (n > 0) {\n    total += n;\n  }\n}',
        referenceSolution: `const nums = [-3, 5, 2, -1, 8];\nlet total = 0;\nfor (const n of nums) {\n  if (n > 0) {\n    total += n;\n  }\n}\nconsole.log(total);`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'javascript', [
            {
              name: 'total',
              label: 'جمع اعداد مثبت برابر 15',
              validate: (v) => ({
                passed: v === 15,
                detail: v === 15 ? 'دقیقاً 5 + 2 + 8 = 15!' : `مقدار فعلی: ${v} (انتظار: 15)`,
              }),
            },
          ]),
      },
      typescript: {
        codeSnippet: `const nums: number[] = [4, 2, 7];\nlet total: number = 0;\nfor (const n of nums) {\n  total += n;\n}\nconsole.log(total); // 13`,
        snippetOutput: '13',
        lineBreakdown: [
          { token: 'let total: number = 0;', meaning: 'متغیر عددی قابل تغییر برای ذخیره جمع.' },
          { token: 'for (const n of nums)', meaning: 'پیمایش تمیز تک‌تک عناصر آرایه.' },
          { token: 'total += n;', meaning: 'افزودن عدد فعلی به مجموع.' },
        ],
        pitfall: 'دقیقاً مثل JS از let برای total استفاده کن تا اجازه تغییر داشته باشد.',
        taskTitle: 'جمع اعداد مثبت یک آرایه',
        taskDesc: 'با حلقه for فقط عددهای مثبت آرایه nums = [-3, 5, 2, -1, 8] را در total جمع بزن.',
        steps: [
          'روی nums حلقه بزن و فقط وقتی n > 0 است به total اضافه کن.',
        ],
        starterCode: `const nums: number[] = [-3, 5, 2, -1, 8];\nlet total: number = 0;\n// Write loop and if below:\n`,
        placeholder: 'for (const n of nums) {\n  if (n > 0) {\n    total += n;\n  }\n}',
        exampleHint: 'for (const n of nums) { if (n > 0) total += n; }',
        hint: 'for (const n of nums) {\n  if (n > 0) {\n    total += n;\n  }\n}',
        referenceSolution: `const nums: number[] = [-3, 5, 2, -1, 8];\nlet total: number = 0;\nfor (const n of nums) {\n  if (n > 0) {\n    total += n;\n  }\n}`,
        evaluate: (code) =>
          evaluateScriptVariables(code, 'typescript', [
            {
              name: 'total',
              label: 'جمع اعداد مثبت برابر 15',
              validate: (v) => ({
                passed: v === 15,
                detail: v === 15 ? 'دقیقاً 5 + 2 + 8 = 15!' : `مقدار فعلی: ${v} (انتظار: 15)`,
              }),
            },
          ]),
      },
    },
  },
  {
    id: 'z2o-7-functions',
    order: 7,
    shortTitle: 'توابع و return',
    title: 'توابع (Functions) — ساخت دستگاه‌های قابل استفاده مجدد',
    subtitle: 'تابع چیست و فرق print با return دقیقاً در کجاست؟',
    analogy:
      'تابع مثل دستگاه قهوه‌ساز است! دانه قهوه و آب (ورودی / پارامتر) را به آن می‌دهی، داخل دستگاه کار انجام می‌شود، و یک لیوان قهوه آماده (خروجی / return) تحویلت می‌دهد.',
    explanation:
      'دستور print فقط چیزی را روی صفحه نمایش می‌دهد و به کد برنمی‌گرداند. اما دستور return نتیجه را به برنامه‌ای که تابع را صدا زده تحویل می‌دهد! در باشگاه کد خالص همه‌ی تست‌ها خروجیِ return شده توسط تابع تو را بررسی می‌کنند.',
    visualAid: 'function',
    quiz: {
      question: 'اگر بخواهیم نتیجه یک تابع قابل تست و استفاده در جای دیگر باشد، چه دستوری می‌نویسیم؟',
      options: ['فقط print / console.log', 'return نتیجه', 'فقط نام متغیر'],
      correctIndex: 1,
      explanation: 'print فقط روی صفحه نشان می‌دهد اما return نتیجه را از تابع بیرون می‌فرستد تا بقیه برنامه (یا تست‌های خودکار) از آن استفاده کنند.',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `def double_number(x):\n    return x * 2\n\nresult = double_number(5)  # 10\nprint(result)`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'def', meaning: 'کلیدواژه تعریف تابع در پایتون.' },
          { token: 'double_number(x)', meaning: 'نام تابع و ورودی آن (x).' },
          { token: 'return x * 2', meaning: 'خروجی نهایی را به بیرون تحویل بده.' },
        ],
        pitfall: 'اگر داخل تابع فقط print بنویسی و return ننویسی، تابع None برمی‌گرداند و تست‌ها رد می‌شوند!',
        taskTitle: 'اولین تابع مستقل تو',
        taskDesc: 'تابعی به نام calc_total بنویس که قیمت (price) و تعداد (count) را بگیرد و حاصل‌ضربشان را return کند.',
        steps: [
          'امضای تابع def calc_total(price, count): را تکمیل کن.',
          'داخل تابع بنویس return price * count.',
        ],
        starterCode: `def calc_total(price, count):\n    # return the result\n    `,
        placeholder: 'def calc_total(price, count):\n    return price * count',
        exampleHint: 'calc_total(50, 3) → 150',
        hint: 'def calc_total(price, count):\n    return price * count',
        referenceSolution: `def calc_total(price, count):\n    return price * count`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['calc_total'], [
            { label: 'سفارش ۳×۵۰', input: [50, 3], expected: 150, multiArg: true },
            { label: 'سفارش ۲×۱۲۰', input: [120, 2], expected: 240, multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: `function doubleNumber(x) {\n  return x * 2;\n}\n\nconst result = doubleNumber(5); // 10\nconsole.log(result);`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'function', meaning: 'کلیدواژه ساخت تابع.' },
          { token: 'doubleNumber(x)', meaning: 'نام تابع و ورودی (پارامتر) آن.' },
          { token: 'return x * 2;', meaning: 'برگرداندن نتیجه محاسبه به بیرون تابع.' },
        ],
        pitfall: 'فراموش کردن کلمه return باعث می‌شود تابع مقدار undefined برگرداند.',
        taskTitle: 'اولین تابع مستقل تو',
        taskDesc: 'تابعی به نام calcTotal بساز که دو ورودی price و count بگیرد و حاصل‌ضربشان را return کند.',
        steps: [
          'داخل بدنه تابع بنویس return price * count;',
        ],
        starterCode: `function calcTotal(price, count) {\n  // return the result\n  \n}`,
        placeholder: 'function calcTotal(price, count) {\n  return price * count;\n}',
        exampleHint: 'calcTotal(50, 3) → 150',
        hint: 'function calcTotal(price, count) {\n  return price * count;\n}',
        referenceSolution: `function calcTotal(price, count) {\n  return price * count;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['calcTotal'], [
            { label: 'سفارش ۳×۵۰', input: [50, 3], expected: 150, multiArg: true },
            { label: 'سفارش ۲×۱۲۰', input: [120, 2], expected: 240, multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: `function doubleNumber(x: number): number {\n  return x * 2;\n}\n\nconst result = doubleNumber(5); // 10\nconsole.log(result);`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: '(x: number)', meaning: 'ورودی تابع باید عدد باشد.' },
          { token: '): number', meaning: 'خروجی تابع هم حتماً عدد خواهد بود.' },
          { token: 'return x * 2;', meaning: 'تحویل جواب نهایی.' },
        ],
        pitfall: 'نوع خروجی بعد از پرانتز ورودی‌ها نوشته می‌شود (: number).',
        taskTitle: 'اولین تابع تایپ‌دار تو',
        taskDesc: 'تابع calcTotal را تکمیل کن تا قیمت (price) و تعداد (count) را در هم ضرب کرده و برگرداند.',
        steps: [
          'داخل تابع return price * count; را بنویس.',
        ],
        starterCode: `function calcTotal(price: number, count: number): number {\n  // return the result\n  \n}`,
        placeholder: 'function calcTotal(price: number, count: number): number {\n  return price * count;\n}',
        exampleHint: 'calcTotal(50, 3) → 150',
        hint: 'function calcTotal(price: number, count: number): number {\n  return price * count;\n}',
        referenceSolution: `function calcTotal(price: number, count: number): number {\n  return price * count;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['calcTotal'], [
            { label: 'سفارش ۳×۵۰', input: [50, 3], expected: 150, multiArg: true },
            { label: 'سفارش ۲×۱۲۰', input: [120, 2], expected: 240, multiArg: true },
          ]),
      },
    },
  },
  {
    id: 'z2o-8-project',
    order: 8,
    shortTitle: 'پروژه پایانی',
    title: 'پروژه کوچک: محاسبه‌گر تخفیف سفارش کافه',
    subtitle: 'ترکیب همه‌ی چیزهایی که یاد گرفتی: تابع + حلقه + شرط!',
    analogy:
      'الان همه‌ی ابزارهای یک برنامه‌نویس واقعی را در دست داری: متغیر، نوع داده، شرط، لیست، حلقه و تابع. بیا با ترکیبشان یک ماژول واقعی بنویسیم!',
    explanation:
      'تابعی می‌سازیم که لیست قیمت سفارش‌های یک مشتری را می‌گیرد، با یک حلقه مجموعشان را حساب می‌کند، و اگر مجموع >= 100 بود ۲۰٪ تخفیف می‌دهد (یعنی مجموع را در 0.8 ضرب می‌کند)! بعد از حل این تمرین آماده‌ی «باشگاه کد خالص» و «مسیر تسلط ۸۰/۲۰» هستی.',
    quiz: {
      question: 'اعمال ۲۰ درصد تخفیف روی قیمت total معادل ضرب آن در کدام عدد است؟',
      options: ['total * 0.2', 'total * 0.8', 'total + 20'],
      correctIndex: 1,
      explanation: 'وقتی ۲۰ درصد کم می‌شود، ۸۰ درصد (0.8) از قیمت باقی می‌ماند. مثلاً ۱۰۰ * 0.8 = ۸۰.',
    },
    xp: 40,
    byLanguage: {
      python: {
        codeSnippet: `def apply_bonus(points):\n    total = 0\n    for p in points:\n        total += p\n    if total >= 50:\n        return total + 10\n    return total`,
        snippetOutput: '65  (input: [20, 35])',
        lineBreakdown: [
          { token: 'total = 0', meaning: 'ساخت جمع‌کن قبل از حلقه.' },
          { token: 'for p in prices:', meaning: 'پیمایش قیمت‌ها و جمع زدن.' },
          { token: 'if total >= 100:', meaning: 'بررسی شرط تخفیف ۲۰٪.' },
        ],
        pitfall: 'شرط تخفیف را بیرون و بعد از تمام شدن حلقه بنویس تا کل فاکتور حساب شده باشد.',
        taskTitle: 'ساخت ماژول نهایی checkout_total',
        taskDesc: 'تابعی به نام checkout_total(prices) بنویس که مجموع لیست prices را حساب کند؛ اگر مجموع >= 100 بود 20% تخفیف بدهد (total * 0.8) وگرنه همان total را برگرداند.',
        steps: [
          'متغیر total = 0 بساز و با حلقه for همه قیمت‌ها را جمع بزن.',
          'بعد از حلقه اگر total >= 100 بود return total * 0.8.',
          'در غیر این صورت return total.',
        ],
        starterCode: `def checkout_total(prices):\n    total = 0\n    # 1. sum prices with a loop\n    \n    # 2. apply 20% discount if total >= 100\n    `,
        placeholder: 'def checkout_total(prices):\n    total = 0\n    for p in prices:\n        total += p\n    if total >= 100:\n        return total * 0.8\n    return total',
        exampleHint: '[60, 40] → 80  |  [30, 20] → 50',
        hint: 'def checkout_total(prices):\n    total = 0\n    for p in prices:\n        total += p\n    if total >= 100:\n        return total * 0.8\n    return total',
        referenceSolution: `def checkout_total(prices):\n    total = 0\n    for p in prices:\n        total += p\n    if total >= 100:\n        return total * 0.8\n    return total`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['checkout_total'], [
            { label: 'سفارش بالای ۱۰۰ (تخفیف‌دار)', input: [60, 40], expected: 80 },
            { label: 'سفارش زیر ۱۰۰ (بدون تخفیف)', input: [30, 20], expected: 50 },
          ]),
      },
      javascript: {
        codeSnippet: `function applyBonus(points) {\n  let total = 0;\n  for (const p of points) {\n    total += p;\n  }\n  if (total >= 50) return total + 10;\n  return total;\n}`,
        snippetOutput: '65  (input: [20, 35])',
        lineBreakdown: [
          { token: 'let total = 0;', meaning: 'جمع‌کن قابل تغییر.' },
          { token: 'for (const p of prices)', meaning: 'پیمایش لیست قیمت‌ها.' },
          { token: 'if (total >= 100)', meaning: 'اعمال ۲۰٪ تخفیف روی فاکتورهای >= 100.' },
        ],
        pitfall: 'مطمئن شو شرط تخفیف بعد از بستن آکولادِ حلقه for نوشته شده است.',
        taskTitle: 'ساخت ماژول نهایی checkoutTotal',
        taskDesc: 'تابعی به نام checkoutTotal(prices) بساز که جمع قیمت‌ها را حساب کند؛ اگر >= 100 بود total * 0.8 وگرنه total را برگرداند.',
        steps: [
          'با حلقه for مقدار total را محاسبه کن.',
          'بعد از حلقه با if بررسی کن آیا total >= 100 هست.',
          'نتیجه نهایی را return کن.',
        ],
        starterCode: `function checkoutTotal(prices) {\n  let total = 0;\n  // 1. sum prices with a loop\n  \n  // 2. apply 20% discount if total >= 100\n  \n}`,
        placeholder: 'function checkoutTotal(prices) {\n  let total = 0;\n  for (const p of prices) total += p;\n  if (total >= 100) return total * 0.8;\n  return total;\n}',
        exampleHint: '[60, 40] → 80  |  [30, 20] → 50',
        hint: 'function checkoutTotal(prices) {\n  let total = 0;\n  for (const p of prices) {\n    total += p;\n  }\n  if (total >= 100) {\n    return total * 0.8;\n  }\n  return total;\n}',
        referenceSolution: `function checkoutTotal(prices) {\n  let total = 0;\n  for (const p of prices) {\n    total += p;\n  }\n  if (total >= 100) {\n    return total * 0.8;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['checkoutTotal'], [
            { label: 'سفارش بالای ۱۰۰ (تخفیف‌دار)', input: [60, 40], expected: 80 },
            { label: 'سفارش زیر ۱۰۰ (بدون تخفیف)', input: [30, 20], expected: 50 },
          ]),
      },
      typescript: {
        codeSnippet: `function applyBonus(points: number[]): number {\n  let total: number = 0;\n  for (const p of points) {\n    total += p;\n  }\n  if (total >= 50) return total + 10;\n  return total;\n}`,
        snippetOutput: '65  (input: [20, 35])',
        lineBreakdown: [
          { token: 'prices: number[]', meaning: 'ورودی تابع آرایه‌ای از اعداد است.' },
          { token: '): number', meaning: 'خروجی تابع یک عدد است.' },
          { token: 'if (total >= 100)', meaning: 'اعمال ۲۰٪ تخفیف روی کل فاکتور.' },
        ],
        pitfall: 'اگر آرایه خالی بود حلقه اجرا نمی‌شود و همان 0 برگردانده می‌شود.',
        taskTitle: 'ساخت ماژول نهایی checkoutTotal',
        taskDesc: 'تابع checkoutTotal(prices: number[]): number را تکمیل کن؛ جمع عناصر را حساب کن و اگر >= 100 بود ۲۰٪ تخفیف بده.',
        steps: [
          'مجموع prices را در total جمع بزن.',
          'بعد از حلقه اگر total >= 100 بود total * 0.8 وگرنه total را برگردان.',
        ],
        starterCode: `function checkoutTotal(prices: number[]): number {\n  let total: number = 0;\n  // 1. sum prices with a loop\n  \n  // 2. apply 20% discount if total >= 100\n  \n}`,
        placeholder: 'for (const p of prices) total += p;\nif (total >= 100) return total * 0.8;\nreturn total;',
        exampleHint: '[60, 40] → 80  |  [30, 20] → 50',
        hint: 'function checkoutTotal(prices: number[]): number {\n  let total: number = 0;\n  for (const p of prices) {\n    total += p;\n  }\n  if (total >= 100) {\n    return total * 0.8;\n  }\n  return total;\n}',
        referenceSolution: `function checkoutTotal(prices: number[]): number {\n  let total: number = 0;\n  for (const p of prices) {\n    total += p;\n  }\n  if (total >= 100) {\n    return total * 0.8;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['checkoutTotal'], [
            { label: 'سفارش بالای ۱۰۰ (تخفیف‌دار)', input: [60, 40], expected: 80 },
            { label: 'سفارش زیر ۱۰۰ (بدون تخفیف)', input: [30, 20], expected: 50 },
          ]),
      },
    },
  },
];

const CORE_BY_ID: Record<string, RawZeroToOneLesson> = Object.fromEntries(
  CORE_BEGINNER_LESSONS.map((l) => [l.id, l]),
);

const BEGINNER_ORDER_IDS = [
  'z2o-1-output',
  'z2o-2-types',
  'z2o-2b-strings',
  'z2o-2d-string-methods',
  'z2o-2c-casting',
  'z2o-3-operators',
  'z2o-3c-modulo',
  'z2o-3b-compare',
  'z2o-4-conditions',
  'z2o-4b-logic',
  'z2o-5-arrays',
  'z2o-5b-array-ops',
  'z2o-6-loops',
  'z2o-6b-accumulator',
  'z2o-6c-while',
  'z2o-6d-loop-control',
  'z2o-7-functions',
  'z2o-7b-defaults',
  'z2o-7c-scope',
  'z2o-8-project',
];

export const ZERO_TO_ONE_LESSONS: ZeroToOneLesson[] = BEGINNER_ORDER_IDS.map((id, idx) => {
  const base = CORE_BY_ID[id] ?? EXTRA_BEGINNER_LESSONS[id];
  const extra = GO_RUST_BEGINNER_CONTENT[id];
  const merged: ZeroToOneLesson = {
    ...base,
    order: idx + 1,
    byLanguage: {
      ...base.byLanguage,
      go: extra.go,
      rust: extra.rust,
    },
  };
  return enrichLesson(merged);
});

