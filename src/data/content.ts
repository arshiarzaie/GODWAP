import pathNoAiImg from '../assets/images/path_no_ai_1797955861851.jpg';
import pathPlaygroundImg from '../assets/images/path_playground_1797955861209.jpg';
import pathCompassImg from '../assets/images/path_compass_1797955861809.jpg';

export type RouteKey = 'home' | 'no-ai' | 'playground' | 'compass';
export type LandingVariant = 'bento' | 'classic';
export type PathKey = 'no-ai' | 'playground' | 'compass';

export const PATH_IMAGES: Record<PathKey, { src: string; alt: string }> = {
  'no-ai': {
    src: pathNoAiImg,
    alt: 'مانیتور رترو CRT سبز و کیبورد مکانیکی درخشنده در فضای تاریک بدون هوش مصنوعی',
  },
  playground: {
    src: pathPlaygroundImg,
    alt: 'ربات پیکسلی دوست‌داشتنی، بلوک‌های لگو منطق کدنویسی و موشک در حال پرتاب',
  },
  compass: {
    src: pathCompassImg,
    alt: 'قطب‌نمای بنفش نئونی روی نقشه گنج و قطعات پازل کدنویسی',
  },
};

export interface PreviewToken {
  text: string;
  colorClass?: string;
}

export interface PreviewSnippet {
  key: PathKey;
  filename: string;
  zoneBadge: string;
  zoneTextClass: string;
  tag: string;
  tagContainerClass: string;
  title: string;
  desc: string;
  output: string;
  compactLines: PreviewToken[][];
  fullLines: PreviewToken[][];
}

export const PREVIEW_SNIPPETS: Record<PathKey, PreviewSnippet> = {
  'no-ai': {
    key: 'no-ai',
    filename: 'arcade_challenge.py',
    zoneBadge: 'No-AI Zone',
    zoneTextClass: 'text-primary',
    tag: 'LVL 01 • +25 XP',
    tagContainerClass: 'bg-primary-container text-on-primary-container',
    title: 'رمزگشایی امتیازها',
    desc: 'مجموع امتیازهای زوج بدون کمک AI',
    output: 'Total Vibe XP: 69  ✓ All tests passed (+25 XP)',
    compactLines: [
      [
        { text: 'def', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'calculate_arcade_score', colorClass: 'text-primary' },
        { text: '(scores):' },
      ],
      [
        { text: '    even_scores = [s ' },
        { text: 'for', colorClass: 'text-violet-neon' },
        { text: ' s ' },
        { text: 'in', colorClass: 'text-violet-neon' },
        { text: ' scores ' },
        { text: 'if', colorClass: 'text-violet-neon' },
        { text: ' s % ' },
        { text: '2', colorClass: 'text-secondary' },
        { text: ' == ' },
        { text: '0', colorClass: 'text-secondary' },
        { text: ']' },
      ],
      [
        { text: '    ' },
        { text: 'return', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'sum', colorClass: 'text-primary' },
        { text: '(even_scores) + ' },
        { text: '15', colorClass: 'text-secondary' },
      ],
      [
        { text: 'xp = calculate_arcade_score([12,7,24,9,18])' },
      ],
      [
        { text: 'print', colorClass: 'text-primary' },
        { text: '(' },
        { text: 'f"Total Vibe XP: {xp}"', colorClass: 'text-secondary' },
        { text: ')' },
      ],
    ],
    fullLines: [
      [
        { text: 'def', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'calculate_arcade_score', colorClass: 'text-primary' },
        { text: '(scores):' },
      ],
      [{ text: '    # فیلتر کردن امتیازهای زوج در حالت No-AI', colorClass: 'text-on-surface-variant' }],
      [
        { text: '    even_scores = [s ' },
        { text: 'for', colorClass: 'text-violet-neon' },
        { text: ' s ' },
        { text: 'in', colorClass: 'text-violet-neon' },
        { text: ' scores ' },
        { text: 'if', colorClass: 'text-violet-neon' },
        { text: ' s % ' },
        { text: '2', colorClass: 'text-secondary' },
        { text: ' == ' },
        { text: '0', colorClass: 'text-secondary' },
        { text: ']' },
      ],
      [
        { text: '    cafe_bonus = ' },
        { text: '15', colorClass: 'text-secondary' },
      ],
      [
        { text: '    ' },
        { text: 'return', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'sum', colorClass: 'text-primary' },
        { text: '(even_scores) + cafe_bonus' },
      ],
      [{ text: '' }],
      [
        { text: 'player_runs = [' },
        { text: '12', colorClass: 'text-secondary' },
        { text: ', ' },
        { text: '7', colorClass: 'text-secondary' },
        { text: ', ' },
        { text: '24', colorClass: 'text-secondary' },
        { text: ', ' },
        { text: '9', colorClass: 'text-secondary' },
        { text: ', ' },
        { text: '18', colorClass: 'text-secondary' },
        { text: ']' },
      ],
      [
        { text: 'result = ' },
        { text: 'calculate_arcade_score', colorClass: 'text-primary' },
        { text: '(player_runs)' },
      ],
      [
        { text: 'print', colorClass: 'text-primary' },
        { text: '(' },
        { text: 'f"Total Vibe XP: {result}"', colorClass: 'text-secondary' },
        { text: ')' },
      ],
    ],
  },
  playground: {
    key: 'playground',
    filename: 'robot_blocks.py',
    zoneBadge: 'از صفر',
    zoneTextClass: 'text-secondary',
    tag: 'QUEST 01 • +25 XP',
    tagContainerClass: 'bg-secondary-container text-on-secondary-container',
    title: 'مسیر موشک',
    desc: 'جمع‌آوری سوخت با بلوک‌های منطقی',
    output: 'Rocket launched! Fuel: 3/3 (+25 XP)',
    compactLines: [
      [
        { text: 'robot = ' },
        { text: 'RocketBot', colorClass: 'text-secondary' },
        { text: '(start=(0, 0))' },
      ],
      [
        { text: 'for', colorClass: 'text-violet-neon' },
        { text: ' step ' },
        { text: 'in', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'range', colorClass: 'text-primary' },
        { text: '(' },
        { text: '3', colorClass: 'text-secondary' },
        { text: '):' },
      ],
      [
        { text: '    robot.' },
        { text: 'move_right', colorClass: 'text-primary' },
        { text: '()' },
      ],
      [
        { text: 'robot.' },
        { text: 'launch', colorClass: 'text-secondary' },
        { text: '()' },
      ],
    ],
    fullLines: [
      [
        { text: 'from', colorClass: 'text-violet-neon' },
        { text: ' codevibe ' },
        { text: 'import', colorClass: 'text-violet-neon' },
        { text: ' RocketBot' },
      ],
      [{ text: '' }],
      [
        { text: 'robot = ' },
        { text: 'RocketBot', colorClass: 'text-secondary' },
        { text: '(start=(0, 0))' },
      ],
      [{ text: '# حرکت با بلوک‌ها و جمع‌آوری سوخت', colorClass: 'text-on-surface-variant' }],
      [
        { text: 'for', colorClass: 'text-violet-neon' },
        { text: ' step ' },
        { text: 'in', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'range', colorClass: 'text-primary' },
        { text: '(' },
        { text: '3', colorClass: 'text-secondary' },
        { text: '):' },
      ],
      [
        { text: '    robot.' },
        { text: 'move_right', colorClass: 'text-primary' },
        { text: '()' },
      ],
      [
        { text: '    robot.' },
        { text: 'collect_fuel', colorClass: 'text-secondary' },
        { text: '()' },
      ],
      [{ text: '' }],
      [
        { text: 'robot.' },
        { text: 'launch', colorClass: 'text-primary' },
        { text: '()' },
      ],
    ],
  },
  compass: {
    key: 'compass',
    filename: 'roadmap_80_20.ts',
    zoneBadge: 'مسیر ۸۰/۲۰',
    zoneTextClass: 'text-violet-neon',
    tag: '80/20 MAP • +25 XP',
    tagContainerClass: 'bg-tertiary-container text-on-tertiary-container',
    title: 'نقشه گنج TypeScript',
    desc: 'تبدیل پرامپت به نقشه ۶ هفته‌ای',
    output: 'Roadmap ready: Types → Generics → Async (+25 XP)',
    compactLines: [
      [
        { text: 'const', colorClass: 'text-violet-neon' },
        { text: ' core20Percent = [' },
        { text: '"Types"', colorClass: 'text-secondary' },
        { text: ', ' },
        { text: '"Interfaces"', colorClass: 'text-secondary' },
        { text: '];' },
      ],
      [
        { text: 'export', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'function', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'buildPath', colorClass: 'text-primary' },
        { text: '(goal: ' },
        { text: 'string', colorClass: 'text-violet-neon' },
        { text: ') {' },
      ],
      [
        { text: '  ' },
        { text: 'return', colorClass: 'text-violet-neon' },
        { text: ' { goal, weeks: ' },
        { text: '6', colorClass: 'text-secondary' },
        { text: ', focus: core20Percent };' },
      ],
      [{ text: '}' }],
    ],
    fullLines: [
      [
        { text: 'type', colorClass: 'text-violet-neon' },
        { text: ' Roadmap = { goal: ' },
        { text: 'string', colorClass: 'text-primary' },
        { text: '; weeks: ' },
        { text: 'number', colorClass: 'text-primary' },
        { text: '; focus: ' },
        { text: 'string', colorClass: 'text-primary' },
        { text: '[] };' },
      ],
      [{ text: '' }],
      [
        { text: 'const', colorClass: 'text-violet-neon' },
        { text: ' core20Percent = [' },
      ],
      [{ text: '  "Types & Narrowing",', colorClass: 'text-secondary' }],
      [{ text: '  "Generics & Utility Types",', colorClass: 'text-secondary' }],
      [{ text: '  "Async Patterns & Fetch",', colorClass: 'text-secondary' }],
      [{ text: '];' }],
      [{ text: '' }],
      [
        { text: 'export', colorClass: 'text-violet-neon' },
        { text: ' ' },
        { text: 'const', colorClass: 'text-violet-neon' },
        { text: ' myPlan: Roadmap = {' },
        { text: ' goal: "TS Mastery", weeks: 6, focus: core20Percent ' },
        { text: '};' },
      ],
    ],
  },
};

export {
  NO_AI_CHALLENGES,
  NO_AI_MODES,
  runCustomChallengeInput,
  type ChallengeEvaluation,
  type ChallengeTestPreview,
  type ChallengeTestResult,
  type CodingChallenge,
  type CustomRunResult,
  type NoAiMode,
  type NoAiModeMeta,
} from './noAiChallenges';

export {
  PLAYGROUND_LEVELS,
  PLAYGROUND_SECTORS,
  type BlockCommand,
  type PlaygroundBlock,
  type PlaygroundLevel,
  type PlaygroundSector,
} from './playgroundLevels';

export interface CompassMilestone {
  id: string;
  week: number;
  title: string;
  coreConcept: string;
  miniProject: string;
  xp: number;
  relatedChallengeId?: string;
}

export interface CompassTrack {
  id: string;
  label: string;
  tagline: string;
  milestones: CompassMilestone[];
}

export const COMPASS_TRACKS: CompassTrack[] = [
  {
    id: 'typescript',
    label: 'TypeScript',
    tagline: 'از جاوااسکریپت شلوغ به کد امن و مقیاس‌پذیر در ۶ هفته',
    milestones: [
      { id: 'ts-1', week: 1, title: 'انواع پایه و Type Narrowing', coreConcept: 'union types, typeof, discriminated unions', miniProject: 'اعتبارسنج فرم سفارش کافه', xp: 20, relatedChallengeId: 'pj-password-strength' },
      { id: 'ts-2', week: 2, title: 'Interface و Type Aliasها', coreConcept: 'structural typing, readonly, optional', miniProject: 'مدل‌سازی منوی تعاملی', xp: 20, relatedChallengeId: 'pj-cart-calculator' },
      { id: 'ts-3', week: 3, title: 'Generics کاربردی', coreConcept: 'generic functions & constraints', miniProject: 'صف سفارش تایپ‌سیف', xp: 30, relatedChallengeId: 'pj-paginator' },
      { id: 'ts-4', week: 4, title: 'Utility Types پرمصرف', coreConcept: 'Partial, Pick, Omit, Record', miniProject: 'سیستم بروزرسانی پروفایل', xp: 30, relatedChallengeId: 'pj-merge-inventory' },
      { id: 'ts-5', week: 5, title: 'Async و API Typing', coreConcept: 'Promise<T>, error handling', miniProject: 'کلاینت دریافت داده با تایپ دقیق', xp: 35, relatedChallengeId: 'pj-rate-limiter' },
      { id: 'ts-6', week: 6, title: 'معماری پروژه واقعی', coreConcept: 'strict mode, modular exports', miniProject: 'اپلیکیشن یادداشت با ذخیره محلی', xp: 45, relatedChallengeId: 'pj-search-ranker' },
    ],
  },
  {
    id: 'python',
    label: 'Python',
    tagline: '۲۰ درصد کلیدی پایتون که ۸۰ درصد مسائل واقعی را حل می‌کند',
    milestones: [
      { id: 'py-1', week: 1, title: 'ساختمان داده‌های کلیدی', coreConcept: 'list, dict, set, tuple', miniProject: 'تحلیلگر فاکتور خرید', xp: 20, relatedChallengeId: 'ch-sum-positives' },
      { id: 'py-2', week: 2, title: 'List & Dict Comprehension', coreConcept: 'filter & transform in one line', miniProject: 'مرتب‌سازی و فیلتر امتیازها', xp: 20, relatedChallengeId: 'ch-second-largest' },
      { id: 'py-3', week: 3, title: 'توابع تمیز و ماژولار', coreConcept: '*args, **kwargs, type hints', miniProject: 'ابزار تبدیل واحدهای CLI', xp: 30, relatedChallengeId: 'ch-compress-text' },
      { id: 'py-4', week: 4, title: 'کار با فایل‌ها و JSON', coreConcept: 'pathlib, context managers', miniProject: 'ذخیره‌ساز عادت‌های روزانه', xp: 30, relatedChallengeId: 'pj-query-parser' },
      { id: 'py-5', week: 5, title: 'مدیریت خطا و تست‌نویسی', coreConcept: 'try/except, pytest basics', miniProject: 'نوشتن ۵ تست برای ماشین‌حساب', xp: 35, relatedChallengeId: 'ch-valid-brackets' },
      { id: 'py-6', week: 6, title: 'اسکریپت اتوماسیون واقعی', coreConcept: 'APIs, requests, scheduling', miniProject: 'بات گزارش روزانه هواشناسی', xp: 45, relatedChallengeId: 'ch-binary-search' },
    ],
  },
  {
    id: 'react',
    label: 'React',
    tagline: 'تفکر کامپوننت‌محور و مدیریت State بدون پیچیدگی اضافه',
    milestones: [
      { id: 're-1', week: 1, title: 'JSX و ترکیب کامپوننت‌ها', coreConcept: 'props, children, composition', miniProject: 'کارت‌های مسیر یادگیری', xp: 20, relatedChallengeId: 'pj-slug-generator' },
      { id: 're-2', week: 2, title: 'State و رویدادها', coreConcept: 'useState, controlled inputs', miniProject: 'لیست تسک با فیلتر', xp: 20, relatedChallengeId: 'pj-search-ranker' },
      { id: 're-3', week: 3, title: 'Effects و چرخه حیات', coreConcept: 'useEffect, cleanup, sync', miniProject: 'تایمر پومودوروی کافه', xp: 30, relatedChallengeId: 'pj-rate-limiter' },
      { id: 're-4', week: 4, title: 'فرم‌ها و اعتبارسنجی', coreConcept: 'derived state, accessibility', miniProject: 'فرم ساخت نقشه راه', xp: 30, relatedChallengeId: 'pj-password-strength' },
      { id: 're-5', week: 5, title: 'Custom Hooks و اشتراک منطق', coreConcept: 'useLocalStorage, reusability', miniProject: 'هوک ذخیره پیشرفت کاربر', xp: 35, relatedChallengeId: 'pj-paginator' },
      { id: 're-6', week: 6, title: 'بهینه‌سازی و معماری UI', coreConcept: 'folder structure, state lift', miniProject: 'داشبورد یادگیری کامل', xp: 45, relatedChallengeId: 'pj-cart-calculator' },
    ],
  },
  {
    id: 'sql',
    label: 'SQL',
    tagline: 'تسلط بر کوئری‌های تحلیلی و طراحی دیتابیس رابطه‌ای',
    milestones: [
      { id: 'sq-1', week: 1, title: 'SELECT، فیلتر و مرتب‌سازی', coreConcept: 'WHERE, ORDER BY, LIMIT', miniProject: 'گزارش پرفروش‌ترین نوشیدنی‌ها', xp: 20, relatedChallengeId: 'pj-search-ranker' },
      { id: 'sq-2', week: 2, title: 'تجمیع و گروه‌بندی داده', coreConcept: 'GROUP BY, HAVING, COUNT', miniProject: 'آمار فروش هفتگی کافه', xp: 20, relatedChallengeId: 'ch-sum-positives' },
      { id: 'sq-3', week: 3, title: 'JOINها و روابط جداول', coreConcept: 'INNER, LEFT JOIN, foreign keys', miniProject: 'اتصال جدول کاربران و سفارش‌ها', xp: 30, relatedChallengeId: 'pj-merge-inventory' },
      { id: 'sq-4', week: 4, title: 'Subqueries و CTEها', coreConcept: 'WITH clauses, readable SQL', miniProject: 'یافتن مشتریان VIP ماهانه', xp: 30, relatedChallengeId: 'ch-second-largest' },
      { id: 'sq-5', week: 5, title: 'Window Functions', coreConcept: 'ROW_NUMBER, RANK, LAG', miniProject: 'جدول رده‌بندی XP کاربران', xp: 35, relatedChallengeId: 'pj-paginator' },
      { id: 'sq-6', week: 6, title: 'ایندکس‌گذاری و بهینه‌سازی', coreConcept: 'EXPLAIN, composite indexes', miniProject: 'بهینه‌سازی کوئری گزارش سالانه', xp: 45, relatedChallengeId: 'ch-binary-search' },
    ],
  },
  {
    id: 'go',
    label: 'Go',
    tagline: 'ساخت سرویس‌های بک‌اند سریع، همزمان و بدون پیچیدگی',
    milestones: [
      { id: 'go-1', week: 1, title: 'سینتکس پایه و Sliceها', coreConcept: 'slices, maps, structs', miniProject: 'تحلیلگر لاگ ساده', xp: 20, relatedChallengeId: 'ch-sum-positives' },
      { id: 'go-2', week: 2, title: 'Interface و Error Handling', coreConcept: 'implicit interfaces, error wrapping', miniProject: 'اعتبارسنج پیکربندی سرور', xp: 20, relatedChallengeId: 'pj-query-parser' },
      { id: 'go-3', week: 3, title: 'Goroutines و Channels', coreConcept: 'concurrency, select, sync.WaitGroup', miniProject: 'Worker Pool پردازش وظایف', xp: 30, relatedChallengeId: 'pj-rate-limiter' },
      { id: 'go-4', week: 4, title: 'وب‌سرور با net/http', coreConcept: 'handlers, middleware, JSON', miniProject: 'REST API مدیریت تسک', xp: 30, relatedChallengeId: 'pj-paginator' },
      { id: 'go-5', week: 5, title: 'تست و بنچمارک‌نویسی', coreConcept: 'testing.T, table-driven tests', miniProject: 'تست کامل API', xp: 35, relatedChallengeId: 'ch-two-sum' },
      { id: 'go-6', week: 6, title: 'ساخت باینری و دیپلوی', coreConcept: 'context timeout, graceful shutdown', miniProject: 'میکروسرویس تک‌باینری', xp: 45, relatedChallengeId: 'pj-merge-inventory' },
    ],
  },
  {
    id: 'rust',
    label: 'Rust',
    tagline: 'کارایی هم‌تراز C++ با ایمنی کامل حافظه در ۶ هفته',
    milestones: [
      { id: 'rs-1', week: 1, title: 'Ownership و Borrowing', coreConcept: 'move semantics, references, lifetimes', miniProject: 'پردازشگر امن رشته', xp: 25, relatedChallengeId: 'ch-reverse-words' },
      { id: 'rs-2', week: 2, title: 'Enumها و Pattern Matching', coreConcept: 'Option<T>, Result<T,E>, match', miniProject: 'مفسر دستورات CLI', xp: 25, relatedChallengeId: 'ch-valid-brackets' },
      { id: 'rs-3', week: 3, title: 'Struct، Trait و Generics', coreConcept: 'derive macros, trait bounds', miniProject: 'سیستم سبد خرید ژنریک', xp: 35, relatedChallengeId: 'pj-cart-calculator' },
      { id: 'rs-4', week: 4, title: 'کالکشن‌ها و Iteratorها', coreConcept: 'Vec, HashMap, zero-cost iterators', miniProject: 'شمارشگر کلمات پرسرعت', xp: 35, relatedChallengeId: 'pj-search-ranker' },
      { id: 'rs-5', week: 5, title: 'Async با Tokio و Serde', coreConcept: 'futures, JSON serialization', miniProject: 'کلاینت همزمان وب', xp: 40, relatedChallengeId: 'pj-rate-limiter' },
      { id: 'rs-6', week: 6, title: 'تست، Cargo و Crateها', coreConcept: 'workspace, unit & integration tests', miniProject: 'ابزار خط فرمان کامل', xp: 50, relatedChallengeId: 'ch-binary-search' },
    ],
  },
];

