import { evaluateBeginnerFunction } from '../utils/beginnerEvaluator';
import type { RawZeroToOneLesson } from './beginnerLessons';

export const EXTRA_ADVANCED_LESSONS: Record<string, RawZeroToOneLesson> = {
  'adv-1b-nested': {
    id: 'adv-1b-nested',
    order: 0,
    shortTitle: 'داده تودرتو',
    title: 'جستجو در داده‌های تودرتو (لیستی از آبجکت‌ها)',
    subtitle: 'مدل واقعی خروجی APIها و دیتابیس‌ها در اپلیکیشن‌های روزمره',
    analogy:
      'وقتی لیست کاربران یک سایت را از سرور می‌گیری، هر کاربر یک کارت مشخصات (آبجکت/دیکشنری) است که داخل یک پوشه بزرگ (لیست) چیده شده‌اند.',
    explanation:
      'برای پیدا کردن یک رکورد خاص، روی لیست حلقه می‌زنیم، فیلد کلیدی مثل user["name"] را مقایسه می‌کنیم و به محض پیدا شدن، مقدار مورد نظر را برمی‌گردانیم. اگر حلقه تمام شد و چیزی پیدا نشد None / null برمی‌گردانیم.',
    quiz: {
      question: 'اگر هیچ کاربری با نام هدف پیدا نشود، بهترین مقدار برگشتی چیست؟',
      options: ['0', 'None (در پایتون) / null (در JS)', 'رشته "error"'],
      correctIndex: 1,
      explanation: 'برگرداندن None/null به شکل واضح و استاندارد نشان می‌دهد که رکوردی پیدا نشد.',
    },
    xp: 40,
    byLanguage: {
      python: {
        codeSnippet: `users = [{"name": "Ali", "age": 24}]\nfor u in users:\n    if u["name"] == "Ali":\n        print(u["age"])`,
        snippetOutput: '24',
        lineBreakdown: [
          { token: 'u["name"]', meaning: 'دسترسی به فیلد name داخل دیکشنری کاربر.' },
          { token: 'return u["age"]', meaning: 'بازگشت سریع به محض پیدا شدن کاربر.' },
        ],
        pitfall: 'هرگز else: return None را داخل حلقه نگذار؛ وگرنه فقط اولین کاربر بررسی می‌شود!',
        taskTitle: 'یافتن سن کاربر از روی نام',
        taskDesc: 'تابع find_user_age(users, target_name) را بنویس تا سن کاربر منطبق را برگرداند و اگر نبود None.',
        steps: [
          'روی users حلقه بزن.',
          'اگر u["name"] == target_name بود return u["age"].',
          'بیرون از حلقه return None.',
        ],
        starterCode: `def find_user_age(users, target_name):\n    # loop and find matching user\n    \n    return None`,
        placeholder: 'for u in users:\n    if u["name"] == target_name:\n        return u["age"]',
        exampleHint: '([{name:"Ali",age:24}], "Ali") -> 24',
        hint: 'def find_user_age(users, target_name):\n    for u in users:\n        if u["name"] == target_name:\n            return u["age"]\n    return None',
        referenceSolution: `def find_user_age(users, target_name):\n    for u in users:\n        if u["name"] == target_name:\n            return u["age"]\n    return None`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['find_user_age'], [
            { label: 'کاربر موجود', input: [[{ name: 'Ali', age: 24 }, { name: 'Sara', age: 28 }], 'Sara'], expected: 28, multiArg: true },
            { label: 'کاربر ناموجود', input: [[{ name: 'Ali', age: 24 }], 'Reza'], expected: null, multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: `const users = [{ name: "Ali", age: 24 }];\nconst match = users.find((u) => u.name === "Ali");\nconsole.log(match ? match.age : null);`,
        snippetOutput: '24',
        lineBreakdown: [
          { token: '.find(u => ...)', meaning: 'اولین عنصری را که شرط دارد برمی‌گرداند یا undefined.' },
          { token: 'match ? match.age : null', meaning: 'اگر پیدا شد سن، وگرنه null.' },
        ],
        pitfall: 'قبل از خواندن match.age حتماً بررسی کن که match برابر undefined نباشد!',
        taskTitle: 'یافتن سن کاربر از روی نام',
        taskDesc: 'تابع findUserAge(users, targetName) را طوری بنویس که سن کاربر یا null برگرداند.',
        steps: [
          'با حلقه یا .find کاربر با name برابر targetName را پیدا کن.',
          'سن او یا null را return کن.',
        ],
        starterCode: `function findUserAge(users, targetName) {\n  // find matching user or return null\n  \n}`,
        placeholder: 'const u = users.find((item) => item.name === targetName);\nreturn u ? u.age : null;',
        exampleHint: '([{name:"Ali",age:24}], "Ali") -> 24',
        hint: 'function findUserAge(users, targetName) {\n  const u = users.find((item) => item.name === targetName);\n  return u ? u.age : null;\n}',
        referenceSolution: 'function findUserAge(users, targetName) {\n  const u = users.find((item) => item.name === targetName);\n  return u ? u.age : null;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['findUserAge'], [
            { label: 'کاربر موجود', input: [[{ name: 'Ali', age: 24 }, { name: 'Sara', age: 28 }], 'Sara'], expected: 28, multiArg: true },
            { label: 'کاربر ناموجود', input: [[{ name: 'Ali', age: 24 }], 'Reza'], expected: null, multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: `const users = [{ name: "Ali", age: 24 }];\nconst match = users.find((u) => u.name === "Ali");\nconsole.log(match ? match.age : null);`,
        snippetOutput: '24',
        lineBreakdown: [
          { token: 'number | null', meaning: 'خروجی یا سن عددی است یا null.' },
        ],
        pitfall: 'در تایپ‌اسکریپت find ممکن است undefined برگرداند؛ همیشه حالت نبودن را هندل کن.',
        taskTitle: 'یافتن سن کاربر از روی نام',
        taskDesc: 'تابع findUserAge را تکمیل کن.',
        steps: [
          'کاربر مطابق با targetName را یافته و age یا null را برگردان.',
        ],
        starterCode: `function findUserAge(users: Array<{ name: string; age: number }>, targetName: string): number | null {\n  // find matching user or return null\n  \n}`,
        placeholder: 'const u = users.find((item) => item.name === targetName);\nreturn u ? u.age : null;',
        exampleHint: '([{name:"Ali",age:24}], "Ali") -> 24',
        hint: 'function findUserAge(users: Array<{ name: string; age: number }>, targetName: string): number | null {\n  const u = users.find((item) => item.name === targetName);\n  return u ? u.age : null;\n}',
        referenceSolution: 'function findUserAge(users: Array<{ name: string; age: number }>, targetName: string): number | null {\n  const u = users.find((item) => item.name === targetName);\n  return u ? u.age : null;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['findUserAge'], [
            { label: 'کاربر موجود', input: [[{ name: 'Ali', age: 24 }, { name: 'Sara', age: 28 }], 'Sara'], expected: 28, multiArg: true },
            { label: 'کاربر ناموجود', input: [[{ name: 'Ali', age: 24 }], 'Reza'], expected: null, multiArg: true },
          ]),
      },
    },
  },
  'adv-2b-reduce': {
    id: 'adv-2b-reduce',
    order: 0,
    shortTitle: 'تجمیع شرطی',
    title: 'تجمیع داده با فیلتر (Reduce / Sum)',
    subtitle: 'محاسبه گزارش‌های مالی مثل جمع سفارش‌های پرداخت‌شده',
    analogy:
      'در یک فروشگاه واقعی بعضی سفارش‌ها لغو شده‌اند؛ برای محاسبه فروش واقعی، فقط سفارش‌هایی را که وضعیت paid دارند جمع می‌زنیم!',
    explanation:
      'ترکیب filter + reduce (در JS/TS) یا sum(... for ... if ...) (در پایتون) یکی از تمیزترین روش‌ها برای ساخت گزارش و داشبوردهای آماری است.',
    quiz: {
      question: 'در متد reduce مقدار 0 در انتهای ((s, o) => s + o.total, 0) چه نقشی دارد؟',
      options: ['مقدار اولیه جمع‌کن (اگر آرایه خالی بود خروجی 0 است)', 'حداقل قیمت مجاز', 'شماره ایندکس'],
      correctIndex: 0,
      explanation: 'آرگومان دوم reduce مقدار شروع جمع‌کن است تا حتی روی آرایه خالی خطا ندهد.',
    },
    xp: 40,
    byLanguage: {
      python: {
        codeSnippet: `orders = [{"paid": True, "amount": 50}, {"paid": False, "amount": 90}]\ntotal = sum(o["amount"] for o in orders if o["paid"])\nprint(total)`,
        snippetOutput: '50',
        lineBreakdown: [
          { token: 'if o["paid"]', meaning: 'فقط سفارش‌های پرداخت‌شده لحاظ شوند.' },
          { token: 'sum(...)', meaning: 'جمع کل مقادیر فیلترشده.' },
        ],
        pitfall: 'اگر هیچ سفارشی paid نباشد، sum مقدار 0 برمی‌گرداند.',
        taskTitle: 'جمع سفارش‌های فعال',
        taskDesc: 'تابعی به نام sum_active_totals(orders) بنویس که مجموع amount سفارش‌هایی را که active برابر True دارند برگرداند.',
        steps: [
          'از sum(o["amount"] for o in orders if o["active"]) استفاده کن.',
        ],
        starterCode: `def sum_active_totals(orders):\n    # sum amount where active is True\n    `,
        placeholder: 'return sum(o["amount"] for o in orders if o["active"])',
        exampleHint: '[{active:True,amount:40},{active:False,amount:90}] -> 40',
        hint: 'def sum_active_totals(orders):\n    return sum(o["amount"] for o in orders if o["active"])',
        referenceSolution: `def sum_active_totals(orders):\n    return sum(o["amount"] for o in orders if o["active"])`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['sum_active_totals'], [
            { label: 'سفارش‌های ترکیبی', input: [{ active: true, amount: 40 }, { active: false, amount: 90 }, { active: true, amount: 60 }], expected: 100 },
            { label: 'همه غیرفعال', input: [{ active: false, amount: 50 }], expected: 0 },
          ]),
      },
      javascript: {
        codeSnippet: `const orders = [{ paid: true, amount: 50 }, { paid: false, amount: 90 }];\nconst total = orders.filter((o) => o.paid).reduce((s, o) => s + o.amount, 0);\nconsole.log(total);`,
        snippetOutput: '50',
        lineBreakdown: [
          { token: '.filter((o) => o.paid)', meaning: 'نگه‌داشتن سفارش‌های پرداخت‌شده.' },
          { token: '.reduce((s, o) => s + o.amount, 0)', meaning: 'جمع کردن فیلد amount از مقدار اولیه 0.' },
        ],
        pitfall: 'اگر مقدار اولیه 0 را در reduce نگذاری، نتیجه یک آبجکت خراب می‌شود!',
        taskTitle: 'جمع سفارش‌های فعال',
        taskDesc: 'تابع sumActiveTotals(orders) را بنویس تا مجموع amount برای سفارش‌های active برابر true برگردد.',
        steps: [
          'سفارش‌های o.active را filter و با reduce جمع بزن.',
        ],
        starterCode: `function sumActiveTotals(orders) {\n  // filter active orders and reduce amount\n  \n}`,
        placeholder: 'return orders.filter((o) => o.active).reduce((s, o) => s + o.amount, 0);',
        exampleHint: '[{active:true,amount:40},{active:false,amount:90}] -> 40',
        hint: 'function sumActiveTotals(orders) {\n  return orders.filter((o) => o.active).reduce((s, o) => s + o.amount, 0);\n}',
        referenceSolution: 'function sumActiveTotals(orders) {\n  return orders.filter((o) => o.active).reduce((s, o) => s + o.amount, 0);\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['sumActiveTotals'], [
            { label: 'سفارش‌های ترکیبی', input: [{ active: true, amount: 40 }, { active: false, amount: 90 }, { active: true, amount: 60 }], expected: 100 },
            { label: 'همه غیرفعال', input: [{ active: false, amount: 50 }], expected: 0 },
          ]),
      },
      typescript: {
        codeSnippet: `const orders = [{ paid: true, amount: 50 }];\nconst total = orders.filter((o) => o.paid).reduce((s, o) => s + o.amount, 0);\nconsole.log(total);`,
        snippetOutput: '50',
        lineBreakdown: [
          { token: 'Array<{ active: boolean; amount: number }>', meaning: 'لیستی از سفارش‌های دارای وضعیت و مبلغ.' },
        ],
        pitfall: 'همیشه از 0 به عنوان مقدار اولیه reduce استفاده کن.',
        taskTitle: 'جمع سفارش‌های فعال',
        taskDesc: 'تابع sumActiveTotals را تکمیل کن.',
        steps: [
          'مجموع مبلغ سفارش‌های فعال را برگردان.',
        ],
        starterCode: `function sumActiveTotals(orders: Array<{ active: boolean; amount: number }>): number {\n  // filter active orders and reduce amount\n  \n}`,
        placeholder: 'return orders.filter((o) => o.active).reduce((s, o) => s + o.amount, 0);',
        exampleHint: '[{active:true,amount:40}] -> 40',
        hint: 'function sumActiveTotals(orders: Array<{ active: boolean; amount: number }>): number {\n  return orders.filter((o) => o.active).reduce((s, o) => s + o.amount, 0);\n}',
        referenceSolution: 'function sumActiveTotals(orders: Array<{ active: boolean; amount: number }>): number {\n  return orders.filter((o) => o.active).reduce((s, o) => s + o.amount, 0);\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['sumActiveTotals'], [
            { label: 'سفارش‌های ترکیبی', input: [{ active: true, amount: 40 }, { active: false, amount: 90 }, { active: true, amount: 60 }], expected: 100 },
            { label: 'همه غیرفعال', input: [{ active: false, amount: 50 }], expected: 0 },
          ]),
      },
    },
  },
  'adv-3b-validation': {
    id: 'adv-3b-validation',
    order: 0,
    shortTitle: 'اعتبارسنجی رمز',
    title: 'اعتبارسنجی رمز عبور (منطق چندشرطی)',
    subtitle: 'ترکیب بررسی طول، وجود عدد و حرف بزرگ مثل فرم‌های ثبت‌نام واقعی',
    analogy:
      'موقع ثبت‌نام در هر سایت یک نگهبان سه‌شرطه جلوی در است: «حداقل ۸ کاراکتر؟ ✓، حداقل یک عدد؟ ✓، حداقل یک حرف بزرگ؟ ✓» — اگر حتی یکی رد شود رمز قبول نیست!',
    explanation:
      'به‌جای یک شرط پیچیده و ناخوانا، هر شرط را داخل یک متغیر بولین جدا ذخیره می‌کنیم (has_digit، has_upper) و در پایان همه را با and / && ترکیب می‌کنیم.',
    quiz: {
      question: 'چرا بهتر است هر شرط رمز عبور را در متغیر بولین جدا ذخیره کنیم؟',
      options: ['کد خواناتر، تست‌پذیرتر و عیب‌یابی آن ساده‌تر می‌شود', 'برنامه سریع‌تر دانلود می‌شود', 'در پایتون اجباری است'],
      correctIndex: 0,
      explanation: 'نام‌گذاری واضح مثل hasUpper و hasDigit باعث می‌شود منطق در یک نگاه قابل فهم باشد.',
    },
    xp: 45,
    byLanguage: {
      python: {
        codeSnippet: `pwd = "Vibe9"\nhas_num = any(ch.isdigit() for ch in pwd)\nhas_up = any(ch.isupper() for ch in pwd)\nprint(has_num and has_up)`,
        snippetOutput: 'True',
        lineBreakdown: [
          { token: 'any(ch.isdigit() for ch in pwd)', meaning: 'آیا حداقل یک کاراکتر عددی وجود دارد؟' },
          { token: 'any(ch.isupper() for ch in pwd)', meaning: 'آیا حداقل یک حرف بزرگ انگلیسی وجود دارد؟' },
        ],
        pitfall: 'هر سه شرط (طول >= 8 و عدد و حرف بزرگ) باید با and به هم وصل شوند.',
        taskTitle: 'ساخت تابع is_valid_password(pwd)',
        taskDesc: 'تابعی بنویس که فقط زمانی True برگرداند که رمز حداقل ۸ کاراکتر، حداقل یک عدد و حداقل یک حرف بزرگ داشته باشد.',
        steps: [
          'طول len(pwd) >= 8 را چک کن.',
          'وجود عدد (ch.isdigit()) و حرف بزرگ (ch.isupper()) را با any بررسی کن.',
          'ترکیب هر سه با and را return کن.',
        ],
        starterCode: `def is_valid_password(pwd):\n    # check length >= 8, has digit, has upper\n    `,
        placeholder: 'has_digit = any(ch.isdigit() for ch in pwd)\nhas_upper = any(ch.isupper() for ch in pwd)\nreturn len(pwd) >= 8 and has_digit and has_upper',
        exampleHint: '"CodeVibe9" -> True | "codevibe" -> False',
        hint: 'def is_valid_password(pwd):\n    has_digit = any(ch.isdigit() for ch in pwd)\n    has_upper = any(ch.isupper() for ch in pwd)\n    return len(pwd) >= 8 and has_digit and has_upper',
        referenceSolution: `def is_valid_password(pwd):\n    has_digit = any(ch.isdigit() for ch in pwd)\n    has_upper = any(ch.isupper() for ch in pwd)\n    return len(pwd) >= 8 and has_digit and has_upper`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['is_valid_password'], [
            { label: 'رمز قوی معتبر', input: 'CodeVibe9', expected: true },
            { label: 'بدون عدد', input: 'CodeVibe', expected: false },
            { label: 'کوتاه‌تر از ۸', input: 'Ab1', expected: false },
          ]),
      },
      javascript: {
        codeSnippet: `const pwd = "CodeVibe9";\nconst ok = pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);\nconsole.log(ok);`,
        snippetOutput: 'true',
        lineBreakdown: [
          { token: '/[0-9]/.test(pwd)', meaning: 'بررسی وجود حداقل یک رقم.' },
          { token: '/[A-Z]/.test(pwd)', meaning: 'بررسی وجود حداقل یک حرف بزرگ انگلیسی.' },
        ],
        pitfall: 'دقت کن pwd.length یک ویژگی است نه متد (بدون پرانتز!).',
        taskTitle: 'ساخت تابع isValidPassword(pwd)',
        taskDesc: 'تابع را طوری بنویس که طول >= 8، حداقل یک رقم و حداقل یک حرف بزرگ انگلیسی را بررسی کند.',
        steps: [
          'از regex های /[0-9]/ و /[A-Z]/ با متد .test(pwd) استفاده کن.',
        ],
        starterCode: `function isValidPassword(pwd) {\n  // check length >= 8, digit, uppercase\n  \n}`,
        placeholder: 'return pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);',
        exampleHint: '"CodeVibe9" -> true | "codevibe" -> false',
        hint: 'function isValidPassword(pwd) {\n  return pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);\n}',
        referenceSolution: 'function isValidPassword(pwd) {\n  return pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['isValidPassword'], [
            { label: 'رمز قوی معتبر', input: 'CodeVibe9', expected: true },
            { label: 'بدون عدد', input: 'CodeVibe', expected: false },
            { label: 'کوتاه‌تر از ۸', input: 'Ab1', expected: false },
          ]),
      },
      typescript: {
        codeSnippet: `const pwd: string = "CodeVibe9";\nconst ok = pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);\nconsole.log(ok);`,
        snippetOutput: 'true',
        lineBreakdown: [
          { token: 'pwd: string', meaning: 'ورودی باید رشته متنی باشد.' },
        ],
        pitfall: 'هر سه شرط را با && به هم متصل کن.',
        taskTitle: 'ساخت تابع isValidPassword(pwd)',
        taskDesc: 'اعتبارسنج رمز عبور را پیاده‌سازی کن.',
        steps: [
          'طول >= 8، عدد و حرف بزرگ را بررسی و نتیجه boolean برگردان.',
        ],
        starterCode: `function isValidPassword(pwd: string): boolean {\n  // check length >= 8, digit, uppercase\n  \n}`,
        placeholder: 'return pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);',
        exampleHint: '"CodeVibe9" -> true | "codevibe" -> false',
        hint: 'function isValidPassword(pwd: string): boolean {\n  return pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);\n}',
        referenceSolution: 'function isValidPassword(pwd: string): boolean {\n  return pwd.length >= 8 && /[0-9]/.test(pwd) && /[A-Z]/.test(pwd);\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['isValidPassword'], [
            { label: 'رمز قوی معتبر', input: 'CodeVibe9', expected: true },
            { label: 'بدون عدد', input: 'CodeVibe', expected: false },
            { label: 'کوتاه‌تر از ۸', input: 'Ab1', expected: false },
          ]),
      },
    },
  },
  'adv-4b-dedupe': {
    id: 'adv-4b-dedupe',
    order: 0,
    shortTitle: 'یکتاسازی مرتب',
    title: 'حذف تکراری‌ها با حفظ ترتیب اصلی',
    subtitle: 'چطور مقادیر تکراری را بدون به هم ریختن ترتیب ورود پاک کنیم؟',
    analogy:
      'مثل فهرست اخیر‌ترین بازدیدهای کاربر است: اگر کسی دوبار صفحه "Home" را باز کند، می‌خواهیم اولین حضورش سر جای خودش بماند و تکراری دوم حذف شود.',
    explanation:
      'یک Set برای پیگیری «قبلاً دیده‌شده‌ها» نگه می‌داریم و یک لیست result می‌سازیم. هر آیتم را اگر هنوز در seen نبود، به هر دو اضافه می‌کنیم!',
    quiz: {
      question: 'چرا برای چک کردن تکراری بودن از Set استفاده می‌کنیم به جای لیست؟',
      options: ['جستجو در Set بسیار سریع‌تر است', 'لیست اجازه مقایسه ندارد', 'Set خودش مرتب نزولی می‌کند'],
      correctIndex: 0,
      explanation: 'بررسی عضویت در Set از مرتبه O(1) است و روی لیست‌های بزرگ تفاوت سرعت چشمگیری دارد.',
    },
    xp: 45,
    byLanguage: {
      python: {
        codeSnippet: `seen = set()\nresult = []\nfor x in [3, 1, 3, 2, 1]:\n    if x not in seen:\n        seen.add(x)\n        result.append(x)\nprint(result)`,
        snippetOutput: '[3, 1, 2]',
        lineBreakdown: [
          { token: 'if x not in seen:', meaning: 'فقط اولین باری که x دیده می‌شود.' },
          { token: 'seen.add(x)', meaning: 'علامت‌گذاری x به‌عنوان دیده‌شده.' },
        ],
        pitfall: 'اگر به جای result فقط list(set(items)) برگردانی، ممکن است ترتیب اصلی عناصر حفظ نشود.',
        taskTitle: 'پیاده‌سازی unique_ordered(items)',
        taskDesc: 'تابعی بنویس که اعضای تکراری لیست items را با حفظ ترتیب اولین مشاهده حذف کند.',
        steps: [
          'seen = set() و result = [] بساز.',
          'برای هر x اگر در seen نبود به هر دو اضافه کن.',
        ],
        starterCode: `def unique_ordered(items):\n    seen = set()\n    result = []\n    # loop and keep first occurrences\n    \n    return result`,
        placeholder: 'for x in items:\n    if x not in seen:\n        seen.add(x)\n        result.append(x)',
        exampleHint: '[3, 1, 3, 2] -> [3, 1, 2]',
        hint: 'def unique_ordered(items):\n    seen = set()\n    result = []\n    for x in items:\n        if x not in seen:\n            seen.add(x)\n            result.append(x)\n    return result',
        referenceSolution: `def unique_ordered(items):\n    seen = set()\n    result = []\n    for x in items:\n        if x not in seen:\n            seen.add(x)\n            result.append(x)\n    return result`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['unique_ordered'], [
            { label: 'اعداد تکراری', input: [3, 1, 3, 2, 1], expected: [3, 1, 2] },
            { label: 'لیست خالی', input: [], expected: [] },
          ]),
      },
      javascript: {
        codeSnippet: `const items = [3, 1, 3, 2, 1];\nconst unique = [...new Set(items)];\nconsole.log(unique);`,
        snippetOutput: '[3, 1, 2]',
        lineBreakdown: [
          { token: '[...new Set(items)]', meaning: 'Set در جاوااسکریپت همیشه ترتیب درج را حفظ می‌کند!' },
        ],
        pitfall: 'اگر آرایه خالی باشد [...new Set([])] بدون خطا [] برمی‌گرداند.',
        taskTitle: 'پیاده‌سازی uniqueOrdered(items)',
        taskDesc: 'تابعی بنویس که اعضای تکراری آرایه را با حفظ ترتیب حذف کند.',
        steps: [
          'مقدار [...new Set(items)] را برگردان.',
        ],
        starterCode: `function uniqueOrdered(items) {\n  // return unique items keeping order\n  \n}`,
        placeholder: 'return [...new Set(items)];',
        exampleHint: '[3, 1, 3, 2] -> [3, 1, 2]',
        hint: 'function uniqueOrdered(items) {\n  return [...new Set(items)];\n}',
        referenceSolution: 'function uniqueOrdered(items) {\n  return [...new Set(items)];\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['uniqueOrdered'], [
            { label: 'اعداد تکراری', input: [3, 1, 3, 2, 1], expected: [3, 1, 2] },
            { label: 'آرایه خالی', input: [], expected: [] },
          ]),
      },
      typescript: {
        codeSnippet: `const items: number[] = [3, 1, 3, 2, 1];\nconst unique = [...new Set(items)];\nconsole.log(unique);`,
        snippetOutput: '[3, 1, 2]',
        lineBreakdown: [
          { token: 'new Set(items)', meaning: 'مجموعه یکتا با حفظ ترتیب درج.' },
        ],
        pitfall: 'آپدیت کردن آرایه با spread ([...set]) همیشه آرایه جدید می‌سازد.',
        taskTitle: 'پیاده‌سازی uniqueOrdered(items)',
        taskDesc: 'تابع uniqueOrdered را تکمیل کن.',
        steps: [
          'اعضای یکتای items را به شکل آرایه برگردان.',
        ],
        starterCode: `function uniqueOrdered(items: number[]): number[] {\n  // return unique items keeping order\n  \n}`,
        placeholder: 'return [...new Set(items)];',
        exampleHint: '[3, 1, 3, 2] -> [3, 1, 2]',
        hint: 'function uniqueOrdered(items: number[]): number[] {\n  return [...new Set(items)];\n}',
        referenceSolution: 'function uniqueOrdered(items: number[]): number[] {\n  return [...new Set(items)];\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['uniqueOrdered'], [
            { label: 'اعداد تکراری', input: [3, 1, 3, 2, 1], expected: [3, 1, 2] },
            { label: 'آرایه خالی', input: [], expected: [] },
          ]),
      },
    },
  },
  'adv-5b-groupby': {
    id: 'adv-5b-groupby',
    order: 0,
    shortTitle: 'گروه‌بندی داده',
    title: 'گروه‌بندی آیتم‌ها بر اساس کلید (Group By)',
    subtitle: 'یکی از کلیدی‌ترین الگوهای ساخت منو، فیلتر و داشبوردها',
    analogy:
      'مثل مرتب کردن فاکتورها داخل زونکن‌های مختلف: زونکن «نوشیدنی»، زونکن «کیک» — هر آیتم مستقیم می‌رود داخل لیست دسته‌بندی خودش!',
    explanation:
      'یک دیکشنری/آبجکت خالی می‌سازیم. برای هر آیتم، کلید دسته‌بندی را می‌خوانیم؛ اگر آن کلید هنوز لیستی نداشت یک لیست خالی [] برایش می‌سازیم، سپس نام آیتم را داخل همان لیست اضافه می‌کنیم.',
    quiz: {
      question: 'اگر در الگوی Group By قبل از append بررسی نکنیم کلید وجود دارد یا نه چه می‌شود؟',
      options: ['روی اولین آیتم هر دسته با خطای KeyError / TypeError متوقف می‌شود', 'خودکار لیست ساخته می‌شود', 'فقط ترتیب برعکس می‌شود'],
      correctIndex: 0,
      explanation: 'تا وقتی مقدار اولیه [] برای کلید ساخته نشده باشد، نمی‌توان متد append یا push را صدا زد.',
    },
    xp: 50,
    byLanguage: {
      python: {
        codeSnippet: `groups = {}\nfor it in [{"cat": "drink", "name": "tea"}]:\n    cat = it["cat"]\n    if cat not in groups:\n        groups[cat] = []\n    groups[cat].append(it["name"])\nprint(groups)`,
        snippetOutput: '{"drink":["tea"]}',
        lineBreakdown: [
          { token: 'if cat not in groups:', meaning: 'ایجاد لیست خالی هنگام دیدن دسته جدید.' },
          { token: 'groups[cat].append(...)', meaning: 'افزودن نام محصول به لیست همان دسته.' },
        ],
        pitfall: 'اگر groups[cat] = [] را بیرون شرط بگذاری، آیتم‌های قبلی آن دسته پاک می‌شوند!',
        taskTitle: 'گروه‌بندی محصولات بر اساس cat',
        taskDesc: 'تابع group_by_cat(items) را بنویس که دیکشنری از هر cat به لیست name های آن دسته برگرداند.',
        steps: [
          'groups = {} بساز و روی items حلقه بزن.',
          'اگر cat در groups نبود groups[cat] = [] بگذار.',
          'it["name"] را به groups[cat] اضافه کن.',
        ],
        starterCode: `def group_by_cat(items):\n    groups = {}\n    # group names by cat\n    \n    return groups`,
        placeholder: 'for it in items:\n    cat = it["cat"]\n    if cat not in groups:\n        groups[cat] = []\n    groups[cat].append(it["name"])',
        exampleHint: '[{cat:"drink",name:"tea"}] -> {"drink":["tea"]}',
        hint: 'def group_by_cat(items):\n    groups = {}\n    for it in items:\n        cat = it["cat"]\n        if cat not in groups:\n            groups[cat] = []\n        groups[cat].append(it["name"])\n    return groups',
        referenceSolution: `def group_by_cat(items):\n    groups = {}\n    for it in items:\n        cat = it["cat"]\n        if cat not in groups:\n            groups[cat] = []\n        groups[cat].append(it["name"])\n    return groups`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['group_by_cat'], [
            {
              label: 'دو دسته‌بندی',
              input: [
                { cat: 'drink', name: 'tea' },
                { cat: 'cake', name: 'tart' },
                { cat: 'drink', name: 'latte' },
              ],
              expected: { drink: ['tea', 'latte'], cake: ['tart'] },
            },
            { label: 'لیست خالی', input: [], expected: {} },
          ]),
      },
      javascript: {
        codeSnippet: `const groups = {};\nfor (const it of [{ cat: "drink", name: "tea" }]) {\n  if (!groups[it.cat]) groups[it.cat] = [];\n  groups[it.cat].push(it.name);\n}\nconsole.log(groups);`,
        snippetOutput: '{"drink":["tea"]}',
        lineBreakdown: [
          { token: 'if (!groups[it.cat])', meaning: 'اگر کلید هنوز وجود ندارد لیست خالی بساز.' },
          { token: '.push(it.name)', meaning: 'افزودن آیتم به دسته خودش.' },
        ],
        pitfall: 'مطمئن شو در پایان حلقه groups را return می‌کنی.',
        taskTitle: 'گروه‌بندی محصولات بر اساس cat',
        taskDesc: 'تابع groupByCat(items) را طوری بنویس که نام‌ها را بر اساس فیلد cat گروه‌بندی کند.',
        steps: [
          'برای هر آیتم اگر کلید نبود [] بساز و نامش را push کن.',
        ],
        starterCode: `function groupByCat(items) {\n  const groups = {};\n  // group names by cat\n  \n  return groups;\n}`,
        placeholder: 'for (const it of items) {\n  if (!groups[it.cat]) groups[it.cat] = [];\n  groups[it.cat].push(it.name);\n}',
        exampleHint: '[{cat:"drink",name:"tea"}] -> {"drink":["tea"]}',
        hint: 'function groupByCat(items) {\n  const groups = {};\n  for (const it of items) {\n    if (!groups[it.cat]) groups[it.cat] = [];\n    groups[it.cat].push(it.name);\n  }\n  return groups;\n}',
        referenceSolution: 'function groupByCat(items) {\n  const groups = {};\n  for (const it of items) {\n    if (!groups[it.cat]) groups[it.cat] = [];\n    groups[it.cat].push(it.name);\n  }\n  return groups;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['groupByCat'], [
            {
              label: 'دو دسته‌بندی',
              input: [
                { cat: 'drink', name: 'tea' },
                { cat: 'cake', name: 'tart' },
                { cat: 'drink', name: 'latte' },
              ],
              expected: { drink: ['tea', 'latte'], cake: ['tart'] },
            },
            { label: 'آرایه خالی', input: [], expected: {} },
          ]),
      },
      typescript: {
        codeSnippet: `const groups: Record<string, string[]> = {};\nfor (const it of [{ cat: "drink", name: "tea" }]) {\n  if (!groups[it.cat]) groups[it.cat] = [];\n  groups[it.cat].push(it.name);\n}\nconsole.log(groups);`,
        snippetOutput: '{"drink":["tea"]}',
        lineBreakdown: [
          { token: 'Record<string, string[]>', meaning: 'هر کلید متنی به آرایه‌ای از رشته‌ها نگاشت می‌شود.' },
        ],
        pitfall: 'تایپ groups را با Record<string, string[]> شفاف مشخص کن.',
        taskTitle: 'گروه‌بندی محصولات بر اساس cat',
        taskDesc: 'تابع groupByCat را تکمیل کن.',
        steps: [
          'آرایه هر دسته را در صورت نبود بساز و it.name را push کن.',
        ],
        starterCode: `function groupByCat(items: Array<{ cat: string; name: string }>): Record<string, string[]> {\n  const groups: Record<string, string[]> = {};\n  // group names by cat\n  \n  return groups;\n}`,
        placeholder: 'for (const it of items) {\n  if (!groups[it.cat]) groups[it.cat] = [];\n  groups[it.cat].push(it.name);\n}',
        exampleHint: '[{cat:"drink",name:"tea"}] -> {"drink":["tea"]}',
        hint: 'function groupByCat(items: Array<{ cat: string; name: string }>): Record<string, string[]> {\n  const groups: Record<string, string[]> = {};\n  for (const it of items) {\n    if (!groups[it.cat]) groups[it.cat] = [];\n    groups[it.cat].push(it.name);\n  }\n  return groups;\n}',
        referenceSolution: 'function groupByCat(items: Array<{ cat: string; name: string }>): Record<string, string[]> {\n  const groups: Record<string, string[]> = {};\n  for (const it of items) {\n    if (!groups[it.cat]) groups[it.cat] = [];\n    groups[it.cat].push(it.name);\n  }\n  return groups;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['groupByCat'], [
            {
              label: 'دو دسته‌بندی',
              input: [
                { cat: 'drink', name: 'tea' },
                { cat: 'cake', name: 'tart' },
                { cat: 'drink', name: 'latte' },
              ],
              expected: { drink: ['tea', 'latte'], cake: ['tart'] },
            },
            { label: 'آرایه خالی', input: [], expected: {} },
          ]),
      },
    },
  },
  'adv-5c-guard': {
    id: 'adv-5c-guard',
    order: 0,
    shortTitle: 'کدنویسی ایمن',
    title: 'نگهبان خطا (Guard Clauses و مدیریت تقسیم بر صفر)',
    subtitle: 'جلوگیری پیشگیرانه از کرش برنامه روی ورودی‌های خراب یا مرزی',
    analogy:
      'مثل کمربند ایمنی است: قبل از اینکه محاسبه اصلی را انجام دهی، در همان خط اول چک می‌کنی ورودی خطرناک نباشد (مثلاً مخرج صفر نباشد)!',
    explanation:
      'به‌جای تو‌در‌تو کردن کد داخل چندین if، حالت‌های خطا و مرزی را همین اول تابع با return سریع رد می‌کنیم (Guard Clause). برای خطاهای غیرقابل پیش‌بینی مثل شبکه یا JSON خراب هم از try/except (پایتون) یا try/catch (JS/TS) کمک می‌گیریم.',
    quiz: {
      question: 'اگر در جاوااسکریپت عدد 10 را تقسیم بر 0 کنی بدون نگهبان، خروجی چیست؟',
      options: ['Infinity (و در پایتون ZeroDivisionError)', '0', '10'],
      correctIndex: 0,
      explanation: 'در JS خروجی Infinity است و در پایتون برنامه کرش می‌کند؛ پس همیشه اول b === 0 را چک کن.',
    },
    xp: 45,
    byLanguage: {
      python: {
        codeSnippet: `def safe_percent(part, total):\n    if total == 0:\n        return 0\n    return (part / total) * 100\n\nprint(safe_percent(20, 0))`,
        snippetOutput: '0',
        lineBreakdown: [
          { token: 'if total == 0: return 0', meaning: 'شرط نگهبان قبل از انجام تقسیم.' },
        ],
        pitfall: 'اگر چک کردن صفر را بعد از تقسیم بنویسی، خطا زودتر از شرط رخ می‌دهد!',
        taskTitle: 'تقسیم ایمن safe_divide(a, b)',
        taskDesc: 'تابعی بنویس که اگر b == 0 بود 0 برگرداند و در غیر این صورت حاصل a / b را برگرداند.',
        steps: [
          'در خط اول if b == 0: return 0.',
          'در خط بعد return a / b.',
        ],
        starterCode: `def safe_divide(a, b):\n    # guard against zero division\n    `,
        placeholder: 'if b == 0:\n    return 0\nreturn a / b',
        exampleHint: '(10, 2) -> 5 | (10, 0) -> 0',
        hint: 'def safe_divide(a, b):\n    if b == 0:\n        return 0\n    return a / b',
        referenceSolution: `def safe_divide(a, b):\n    if b == 0:\n        return 0\n    return a / b`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['safe_divide'], [
            { label: 'تقسیم عادی', input: [10, 2], expected: 5, multiArg: true },
            { label: 'تقسیم بر صفر', input: [10, 0], expected: 0, multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: `function safePercent(part, total) {\n  if (total === 0) return 0;\n  return (part / total) * 100;\n}\nconsole.log(safePercent(20, 0));`,
        snippetOutput: '0',
        lineBreakdown: [
          { token: 'if (total === 0) return 0;', meaning: 'خروج ایمن پیش از تقسیم.' },
        ],
        pitfall: 'اگر b برابر 0 باشد بدون guard حاصل Infinity می‌شود و تمام محاسبات بعدی خراب می‌شوند.',
        taskTitle: 'تقسیم ایمن safeDivide(a, b)',
        taskDesc: 'تابع safeDivide(a, b) را بنویس تا برای b === 0 مقدار 0 وگرنه a / b برگرداند.',
        steps: [
          'ابتدا if (b === 0) return 0; بنویس و بعد return a / b;.',
        ],
        starterCode: `function safeDivide(a, b) {\n  // guard against zero division\n  \n}`,
        placeholder: 'if (b === 0) return 0;\nreturn a / b;',
        exampleHint: '(10, 2) -> 5 | (10, 0) -> 0',
        hint: 'function safeDivide(a, b) {\n  if (b === 0) return 0;\n  return a / b;\n}',
        referenceSolution: 'function safeDivide(a, b) {\n  if (b === 0) return 0;\n  return a / b;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['safeDivide'], [
            { label: 'تقسیم عادی', input: [10, 2], expected: 5, multiArg: true },
            { label: 'تقسیم بر صفر', input: [10, 0], expected: 0, multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: `function safePercent(part: number, total: number): number {\n  if (total === 0) return 0;\n  return (part / total) * 100;\n}\nconsole.log(safePercent(20, 0));`,
        snippetOutput: '0',
        lineBreakdown: [
          { token: 'if (b === 0) return 0;', meaning: 'Guard Clause برای تضمین خروجی عددی معتبر.' },
        ],
        pitfall: 'نگهبان‌ها کد را بدون آکولادهای تو‌در‌تو و تودرتو کردن if/else خواناتر می‌کنند.',
        taskTitle: 'تقسیم ایمن safeDivide(a, b)',
        taskDesc: 'تابع safeDivide را تکمیل کن.',
        steps: [
          'حالت b === 0 را با return 0 محافظت کن.',
        ],
        starterCode: `function safeDivide(a: number, b: number): number {\n  // guard against zero division\n  \n}`,
        placeholder: 'if (b === 0) return 0;\nreturn a / b;',
        exampleHint: '(10, 2) -> 5 | (10, 0) -> 0',
        hint: 'function safeDivide(a: number, b: number): number {\n  if (b === 0) return 0;\n  return a / b;\n}',
        referenceSolution: 'function safeDivide(a: number, b: number): number {\n  if (b === 0) return 0;\n  return a / b;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['safeDivide'], [
            { label: 'تقسیم عادی', input: [10, 2], expected: 5, multiArg: true },
            { label: 'تقسیم بر صفر', input: [10, 0], expected: 0, multiArg: true },
          ]),
      },
    },
  },
  'adv-2c-sorting': {
    id: 'adv-2c-sorting',
    order: 0,
    shortTitle: 'مرتب‌سازی سفارشی',
    title: 'مرتب‌سازی نزولی و استخراج برترین‌ها (Top-K)',
    subtitle: 'ساخت جدول رده‌بندی امتیازها بدون دستکاری داده اصلی',
    analogy:
      'وقتی در یک مسابقه برترین نفرات را اعلام می‌کنیم، لیست اصلی شرکت‌کنندگان را خط نمی‌زنیم؛ روی یک برگه کپی از بیشترین امتیاز به کمترین می‌چینیم و K نفر اول را روی سکو می‌بریم.',
    explanation:
      'در پایتون sorted(..., reverse=True) همیشه لیست جدید می‌سازد؛ اما در JS/TS متد .sort() آرایه اصلی را تغییر می‌دهد و بدون تابع مقایسه (a, b) => b - a اعداد را مثل متن مرتب می‌کند! پس اول کپی ([...scores]) می‌سازیم، مرتب می‌کنیم و سپس با slice/[:k] برش می‌زنیم.',
    quiz: {
      question: 'چرا در جاوااسکریپت پیش از .sort() بهتر است [...scores] بنویسیم؟',
      options: [
        'چون .sort() آرایه اصلی را تغییر می‌دهد و [...scores] یک کپی ایمن می‌سازد',
        'چون بدون آن تابع اجرا نمی‌شود',
        'برای حذف اعداد صفر',
      ],
      correctIndex: 0,
      explanation: 'کپی گرفتن با spread از تغییر ناخواسته داده‌های ورودی (Side Effect) جلوگیری می‌کند.',
    },
    xp: 45,
    byLanguage: {
      python: {
        codeSnippet: `scores = [45, 92, 68, 85]\nordered = sorted(scores, reverse=True)\nprint(ordered[:2])`,
        snippetOutput: '[92, 85]',
        lineBreakdown: [
          { token: 'sorted(scores, reverse=True)', meaning: 'مرتب‌سازی نزولی روی یک کپی تازه بدون تغییر scores.' },
          { token: 'ordered[:k]', meaning: 'برش k عنصر اول از لیست مرتب‌شده.' },
        ],
        pitfall: 'اگر reverse=True را فراموش کنی، کمترین امتیازها در ابتدای لیست می‌آیند!',
        taskTitle: 'استخراج k امتیاز برتر در top_scores(scores, k)',
        taskDesc: 'تابعی بنویس که بدون تغییر لیست اصلی، k امتیاز بزرگ‌تر را به ترتیب نزولی برگرداند.',
        steps: [
          'لیست مرتب‌شده نزولی را در ordered = sorted(scores, reverse=True) بریز.',
          'مقدار ordered[:k] را return کن.',
        ],
        starterCode: `def top_scores(scores, k):\n    # sort descending and slice first k\n    `,
        placeholder: 'ordered = sorted(scores, reverse=True)\nreturn ordered[:k]',
        exampleHint: '([45, 92, 68, 85], 2) -> [92, 85]',
        hint: 'def top_scores(scores, k):\n    ordered = sorted(scores, reverse=True)\n    return ordered[:k]',
        referenceSolution: `def top_scores(scores, k):\n    ordered = sorted(scores, reverse=True)\n    return ordered[:k]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['top_scores'], [
            { label: '۲ امتیاز برتر', input: [[45, 92, 68, 85], 2], expected: [92, 85], multiArg: true },
            { label: 'k بزرگتر از طول لیست', input: [[10, 30], 5], expected: [30, 10], multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: `const scores = [45, 92, 68, 85];\nconst top2 = [...scores].sort((a, b) => b - a).slice(0, 2);\nconsole.log(top2);`,
        snippetOutput: '[92, 85]',
        lineBreakdown: [
          { token: '[...scores]', meaning: 'کپی ایمن از آرایه اصلی.' },
          { token: '.sort((a, b) => b - a)', meaning: 'مرتب‌سازی عددی نزولی.' },
          { token: '.slice(0, k)', meaning: 'برش k عنصر ابتدایی.' },
        ],
        pitfall: 'اگر تابع مقایسه (a, b) => b - a ننویسی، عدد 100 قبل از 20 قرار نمی‌گیرد!',
        taskTitle: 'استخراج k امتیاز برتر در topScores(scores, k)',
        taskDesc: 'تابعی بنویس که یک آرایه جدید با k امتیاز برتر به ترتیب نزولی برگرداند.',
        steps: [
          'از [...scores] کپی بگیر و با (a, b) => b - a مرتب کن.',
          'با .slice(0, k) خروجی را برگردان.',
        ],
        starterCode: `function topScores(scores, k) {\n  // copy, sort descending, slice(0, k)\n  \n}`,
        placeholder: 'return [...scores].sort((a, b) => b - a).slice(0, k);',
        exampleHint: '([45, 92, 68, 85], 2) -> [92, 85]',
        hint: 'function topScores(scores, k) {\n  return [...scores].sort((a, b) => b - a).slice(0, k);\n}',
        referenceSolution: `function topScores(scores, k) {\n  return [...scores].sort((a, b) => b - a).slice(0, k);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['topScores'], [
            { label: '۲ امتیاز برتر', input: [[45, 92, 68, 85], 2], expected: [92, 85], multiArg: true },
            { label: 'k بزرگتر از طول آرایه', input: [[10, 30], 5], expected: [30, 10], multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: `const scores: number[] = [45, 92, 68, 85];\nconst top2 = [...scores].sort((a, b) => b - a).slice(0, 2);\nconsole.log(top2);`,
        snippetOutput: '[92, 85]',
        lineBreakdown: [
          { token: '[...scores].sort((a, b) => b - a)', meaning: 'مرتب‌سازی غیرمخرب روی تایپ number[].' },
        ],
        pitfall: 'تغییر مستقیم پارامتر ورودی باعث باگ‌های غیرمنتظره در سایر بخش‌های برنامه می‌شود.',
        taskTitle: 'استخراج k امتیاز برتر در topScores(scores, k)',
        taskDesc: 'تابع topScores را پیاده‌سازی کن.',
        steps: [
          'آرایه را کپی و نزولی مرتب کن، سپس k تای اول را برگردان.',
        ],
        starterCode: `function topScores(scores: number[], k: number): number[] {\n  // copy, sort descending, slice(0, k)\n  \n}`,
        placeholder: 'return [...scores].sort((a, b) => b - a).slice(0, k);',
        exampleHint: '([45, 92, 68, 85], 2) -> [92, 85]',
        hint: 'function topScores(scores: number[], k: number): number[] {\n  return [...scores].sort((a, b) => b - a).slice(0, k);\n}',
        referenceSolution: `function topScores(scores: number[], k: number): number[] {\n  return [...scores].sort((a, b) => b - a).slice(0, k);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['topScores'], [
            { label: '۲ امتیاز برتر', input: [[45, 92, 68, 85], 2], expected: [92, 85], multiArg: true },
            { label: 'k بزرگتر از طول آرایه', input: [[10, 30], 5], expected: [30, 10], multiArg: true },
          ]),
      },
    },
  },
  'adv-3c-matrix': {
    id: 'adv-3c-matrix',
    order: 0,
    shortTitle: 'ماتریس و حلقه تودرتو',
    title: 'پیمایش آرایه دوبعدی (جدول / ماتریس)',
    subtitle: 'کار با جداول، صفحات بازی و داده‌های سطر و ستونی',
    analogy:
      'یک جدول اکسل یا نقشه بازی را تصور کن: هر ردیف خودش یک لیست از اعداد است و کل جدول لیستی از این ردیف‌هاست. با دو حلقه تودرتو همه خانه‌ها را می‌بینیم.',
    explanation:
      'در حلقه‌های تودرتو، حلقه بیرونی یک ردیف کامل را می‌گیرد و حلقه درونی تک‌تک سلول‌های همان ردیف را پیمایش می‌کند. این الگو پایه ساخت بازی‌های جدولی و پردازش تصویر است.',
    quiz: {
      question: 'اگر یک جدول ۳ ردیف و ۴ ستون داشته باشد، حلقه درونی جمعاً چند بار اجرا می‌شود؟',
      options: ['۱۲ بار (۳ × ۴)', '۷ بار (۳ + ۴)', '۳ بار'],
      correctIndex: 0,
      explanation: 'به ازای هر ۳ ردیف، حلقه درونی ۴ بار اجرا می‌شود؛ پس ۳ × ۴ = ۱۲ خانه پیمایش می‌شوند.',
    },
    xp: 45,
    byLanguage: {
      python: {
        codeSnippet: `grid = [[1, 2], [3, 4]]\ntotal = 0\nfor row in grid:\n    for val in row:\n        total += val\nprint(total)`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'for row in grid:', meaning: 'حلقه بیرونی روی ردیف‌های جدول.' },
          { token: 'for val in row:', meaning: 'حلقه درونی روی هر عدد داخل آن ردیف.' },
        ],
        pitfall: 'اگر فقط یک حلقه بزنی، row خودش یک لیست است و نمی‌توانی مستقیم با عدد جمع بزنی!',
        taskTitle: 'جمع کل اعداد جدول sum_matrix(grid)',
        taskDesc: 'تابعی بنویس که یک جدول دوبعدی از اعداد بگیرد و جمع همه خانه‌های آن را برگرداند.',
        steps: [
          'متغیر total = 0 تعریف کن.',
          'با دو حلقه تودرتو روی row و val جمع بزن و return total.',
        ],
        starterCode: `def sum_matrix(grid):\n    total = 0\n    # nested loop over rows and values\n    \n    return total`,
        placeholder: 'for row in grid:\n    for val in row:\n        total += val',
        exampleHint: '[[1, 2], [3, 4]] -> 10',
        hint: 'def sum_matrix(grid):\n    total = 0\n    for row in grid:\n        for val in row:\n            total += val\n    return total',
        referenceSolution: `def sum_matrix(grid):\n    total = 0\n    for row in grid:\n        for val in row:\n            total += val\n    return total`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['sum_matrix'], [
            { label: 'جدول ۲×۲', input: [[1, 2], [3, 4]], expected: 10 },
            { label: 'جدول با ردیف خالی', input: [[5, -2], [], [7]], expected: 10 },
          ]),
      },
      javascript: {
        codeSnippet: `const grid = [[1, 2], [3, 4]];\nlet total = 0;\nfor (const row of grid) {\n  for (const val of row) total += val;\n}\nconsole.log(total);`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'for (const row of grid)', meaning: 'پیمایش هر ردیف جدول.' },
          { token: 'for (const val of row)', meaning: 'پیمایش تک‌تک سلول‌های ردیف.' },
        ],
        pitfall: 'مطمئن شو هر دو متغیر row و val را در حلقه‌ها درست استفاده می‌کنی.',
        taskTitle: 'جمع کل اعداد جدول sumMatrix(grid)',
        taskDesc: 'تابعی بنویس که مجموع تمام اعداد داخل ماتریس grid را برگرداند.',
        steps: [
          'روی هر ردیف و هر خانه آن حلقه بزن و به total اضافه کن.',
        ],
        starterCode: `function sumMatrix(grid) {\n  let total = 0;\n  // nested loop over rows and values\n  \n  return total;\n}`,
        placeholder: 'for (const row of grid) {\n  for (const val of row) total += val;\n}',
        exampleHint: '[[1, 2], [3, 4]] -> 10',
        hint: 'function sumMatrix(grid) {\n  let total = 0;\n  for (const row of grid) {\n    for (const val of row) total += val;\n  }\n  return total;\n}',
        referenceSolution: `function sumMatrix(grid) {\n  let total = 0;\n  for (const row of grid) {\n    for (const val of row) total += val;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['sumMatrix'], [
            { label: 'جدول ۲×۲', input: [[1, 2], [3, 4]], expected: 10 },
            { label: 'جدول با ردیف خالی', input: [[5, -2], [], [7]], expected: 10 },
          ]),
      },
      typescript: {
        codeSnippet: `const grid: number[][] = [[1, 2], [3, 4]];\nlet total = 0;\nfor (const row of grid) {\n  for (const val of row) total += val;\n}`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'number[][]', meaning: 'تایپ آرایه دوبعدی از اعداد.' },
        ],
        pitfall: 'اگر جدول تماماً خالی باشد total همان 0 باقی می‌ماند.',
        taskTitle: 'جمع کل اعداد جدول sumMatrix(grid)',
        taskDesc: 'تابع sumMatrix را پیاده‌سازی کن.',
        steps: [
          'مجموع همه خانه‌های number[][] را با حلقه تودرتو حساب کن.',
        ],
        starterCode: `function sumMatrix(grid: number[][]): number {\n  let total = 0;\n  // nested loop over rows and values\n  \n  return total;\n}`,
        placeholder: 'for (const row of grid) {\n  for (const val of row) total += val;\n}',
        exampleHint: '[[1, 2], [3, 4]] -> 10',
        hint: 'function sumMatrix(grid: number[][]): number {\n  let total = 0;\n  for (const row of grid) {\n    for (const val of row) total += val;\n  }\n  return total;\n}',
        referenceSolution: `function sumMatrix(grid: number[][]): number {\n  let total = 0;\n  for (const row of grid) {\n    for (const val of row) total += val;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['sumMatrix'], [
            { label: 'جدول ۲×۲', input: [[1, 2], [3, 4]], expected: 10 },
            { label: 'جدول با ردیف خالی', input: [[5, -2], [], [7]], expected: 10 },
          ]),
      },
    },
  },
  'adv-5d-two-pointer': {
    id: 'adv-5d-two-pointer',
    order: 0,
    shortTitle: 'دو اشاره‌گر',
    title: 'الگوی دو اشاره‌گر (Two Pointers) — پالیندروم',
    subtitle: 'بررسی متقارن بودن متن از دو سر با حافظه ثابت O(1)',
    analogy:
      'دو انگشتت را روی اولین و آخرین حرف یک کلمه بگذار (مثلاً "Level")؛ اگر دو حرف یکی بودند، هر دو انگشت را یک خانه به وسط نزدیک کن تا به هم برسند!',
    explanation:
      'الگوی دو اشاره‌گر از یک اندیس left=0 و یک اندیس right=طول-1 استفاده می‌کند. با نزدیک کردن این دو به هم تا left < right، می‌توانیم تقارن رشته یا جفت اعداد در آرایه مرتب را خیلی سریع بررسی کنیم.',
    quiz: {
      question: 'چه زمانی در حلقه دو اشاره‌گر (left < right) می‌توانیم فوراً False برگردانیم؟',
      options: [
        'به محض اینکه clean[left] با clean[right] برابر نباشد',
        'فقط بعد از تمام شدن کامل حلقه',
        'وقتی left == 0 باشد',
      ],
      correctIndex: 0,
      explanation: 'اگر حتی یک جفت متناظر برابر نباشند، رشته قطعاً متقارن نیست و خروج سریع بهترین کار است.',
    },
    xp: 50,
    byLanguage: {
      python: {
        codeSnippet: `clean = "level"\nleft = 0\nright = len(clean) - 1\nwhile left < right:\n    if clean[left] != clean[right]:\n        print(False)\n    left += 1\n    right -= 1`,
        snippetOutput: 'True',
        lineBreakdown: [
          { token: 'clean = text.strip().lower()', meaning: 'تمیزسازی فاصله اطراف و یکسان‌سازی حروف.' },
          { token: 'left += 1 / right -= 1', meaning: 'حرکت دو اشاره‌گر به سمت مرکز.' },
        ],
        pitfall: 'اگر right را len(clean) بگذاری (به جای len(clean) - 1)، از انتهای رشته بیرون می‌زنی!',
        taskTitle: 'بررسی پالیندروم با دو اشاره‌گر',
        taskDesc: 'تابعی به نام is_palindrome(text) بنویس که بدون حساسیت به حروف بزرگ/کوچک و فاصله اطراف بررسی کند آیا text از دو طرف یکسان خوانده می‌شود یا نه.',
        steps: [
          'clean = text.strip().lower() بساز.',
          'left = 0 و right = len(clean) - 1 قرار بده.',
          'در حلقه while left < right کاراکترها را مقایسه کن؛ اگر نابرابر بود False وگرنه پس از حلقه True.',
        ],
        starterCode: `def is_palindrome(text):\n    clean = text.strip().lower()\n    left = 0\n    right = len(clean) - 1\n    # move left and right inward\n    \n    return True`,
        placeholder: 'while left < right:\n    if clean[left] != clean[right]:\n        return False\n    left += 1\n    right -= 1',
        exampleHint: '" Level " -> True | "Code" -> False',
        hint: 'def is_palindrome(text):\n    clean = text.strip().lower()\n    left = 0\n    right = len(clean) - 1\n    while left < right:\n        if clean[left] != clean[right]:\n            return False\n        left += 1\n        right -= 1\n    return True',
        referenceSolution: `def is_palindrome(text):\n    clean = text.strip().lower()\n    left = 0\n    right = len(clean) - 1\n    while left < right:\n        if clean[left] != clean[right]:\n            return False\n        left += 1\n        right -= 1\n    return True`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['is_palindrome'], [
            { label: 'کلمه متقارن با حرف بزرگ', input: ' Level ', expected: true },
            { label: 'کلمه نامتقارن', input: 'CodeVibe', expected: false },
          ]),
      },
      javascript: {
        codeSnippet: `const clean = "Level".trim().toLowerCase();\nlet left = 0, right = clean.length - 1;\nwhile (left < right) {\n  if (clean[left] !== clean[right]) break;\n  left++;\n  right--;\n}`,
        snippetOutput: 'true',
        lineBreakdown: [
          { token: 'let left = 0, right = clean.length - 1', meaning: 'ابتدا و انتهای رشته نرمال‌شده.' },
          { token: 'while (left < right)', meaning: 'توقف خودکار در وسط رشته.' },
        ],
        pitfall: 'اگر یادت برود left++ یا right-- را بنویسی حلقه بی‌نهایت می‌شود!',
        taskTitle: 'بررسی پالیندروم با دو اشاره‌گر',
        taskDesc: 'تابع isPalindrome(text) را با الگوی دو اشاره‌گر تکمیل کن.',
        steps: [
          'متن را trim().toLowerCase() کن و با حلقه while (left < right) دو سر را مقایسه کن.',
        ],
        starterCode: `function isPalindrome(text) {\n  const clean = text.trim().toLowerCase();\n  let left = 0;\n  let right = clean.length - 1;\n  // two pointers loop\n  \n  return true;\n}`,
        placeholder: 'while (left < right) {\n  if (clean[left] !== clean[right]) return false;\n  left++;\n  right--;\n}',
        exampleHint: '" Level " -> true | "Code" -> false',
        hint: 'function isPalindrome(text) {\n  const clean = text.trim().toLowerCase();\n  let left = 0;\n  let right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}',
        referenceSolution: `function isPalindrome(text) {\n  const clean = text.trim().toLowerCase();\n  let left = 0;\n  let right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['isPalindrome'], [
            { label: 'کلمه متقارن با حرف بزرگ', input: ' Level ', expected: true },
            { label: 'کلمه نامتقارن', input: 'CodeVibe', expected: false },
          ]),
      },
      typescript: {
        codeSnippet: `const clean: string = "level";\nlet left = 0, right = clean.length - 1;`,
        snippetOutput: 'true',
        lineBreakdown: [
          { token: 'text: string): boolean', meaning: 'ورودی متن و خروجی بولین درست/نادرست.' },
        ],
        pitfall: 'رشته خالی یا تک‌حرفی خودکار بدون ورود به حلقه true برمی‌گرداند.',
        taskTitle: 'بررسی پالیندروم با دو اشاره‌گر',
        taskDesc: 'تابع isPalindrome را با دو اشاره‌گر بنویس.',
        steps: [
          'پالیندروم بودن متن را پس از trim و lowercase بررسی کن.',
        ],
        starterCode: `function isPalindrome(text: string): boolean {\n  const clean = text.trim().toLowerCase();\n  let left = 0;\n  let right = clean.length - 1;\n  // two pointers loop\n  \n  return true;\n}`,
        placeholder: 'while (left < right) {\n  if (clean[left] !== clean[right]) return false;\n  left++;\n  right--;\n}',
        exampleHint: '" Level " -> true | "Code" -> false',
        hint: 'function isPalindrome(text: string): boolean {\n  const clean = text.trim().toLowerCase();\n  let left = 0;\n  let right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}',
        referenceSolution: `function isPalindrome(text: string): boolean {\n  const clean = text.trim().toLowerCase();\n  let left = 0;\n  let right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['isPalindrome'], [
            { label: 'کلمه متقارن با حرف بزرگ', input: ' Level ', expected: true },
            { label: 'کلمه نامتقارن', input: 'CodeVibe', expected: false },
          ]),
      },
    },
  },
  'adv-6b-mini-engine': {
    id: 'adv-6b-mini-engine',
    order: 0,
    shortTitle: 'موتور رتبه‌بندی',
    title: 'پروژه موتور فیلتر و رتبه‌بندی محصولات',
    subtitle: 'ترکیب فیلتر، مرتب‌سازی بر اساس امتیاز و استخراج خروجی تمیز',
    analogy:
      'وقتی در یک فروشگاه گزینه «فقط کالاهای بالای ۴.۵ ستاره به ترتیب بیشترین امتیاز» را می‌زنی، دقیقاً همین سه مرحله پشت صحنه اجرا می‌شود!',
    explanation:
      'این چالش پایانی پیشرفته همه مهارت‌ها را ترکیب می‌کند: ۱) فیلتر کردن اشیاء بر اساس شرط، ۲) مرتب‌سازی نزولی بر اساس فیلد عددی rating، و ۳) تبدیل نتیجه نهایی به لیستی از نام محصولات.',
    quiz: {
      question: 'اگر هیچ محصولی rating >= minRating نداشته باشد خروجی موتور باید چه باشد؟',
      options: ['[] (لیست خالی)', 'null', 'خطا'],
      correctIndex: 0,
      explanation: 'فیلتر روی داده خالی همیشه لیست خالی [] برمی‌گرداند تا رابط کاربری بدون خطا پیام «موردی یافت نشد» نمایش دهد.',
    },
    xp: 65,
    byLanguage: {
      python: {
        codeSnippet: `items = [{"name": "A", "rating": 4.2}, {"name": "B", "rating": 4.9}]\nfiltered = [p for p in items if p["rating"] >= 4.5]\nordered = sorted(filtered, key=lambda p: p["rating"], reverse=True)\nprint([p["name"] for p in ordered])`,
        snippetOutput: '["B"]',
        lineBreakdown: [
          { token: 'if p["rating"] >= min_rating', meaning: 'فیلتر محصولات با امتیاز کافی.' },
          { token: 'key=lambda p: p["rating"]', meaning: 'مرتب‌سازی بر اساس فیلد امتیاز.' },
          { token: '[p["name"] for p in ordered]', meaning: 'استخراج نام محصولات برای نمایش.' },
        ],
        pitfall: 'اگر reverse=True را فراموش کنی، کم‌امتیازترین محصول در رتبه اول نمایش داده می‌شود!',
        taskTitle: 'ساخت تابع rank_products(products, min_rating)',
        taskDesc: 'تابعی بنویس که محصولات با rating >= min_rating را به ترتیب نزولی rating مرتب کرده و لیست نام آن‌ها را برگرداند.',
        steps: [
          'محصولات واجد شرایط را در filtered فیلتر کن.',
          'با sorted(..., key=lambda p: p["rating"], reverse=True) مرتب کن.',
          'لیست [p["name"] for p in ordered] را return کن.',
        ],
        starterCode: `def rank_products(products, min_rating):\n    # 1) filter >= min_rating\n    # 2) sort descending by rating\n    # 3) return list of names\n    `,
        placeholder: 'filtered = [p for p in products if p["rating"] >= min_rating]\nordered = sorted(filtered, key=lambda p: p["rating"], reverse=True)\nreturn [p["name"] for p in ordered]',
        exampleHint: '([{name:"Tea",rating:4.6},{name:"Mocha",rating:4.9}], 4.5) -> ["Mocha","Tea"]',
        hint: 'def rank_products(products, min_rating):\n    filtered = [p for p in products if p["rating"] >= min_rating]\n    ordered = sorted(filtered, key=lambda p: p["rating"], reverse=True)\n    return [p["name"] for p in ordered]',
        referenceSolution: `def rank_products(products, min_rating):\n    filtered = [p for p in products if p["rating"] >= min_rating]\n    ordered = sorted(filtered, key=lambda p: p["rating"], reverse=True)\n    return [p["name"] for p in ordered]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['rank_products'], [
            {
              label: 'فیلتر و رتبه‌بندی',
              input: [[{ name: 'Tea', rating: 4.6 }, { name: 'Latte', rating: 4.1 }, { name: 'Mocha', rating: 4.9 }], 4.5],
              expected: ['Mocha', 'Tea'],
              multiArg: true,
            },
            {
              label: 'بدون محصول واجد شرایط',
              input: [[{ name: 'Water', rating: 3.5 }], 4.5],
              expected: [],
              multiArg: true,
            },
          ]),
      },
      javascript: {
        codeSnippet: `const top = items\n  .filter((p) => p.rating >= 4.5)\n  .sort((a, b) => b.rating - a.rating)\n  .map((p) => p.name);`,
        snippetOutput: '["Mocha","Tea"]',
        lineBreakdown: [
          { token: '.filter((p) => p.rating >= minRating)', meaning: 'انتخاب محصولات با امتیاز کافی.' },
          { token: '.sort((a, b) => b.rating - a.rating)', meaning: 'مرتب‌سازی نزولی روی آرایه جدید حاصل از filter.' },
          { token: '.map((p) => p.name)', meaning: 'تبدیل به آرایه نام‌ها.' },
        ],
        pitfall: 'چون filter یک آرایه جدید می‌سازد، زنجیره .filter().sort() آرایه اصلی products را دست‌نخورده نگه می‌دارد!',
        taskTitle: 'ساخت تابع rankProducts(products, minRating)',
        taskDesc: 'محصولات با rating >= minRating را فیلتر، بر اساس rating نزولی مرتب و نامشان را برگردان.',
        steps: [
          'زنجیره .filter(...).sort(...).map(...) را بنویس و return کن.',
        ],
        starterCode: `function rankProducts(products, minRating) {\n  // filter, sort descending, map to name\n  \n}`,
        placeholder: 'return products\n  .filter((p) => p.rating >= minRating)\n  .sort((a, b) => b.rating - a.rating)\n  .map((p) => p.name);',
        exampleHint: '([{name:"Tea",rating:4.6},{name:"Mocha",rating:4.9}], 4.5) -> ["Mocha","Tea"]',
        hint: 'function rankProducts(products, minRating) {\n  return products\n    .filter((p) => p.rating >= minRating)\n    .sort((a, b) => b.rating - a.rating)\n    .map((p) => p.name);\n}',
        referenceSolution: `function rankProducts(products, minRating) {\n  return products\n    .filter((p) => p.rating >= minRating)\n    .sort((a, b) => b.rating - a.rating)\n    .map((p) => p.name);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['rankProducts'], [
            {
              label: 'فیلتر و رتبه‌بندی',
              input: [[{ name: 'Tea', rating: 4.6 }, { name: 'Latte', rating: 4.1 }, { name: 'Mocha', rating: 4.9 }], 4.5],
              expected: ['Mocha', 'Tea'],
              multiArg: true,
            },
            {
              label: 'بدون محصول واجد شرایط',
              input: [[{ name: 'Water', rating: 3.5 }], 4.5],
              expected: [],
              multiArg: true,
            },
          ]),
      },
      typescript: {
        codeSnippet: `const top = items\n  .filter((p) => p.rating >= 4.5)\n  .sort((a, b) => b.rating - a.rating)\n  .map((p) => p.name);`,
        snippetOutput: '["Mocha","Tea"]',
        lineBreakdown: [
          { token: 'Array<{ name: string; rating: number }>', meaning: 'نوع دقیق آرایه محصولات ورودی.' },
        ],
        pitfall: 'تایپ خروجی باید string[] باشد (فقط آرایه نام محصولات، نه کل آبجکت).',
        taskTitle: 'ساخت تابع rankProducts(products, minRating)',
        taskDesc: 'موتور رتبه‌بندی محصولات را با فیلتر، مرتب‌سازی و نگاشت پیاده‌سازی کن.',
        steps: [
          'filter -> sort((a, b) => b.rating - a.rating) -> map((p) => p.name).',
        ],
        starterCode: `function rankProducts(products: Array<{ name: string; rating: number }>, minRating: number): string[] {\n  // filter, sort descending, map to name\n  \n}`,
        placeholder: 'return products\n  .filter((p) => p.rating >= minRating)\n  .sort((a, b) => b.rating - a.rating)\n  .map((p) => p.name);',
        exampleHint: '([{name:"Tea",rating:4.6},{name:"Mocha",rating:4.9}], 4.5) -> ["Mocha","Tea"]',
        hint: 'function rankProducts(products: Array<{ name: string; rating: number }>, minRating: number): string[] {\n  return products\n    .filter((p) => p.rating >= minRating)\n    .sort((a, b) => b.rating - a.rating)\n    .map((p) => p.name);\n}',
        referenceSolution: `function rankProducts(products: Array<{ name: string; rating: number }>, minRating: number): string[] {\n  return products\n    .filter((p) => p.rating >= minRating)\n    .sort((a, b) => b.rating - a.rating)\n    .map((p) => p.name);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['rankProducts'], [
            {
              label: 'فیلتر و رتبه‌بندی',
              input: [[{ name: 'Tea', rating: 4.6 }, { name: 'Latte', rating: 4.1 }, { name: 'Mocha', rating: 4.9 }], 4.5],
              expected: ['Mocha', 'Tea'],
              multiArg: true,
            },
            {
              label: 'بدون محصول واجد شرایط',
              input: [[{ name: 'Water', rating: 3.5 }], 4.5],
              expected: [],
              multiArg: true,
            },
          ]),
      },
    },
  },
};
