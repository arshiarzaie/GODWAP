import type { CompassMilestone, CompassTrack } from '../data/content';
import type { AppLocale } from '../i18n/LocaleContext';

type DomainKey =
  | 'mobile'
  | 'go'
  | 'rust'
  | 'python'
  | 'data'
  | 'web'
  | 'security'
  | 'game'
  | 'general';

interface TemplateWeek {
  titleFa: string;
  titleEn: string;
  coreConcept: string;
  miniProjectFa: string;
  miniProjectEn: string;
  relatedChallengeId?: string;
}

interface DomainTemplate {
  key: DomainKey;
  keywords: string[];
  labelFa: string;
  labelEn: string;
  taglineFa: string;
  taglineEn: string;
  weeks: TemplateWeek[];
}

const DOMAIN_TEMPLATES: DomainTemplate[] = [
  {
    key: 'mobile',
    keywords: ['flutter', 'dart', 'mobile', 'react native', 'ios', 'android', 'swift', 'kotlin', 'موبایل', 'فلاتر', 'اپلیکیشن', 'اندروید', 'آیفون'],
    labelFa: 'موبایل',
    labelEn: 'Mobile',
    taglineFa: 'ساخت اپلیکیشن واقعی با تمرکز ۸۰/۲۰ روی رابط کاربری، State و API (قالب آفلاین)',
    taglineEn: 'Build real mobile apps with an 80/20 focus on UI, state & APIs (offline template)',
    weeks: [
      {
        titleFa: 'پایه زبان و ساختار پروژه',
        titleEn: 'Language Basics & Project Setup',
        coreConcept: 'Types • Functions • Widgets/Views',
        miniProjectFa: 'کارت پروفایل واکنش‌گرا',
        miniProjectEn: 'Responsive profile card',
        relatedChallengeId: 'ch-sum-positives',
      },
      {
        titleFa: 'چیدمان و ناوبری چندصفحه‌ای',
        titleEn: 'Layouts & Multi-Screen Navigation',
        coreConcept: 'Flex/Stack • Routing • Themes',
        miniProjectFa: 'اپ دفترچه یادداشت ۳ صفحه‌ای',
        miniProjectEn: '3-screen notes app',
        relatedChallengeId: 'pj-paginator',
      },
      {
        titleFa: 'مدیریت State و فرم‌ها',
        titleEn: 'State Management & Forms',
        coreConcept: 'State • Validation • Lists',
        miniProjectFa: 'اپ مدیریت کارهای روزانه (Todo)',
        miniProjectEn: 'Daily Todo app with filters',
        relatedChallengeId: 'pj-password-strength',
      },
      {
        titleFa: 'اتصال به API و حالت آفلاین',
        titleEn: 'Networking & Local Persistence',
        coreConcept: 'Async/Await • REST • Storage',
        miniProjectFa: 'اپ آب‌وهوا با ذخیره کش محلی',
        miniProjectEn: 'Weather app with local cache',
        relatedChallengeId: 'pj-query-parser',
      },
      {
        titleFa: 'انیمیشن، دسترسی‌پذیری و بهینه‌سازی',
        titleEn: 'Animations, UX & Performance',
        coreConcept: 'Transitions • Profiling • Empty States',
        miniProjectFa: 'بهینه‌سازی لیست‌های بلند و جستجو',
        miniProjectEn: 'Searchable high-FPS list view',
        relatedChallengeId: 'pj-search-ranker',
      },
      {
        titleFa: 'تست، بیلد و انتشار نسخه نهایی',
        titleEn: 'Testing, Build & Release',
        coreConcept: 'Unit Tests • Signing • Release Build',
        miniProjectFa: 'پکیج نهایی اپ قابل نصب',
        miniProjectEn: 'Installable release build',
        relatedChallengeId: 'pj-lru-cache',
      },
    ],
  },
  {
    key: 'go',
    keywords: ['golang', 'go', 'backend', 'microservice', 'grpc', 'بک‌اند', 'بکند', 'میکروسرویس'],
    labelFa: 'بک‌اند با Go',
    labelEn: 'Go Backend',
    taglineFa: 'تسلط عملی روی سرویس‌های سریع، API و هم‌زمانی با رویکرد ۸۰/۲۰ (قالب آفلاین)',
    taglineEn: 'Master fast APIs, concurrency & backend services with 80/20 focus (offline template)',
    weeks: [
      {
        titleFa: 'سینتکس، Slice و Struct',
        titleEn: 'Syntax, Slices & Structs',
        coreConcept: 'Structs • Slices • Maps • Errors',
        miniProjectFa: 'ابزار CLI محاسبه هزینه‌ها',
        miniProjectEn: 'Expense calculator CLI',
        relatedChallengeId: 'ch-sum-positives',
      },
      {
        titleFa: 'Interface و مدیریت خطا',
        titleEn: 'Interfaces & Explicit Errors',
        coreConcept: 'Interfaces • Methods • Error Wrapping',
        miniProjectFa: 'اعتبارسنج داده‌های ورودی',
        miniProjectEn: 'Reusable input validator',
        relatedChallengeId: 'pj-password-strength',
      },
      {
        titleFa: 'ساخت سرور HTTP و REST API',
        titleEn: 'HTTP Server & REST APIs',
        coreConcept: 'net/http • JSON • Middleware',
        miniProjectFa: 'API مدیریت تسک‌ها (CRUD)',
        miniProjectEn: 'Tasks CRUD REST API',
        relatedChallengeId: 'pj-query-parser',
      },
      {
        titleFa: 'هم‌زمانی با Goroutine و Channel',
        titleEn: 'Concurrency: Goroutines & Channels',
        coreConcept: 'Goroutines • Channels • Mutex',
        miniProjectFa: 'Worker Pool پردازش هم‌زمان',
        miniProjectEn: 'Concurrent worker pool',
        relatedChallengeId: 'pj-rate-limiter',
      },
      {
        titleFa: 'دیتابیس، کش و کنترل دسترسی',
        titleEn: 'Databases, Caching & RBAC',
        coreConcept: 'SQL • Transactions • LRU • Auth',
        miniProjectFa: 'سرویس احراز هویت و دسترسی',
        miniProjectEn: 'Auth & RBAC service',
        relatedChallengeId: 'pj-permission-guard',
      },
      {
        titleFa: 'تست‌نویسی و استقرار سرویس',
        titleEn: 'Testing, Docker & Deployment',
        coreConcept: 'go test • Benchmarks • Containers',
        miniProjectFa: 'پروژه بک‌اند آماده Production',
        miniProjectEn: 'Production-ready service',
        relatedChallengeId: 'pj-lru-cache',
      },
    ],
  },
  {
    key: 'rust',
    keywords: ['rust', 'cargo', 'wasm', 'systems', 'راست', 'سیستمی'],
    labelFa: 'سیستمی با Rust',
    labelEn: 'Rust Systems',
    taglineFa: 'درک سریع Ownership، ایمنی حافظه و ابزارهای پرسرعت (قالب آفلاین)',
    taglineEn: 'Build memory-safe, blazing-fast tools with 80/20 focus (offline template)',
    weeks: [
      {
        titleFa: 'مبانی Rust و Cargo',
        titleEn: 'Rust Basics & Cargo',
        coreConcept: 'let/mut • Match • Vec • String',
        miniProjectFa: 'ابزار CLI تحلیل متن',
        miniProjectEn: 'Text analyzer CLI',
        relatedChallengeId: 'dbg-word-counter',
      },
      {
        titleFa: 'Ownership و Borrowing',
        titleEn: 'Ownership & Borrowing',
        coreConcept: 'Moves • References • Lifetimes',
        miniProjectFa: 'موتور جستجو در فایل‌ها',
        miniProjectEn: 'Fast file grep utility',
        relatedChallengeId: 'ch-binary-search',
      },
      {
        titleFa: 'Struct، Enum و مدیریت خطا',
        titleEn: 'Structs, Enums & Result/Option',
        coreConcept: 'Option • Result • Error Handling',
        miniProjectFa: 'پارس‌کننده فایل CSV',
        miniProjectEn: 'Safe CSV parser',
        relatedChallengeId: 'dt-csv-parser',
      },
      {
        titleFa: 'Trait، Generic و Iterator',
        titleEn: 'Traits, Generics & Iterators',
        coreConcept: 'Traits • Closures • Zero-Cost Iterators',
        miniProjectFa: 'خط لوله تجمیع و گزارش داده',
        miniProjectEn: 'Data aggregation pipeline',
        relatedChallengeId: 'dt-sales-summary',
      },
      {
        titleFa: 'معماری ماژول و حافظه نهان',
        titleEn: 'Modules, HashMaps & Caching',
        coreConcept: 'Modules • Rc/Arc • Data Structures',
        miniProjectFa: 'شبیه‌ساز کش LRU',
        miniProjectEn: 'LRU cache engine',
        relatedChallengeId: 'pj-lru-cache',
      },
      {
        titleFa: 'تست، CLI پیشرفته و WebAssembly',
        titleEn: 'Testing, Async & Release',
        coreConcept: 'cargo test • Tokio • Release Profile',
        miniProjectFa: 'ابزار کامل خط فرمان آماده انتشار',
        miniProjectEn: 'Shippable Rust CLI tool',
        relatedChallengeId: 'pj-rate-limiter',
      },
    ],
  },
  {
    key: 'data',
    keywords: ['data', 'ml', 'ai', 'machine learning', 'pandas', 'numpy', 'sql', 'analytics', 'داده', 'هوش مصنوعی', 'ماشین', 'تحلیل', 'دیتا'],
    labelFa: 'داده و هوش مصنوعی',
    labelEn: 'Data & AI',
    taglineFa: 'از پاکسازی داده تا گزارش‌گیری آماری و مدل‌سازی عملی (قالب آفلاین)',
    taglineEn: 'From data cleaning to analytics & practical ML models (offline template)',
    weeks: [
      {
        titleFa: 'ساختارهای داده و پاکسازی اولیه',
        titleEn: 'Data Structures & Cleaning',
        coreConcept: 'Lists • Dicts • Normalization',
        miniProjectFa: 'پاکساز لیست شماره‌ها و متن‌ها',
        miniProjectEn: 'Dataset cleaner script',
        relatedChallengeId: 'dt-normalize-phones',
      },
      {
        titleFa: 'پارس کردن CSV و گزارش فروش',
        titleEn: 'CSV Parsing & Aggregation',
        coreConcept: 'CSV • Group By • Summaries',
        miniProjectFa: 'گزارش‌گیر فروش ماهانه',
        miniProjectEn: 'Monthly sales report',
        relatedChallengeId: 'dt-csv-parser',
      },
      {
        titleFa: 'آمار توصیفی و تحلیل سری زمانی',
        titleEn: 'Statistics & Moving Averages',
        coreConcept: 'Mean • Median • Window Metrics',
        miniProjectFa: 'تحلیل میانگین متحرک داده‌ها',
        miniProjectEn: 'Moving-average analyzer',
        relatedChallengeId: 'dt-moving-average',
      },
      {
        titleFa: 'کوئری‌های SQL و رتبه‌بندی',
        titleEn: 'SQL Mindset & Ranking',
        coreConcept: 'Filter • Sort • Top-N Queries',
        miniProjectFa: 'رتبه‌بندی برترین کاربران',
        miniProjectEn: 'Top performers leaderboard',
        relatedChallengeId: 'dt-top-performers',
      },
      {
        titleFa: 'اتوماسیون تحلیل لاگ و خطا',
        titleEn: 'Log Automation & Monitoring',
        coreConcept: 'Parsing • Filtering • Thresholds',
        miniProjectFa: 'تشخیص جهش خطا در لاگ سرور',
        miniProjectEn: 'Server log error counter',
        relatedChallengeId: 'dt-log-errors',
      },
      {
        titleFa: 'داشبورد و پروژه تحلیل کامل',
        titleEn: 'End-to-End Analytics Project',
        coreConcept: 'Pipelines • Reporting • Insights',
        miniProjectFa: 'گزارش کامل تراکنش‌های سالانه',
        miniProjectEn: 'Full yearly transaction report',
        relatedChallengeId: 'dt-group-month',
      },
    ],
  },
  {
    key: 'python',
    keywords: ['python', 'django', 'fastapi', 'flask', 'automation', 'پایتون', 'جنگو', 'اتوماسیون', 'اسکریپت'],
    labelFa: 'پایتون کاربردی',
    labelEn: 'Practical Python',
    taglineFa: 'تسلط سریع روی اسکریپت‌نویسی، اتوماسیون و API با پایتون (قالب آفلاین)',
    taglineEn: 'Fast-track Python automation, scripting & APIs (offline template)',
    weeks: [
      {
        titleFa: 'متغیرها، شرط‌ها و حلقه‌ها',
        titleEn: 'Variables, Conditions & Loops',
        coreConcept: 'Types • If/Elif • For/While',
        miniProjectFa: 'ماشین‌حساب و دنباله شرطی',
        miniProjectEn: 'Interactive calculator script',
        relatedChallengeId: 'ch-codevibe-seq',
      },
      {
        titleFa: 'لیست، دیکشنری و توابع',
        titleEn: 'Lists, Dicts & Functions',
        coreConcept: 'List Comprehensions • Dicts • Def',
        miniProjectFa: 'شمارشگر کلمات و تحلیل متن',
        miniProjectEn: 'Word frequency analyzer',
        relatedChallengeId: 'dbg-word-counter',
      },
      {
        titleFa: 'کار با فایل، CSV و خطاها',
        titleEn: 'Files, CSV & Error Handling',
        coreConcept: 'Try/Except • CSV • JSON',
        miniProjectFa: 'مبدل فایل CSV به JSON',
        miniProjectEn: 'CSV to JSON converter',
        relatedChallengeId: 'dt-csv-parser',
      },
      {
        titleFa: 'الگوریتم و حل مسئله تمیز',
        titleEn: 'Clean Algorithms & Problem Solving',
        coreConcept: 'Hash Maps • Sets • Sliding Window',
        miniProjectFa: 'ماژول جستجو و تحلیل داده',
        miniProjectEn: 'Search & window analyzer',
        relatedChallengeId: 'ch-two-sum',
      },
      {
        titleFa: 'ساخت API و مدیریت درخواست',
        titleEn: 'Web APIs & Rate Limiting',
        coreConcept: 'HTTP • Validation • FastAPI',
        miniProjectFa: 'محدودکننده نرخ درخواست API',
        miniProjectEn: 'API rate limiter module',
        relatedChallengeId: 'pj-rate-limiter',
      },
      {
        titleFa: 'تست، بسته‌بندی و پروژه نهایی',
        titleEn: 'Testing & Capstone Automation',
        coreConcept: 'Pytest • CLI • Project Structure',
        miniProjectFa: 'ابزار اتوماسیون گزارش فروش',
        miniProjectEn: 'Automated sales reporter',
        relatedChallengeId: 'dt-sales-summary',
      },
    ],
  },
  {
    key: 'web',
    keywords: ['react', 'next', 'vue', 'angular', 'frontend', 'web', 'html', 'css', 'typescript', 'javascript', 'node', 'express', 'وب', 'فرانت', 'ری‌اکت', 'ریکت', 'جاوااسکریپت', 'تایپ‌اسکریپت', 'فول‌استک'],
    labelFa: 'توسعه وب',
    labelEn: 'Web Dev',
    taglineFa: 'مسیر ۸۰/۲۰ برای ساخت اپلیکیشن‌های مدرن وب و رابط کاربری سریع (قالب آفلاین)',
    taglineEn: '80/20 path to build modern, fast web applications (offline template)',
    weeks: [
      {
        titleFa: 'منطق جاوااسکریپت و DOM',
        titleEn: 'JavaScript Logic & DOM',
        coreConcept: 'Arrays • Objects • Events',
        miniProjectFa: 'ابزار تعاملی فیلتر و جستجو',
        miniProjectEn: 'Interactive filter widget',
        relatedChallengeId: 'ch-reverse-words',
      },
      {
        titleFa: 'تایپ‌های امن با TypeScript',
        titleEn: 'Type Safety with TypeScript',
        coreConcept: 'Interfaces • Unions • Generics',
        miniProjectFa: 'موتور محاسبه سبد خرید',
        miniProjectEn: 'Typed shopping cart engine',
        relatedChallengeId: 'pj-cart-calculator',
      },
      {
        titleFa: 'کامپوننت‌ها و مدیریت State',
        titleEn: 'Components & State',
        coreConcept: 'Props • Hooks • Derived State',
        miniProjectFa: 'اپ فروشگاه با جستجو و رتبه‌بندی',
        miniProjectEn: 'Ranked product catalog',
        relatedChallengeId: 'pj-search-ranker',
      },
      {
        titleFa: 'مسیریابی، کوئری و صفحه‌بندی',
        titleEn: 'Routing, Queries & Pagination',
        coreConcept: 'URL Params • Slugs • Pagination',
        miniProjectFa: 'داشبورد با URL قابل اشتراک',
        miniProjectEn: 'Shareable URL dashboard',
        relatedChallengeId: 'pj-query-parser',
      },
      {
        titleFa: 'اعتبارسنجی، دسترسی و امنیت',
        titleEn: 'Validation, RBAC & Security',
        coreConcept: 'Forms • Auth Guards • Permissions',
        miniProjectFa: 'پنل کاربری با کنترل دسترسی',
        miniProjectEn: 'Role-gated user panel',
        relatedChallengeId: 'pj-permission-guard',
      },
      {
        titleFa: 'کارایی، کش و دیپلوی',
        titleEn: 'Performance, Caching & Deploy',
        coreConcept: 'Memoization • Caching • Build',
        miniProjectFa: 'دیپلوی نهایی وب‌اپ واکنش‌گرا',
        miniProjectEn: 'Deployed responsive web app',
        relatedChallengeId: 'pj-lru-cache',
      },
    ],
  },
  {
    key: 'security',
    keywords: ['security', 'cyber', 'devops', 'docker', 'linux', 'cloud', 'kubernetes', 'aws', 'امنیت', 'سایبری', 'دواپس', 'داکر', 'لینوکس'],
    labelFa: 'امنیت و DevOps',
    labelEn: 'Security & DevOps',
    taglineFa: 'مهارت‌های کلیدی اتوماسیون زیرساخت، لاگ و کنترل دسترسی (قالب آفلاین)',
    taglineEn: 'Core skills for infra automation, logs & access control (offline template)',
    weeks: [
      {
        titleFa: 'اسکریپت‌نویسی و کار با لینوکس',
        titleEn: 'Shell & Automation Basics',
        coreConcept: 'CLI • Files • Environment Vars',
        miniProjectFa: 'اسکریپت پاکسازی و گزارش فایل‌ها',
        miniProjectEn: 'File audit script',
        relatedChallengeId: 'dt-csv-parser',
      },
      {
        titleFa: 'تحلیل لاگ و تشخیص خطا',
        titleEn: 'Log Parsing & Alerting',
        coreConcept: 'INFO/WARN/ERROR • Regex',
        miniProjectFa: 'شمارشگر هشدارهای سرور',
        miniProjectEn: 'Log alert counter',
        relatedChallengeId: 'dt-log-errors',
      },
      {
        titleFa: 'امنیت رمز و اعتبارسنجی ورودی',
        titleEn: 'Password Policies & Input Hygiene',
        coreConcept: 'Validation • Sanitization • Slugs',
        miniProjectFa: 'اعتبارسنج رمز و پاکسازی ورودی',
        miniProjectEn: 'Auth input sanitizer',
        relatedChallengeId: 'pj-password-strength',
      },
      {
        titleFa: 'محدودسازی نرخ و دفاع در برابر سوءاستفاده',
        titleEn: 'Rate Limiting & Traffic Control',
        coreConcept: 'Sliding Window • Quotas • Backoff',
        miniProjectFa: 'سرویس محدودکننده درخواست',
        miniProjectEn: 'Sliding-window rate limiter',
        relatedChallengeId: 'pj-rate-limiter',
      },
      {
        titleFa: 'مدیریت دسترسی مبتنی بر نقش (RBAC)',
        titleEn: 'Role-Based Access Control',
        coreConcept: 'Least Privilege • Policies',
        miniProjectFa: 'موتور بررسی مجوز کاربر',
        miniProjectEn: 'RBAC policy engine',
        relatedChallengeId: 'pj-permission-guard',
      },
      {
        titleFa: 'کانتینر، CI/CD و مانیتورینگ',
        titleEn: 'Containers, CI/CD & Monitoring',
        coreConcept: 'Docker • Pipelines • Healthchecks',
        miniProjectFa: 'پایپ‌لاین ساخت و تست خودکار',
        miniProjectEn: 'Automated build & test pipeline',
        relatedChallengeId: 'dbg-window-max',
      },
    ],
  },
  {
    key: 'game',
    keywords: ['game', 'unity', 'godot', 'unreal', 'gamedev', 'c#', 'c++', 'بازی', 'یونیتی', 'گودوت'],
    labelFa: 'بازی‌سازی',
    labelEn: 'Game Dev',
    taglineFa: 'ساخت حلقه گیم‌پلی، منطق برخورد و امتیازدهی با تمرکز ۸۰/۲۰ (قالب آفلاین)',
    taglineEn: 'Build game loops, mechanics & scoring systems with 80/20 focus (offline template)',
    weeks: [
      {
        titleFa: 'متغیرهای بازی و محدودسازی مقادیر',
        titleEn: 'Game Stats & Value Clamping',
        coreConcept: 'Health • Score • Clamp',
        miniProjectFa: 'سیستم جان و انرژی بازیکن',
        miniProjectEn: 'Player health & stamina system',
        relatedChallengeId: 'dbg-clamp-range',
      },
      {
        titleFa: 'حلقه بازی و مدیریت موجودی',
        titleEn: 'Game Loop & Inventory',
        coreConcept: 'State Loop • Maps • Merging',
        miniProjectFa: 'سیستم انبار و آیتم‌ها',
        miniProjectEn: 'Item inventory merger',
        relatedChallengeId: 'pj-merge-inventory',
      },
      {
        titleFa: 'الگوریتم‌های جستجو و حرکت',
        titleEn: 'Search & Grid Logic',
        coreConcept: 'Arrays • Coordinates • Bounds',
        miniProjectFa: 'مینی‌گیم حرکت روی شبکه',
        miniProjectEn: 'Grid movement mini-game',
        relatedChallengeId: 'ch-binary-search',
      },
      {
        titleFa: 'رتبه‌بندی و لیدربرد',
        titleEn: 'Leaderboards & Scoring',
        coreConcept: 'Sorting • Tie-Breaking • Top-N',
        miniProjectFa: 'جدول امتیازات بازی',
        miniProjectEn: 'Top-N leaderboard module',
        relatedChallengeId: 'dt-top-performers',
      },
      {
        titleFa: 'مدیریت موج دشمنان و سختی',
        titleEn: 'Wave Logic & Difficulty Curve',
        coreConcept: 'Sliding Window • Timing',
        miniProjectFa: 'زمان‌بندی موج‌های بازی',
        miniProjectEn: 'Adaptive difficulty timer',
        relatedChallengeId: 'dbg-window-max',
      },
      {
        titleFa: 'پولیش، ذخیره و انتشار نسخه قابل بازی',
        titleEn: 'Polish, Saves & Playable Release',
        coreConcept: 'Serialization • SFX • UX',
        miniProjectFa: 'نمونه کامل بازی قابل تجربه',
        miniProjectEn: 'Complete playable prototype',
        relatedChallengeId: 'pj-lru-cache',
      },
    ],
  },
  {
    key: 'general',
    keywords: [],
    labelFa: 'مسیر سفارشی',
    labelEn: 'Custom Goal',
    taglineFa: 'برنامه‌ی ۶ هفته‌ای متمرکز بر ۲۰٪ مفاهیم کلیدی برای هدف شما (قالب آفلاین)',
    taglineEn: '6-week roadmap focused on the highest-leverage 20% for your goal (offline template)',
    weeks: [
      {
        titleFa: 'تسلط روی مبانی و ساختارها',
        titleEn: 'Core Syntax & Foundations',
        coreConcept: 'Variables • Conditions • Loops',
        miniProjectFa: 'تمرین ورودی و پردازش لیست',
        miniProjectEn: 'Starter list processor',
        relatedChallengeId: 'ch-sum-positives',
      },
      {
        titleFa: 'حل مسئله و کار با رشته‌ها',
        titleEn: 'Strings & Clean Functions',
        coreConcept: 'Functions • Parsing • Edge Cases',
        miniProjectFa: 'ابزار پاکسازی و تبدیل متن',
        miniProjectEn: 'Text cleanup utility',
        relatedChallengeId: 'ch-reverse-words',
      },
      {
        titleFa: 'دیباگ و تفکر مرزی',
        titleEn: 'Debugging & Edge Cases',
        coreConcept: 'Guards • Testing • Invariants',
        miniProjectFa: 'پیدا کردن و اصلاح باگ‌های واقعی',
        miniProjectEn: 'Real-world bug hunt',
        relatedChallengeId: 'dbg-even-average',
      },
      {
        titleFa: 'ساختمان داده و سرعت اجرا',
        titleEn: 'Hash Maps & Performance',
        coreConcept: 'Maps • Sets • O(n) Thinking',
        miniProjectFa: 'حل سریع مسئله جفت هدف',
        miniProjectEn: 'Fast lookup solver',
        relatedChallengeId: 'ch-two-sum',
      },
      {
        titleFa: 'تحلیل داده و گزارش‌گیری',
        titleEn: 'Data Parsing & Reporting',
        coreConcept: 'Filter • Sort • Aggregate',
        miniProjectFa: 'ساخت گزارش خلاصه داده',
        miniProjectEn: 'Structured summary report',
        relatedChallengeId: 'dt-sales-summary',
      },
      {
        titleFa: 'پروژه جامع و مرور نهایی',
        titleEn: 'Capstone Module & Review',
        coreConcept: 'Architecture • Caching • Guardrails',
        miniProjectFa: 'پیاده‌سازی ماژول کامل محصول',
        miniProjectEn: 'Production-style capstone',
        relatedChallengeId: 'pj-lru-cache',
      },
    ],
  },
];

function slugifyGoal(goal: string): string {
  const ascii = goal
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 18);
  let hash = 0;
  for (let i = 0; i < goal.length; i += 1) {
    hash = (hash * 31 + goal.charCodeAt(i)) >>> 0;
  }
  return `${ascii || 'goal'}-${hash.toString(36).slice(0, 5)}`;
}

function matchesKeyword(lowerGoal: string, keyword: string): boolean {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return false;
  if (/^[a-z0-9+#.]+(?:\s+[a-z0-9+#.]+)*$/.test(kw)) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i').test(lowerGoal);
  }
  return lowerGoal.includes(kw);
}

export function detectRoadmapDomain(goal: string): DomainKey {
  const lower = goal.trim().toLowerCase();
  for (const tpl of DOMAIN_TEMPLATES) {
    if (tpl.key === 'general') continue;
    if (tpl.keywords.some((kw) => matchesKeyword(lower, kw))) {
      return tpl.key;
    }
  }
  return 'general';
}

export function buildOfflineRoadmap(goal: string, locale: AppLocale): CompassTrack {
  const cleanGoal = goal.trim().slice(0, 80);
  const domainKey = detectRoadmapDomain(cleanGoal);
  const tpl = DOMAIN_TEMPLATES.find((d) => d.key === domainKey) ?? DOMAIN_TEMPLATES[DOMAIN_TEMPLATES.length - 1];
  const slug = slugifyGoal(cleanGoal);
  const id = `custom-offline-${slug}`;
  const shortLabel =
    domainKey === 'general'
      ? cleanGoal.length > 22
        ? `${cleanGoal.slice(0, 20)}…`
        : cleanGoal
      : locale === 'en'
      ? tpl.labelEn
      : tpl.labelFa;

  const milestones: CompassMilestone[] = tpl.weeks.map((week, idx) => ({
    id: `${id}-w${idx + 1}`,
    week: idx + 1,
    title: locale === 'en' ? week.titleEn : week.titleFa,
    coreConcept: week.coreConcept,
    miniProject: locale === 'en' ? week.miniProjectEn : week.miniProjectFa,
    xp: 35 + idx * 10,
    relatedChallengeId: week.relatedChallengeId,
  }));

  return {
    id,
    label: shortLabel,
    tagline:
      locale === 'en'
        ? `${tpl.taglineEn} — Goal: ${cleanGoal}`
        : `${tpl.taglineFa} — هدف: ${cleanGoal}`,
    milestones,
  };
}
