import { evaluateBeginnerFunction } from '../utils/beginnerEvaluator';
import type { RawZeroToOneLesson, ZeroToOneLesson } from './beginnerLessons';
import { EXTRA_ADVANCED_LESSONS } from './advancedLessonsExtra';
import { GO_RUST_ADVANCED_CONTENT } from './goRustAdvancedLessons';
import { enrichLesson } from './lessonDepth';

const CORE_ADVANCED_LESSONS: RawZeroToOneLesson[] = [
  {
    id: 'adv-1-dict',
    order: 1,
    shortTitle: 'آبجکت و دیکشنری',
    title: 'ساختار کلید-مقدار (Dictionary / Object)',
    subtitle: 'چطور داده‌های واقعی مثل پروفایل کاربر یا موجودی انبار را مدل کنیم؟',
    analogy:
      'اگر آرایه مثل صف شماره‌دار باشد، دیکشنری/آبجکت مثل دفترچه تلفن است! به‌جای اینکه دنبال شماره خانه بگردی، مستقیم با نام کلید (مثلاً "latte") مقدارش (مثلاً قیمت) را می‌گیری.',
    explanation:
      'هر عضو داخل آکولاد { ... } یک جفت «کلید: مقدار» است. با name[key] به مقدارش دسترسی پیدا می‌کنیم. این ساختار پایه و اساس تمام APIها، تنظیمات و JSON در دنیای واقعی است.',
    quiz: {
      question: 'اگر قیمت یک کالا در شیء prices = { "tea": 25 } باشد، چطور قیمت tea را می‌گیریم؟',
      options: ['prices[0]', 'prices["tea"]', 'prices(tea)'],
      correctIndex: 1,
      explanation: 'در دیکشنری و آبجکت‌ها دسترسی از طریق نام کلید انجام می‌شود: prices["tea"].',
    },
    xp: 35,
    byLanguage: {
      python: {
        codeSnippet: `prices = {"tea": 25, "latte": 50}\nprint(prices.get("tea", 0))\nprint(prices.get("cake", 0))`,
        snippetOutput: '25\n0',
        lineBreakdown: [
          { token: '{"tea": 25}', meaning: 'دیکشنری پایتون با کلید "tea" و مقدار 25.' },
          { token: '.get(key, 0)', meaning: 'اگر کلید نبود، به‌جای خطا مقدار پیش‌فرض 0 برگردان.' },
        ],
        pitfall: 'اگر کلیدی وجود نداشته باشد و مستقیم prices["cake"] بنویسی KeyError می‌گیری؛ همیشه .get(key, default) امن‌تر است.',
        taskTitle: 'خواندن امن موجودی انبار',
        taskDesc: 'تابعی به نام get_stock(inventory, item) بنویس که موجودی item را از دیکشنری inventory برگرداند؛ اگر کالا وجود نداشت 0 برگرداند.',
        steps: [
          'از متد inventory.get(item, 0) استفاده کن.',
          'مقدار پیدا شده را return کن.',
        ],
        starterCode: `def get_stock(inventory, item):\n    # return stock or 0\n    `,
        placeholder: 'def get_stock(inventory, item):\n    return inventory.get(item, 0)',
        exampleHint: '({"coffee": 5}, "coffee") → 5 | "tea" → 0',
        hint: 'def get_stock(inventory, item):\n    return inventory.get(item, 0)',
        referenceSolution: `def get_stock(inventory, item):\n    return inventory.get(item, 0)`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['get_stock'], [
            { label: 'کالای موجود', input: [{ coffee: 5, milk: 2 }, 'coffee'], expected: 5, multiArg: true },
            { label: 'کالای ناموجود', input: [{ coffee: 5 }, 'tea'], expected: 0, multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: `const prices = { tea: 25, latte: 50 };\nconsole.log(prices["tea"] ?? 0);\nconsole.log(prices["cake"] ?? 0);`,
        snippetOutput: '25\n0',
        lineBreakdown: [
          { token: '{ tea: 25 }', meaning: 'آبجکت جاوااسکریپت با کلید tea و مقدار 25.' },
          { token: 'prices[key] ?? 0', meaning: 'اگر کلید تعریف نشده بود (undefined)، مقدار 0 برگردان.' },
        ],
        pitfall: 'عملگر || مقدار 0 را هم خالی حساب می‌کند، اما ?? فقط برای null و undefined مقدار جایگزین می‌دهد.',
        taskTitle: 'خواندن امن موجودی انبار',
        taskDesc: 'تابعی به نام getStock(inventory, item) بساز که موجودی item را از آبجکت inventory برگرداند و اگر نبود 0 برگرداند.',
        steps: [
          'مقدار inventory[item] را بخوان.',
          'با ?? 0 حالت ناموجود را پوشش بده و return کن.',
        ],
        starterCode: `function getStock(inventory, item) {\n  // return stock or 0\n  \n}`,
        placeholder: 'return inventory[item] ?? 0;',
        exampleHint: '({ coffee: 5 }, "coffee") → 5 | "tea" → 0',
        hint: 'function getStock(inventory, item) {\n  return inventory[item] ?? 0;\n}',
        referenceSolution: `function getStock(inventory, item) {\n  return inventory[item] ?? 0;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['getStock'], [
            { label: 'کالای موجود', input: [{ coffee: 5, milk: 2 }, 'coffee'], expected: 5, multiArg: true },
            { label: 'کالای ناموجود', input: [{ coffee: 5 }, 'tea'], expected: 0, multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: `const prices = { tea: 25, latte: 50 };\nconsole.log(prices["tea"] ?? 0);\nconsole.log(prices["cake"] ?? 0);`,
        snippetOutput: '25\n0',
        lineBreakdown: [
          { token: 'Record<string, number>', meaning: 'یعنی آبجکتی که کلیدهایش متن و مقادیرش عدد هستند.' },
          { token: 'inventory[item] ?? 0', meaning: 'خواندن امن با مقدار پیش‌فرض صفر.' },
        ],
        pitfall: 'در تایپ‌اسکریپت Record<string, number> تمیزترین راه برای تعریف تایپ یک دیکشنری عددی است.',
        taskTitle: 'خواندن امن موجودی انبار',
        taskDesc: 'تابع getStock را طوری بنویس که اگر کالا در inventory نبود مقدار 0 برگرداند.',
        steps: [
          'مقدار inventory[item] ?? 0 را برگردان.',
        ],
        starterCode: `function getStock(inventory: Record<string, number>, item: string): number {\n  // return stock or 0\n  \n}`,
        placeholder: 'return inventory[item] ?? 0;',
        exampleHint: '({ coffee: 5 }, "coffee") → 5 | "tea" → 0',
        hint: 'function getStock(inventory: Record<string, number>, item: string): number {\n  return inventory[item] ?? 0;\n}',
        referenceSolution: `function getStock(inventory: Record<string, number>, item: string): number {\n  return inventory[item] ?? 0;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['getStock'], [
            { label: 'کالای موجود', input: [{ coffee: 5, milk: 2 }, 'coffee'], expected: 5, multiArg: true },
            { label: 'کالای ناموجود', input: [{ coffee: 5 }, 'tea'], expected: 0, multiArg: true },
          ]),
      },
    },
  },
  {
    id: 'adv-2-transform',
    order: 2,
    shortTitle: 'فیلتر و تبدیل',
    title: 'فیلتر کردن و تبدیل حرفه‌ای لیست‌ها',
    subtitle: 'نوشتن کد تمیز و کوتاه به‌جای حلقه‌های طولانی و تودرتو',
    analogy:
      'تصور کن روی یک نوار نقاله کارخانه، اول سیب‌های سالم را جدا می‌کنی (filter) و بعد روی همه‌ی آن‌ها برچسب قیمت می‌زنی (map)!',
    explanation:
      'در سطح حرفه‌ای به‌جای نوشتن چندین حلقه طولانی، با List Comprehension (در پایتون) یا زنجیره .filter().map() (در JS/TS) داده را در یک یا دو خط خوانا فیلتر و تبدیل می‌کنیم.',
    quiz: {
      question: 'تفاوت اصلی filter و map روی یک لیست چیست؟',
      options: [
        'filter طول لیست را می‌تواند کم کند، map هر عضو را تبدیل می‌کند',
        'هر دو فقط لیست را مرتب می‌کنند',
        'map فقط روی رشته‌ها کار می‌کند',
      ],
      correctIndex: 0,
      explanation: 'filter فقط اعضایی که شرط را دارند نگه می‌دارد؛ map هر عضو را به مقدار جدید تبدیل می‌کند.',
    },
    xp: 40,
    byLanguage: {
      python: {
        codeSnippet: `nums = [1, 2, 3, 4]\ndoubled_even = [n * 2 for n in nums if n % 2 == 0]\nprint(doubled_even)`,
        snippetOutput: '[4, 8]',
        lineBreakdown: [
          { token: '[n * 2 ...]', meaning: 'ساخت لیست جدید با دو برابر کردن هر عدد.' },
          { token: 'if n % 2 == 0', meaning: 'فقط عددهای زوج را نگه دار.' },
        ],
        pitfall: 'اگر List Comprehension خیلی طولانی شد، آن را روی دو خط بشکن تا خوانایی حفظ شود.',
        taskTitle: 'فیلتر و دوبرابر کردن اعداد مثبت',
        taskDesc: 'تابعی به نام double_positives(nums) بنویس که فقط اعداد بزرگتر از صفر را نگه دارد و هر کدام را در 2 ضرب کند.',
        steps: [
          'از List Comprehension به شکل [n * 2 for n in nums if n > 0] استفاده کن.',
        ],
        starterCode: `def double_positives(nums):\n    # return doubled positive numbers\n    `,
        placeholder: 'return [n * 2 for n in nums if n > 0]',
        exampleHint: '[-2, 3, 0, 5] → [6, 10]',
        hint: 'def double_positives(nums):\n    return [n * 2 for n in nums if n > 0]',
        referenceSolution: `def double_positives(nums):\n    return [n * 2 for n in nums if n > 0]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['double_positives'], [
            { label: 'ترکیب مثبت و منفی', input: [-2, 3, 0, 5], expected: [6, 10] },
            { label: 'بدون عدد مثبت', input: [-1, -5, 0], expected: [] },
          ]),
      },
      javascript: {
        codeSnippet: `const nums = [1, 2, 3, 4];\nconst doubledEven = nums.filter(n => n % 2 === 0).map(n => n * 2);\nconsole.log(doubledEven);`,
        snippetOutput: '[4, 8]',
        lineBreakdown: [
          { token: '.filter(n => ...)', meaning: 'انتخاب فقط عناصری که شرطشان true است.' },
          { token: '.map(n => n * 2)', meaning: 'تبدیل تک‌تک عناصر باقی‌مانده.' },
        ],
        pitfall: 'ترتیب مهم است: اول filter کن تا روی عناصر اضافی پردازش بیهوده انجام ندهی، بعد map بزن!',
        taskTitle: 'فیلتر و دوبرابر کردن اعداد مثبت',
        taskDesc: 'تابع doublePositives(nums) را طوری بنویس که فقط اعداد > 0 را فیلتر کرده و در 2 ضرب کند.',
        steps: [
          'ابتدا nums.filter(n => n > 0) را صدا بزن.',
          'سپس .map(n => n * 2) را به آن زنجیر کن و return کن.',
        ],
        starterCode: `function doublePositives(nums) {\n  // filter then map\n  \n}`,
        placeholder: 'return nums.filter(n => n > 0).map(n => n * 2);',
        exampleHint: '[-2, 3, 0, 5] → [6, 10]',
        hint: 'function doublePositives(nums) {\n  return nums.filter((n) => n > 0).map((n) => n * 2);\n}',
        referenceSolution: `function doublePositives(nums) {\n  return nums.filter((n) => n > 0).map((n) => n * 2);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['doublePositives'], [
            { label: 'ترکیب مثبت و منفی', input: [-2, 3, 0, 5], expected: [6, 10] },
            { label: 'بدون عدد مثبت', input: [-1, -5, 0], expected: [] },
          ]),
      },
      typescript: {
        codeSnippet: `const nums: number[] = [1, 2, 3, 4];\nconst doubledEven = nums.filter((n) => n % 2 === 0).map((n) => n * 2);\nconsole.log(doubledEven);`,
        snippetOutput: '[4, 8]',
        lineBreakdown: [
          { token: 'nums: number[]', meaning: 'ورودی آرایه‌ای از اعداد است.' },
          { token: '.filter(...).map(...)', meaning: 'زنجیره‌سازی امن و خوانا.' },
        ],
        pitfall: 'تایپ‌اسکریپت خودکار نوع n را داخل filter و map از روی nums تشخیص می‌دهد.',
        taskTitle: 'فیلتر و دوبرابر کردن اعداد مثبت',
        taskDesc: 'تابع doublePositives را با زنجیره filter و map تکمیل کن.',
        steps: [
          'اعداد بزرگتر از صفر را فیلتر و دو برابر کن.',
        ],
        starterCode: `function doublePositives(nums: number[]): number[] {\n  // filter then map\n  \n}`,
        placeholder: 'return nums.filter((n) => n > 0).map((n) => n * 2);',
        exampleHint: '[-2, 3, 0, 5] → [6, 10]',
        hint: 'function doublePositives(nums: number[]): number[] {\n  return nums.filter((n) => n > 0).map((n) => n * 2);\n}',
        referenceSolution: `function doublePositives(nums: number[]): number[] {\n  return nums.filter((n) => n > 0).map((n) => n * 2);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['doublePositives'], [
            { label: 'ترکیب مثبت و منفی', input: [-2, 3, 0, 5], expected: [6, 10] },
            { label: 'بدون عدد مثبت', input: [-1, -5, 0], expected: [] },
          ]),
      },
    },
  },
  {
    id: 'adv-3-strings',
    order: 3,
    shortTitle: 'پردازش رشته‌ها',
    title: 'تمیزکاری و تبدیل متن (String Pipeline)',
    subtitle: 'آماده‌سازی ورودی‌های کاربر برای جستجو و لینک‌های سئو',
    analogy:
      'ورودی‌هایی که کاربر تایپ می‌کند همیشه کثیف هستند: فاصله اضافه دارند یا حروف بزرگ و کوچک قاطی است. قبل از پردازش، متن را می‌شوییم و مرتب می‌کنیم!',
    explanation:
      'سه مرحله طلایی پردازش رشته در تمام پروژه‌ها: حذف فاصله اطراف (strip/trim)، کوچک‌سازی حروف (lower/toLowerCase)، و جایگزینی فاصله‌ها یا جداسازی کلمات (replace/split).',
    quiz: {
      question: 'اگر رشته "  Hello World  " را اول trim/strip و بعد lowercase کنیم خروجی چیست؟',
      options: ['"hello world"', '"helloworld"', '"  hello world  "'],
      correctIndex: 0,
      explanation: 'strip/trim فقط فاصله‌های ابتدا و انتهای رشته را برمی‌دارد و فاصله وسط کلمات باقی می‌ماند.',
    },
    xp: 40,
    byLanguage: {
      python: {
        codeSnippet: `raw = "  Code Vibe  "\nclean = raw.strip().lower().replace(" ", "-")\nprint(clean)`,
        snippetOutput: 'code-vibe',
        lineBreakdown: [
          { token: '.strip()', meaning: 'حذف فاصله‌های ابتدا و انتها.' },
          { token: '.lower()', meaning: 'تبدیل همه حروف به حروف کوچک.' },
          { token: '.replace(" ", "-")', meaning: 'تبدیل فاصله بین کلمات به خط تیره.' },
        ],
        pitfall: 'اگر به جای .strip() اول .replace(" ", "-") را بزنی، فاصله‌های اضافی ابتدا و انتها تبدیل به خط تیره می‌شوند!',
        taskTitle: 'ساخت نامک لینک (Slug)',
        taskDesc: 'تابعی به نام make_slug(title) بنویس که فاصله‌های ابتدا/انتهای title را حذف کند، حروف را کوچک کند و فاصله‌های وسط را با "-" جایگزین کند.',
        steps: [
          'به ترتیب روی title متدهای strip، lower و replace(" ", "-") را صدا بزن.',
        ],
        starterCode: `def make_slug(title):\n    # strip, lower, replace spaces with -\n    `,
        placeholder: 'return title.strip().lower().replace(" ", "-")',
        exampleHint: '"  Learn Python  " → "learn-python"',
        hint: 'def make_slug(title):\n    return title.strip().lower().replace(" ", "-")',
        referenceSolution: `def make_slug(title):\n    return title.strip().lower().replace(" ", "-")`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['make_slug'], [
            { label: 'عنوان با فاصله اضافه', input: '  Learn Python  ', expected: 'learn-python' },
            { label: 'عنوان چندکلمه‌ای', input: 'Code Vibe Cafe', expected: 'code-vibe-cafe' },
          ]),
      },
      javascript: {
        codeSnippet: `const raw = "  Code Vibe  ";\nconst clean = raw.trim().toLowerCase().replaceAll(" ", "-");\nconsole.log(clean);`,
        snippetOutput: 'code-vibe',
        lineBreakdown: [
          { token: '.trim()', meaning: 'حذف فاصله‌های اضافی اطراف متن.' },
          { token: '.toLowerCase()', meaning: 'کوچک کردن تمام حروف.' },
          { token: '.replaceAll(" ", "-")', meaning: 'جایگزینی تمام فاصله‌ها با خط تیره.' },
        ],
        pitfall: 'متد .replace(" ", "-") فقط اولین فاصله را عوض می‌کند؛ برای همه فاصله‌ها از replaceAll یا regex /\\s+/g استفاده کن.',
        taskTitle: 'ساخت نامک لینک (Slug)',
        taskDesc: 'تابع makeSlug(title) را طوری بنویس که title را trim، lowercase و فاصله‌ها را به "-" تبدیل کند.',
        steps: [
          'متدهای trim، toLowerCase و replaceAll(" ", "-") را به هم زنجیر کن.',
        ],
        starterCode: `function makeSlug(title) {\n  // trim, lowercase, replaceAll spaces with -\n  \n}`,
        placeholder: 'return title.trim().toLowerCase().replaceAll(" ", "-");',
        exampleHint: '"  Learn JS  " → "learn-js"',
        hint: 'function makeSlug(title) {\n  return title.trim().toLowerCase().replaceAll(" ", "-");\n}',
        referenceSolution: `function makeSlug(title) {\n  return title.trim().toLowerCase().replaceAll(" ", "-");\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['makeSlug'], [
            { label: 'عنوان با فاصله اضافه', input: '  Learn JS  ', expected: 'learn-js' },
            { label: 'عنوان چندکلمه‌ای', input: 'Code Vibe Cafe', expected: 'code-vibe-cafe' },
          ]),
      },
      typescript: {
        codeSnippet: `const raw: string = "  Code Vibe  ";\nconst clean = raw.trim().toLowerCase().replaceAll(" ", "-");\nconsole.log(clean);`,
        snippetOutput: 'code-vibe',
        lineBreakdown: [
          { token: 'title: string', meaning: 'ورودی یک رشته متنی است.' },
          { token: '.trim().toLowerCase()', meaning: 'نرمال‌سازی متن.' },
        ],
        pitfall: 'فراموش نکن با trim فاصله‌های اول و آخر را قبل از replaceAll حذف کنی.',
        taskTitle: 'ساخت نامک لینک (Slug)',
        taskDesc: 'تابع makeSlug را تکمیل کن تا متن تمیز و مناسب URL برگرداند.',
        steps: [
          'trim، toLowerCase و replaceAll(" ", "-") را زنجیر کن.',
        ],
        starterCode: `function makeSlug(title: string): string {\n  // trim, lowercase, replaceAll spaces with -\n  \n}`,
        placeholder: 'return title.trim().toLowerCase().replaceAll(" ", "-");',
        exampleHint: '"  Learn TS  " → "learn-ts"',
        hint: 'function makeSlug(title: string): string {\n  return title.trim().toLowerCase().replaceAll(" ", "-");\n}',
        referenceSolution: `function makeSlug(title: string): string {\n  return title.trim().toLowerCase().replaceAll(" ", "-");\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['makeSlug'], [
            { label: 'عنوان با فاصله اضافه', input: '  Learn TS  ', expected: 'learn-ts' },
            { label: 'عنوان چندکلمه‌ای', input: 'Code Vibe Cafe', expected: 'code-vibe-cafe' },
          ]),
      },
    },
  },
  {
    id: 'adv-4-sets-sort',
    order: 4,
    shortTitle: 'مرتب‌سازی و Set',
    title: 'حذف تکراری‌ها و مرتب‌سازی نزولی',
    subtitle: 'یافتن سریع‌ترین رتبه‌ها و دومین مقدار بزرگ در یک لیست',
    analogy:
      'ساختار Set مثل لیست مهمان‌ها است: اگر اسم کسی را دوبار بنویسی، فقط یک‌بار نگه داشته می‌شود!',
    explanation:
      'برای حل مسائلی مثل «دومین عدد بزرگ» یا «لیست امتیازهای یکتا»، ابتدا با Set عناصر تکراری را حذف می‌کنیم و سپس با مرتب‌سازی نزولی به ترتیب از بزرگ به کوچک می‌چینیم.',
    quiz: {
      question: 'اگر آرایه [5, 5, 3, 1] را به Set تبدیل کنیم، چند عضو خواهد داشت؟',
      options: ['۴ عضو', '۳ عضو (۵، ۳، ۱)', '۱ عضو'],
      correctIndex: 1,
      explanation: 'Set تمام مقادیر تکراری را حذف می‌کند؛ پس دو عدد ۵ تبدیل به یک عدد ۵ می‌شوند.',
    },
    xp: 45,
    byLanguage: {
      python: {
        codeSnippet: `scores = [5, 2, 5, 9]\nunique = sorted(set(scores), reverse=True)\nprint(unique)`,
        snippetOutput: '[9, 5, 2]',
        lineBreakdown: [
          { token: 'set(scores)', meaning: 'حذف تمام اعداد تکراری.' },
          { token: 'sorted(..., reverse=True)', meaning: 'مرتب‌سازی از بزرگ به کوچک.' },
        ],
        pitfall: 'اگر همه اعداد برابر باشند یا لیست کمتر از 2 عضو یکتا داشته باشد، خانه [1] وجود ندارد و باید None برگردانی!',
        taskTitle: 'یافتن دومین عدد بزرگ',
        taskDesc: 'تابع second_largest(nums) را بنویس تا پس از حذف تکراری‌ها دومین عدد بزرگ را برگرداند (و اگر نبود None).',
        steps: [
          'لیست unique را با sorted(set(nums), reverse=True) بساز.',
          'اگر len(unique) < 2 بود None برگردان.',
          'در غیر این صورت unique[1] را برگردان.',
        ],
        starterCode: `def second_largest(nums):\n    unique = sorted(set(nums), reverse=True)\n    # check length and return second item\n    `,
        placeholder: 'if len(unique) < 2:\n    return None\nreturn unique[1]',
        exampleHint: '[4, 9, 9, 2] → 4 | [7, 7] → None',
        hint: 'def second_largest(nums):\n    unique = sorted(set(nums), reverse=True)\n    if len(unique) < 2:\n        return None\n    return unique[1]',
        referenceSolution: `def second_largest(nums):\n    unique = sorted(set(nums), reverse=True)\n    if len(unique) < 2:\n        return None\n    return unique[1]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['second_largest'], [
            { label: 'دارای عدد تکراری', input: [4, 9, 9, 2], expected: 4 },
            { label: 'فقط یک مقدار یکتا', input: [7, 7, 7], expected: null },
          ]),
      },
      javascript: {
        codeSnippet: `const scores = [5, 2, 5, 9];\nconst unique = [...new Set(scores)].sort((a, b) => b - a);\nconsole.log(unique);`,
        snippetOutput: '[9, 5, 2]',
        lineBreakdown: [
          { token: '[...new Set(nums)]', meaning: 'حذف تکراری‌ها و تبدیل دوباره به آرایه.' },
          { token: '.sort((a, b) => b - a)', meaning: 'مرتب‌سازی عددی از بزرگ به کوچک.' },
        ],
        pitfall: 'در جاوااسکریپت sort() بدون تابع مقایسه، اعداد را مثل متن مرتب می‌کند (مثلاً 10 قبل از 2 می‌آید)! همیشه (a, b) => b - a بنویس.',
        taskTitle: 'یافتن دومین عدد بزرگ',
        taskDesc: 'تابع secondLargest(nums) را طوری بنویس که دومین عدد بزرگ متمایز را برگرداند یا null.',
        steps: [
          'آرایه یکتای مرتب‌شده را بساز.',
          'اگر طول کمتر از 2 بود null وگرنه unique[1] را return کن.',
        ],
        starterCode: `function secondLargest(nums) {\n  const unique = [...new Set(nums)].sort((a, b) => b - a);\n  // check length and return\n  \n}`,
        placeholder: 'return unique.length < 2 ? null : unique[1];',
        exampleHint: '[4, 9, 9, 2] → 4 | [7, 7] → null',
        hint: 'function secondLargest(nums) {\n  const unique = [...new Set(nums)].sort((a, b) => b - a);\n  return unique.length < 2 ? null : unique[1];\n}',
        referenceSolution: `function secondLargest(nums) {\n  const unique = [...new Set(nums)].sort((a, b) => b - a);\n  return unique.length < 2 ? null : unique[1];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['secondLargest'], [
            { label: 'دارای عدد تکراری', input: [4, 9, 9, 2], expected: 4 },
            { label: 'فقط یک مقدار یکتا', input: [7, 7, 7], expected: null },
          ]),
      },
      typescript: {
        codeSnippet: `const scores: number[] = [5, 2, 5, 9];\nconst unique = [...new Set(scores)].sort((a, b) => b - a);\nconsole.log(unique);`,
        snippetOutput: '[9, 5, 2]',
        lineBreakdown: [
          { token: 'number | null', meaning: 'تابع یا عدد برمی‌گرداند یا null.' },
          { token: 'new Set(nums)', meaning: 'مجموعه مقادیر یکتا.' },
        ],
        pitfall: 'اگر آرایه تماماً عدد تکراری باشد باید null برگردانده شود.',
        taskTitle: 'یافتن دومین عدد بزرگ',
        taskDesc: 'تابع secondLargest را با استفاده از Set و sort تکمیل کن.',
        steps: [
          'بررسی کن unique.length < 2 و مقدار مناسب را برگردان.',
        ],
        starterCode: `function secondLargest(nums: number[]): number | null {\n  const unique = [...new Set(nums)].sort((a, b) => b - a);\n  // check length and return\n  \n}`,
        placeholder: 'return unique.length < 2 ? null : unique[1];',
        exampleHint: '[4, 9, 9, 2] → 4 | [7, 7] → null',
        hint: 'function secondLargest(nums: number[]): number | null {\n  const unique = [...new Set(nums)].sort((a, b) => b - a);\n  return unique.length < 2 ? null : unique[1];\n}',
        referenceSolution: `function secondLargest(nums: number[]): number | null {\n  const unique = [...new Set(nums)].sort((a, b) => b - a);\n  return unique.length < 2 ? null : unique[1];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['secondLargest'], [
            { label: 'دارای عدد تکراری', input: [4, 9, 9, 2], expected: 4 },
            { label: 'فقط یک مقدار یکتا', input: [7, 7, 7], expected: null },
          ]),
      },
    },
  },
  {
    id: 'adv-5-frequency',
    order: 5,
    shortTitle: 'الگوی شمارشگر',
    title: 'شمارش تکرار با دیکشنری / آبجکت',
    subtitle: 'یکی از پرمصرف‌ترین الگوهای الگوریتمی در مصاحبه‌ها و پروژه‌های واقعی',
    analogy:
      'وقتی می‌خواهی بدانی هر نوشیدنی در کافه چند بار سفارش شده، کنار اسم هر نوشیدنی یک چوب‌خط می‌زنی!',
    explanation:
      'الگوی Frequency Counter بسیار ساده و سریع است: یک دیکشنری/آبجکت خالی می‌سازیم، روی لیست حلقه می‌زنیم و برای هر آیتم می‌نویسیم counts[item] = (مقدار فعلی یا صفر) + 1.',
    quiz: {
      question: 'اگر item برای اولین بار دیده شود، مقدار فعلی counts[item] قبل از اضافه کردن 1 چه باید در نظر گرفته شود؟',
      options: ['1', '0', '-1'],
      correctIndex: 1,
      explanation: 'مقدار اولیه صفر است تا با + 1 اولین تکرار دقیقاً عدد 1 شود.',
    },
    xp: 45,
    byLanguage: {
      python: {
        codeSnippet: `counts = {}\nfor item in ["a", "b", "a"]:\n    counts[item] = counts.get(item, 0) + 1\nprint(counts)`,
        snippetOutput: '{"a":2,"b":1}',
        lineBreakdown: [
          { token: 'counts = {}', meaning: 'دیکشنری خالی برای نگهداری تعداد.' },
          { token: 'counts.get(item, 0) + 1', meaning: 'اگر قبلاً بوده یکی اضافه کن، وگرنه از صفر شروع کن.' },
        ],
        pitfall: 'اگر به جای counts.get(item, 0) بنویسی counts[item] + 1، برای اولین بار با KeyError متوقف می‌شود!',
        taskTitle: 'شمارش تعداد تکرار عناصر لیست',
        taskDesc: 'تابعی به نام count_words(items) بنویس که دیکشنری تعداد تکرار هر کلمه را برگرداند.',
        steps: [
          'counts = {} بساز.',
          'روی items حلقه بزن و مقدار counts[w] را با .get(w, 0) + 1 آپدیت کن.',
          'counts را return کن.',
        ],
        starterCode: `def count_words(items):\n    counts = {}\n    # loop and update counts\n    \n    return counts`,
        placeholder: 'for w in items:\n    counts[w] = counts.get(w, 0) + 1',
        exampleHint: '["latte","tea","latte"] → {"latte":2,"tea":1}',
        hint: 'def count_words(items):\n    counts = {}\n    for w in items:\n        counts[w] = counts.get(w, 0) + 1\n    return counts',
        referenceSolution: `def count_words(items):\n    counts = {}\n    for w in items:\n        counts[w] = counts.get(w, 0) + 1\n    return counts`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['count_words'], [
            { label: 'سفارش‌های تکراری', input: ['latte', 'tea', 'latte'], expected: { latte: 2, tea: 1 } },
            { label: 'لیست خالی', input: [], expected: {} },
          ]),
      },
      javascript: {
        codeSnippet: `const counts = {};\nfor (const item of ["a", "b", "a"]) {\n  counts[item] = (counts[item] ?? 0) + 1;\n}\nconsole.log(counts);`,
        snippetOutput: '{"a":2,"b":1}',
        lineBreakdown: [
          { token: 'const counts = {};', meaning: 'آبجکت خالی شمارنده.' },
          { token: '(counts[item] ?? 0) + 1', meaning: 'پرانتز مهم است تا اول ?? اجرا شود و بعد + 1!' },
        ],
        pitfall: 'اگر پرانتز دور (counts[item] ?? 0) نگذاری، اولویت عملگرها خراب می‌شود.',
        taskTitle: 'شمارش تعداد تکرار عناصر آرایه',
        taskDesc: 'تابع countWords(items) را طوری بنویس که آبجکت تعداد تکرار هر کلمه را برگرداند.',
        steps: [
          'روی items حلقه for...of بزن.',
          'بنویس counts[w] = (counts[w] ?? 0) + 1;',
        ],
        starterCode: `function countWords(items) {\n  const counts = {};\n  // loop and update counts\n  \n  return counts;\n}`,
        placeholder: 'for (const w of items) {\n  counts[w] = (counts[w] ?? 0) + 1;\n}',
        exampleHint: '["latte","tea","latte"] → {"latte":2,"tea":1}',
        hint: 'function countWords(items) {\n  const counts = {};\n  for (const w of items) {\n    counts[w] = (counts[w] ?? 0) + 1;\n  }\n  return counts;\n}',
        referenceSolution: `function countWords(items) {\n  const counts = {};\n  for (const w of items) {\n    counts[w] = (counts[w] ?? 0) + 1;\n  }\n  return counts;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['countWords'], [
            { label: 'سفارش‌های تکراری', input: ['latte', 'tea', 'latte'], expected: { latte: 2, tea: 1 } },
            { label: 'آرایه خالی', input: [], expected: {} },
          ]),
      },
      typescript: {
        codeSnippet: `const counts: Record<string, number> = {};\nfor (const item of ["a", "b", "a"]) {\n  counts[item] = (counts[item] ?? 0) + 1;\n}\nconsole.log(counts);`,
        snippetOutput: '{"a":2,"b":1}',
        lineBreakdown: [
          { token: 'Record<string, number>', meaning: 'نگاشت هر کلمه به تعداد تکرار عددی آن.' },
          { token: '(counts[w] ?? 0) + 1', meaning: 'شمارش امن بدون NaN.' },
        ],
        pitfall: 'اگر ?? 0 را نگذاری حاصل undefined + 1 می‌شود NaN!',
        taskTitle: 'شمارش تعداد تکرار عناصر آرایه',
        taskDesc: 'تابع countWords را با استفاده از آبجکت شمارنده تکمیل کن.',
        steps: [
          'برای هر کلمه w شمارنده counts[w] را یکی افزایش بده.',
        ],
        starterCode: `function countWords(items: string[]): Record<string, number> {\n  const counts: Record<string, number> = {};\n  // loop and update counts\n  \n  return counts;\n}`,
        placeholder: 'for (const w of items) {\n  counts[w] = (counts[w] ?? 0) + 1;\n}',
        exampleHint: '["latte","tea","latte"] → {"latte":2,"tea":1}',
        hint: 'function countWords(items: string[]): Record<string, number> {\n  const counts: Record<string, number> = {};\n  for (const w of items) {\n    counts[w] = (counts[w] ?? 0) + 1;\n  }\n  return counts;\n}',
        referenceSolution: `function countWords(items: string[]): Record<string, number> {\n  const counts: Record<string, number> = {};\n  for (const w of items) {\n    counts[w] = (counts[w] ?? 0) + 1;\n  }\n  return counts;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['countWords'], [
            { label: 'سفارش‌های تکراری', input: ['latte', 'tea', 'latte'], expected: { latte: 2, tea: 1 } },
            { label: 'آرایه خالی', input: [], expected: {} },
          ]),
      },
    },
  },
  {
    id: 'adv-6-capstone',
    order: 6,
    shortTitle: 'پروژه پیشرفته',
    title: 'پروژه پایانی پیشرفته: موتور سبد خرید',
    subtitle: 'ترکیب آبجکت، آرایه، حلقه و درصد تخفیف در یک ماژول واقعی',
    analogy:
      'این دقیقاً همان منطقی است که پشت یک فروشگاه واقعی هنگام صدور فاکتور نهایی اجرا می‌شود!',
    explanation:
      'هر آیتم داخل سبد خرید یک آبجکت/دیکشنری با دو فیلد price (قیمت واحد) و qty (تعداد) است. مجموع فاکتور را حساب می‌کنیم و سپس درصد تخفیف (discount_percent) را روی آن اعمال می‌کنیم.',
    quiz: {
      question: 'اگر جمع فاکتور 200 و تخفیف 15 درصد باشد، مبلغ نهایی چقدر است؟',
      options: ['170', '185', '30'],
      correctIndex: 0,
      explanation: '200 * (1 - 15 / 100) = 200 * 0.85 = 170.',
    },
    xp: 60,
    byLanguage: {
      python: {
        codeSnippet: `items = [{"price": 50, "qty": 2}]\ntotal = sum(it["price"] * it["qty"] for it in items)\nprint(total)`,
        snippetOutput: '100',
        lineBreakdown: [
          { token: 'it["price"] * it["qty"]', meaning: 'قیمت هر ردیف = قیمت واحد ضربدر تعداد.' },
          { token: '1 - discount / 100', meaning: 'ضریب قیمت پس از کسر درصد تخفیف.' },
        ],
        pitfall: 'اگر سبد خرید خالی باشد، sum مقدار 0 برمی‌گرداند و نتیجه 0 است.',
        taskTitle: 'پیاده‌سازی cart_total(items, discount_percent)',
        taskDesc: 'تابعی بنویس که مجموع (price * qty) همه آیتم‌ها را حساب کرده و سپس درصد تخفیف را اعمال کند.',
        steps: [
          'در یک حلقه یا sum، جمع price * qty را داخل subtotal بریز.',
          'مقدار subtotal * (1 - discount_percent / 100) را return کن.',
        ],
        starterCode: `def cart_total(items, discount_percent):\n    subtotal = 0\n    # sum price * qty\n    \n    # apply discount and return\n    `,
        placeholder: 'for it in items:\n    subtotal += it["price"] * it["qty"]\nreturn subtotal * (1 - discount_percent / 100)',
        exampleHint: '([{price:50,qty:2}], 10) → 90',
        hint: 'def cart_total(items, discount_percent):\n    subtotal = 0\n    for it in items:\n        subtotal += it["price"] * it["qty"]\n    return subtotal * (1 - discount_percent / 100)',
        referenceSolution: `def cart_total(items, discount_percent):\n    subtotal = 0\n    for it in items:\n        subtotal += it["price"] * it["qty"]\n    return subtotal * (1 - discount_percent / 100)`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['cart_total'], [
            { label: 'سبد با ۱۰٪ تخفیف', input: [[{ price: 50, qty: 2 }], 10], expected: 90, multiArg: true },
            { label: 'چند کالا با ۲۰٪ تخفیف', input: [[{ price: 100, qty: 1 }, { price: 50, qty: 2 }], 20], expected: 160, multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: `const items = [{ price: 50, qty: 2 }];\nconst subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);\nconsole.log(subtotal);`,
        snippetOutput: '100',
        lineBreakdown: [
          { token: 'it.price * it.qty', meaning: 'مبلغ هر قلم سفارش.' },
          { token: 'subtotal * (1 - d / 100)', meaning: 'اعمال درصد تخفیف روی کل فاکتور.' },
        ],
        pitfall: 'اگر آرایه items خالی باشد مقدار اولیه 0 باعث می‌شود خروجی بدون خطا 0 برگردد.',
        taskTitle: 'پیاده‌سازی cartTotal(items, discountPercent)',
        taskDesc: 'تابعی بنویس که مجموع (price * qty) همه آیتم‌ها را حساب کند و تخفیف درصدی را اعمال نماید.',
        steps: [
          'مجموع price * qty را در subtotal حساب کن.',
          'مقدار subtotal * (1 - discountPercent / 100) را return کن.',
        ],
        starterCode: `function cartTotal(items, discountPercent) {\n  let subtotal = 0;\n  // sum price * qty\n  \n  // apply discount and return\n  \n}`,
        placeholder: 'for (const it of items) subtotal += it.price * it.qty;\nreturn subtotal * (1 - discountPercent / 100);',
        exampleHint: '([{price:50,qty:2}], 10) → 90',
        hint: 'function cartTotal(items, discountPercent) {\n  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);\n  return subtotal * (1 - discountPercent / 100);\n}',
        referenceSolution: `function cartTotal(items, discountPercent) {\n  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);\n  return subtotal * (1 - discountPercent / 100);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['cartTotal'], [
            { label: 'سبد با ۱۰٪ تخفیف', input: [[{ price: 50, qty: 2 }], 10], expected: 90, multiArg: true },
            { label: 'چند کالا با ۲۰٪ تخفیف', input: [[{ price: 100, qty: 1 }, { price: 50, qty: 2 }], 20], expected: 160, multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: `const items = [{ price: 50, qty: 2 }];\nconst subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);\nconsole.log(subtotal);`,
        snippetOutput: '100',
        lineBreakdown: [
          { token: 'Array<{ price: number; qty: number }>', meaning: 'آرایه‌ای از کالاها که هرکدام قیمت و تعداد عددی دارند.' },
          { token: 'subtotal * (1 - d / 100)', meaning: 'مبلغ نهایی پس از تخفیف.' },
        ],
        pitfall: 'تایپ کردن آبجکت‌ها مانع اشتباه تایپی مثل it.pirce در پروژه‌های واقعی می‌شود.',
        taskTitle: 'پیاده‌سازی cartTotal(items, discountPercent)',
        taskDesc: 'موتور محاسبه سبد خرید را با احتساب درصد تخفیف پیاده‌سازی کن.',
        steps: [
          'مجموع it.price * it.qty را حساب کرده و تخفیف را اعمال کن.',
        ],
        starterCode: `function cartTotal(items: Array<{ price: number; qty: number }>, discountPercent: number): number {\n  let subtotal = 0;\n  // sum price * qty\n  \n  // apply discount and return\n  \n}`,
        placeholder: 'for (const it of items) subtotal += it.price * it.qty;\nreturn subtotal * (1 - discountPercent / 100);',
        exampleHint: '([{price:50,qty:2}], 10) → 90',
        hint: 'function cartTotal(items: Array<{ price: number; qty: number }>, discountPercent: number): number {\n  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);\n  return subtotal * (1 - discountPercent / 100);\n}',
        referenceSolution: `function cartTotal(items: Array<{ price: number; qty: number }>, discountPercent: number): number {\n  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);\n  return subtotal * (1 - discountPercent / 100);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['cartTotal'], [
            { label: 'سبد با ۱۰٪ تخفیف', input: [[{ price: 50, qty: 2 }], 10], expected: 90, multiArg: true },
            { label: 'چند کالا با ۲۰٪ تخفیف', input: [[{ price: 100, qty: 1 }, { price: 50, qty: 2 }], 20], expected: 160, multiArg: true },
          ]),
      },
    },
  },
];

const CORE_ADV_BY_ID: Record<string, RawZeroToOneLesson> = Object.fromEntries(
  CORE_ADVANCED_LESSONS.map((l) => [l.id, l]),
);

const ADVANCED_ORDER_IDS = [
  'adv-1-dict',
  'adv-1b-nested',
  'adv-2-transform',
  'adv-2b-reduce',
  'adv-2c-sorting',
  'adv-3-strings',
  'adv-3b-validation',
  'adv-3c-matrix',
  'adv-4-sets-sort',
  'adv-4b-dedupe',
  'adv-5-frequency',
  'adv-5b-groupby',
  'adv-5c-guard',
  'adv-5d-two-pointer',
  'adv-6-capstone',
  'adv-6b-mini-engine',
];

export const ADVANCED_LESSONS: ZeroToOneLesson[] = ADVANCED_ORDER_IDS.map((id, idx) => {
  const base = CORE_ADV_BY_ID[id] ?? EXTRA_ADVANCED_LESSONS[id];
  const extra = GO_RUST_ADVANCED_CONTENT[id];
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

