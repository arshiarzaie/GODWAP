import { evaluateBeginnerFunction } from '../utils/beginnerEvaluator';
import type { RawZeroToOneLesson } from './beginnerLessons';

export const EXTRA_BEGINNER_LESSONS: Record<string, RawZeroToOneLesson> = {
  'z2o-2b-strings': {
    id: 'z2o-2b-strings',
    order: 0,
    shortTitle: 'قالب‌بندی متن',
    title: 'قالب‌بندی حرفه‌ای متن و رشته‌ها',
    subtitle: 'چطور اسم و عدد را تمیز و بدون دردسر داخل یک جمله قرار دهیم؟',
    analogy:
      'مثل فرم‌های آماده است: یک جمله داری با جای خالی مثل «سلام ___، سن شما ___ است» و برنامه خودش جای خالی‌ها را با مقدار متغیرها پر می‌کند!',
    explanation:
      'به‌جای اینکه متن‌ها را با چندین علامت + و فاصله اضافی به هم بچسبانی، در پایتون از f-string (حرف f قبل از گیومه و متغیر داخل {}) و در جاوااسکریپت/تایپ‌اسکریپت از Template Literal (بک‌تیک `...` و `${...}`) استفاده می‌کنیم.',
    quiz: {
      question: 'در جاوااسکریپت برای ساخت متن «Hello Ali» با قالب‌بندی مدرن از کدام علامت استفاده می‌کنیم؟',
      options: ['گیومه معمولی "..." با {name}', 'بک‌تیک `...` با ${name}', 'پرانتز (...) با name'],
      correctIndex: 1,
      explanation: 'در JS و TS فقط داخل بک‌تیک (`...`) عبارت ${name} جایگزین مقدار متغیر می‌شود.',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `name = "Sara"\nlevel = 3\nmsg = f"Hi {name}, level {level}"\nprint(msg)`,
        snippetOutput: 'Hi Sara, level 3',
        lineBreakdown: [
          { token: 'f"..."', meaning: 'حرف f قبل از گیومه یعنی داخل متن می‌توانی متغیر بگذاری.' },
          { token: '{name}', meaning: 'مقدار متغیر name را همین‌جا جایگزین می‌کند.' },
          { token: '{level}', meaning: 'عدد را خودکار به متن تبدیل و جایگزین می‌کند.' },
        ],
        pitfall: 'اگر حرف f را قبل از گیومه فراموش کنی، پایتون عیناً "{name}" را چاپ می‌کند!',
        taskTitle: 'ساخت پیام خوش‌آمدگویی با f-string',
        taskDesc: 'تابعی به نام greet(name, age) بنویس که دقیقا متن "Hello <name>, age <age>" را برگرداند.',
        steps: [
          'از f"Hello {name}, age {age}" استفاده کن.',
          'آن رشته را با return برگردان.',
        ],
        starterCode: `def greet(name, age):\n    # return formatted greeting\n    `,
        placeholder: 'return f"Hello {name}, age {age}"',
        exampleHint: '("Ali", 20) -> "Hello Ali, age 20"',
        hint: 'def greet(name, age):\n    return f"Hello {name}, age {age}"',
        referenceSolution: `def greet(name, age):\n    return f"Hello {name}, age {age}"`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['greet'], [
            { label: 'سلام به Ali', input: ['Ali', 20], expected: 'Hello Ali, age 20', multiArg: true },
            { label: 'سلام به Sara', input: ['Sara', 25], expected: 'Hello Sara, age 25', multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: 'const name = "Sara";\nconst level = 3;\nconst msg = `Hi ${name}, level ${level}`;\nconsole.log(msg);',
        snippetOutput: 'Hi Sara, level 3',
        lineBreakdown: [
          { token: '`...`', meaning: 'علامت بک‌تیک (معمولاً کنار عدد 1 کیبورد) برای قالب‌بندی متن.' },
          { token: '${name}', meaning: 'قرار دادن مقدار متغیر name درون جمله.' },
          { token: '${level}', meaning: 'تبدیل خودکار عدد به متن داخل جمله.' },
        ],
        pitfall: 'اگر به جای بک‌تیک از گیومه " یا \' استفاده کنی، ${name} جایگزین نمی‌شود!',
        taskTitle: 'ساخت پیام خوش‌آمدگویی با Template Literal',
        taskDesc: 'تابع greet(name, age) را طوری بنویس که رشته "Hello <name>, age <age>" را برگرداند.',
        steps: [
          'از بک‌تیک `Hello ${name}, age ${age}` استفاده کن.',
          'رشته ساخته شده را return کن.',
        ],
        starterCode: 'function greet(name, age) {\n  // return formatted greeting\n  \n}',
        placeholder: 'return `Hello ${name}, age ${age}`;',
        exampleHint: '("Ali", 20) -> "Hello Ali, age 20"',
        hint: 'function greet(name, age) {\n  return `Hello ${name}, age ${age}`;\n}',
        referenceSolution: 'function greet(name, age) {\n  return `Hello ${name}, age ${age}`;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['greet'], [
            { label: 'سلام به Ali', input: ['Ali', 20], expected: 'Hello Ali, age 20', multiArg: true },
            { label: 'سلام به Sara', input: ['Sara', 25], expected: 'Hello Sara, age 25', multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: 'const name: string = "Sara";\nconst level: number = 3;\nconst msg = `Hi ${name}, level ${level}`;\nconsole.log(msg);',
        snippetOutput: 'Hi Sara, level 3',
        lineBreakdown: [
          { token: '`...`', meaning: 'بک‌تیک برای ساخت متن‌های ترکیبی.' },
          { token: '${name}', meaning: 'درج مقدار متغیر داخل رشته.' },
        ],
        pitfall: 'همیشه نوع ورودی name را string و age را number مشخص کن تا از خطای تایپی جلوگیری شود.',
        taskTitle: 'ساخت پیام خوش‌آمدگویی تایپ‌دار',
        taskDesc: 'تابع greet(name, age) را طوری تکمیل کن که متن "Hello <name>, age <age>" را برگرداند.',
        steps: [
          'متن قالب‌بندی‌شده با بک‌تیک را return کن.',
        ],
        starterCode: 'function greet(name: string, age: number): string {\n  // return formatted greeting\n  \n}',
        placeholder: 'return `Hello ${name}, age ${age}`;',
        exampleHint: '("Ali", 20) -> "Hello Ali, age 20"',
        hint: 'function greet(name: string, age: number): string {\n  return `Hello ${name}, age ${age}`;\n}',
        referenceSolution: 'function greet(name: string, age: number): string {\n  return `Hello ${name}, age ${age}`;\n}',
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['greet'], [
            { label: 'سلام به Ali', input: ['Ali', 20], expected: 'Hello Ali, age 20', multiArg: true },
            { label: 'سلام به Sara', input: ['Sara', 25], expected: 'Hello Sara, age 25', multiArg: true },
          ]),
      },
    },
  },
  'z2o-2c-casting': {
    id: 'z2o-2c-casting',
    order: 0,
    shortTitle: 'تبدیل نوع داده',
    title: 'تبدیل نوع داده (String به عدد و برعکس)',
    subtitle: 'چرا "10" + "20" برابر "1020" می‌شود نه 30؟',
    analogy:
      'وقتی کاربر عددی را در فرم سایت تایپ می‌کند، کامپیوتر آن را به چشم متن ("10") می‌بیند! قبل از اینکه بتوانی جمعش بزنی، باید برچسبش را از «متن» به «عدد» تغییر دهی.',
    explanation:
      'به تبدیل یک نوع داده به نوع دیگر Type Casting می‌گویند. برای تبدیل متن عددی به عدد صحیح در پایتون از int("15") و در JS/TS از Number("15") استفاده می‌کنیم. برای تبدیل عدد به متن هم str(15) یا String(15).',
    quiz: {
      question: 'حاصل عبارت "5" + "3" در جاوااسکریپت و پایتون چیست؟',
      options: ['عدد 8', 'رشته "53"', 'خطای سیستم'],
      correctIndex: 1,
      explanation: 'چون هر دو داخل گیومه هستند متن محسوب می‌شوند و علامت + آن‌ها را کنار هم می‌چسباند: "53"!',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `raw_a = "12"\nraw_b = "8"\ntotal = int(raw_a) + int(raw_b)\nprint(total)  # 20`,
        snippetOutput: '20',
        lineBreakdown: [
          { token: '"12"', meaning: 'متن عددی؛ با آن نمی‌توان جمع ریاضی واقعی زد.' },
          { token: 'int(raw_a)', meaning: 'تبدیل متن "12" به عدد صحیح 12.' },
        ],
        pitfall: 'اگر داخل int(...) یک متن غیرعددی مثل "abc" بفرستی ValueError رخ می‌دهد.',
        taskTitle: 'جمع زدن دو عدد متنی',
        taskDesc: 'تابعی به نام add_text_nums(a, b) بنویس که دو رشته عددی مثل "15" و "25" بگیرد، به عدد صحیح تبدیلشان کند و جمعشان را برگرداند.',
        steps: [
          'هر کدام از ورودی‌های a و b را با int(...) به عدد صحیح تبدیل کن.',
          'حاصل جمع آن‌ها را return کن.',
        ],
        starterCode: `def add_text_nums(a, b):\n    # convert to int and add\n    `,
        placeholder: 'return int(a) + int(b)',
        exampleHint: '("15", "25") -> 40',
        hint: 'def add_text_nums(a, b):\n    return int(a) + int(b)',
        referenceSolution: `def add_text_nums(a, b):\n    return int(a) + int(b)`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['add_text_nums'], [
            { label: 'جمع ۱۵ و ۲۵', input: ['15', '25'], expected: 40, multiArg: true },
            { label: 'جمع ۰ و ۷', input: ['0', '7'], expected: 7, multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: `const rawA = "12";\nconst rawB = "8";\nconst total = Number(rawA) + Number(rawB);\nconsole.log(total); // 20`,
        snippetOutput: '20',
        lineBreakdown: [
          { token: 'Number(rawA)', meaning: 'تبدیل رشته "12" به عدد 12.' },
          { token: 'String(20)', meaning: 'تبدیل عدد 20 به متن "20".' },
        ],
        pitfall: 'در جاوااسکریپت "12" + "8" می‌شود "128" اما Number("12") + Number("8") می‌شود 20!',
        taskTitle: 'جمع زدن دو عدد متنی',
        taskDesc: 'تابع addTextNums(a, b) را طوری بنویس که دو رشته عددی را با Number(...) تبدیل و جمع کند.',
        steps: [
          'a و b را با Number(...) تبدیل کن.',
          'مجموع را return کن.',
        ],
        starterCode: `function addTextNums(a, b) {\n  // convert with Number() and add\n  \n}`,
        placeholder: 'return Number(a) + Number(b);',
        exampleHint: '("15", "25") -> 40',
        hint: 'function addTextNums(a, b) {\n  return Number(a) + Number(b);\n}',
        referenceSolution: `function addTextNums(a, b) {\n  return Number(a) + Number(b);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['addTextNums'], [
            { label: 'جمع ۱۵ و ۲۵', input: ['15', '25'], expected: 40, multiArg: true },
            { label: 'جمع ۰ و ۷', input: ['0', '7'], expected: 7, multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: `const rawA: string = "12";\nconst rawB: string = "8";\nconst total: number = Number(rawA) + Number(rawB);\nconsole.log(total);`,
        snippetOutput: '20',
        lineBreakdown: [
          { token: 'Number(a)', meaning: 'تبدیل رشته ورودی به عدد.' },
          { token: '): number', meaning: 'تابع یک عدد برمی‌گرداند.' },
        ],
        pitfall: 'بدون تبدیل، جمع دو رشته در تایپ‌اسکریپت از نوع string باقی می‌ماند و خطای تایپ می‌دهد.',
        taskTitle: 'جمع زدن دو عدد متنی',
        taskDesc: 'تابع addTextNums(a, b) را تکمیل کن تا مجموع عددی دو رشته را برگرداند.',
        steps: [
          'هر دو رشته را با Number(...) به عدد تبدیل کرده و جمع بزن.',
        ],
        starterCode: `function addTextNums(a: string, b: string): number {\n  // convert with Number() and add\n  \n}`,
        placeholder: 'return Number(a) + Number(b);',
        exampleHint: '("15", "25") -> 40',
        hint: 'function addTextNums(a: string, b: string): number {\n  return Number(a) + Number(b);\n}',
        referenceSolution: `function addTextNums(a: string, b: string): number {\n  return Number(a) + Number(b);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['addTextNums'], [
            { label: 'جمع ۱۵ و ۲۵', input: ['15', '25'], expected: 40, multiArg: true },
            { label: 'جمع ۰ و ۷', input: ['0', '7'], expected: 7, multiArg: true },
          ]),
      },
    },
  },
  'z2o-3b-compare': {
    id: 'z2o-3b-compare',
    order: 0,
    shortTitle: 'مقایسه و بولین',
    title: 'عملگرهای مقایسه و ساخت مقدار True / False',
    subtitle: 'پایه تمام تصمیم‌های کامپیوتر: پرسیدن سؤال بله/خیر',
    analogy:
      'هر مقایسه مثل یک سؤال ساده از کامپیوتر است: «آیا سن >= 18 است؟» جواب همیشه فقط یکی از دو حالت است: درست (True) یا نادرست (False).',
    explanation:
      'مهم‌ترین عملگرهای مقایسه عبارتند از: > (بزرگتر)، < (کوچکتر)، >= (بزرگتر یا مساوی)، <= (کوچکتر یا مساوی)، == یا === (برابر) و != یا !== (نابرابر). حتی می‌توانی نتیجه مقایسه را مستقیم inside یک متغیر یا return بگذاری!',
    quiz: {
      question: 'حاصل عبارت 18 >= 18 چیست؟',
      options: ['True / true', 'False / false', '18'],
      correctIndex: 0,
      explanation: 'عملگر >= یعنی «بزرگتر یا مساوی» — چون ۱۸ با ۱۸ مساوی است نتیجه درست (True) است.',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `age = 20\nis_adult = age >= 18\nprint(is_adult)\nprint(10 != 5)`,
        snippetOutput: 'True\nTrue',
        lineBreakdown: [
          { token: '>=', meaning: 'بزرگتر یا مساوی.' },
          { token: '!=', meaning: 'مخالف بودن دو مقدار.' },
          { token: 'is_adult = ...', meaning: 'ذخیره مستقیم جواب بله/خیر در متغیر.' },
        ],
        pitfall: 'تک‌مساوی (=) مقدار ذخیره می‌کند اما دو مساوی (==) دو مقدار را مقایسه می‌کند.',
        taskTitle: 'بررسی سن مجاز',
        taskDesc: 'تابعی به نام is_adult(age) بنویس که اگر age >= 18 بود True وگرنه False برگرداند.',
        steps: [
          'می‌توانی مستقیم عبارت return age >= 18 را بنویسی!',
        ],
        starterCode: `def is_adult(age):\n    # return True if age >= 18\n    `,
        placeholder: 'return age >= 18',
        exampleHint: '18 -> True | 15 -> False',
        hint: 'def is_adult(age):\n    return age >= 18',
        referenceSolution: `def is_adult(age):\n    return age >= 18`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['is_adult'], [
            { label: 'سن ۱۸ سال', input: 18, expected: true },
            { label: 'سن ۱۵ سال', input: 15, expected: false },
          ]),
      },
      javascript: {
        codeSnippet: `const age = 20;\nconst isAdult = age >= 18;\nconsole.log(isAdult);\nconsole.log(10 !== 5);`,
        snippetOutput: 'true\ntrue',
        lineBreakdown: [
          { token: '>=', meaning: 'بزرگتر یا مساوی.' },
          { token: '!==', meaning: 'نابرابر سخت‌گیرانه (هم مقدار هم نوع).' },
        ],
        pitfall: 'در JS از === و !== استفاده کن تا از تبدیل نوع ناخواسته (مثل "5" == 5) در امان بمانی.',
        taskTitle: 'بررسی سن مجاز',
        taskDesc: 'تابع isAdult(age) را بنویس تا برای age >= 18 مقدار true وگرنه false برگرداند.',
        steps: [
          'بنویس return age >= 18;',
        ],
        starterCode: `function isAdult(age) {\n  // return true if age >= 18\n  \n}`,
        placeholder: 'return age >= 18;',
        exampleHint: '18 -> true | 15 -> false',
        hint: 'function isAdult(age) {\n  return age >= 18;\n}',
        referenceSolution: `function isAdult(age) {\n  return age >= 18;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['isAdult'], [
            { label: 'سن ۱۸ سال', input: 18, expected: true },
            { label: 'سن ۱۵ سال', input: 15, expected: false },
          ]),
      },
      typescript: {
        codeSnippet: `const age: number = 20;\nconst isAdult: boolean = age >= 18;\nconsole.log(isAdult);`,
        snippetOutput: 'true',
        lineBreakdown: [
          { token: ': boolean', meaning: 'مقدار برگشتی فقط true یا false است.' },
          { token: 'age >= 18', meaning: 'یک مقایسه که خروجی boolean می‌سازد.' },
        ],
        pitfall: 'اگر تابع خروجی boolean دارد، نیازی به if (x) return true; else return false; نیست — مستقیم شرط را return کن!',
        taskTitle: 'بررسی سن مجاز',
        taskDesc: 'تابع isAdult را با return مستقیم مقایسه تکمیل کن.',
        steps: [
          'عبارت age >= 18 را برگردان.',
        ],
        starterCode: `function isAdult(age: number): boolean {\n  // return true if age >= 18\n  \n}`,
        placeholder: 'return age >= 18;',
        exampleHint: '18 -> true | 15 -> false',
        hint: 'function isAdult(age: number): boolean {\n  return age >= 18;\n}',
        referenceSolution: `function isAdult(age: number): boolean {\n  return age >= 18;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['isAdult'], [
            { label: 'سن ۱۸ سال', input: 18, expected: true },
            { label: 'سن ۱۵ سال', input: 15, expected: false },
          ]),
      },
    },
  },
  'z2o-4b-logic': {
    id: 'z2o-4b-logic',
    order: 0,
    shortTitle: 'شرط‌های ترکیبی',
    title: 'چند شرط با elif و عملگرهای منطقی (and / or)',
    subtitle: 'تصمیم‌گیری وقتی بیش از دو حالت وجود دارد',
    analogy:
      'در دنیای واقعی فقط «بله یا خیر» نداریم؛ مثلاً نمره می‌تواند عالی (A)، خوب (B) یا نیازمند تلاش (C) باشد!',
    explanation:
      'با elif (در پایتون) یا else if (در JS/TS) می‌توانی چندین شاخه شرط بسازی. با and / && هر دو شرط باید درست باشند و با or / || کافی است یکی از شرط‌ها درست باشد.',
    quiz: {
      question: 'چه زمانی عبارت (A and B) یا (A && B) درست است؟',
      options: ['فقط وقتی هر دو A و B درست باشند', 'وقتی حداقل یکی درست باشد', 'وقتی هیچ‌کدام درست نباشند'],
      correctIndex: 0,
      explanation: 'در عملگر AND (&&) همه‌ی شرط‌ها باید همزمان درست باشند.',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `score = 82\nif score >= 90:\n    print("A")\nelif score >= 70:\n    print("B")\nelse:\n    print("C")`,
        snippetOutput: 'B',
        lineBreakdown: [
          { token: 'elif', meaning: 'اگر شرط قبلی غلط بود، این شرط را بررسی کن.' },
          { token: 'and / or', meaning: 'ترکیب دو شرط منطقی در یک خط.' },
        ],
        pitfall: 'ترتیب شرط‌ها مهم است: همیشه از محدوده سخت‌تر (>= 90) شروع کن و بعد برو سراغ >= 70!',
        taskTitle: 'تبدیل نمره به رتبه A/B/C',
        taskDesc: 'تابعی به نام grade_label(score) بنویس: اگر >= 90 بود "A"، اگر >= 70 بود "B"، و در غیر این صورت "C" برگرداند.',
        steps: [
          'ابتدا if score >= 90: return "A".',
          'بعد elif score >= 70: return "B".',
          'در نهایت else: return "C".',
        ],
        starterCode: `def grade_label(score):\n    # return "A", "B", or "C"\n    `,
        placeholder: 'if score >= 90:\n    return "A"\nelif score >= 70:\n    return "B"\nreturn "C"',
        exampleHint: '95 -> "A" | 75 -> "B" | 50 -> "C"',
        hint: 'def grade_label(score):\n    if score >= 90:\n        return "A"\n    elif score >= 70:\n        return "B"\n    else:\n        return "C"',
        referenceSolution: `def grade_label(score):\n    if score >= 90:\n        return "A"\n    elif score >= 70:\n        return "B"\n    else:\n        return "C"`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['grade_label'], [
            { label: 'نمره ۹۵', input: 95, expected: 'A' },
            { label: 'نمره ۷۵', input: 75, expected: 'B' },
            { label: 'نمره ۴۰', input: 40, expected: 'C' },
          ]),
      },
      javascript: {
        codeSnippet: `const score = 82;\nif (score >= 90) {\n  console.log("A");\n} else if (score >= 70) {\n  console.log("B");\n} else {\n  console.log("C");\n}`,
        snippetOutput: 'B',
        lineBreakdown: [
          { token: 'else if (...)', meaning: 'بررسی شرط دوم در صورت غلط بودن اولی.' },
          { token: '&& / ||', meaning: 'عملگر «و» و «یا» در جاوااسکریپت.' },
        ],
        pitfall: 'اگر >= 70 را قبل از >= 90 بنویسی، نمره 95 هم "B" می‌گیرد!',
        taskTitle: 'تبدیل نمره به رتبه A/B/C',
        taskDesc: 'تابع gradeLabel(score) را بنویس: >= 90 => "A"، >= 70 => "B" و بقیه => "C".',
        steps: [
          'از زنجیره if / else if / else استفاده کن.',
        ],
        starterCode: `function gradeLabel(score) {\n  // return "A", "B", or "C"\n  \n}`,
        placeholder: 'if (score >= 90) return "A";\nif (score >= 70) return "B";\nreturn "C";',
        exampleHint: '95 -> "A" | 75 -> "B" | 50 -> "C"',
        hint: 'function gradeLabel(score) {\n  if (score >= 90) return "A";\n  else if (score >= 70) return "B";\n  else return "C";\n}',
        referenceSolution: `function gradeLabel(score) {\n  if (score >= 90) return "A";\n  else if (score >= 70) return "B";\n  else return "C";\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['gradeLabel'], [
            { label: 'نمره ۹۵', input: 95, expected: 'A' },
            { label: 'نمره ۷۵', input: 75, expected: 'B' },
            { label: 'نمره ۴۰', input: 40, expected: 'C' },
          ]),
      },
      typescript: {
        codeSnippet: `const score: number = 82;\nif (score >= 90) {\n  console.log("A");\n} else if (score >= 70) {\n  console.log("B");\n} else {\n  console.log("C");\n}`,
        snippetOutput: 'B',
        lineBreakdown: [
          { token: 'else if', meaning: 'شاخه شرطی میانی.' },
          { token: '): string', meaning: 'خروجی یکی از رشته‌های A یا B یا C است.' },
        ],
        pitfall: 'مطمئن شو تمام شاخه‌های تابع حتماً یک رشته return می‌کنند.',
        taskTitle: 'تبدیل نمره به رتبه A/B/C',
        taskDesc: 'تابع gradeLabel را برای رتبه‌بندی نمره تکمیل کن.',
        steps: [
          'شرط‌های >= 90 و >= 70 و حالت باقی‌مانده را بنویس.',
        ],
        starterCode: `function gradeLabel(score: number): string {\n  // return "A", "B", or "C"\n  \n}`,
        placeholder: 'if (score >= 90) return "A";\nif (score >= 70) return "B";\nreturn "C";',
        exampleHint: '95 -> "A" | 75 -> "B" | 50 -> "C"',
        hint: 'function gradeLabel(score: number): string {\n  if (score >= 90) return "A";\n  else if (score >= 70) return "B";\n  else return "C";\n}',
        referenceSolution: `function gradeLabel(score: number): string {\n  if (score >= 90) return "A";\n  else if (score >= 70) return "B";\n  else return "C";\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['gradeLabel'], [
            { label: 'نمره ۹۵', input: 95, expected: 'A' },
            { label: 'نمره ۷۵', input: 75, expected: 'B' },
            { label: 'نمره ۴۰', input: 40, expected: 'C' },
          ]),
      },
    },
  },
  'z2o-5b-array-ops': {
    id: 'z2o-5b-array-ops',
    order: 0,
    shortTitle: 'برش و آخر لیست',
    title: 'دسترسی به اولین، آخرین عضو و برش لیست',
    subtitle: 'چطور همیشه آخرین عنصر یک لیست را بدون خطا بگیریم؟',
    analogy:
      'اگر یک قطار ۱۰ واگنی داشته باشی، واگن اول شماره 0 است و واگن آخر شماره 9 (یعنی طول منهای 1). در پایتون حتی می‌توانی از عقب بشماری: [-1]!',
    explanation:
      'بزرگترین ایندکس هر لیست همیشه len - 1 است. در پایتون میانبر items[-1] مستقیم آخرین عضو را می‌دهد. در JS/TS هم از items[items.length - 1] استفاده می‌کنیم.',
    quiz: {
      question: 'اگر یک آرایه ۵ عضو داشته باشد، ایندکس آخرین عضو کدام است؟',
      options: ['5', '4', '1'],
      correctIndex: 1,
      explanation: 'شمارش از صفر است: 0، 1، 2، 3، 4. پس آخرین خانه ایندکس 4 دارد (طول منهای 1).',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `items = ["a", "b", "c"]\nprint(items[0])   # a\nprint(items[-1])  # c`,
        snippetOutput: 'a\nc',
        lineBreakdown: [
          { token: 'items[0]', meaning: 'اولین عنصر لیست.' },
          { token: 'items[-1]', meaning: 'آخرین عنصر لیست (شمارش معکوس).' },
        ],
        pitfall: 'قبل از خواندن [0] یا [-1] روی لیست‌هایی که ممکن است خالی باشند، طول لیست را چک کن.',
        taskTitle: 'برگرداندن اولین و آخرین عضو',
        taskDesc: 'تابع first_and_last(items) را بنویس که یک لیست دوتایی [اولین, آخرین] برگرداند.',
        steps: [
          'لیست [items[0], items[-1]] را بساز و return کن.',
        ],
        starterCode: `def first_and_last(items):\n    # return [first, last]\n    `,
        placeholder: 'return [items[0], items[-1]]',
        exampleHint: '[10, 20, 30] -> [10, 30]',
        hint: 'def first_and_last(items):\n    return [items[0], items[-1]]',
        referenceSolution: `def first_and_last(items):\n    return [items[0], items[-1]]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['first_and_last'], [
            { label: 'لیست سه‌عضوی', input: [10, 20, 30], expected: [10, 30] },
            { label: 'لیست رشته‌ای', input: ['x', 'y'], expected: ['x', 'y'] },
          ]),
      },
      javascript: {
        codeSnippet: `const items = ["a", "b", "c"];\nconsole.log(items[0]);\nconsole.log(items[items.length - 1]);`,
        snippetOutput: 'a\nc',
        lineBreakdown: [
          { token: 'items[0]', meaning: 'اولین عضو آرایه.' },
          { token: 'items[items.length - 1]', meaning: 'آخرین عضو آرایه.' },
        ],
        pitfall: 'نوشتن items[-1] در جاوااسکریپت undefined برمی‌گرداند! همیشه از items.length - 1 استفاده کن.',
        taskTitle: 'برگرداندن اولین و آخرین عضو',
        taskDesc: 'تابع firstAndLast(items) را طوری بنویس که آرایه [اولین, آخرین] را برگرداند.',
        steps: [
          'از items[0] و items[items.length - 1] استفاده کن.',
        ],
        starterCode: `function firstAndLast(items) {\n  // return [first, last]\n  \n}`,
        placeholder: 'return [items[0], items[items.length - 1]];',
        exampleHint: '[10, 20, 30] -> [10, 30]',
        hint: 'function firstAndLast(items) {\n  return [items[0], items[items.length - 1]];\n}',
        referenceSolution: `function firstAndLast(items) {\n  return [items[0], items[items.length - 1]];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['firstAndLast'], [
            { label: 'لیست سه‌عضوی', input: [10, 20, 30], expected: [10, 30] },
            { label: 'لیست رشته‌ای', input: ['x', 'y'], expected: ['x', 'y'] },
          ]),
      },
      typescript: {
        codeSnippet: `const items: string[] = ["a", "b", "c"];\nconsole.log(items[0]);\nconsole.log(items[items.length - 1]);`,
        snippetOutput: 'a\nc',
        lineBreakdown: [
          { token: 'items.length - 1', meaning: 'ایندکس مطمئن برای آخرین خانه.' },
        ],
        pitfall: 'اگر آرایه تک‌عضوی باشد، عضو اول و آخر هر دو همان خانه [0] هستند.',
        taskTitle: 'برگرداندن اولین و آخرین عضو',
        taskDesc: 'تابع firstAndLast را تکمیل کن.',
        steps: [
          'آرایه [items[0], items[items.length - 1]] را برگردان.',
        ],
        starterCode: `function firstAndLast(items: number[]): number[] {\n  // return [first, last]\n  \n}`,
        placeholder: 'return [items[0], items[items.length - 1]];',
        exampleHint: '[10, 20, 30] -> [10, 30]',
        hint: 'function firstAndLast(items: number[]): number[] {\n  return [items[0], items[items.length - 1]];\n}',
        referenceSolution: `function firstAndLast(items: number[]): number[] {\n  return [items[0], items[items.length - 1]];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['firstAndLast'], [
            { label: 'لیست سه‌عضوی', input: [10, 20, 30], expected: [10, 30] },
            { label: 'لیست تک‌عضوی', input: [42], expected: [42, 42] },
          ]),
      },
    },
  },
  'z2o-6b-accumulator': {
    id: 'z2o-6b-accumulator',
    order: 0,
    shortTitle: 'شمارش در حلقه',
    title: 'الگوی شمارش (Counter) در حلقه',
    subtitle: 'چطور بشماریم چند آیتم یک شرط خاص را دارند؟',
    analogy:
      'مثل نگهبان ورودی سالن با یک کلیکر دستی: اول صفر است، هر وقت کسی با شرط درست وارد شد یک بار کلیک می‌کند (count += 1)!',
    explanation:
      'این الگو در تمام برنامه‌های واقعی کاربرد دارد: یک متغیر count = 0 قبل از حلقه می‌سازیم، داخل حلقه اگر شرط برقرار بود count += 1 می‌کنیم و بعد از پایان حلقه count را برمی‌گردانیم.',
    quiz: {
      question: 'فرق count += 1 با total += n داخل حلقه چیست؟',
      options: [
        'count تعداد موارد را می‌شمارد، total مقدار آن‌ها را جمع می‌زند',
        'هر دو دقیقاً یک کار می‌کنند',
        'count فقط روی رشته‌ها کار می‌کند',
      ],
      correctIndex: 0,
      explanation: 'برای شمارش همیشه +1 اضافه می‌کنیم، اما برای مجموع کل مقدار خود عدد (n) را اضافه می‌کنیم.',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `count = 0\nfor x in [2, 10, 4, 12]:\n    if x >= 10:\n        count += 1\nprint(count)  # 2`,
        snippetOutput: '2',
        lineBreakdown: [
          { token: 'count = 0', meaning: 'شمارنده با مقدار اولیه صفر.' },
          { token: 'count += 1', meaning: 'اضافه کردن ۱ به شمارنده هر بار که شرط درست باشد.' },
        ],
        pitfall: 'مطمئن شو return count بیرون و بعد از تمام شدن حلقه نوشته شده است.',
        taskTitle: 'شمارش اعداد مثبت',
        taskDesc: 'تابعی به نام count_positives(nums) بنویس که تعداد اعداد بزرگتر از صفر در لیست nums را برگرداند.',
        steps: [
          'count = 0 بساز.',
          'در حلقه for اگر n > 0 بود count += 1 کن.',
          'در پایان count را return کن.',
        ],
        starterCode: `def count_positives(nums):\n    count = 0\n    # loop and count n > 0\n    \n    return count`,
        placeholder: 'for n in nums:\n    if n > 0:\n        count += 1',
        exampleHint: '[-1, 5, 0, 8] -> 2',
        hint: 'def count_positives(nums):\n    count = 0\n    for n in nums:\n        if n > 0:\n            count += 1\n    return count',
        referenceSolution: `def count_positives(nums):\n    count = 0\n    for n in nums:\n        if n > 0:\n            count += 1\n    return count`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['count_positives'], [
            { label: 'ترکیب مثبت و منفی', input: [-1, 5, 0, 8], expected: 2 },
            { label: 'بدون مثبت', input: [-3, 0, -2], expected: 0 },
          ]),
      },
      javascript: {
        codeSnippet: `let count = 0;\nfor (const x of [2, 10, 4, 12]) {\n  if (x >= 10) count += 1;\n}\nconsole.log(count); // 2`,
        snippetOutput: '2',
        lineBreakdown: [
          { token: 'let count = 0;', meaning: 'شمارنده قابل تغییر.' },
          { token: 'count += 1;', meaning: 'یکی به شمارنده اضافه کن.' },
        ],
        pitfall: 'یادت نرود عدد 0 نه مثبت است نه منفی؛ شرط باید دقیقاً n > 0 باشد.',
        taskTitle: 'شمارش اعداد مثبت',
        taskDesc: 'تابع countPositives(nums) را بنویس که تعداد اعداد > 0 را بشمارد.',
        steps: [
          'روی nums حلقه بزن و وقتی n > 0 است count را یکی بیشتر کن.',
        ],
        starterCode: `function countPositives(nums) {\n  let count = 0;\n  // loop and count n > 0\n  \n  return count;\n}`,
        placeholder: 'for (const n of nums) {\n  if (n > 0) count += 1;\n}',
        exampleHint: '[-1, 5, 0, 8] -> 2',
        hint: 'function countPositives(nums) {\n  let count = 0;\n  for (const n of nums) {\n    if (n > 0) count += 1;\n  }\n  return count;\n}',
        referenceSolution: `function countPositives(nums) {\n  let count = 0;\n  for (const n of nums) {\n    if (n > 0) count += 1;\n  }\n  return count;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['countPositives'], [
            { label: 'ترکیب مثبت و منفی', input: [-1, 5, 0, 8], expected: 2 },
            { label: 'بدون مثبت', input: [-3, 0, -2], expected: 0 },
          ]),
      },
      typescript: {
        codeSnippet: `let count: number = 0;\nfor (const x of [2, 10, 4, 12]) {\n  if (x >= 10) count += 1;\n}\nconsole.log(count);`,
        snippetOutput: '2',
        lineBreakdown: [
          { token: 'count += 1', meaning: 'افزایش شمارنده به‌ازای هر عدد مثبت.' },
        ],
        pitfall: 'نوع count را با let و number تعریف کن.',
        taskTitle: 'شمارش اعداد مثبت',
        taskDesc: 'تابع countPositives را برای شمارش اعداد مثبت تکمیل کن.',
        steps: [
          'اعداد بزرگتر از صفر را بشمار و count را برگردان.',
        ],
        starterCode: `function countPositives(nums: number[]): number {\n  let count: number = 0;\n  // loop and count n > 0\n  \n  return count;\n}`,
        placeholder: 'for (const n of nums) {\n  if (n > 0) count += 1;\n}',
        exampleHint: '[-1, 5, 0, 8] -> 2',
        hint: 'function countPositives(nums: number[]): number {\n  let count: number = 0;\n  for (const n of nums) {\n    if (n > 0) count += 1;\n  }\n  return count;\n}',
        referenceSolution: `function countPositives(nums: number[]): number {\n  let count: number = 0;\n  for (const n of nums) {\n    if (n > 0) count += 1;\n  }\n  return count;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['countPositives'], [
            { label: 'ترکیب مثبت و منفی', input: [-1, 5, 0, 8], expected: 2 },
            { label: 'بدون مثبت', input: [-3, 0, -2], expected: 0 },
          ]),
      },
    },
  },
  'z2o-6c-while': {
    id: 'z2o-6c-while',
    order: 0,
    shortTitle: 'حلقه while',
    title: 'حلقه while — تکرار تا برقرار بودن شرط',
    subtitle: 'وقتی نمی‌دانیم دقیقاً چند دور باید تکرار کنیم!',
    analogy:
      'حلقه for می‌گوید «روی همه‌ی ۵ تا سیب بچرخ»، اما حلقه while می‌گوید «تا وقتی ظرف پر نشده به ریختن ادامه بده»!',
    explanation:
      'حلقه while تا زمانی که شرطش درست باشد اجرا می‌شود. بسیار مهم است که داخل بدنه حلقه متغیر شرط را تغییر دهی (مثلاً n -= 1) تا حلقه بی‌نهایت نشود!',
    quiz: {
      question: 'اگر داخل while (n > 0) فراموش کنیم مقدار n را کم کنیم چه می‌شود؟',
      options: ['حلقه بی‌نهایت اجرا می‌شود', 'فقط یک بار اجرا می‌شود', 'عدد n خودکار صفر می‌شود'],
      correctIndex: 0,
      explanation: 'اگر شرط همیشه درست بماند، حلقه هرگز متوقف نمی‌شود (Infinite Loop)!',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `n = 3\nsteps = []\nwhile n > 0:\n    steps.append(n)\n    n -= 1\nprint(steps)`,
        snippetOutput: '[3, 2, 1]',
        lineBreakdown: [
          { token: 'while n > 0:', meaning: 'تا وقتی n بزرگتر از صفر است تکرار کن.' },
          { token: 'n -= 1', meaning: 'در هر دور یکی از n کم کن تا حلقه پایان یابد.' },
        ],
        pitfall: 'بدون n -= 1 شرط n > 0 همیشه درست می‌ماند و حلقه متوقف نمی‌شود.',
        taskTitle: 'شمارش معکوس تا ۱',
        taskDesc: 'تابعی به نام countdown(n) بنویس که با حلقه while لیستی از n تا 1 بسازد و برگرداند.',
        steps: [
          'لیست خالی out = [] بساز.',
          'در حلقه while n > 0: عدد n را append کن و n -= 1 بزن.',
          'در پایان out را return کن.',
        ],
        starterCode: `def countdown(n):\n    out = []\n    # while loop here\n    \n    return out`,
        placeholder: 'while n > 0:\n    out.append(n)\n    n -= 1',
        exampleHint: '3 -> [3, 2, 1] | 0 -> []',
        hint: 'def countdown(n):\n    out = []\n    while n > 0:\n        out.append(n)\n        n -= 1\n    return out',
        referenceSolution: `def countdown(n):\n    out = []\n    while n > 0:\n        out.append(n)\n        n -= 1\n    return out`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['countdown'], [
            { label: 'شمارش از ۳', input: 3, expected: [3, 2, 1] },
            { label: 'ورودی صفر', input: 0, expected: [] },
          ]),
      },
      javascript: {
        codeSnippet: `let n = 3;\nconst steps = [];\nwhile (n > 0) {\n  steps.push(n);\n  n -= 1;\n}\nconsole.log(steps);`,
        snippetOutput: '[3, 2, 1]',
        lineBreakdown: [
          { token: 'while (n > 0)', meaning: 'تا وقتی n بزرگتر از صفر است اجرا کن.' },
          { token: 'steps.push(n)', meaning: 'افزودن n به انتهای آرایه.' },
        ],
        pitfall: 'حتماً n -= 1 را داخل بدنه while بگذار تا حلقه گیر نکند.',
        taskTitle: 'شمارش معکوس تا ۱',
        taskDesc: 'تابع countdown(n) را با حلقه while بنویس تا آرایه‌ای از n تا 1 برگرداند.',
        steps: [
          'تا وقتی n > 0 است، n را داخل out push کن و یکی از n کم کن.',
        ],
        starterCode: `function countdown(n) {\n  const out = [];\n  // while loop here\n  \n  return out;\n}`,
        placeholder: 'while (n > 0) {\n  out.push(n);\n  n -= 1;\n}',
        exampleHint: '3 -> [3, 2, 1] | 0 -> []',
        hint: 'function countdown(n) {\n  const out = [];\n  while (n > 0) {\n    out.push(n);\n    n -= 1;\n  }\n  return out;\n}',
        referenceSolution: `function countdown(n) {\n  const out = [];\n  while (n > 0) {\n    out.push(n);\n    n -= 1;\n  }\n  return out;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['countdown'], [
            { label: 'شمارش از ۳', input: 3, expected: [3, 2, 1] },
            { label: 'ورودی صفر', input: 0, expected: [] },
          ]),
      },
      typescript: {
        codeSnippet: `let n: number = 3;\nconst steps: number[] = [];\nwhile (n > 0) {\n  steps.push(n);\n  n -= 1;\n}\nconsole.log(steps);`,
        snippetOutput: '[3, 2, 1]',
        lineBreakdown: [
          { token: 'out: number[]', meaning: 'آرایه خروجی از اعداد.' },
          { token: 'n -= 1', meaning: 'کاهش شمارنده در هر تکرار.' },
        ],
        pitfall: 'اگر ورودی 0 یا منفی باشد حلقه حتی یک بار هم اجرا نمی‌شود و [] برمی‌گردد.',
        taskTitle: 'شمارش معکوس تا ۱',
        taskDesc: 'تابع countdown را با حلقه while تکمیل کن.',
        steps: [
          'تا وقتی n > 0 است، n را اضافه و کم کن.',
        ],
        starterCode: `function countdown(n: number): number[] {\n  const out: number[] = [];\n  // while loop here\n  \n  return out;\n}`,
        placeholder: 'while (n > 0) {\n  out.push(n);\n  n -= 1;\n}',
        exampleHint: '3 -> [3, 2, 1] | 0 -> []',
        hint: 'function countdown(n: number): number[] {\n  const out: number[] = [];\n  while (n > 0) {\n    out.push(n);\n    n -= 1;\n  }\n  return out;\n}',
        referenceSolution: `function countdown(n: number): number[] {\n  const out: number[] = [];\n  while (n > 0) {\n    out.push(n);\n    n -= 1;\n  }\n  return out;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['countdown'], [
            { label: 'شمارش از ۳', input: 3, expected: [3, 2, 1] },
            { label: 'ورودی صفر', input: 0, expected: [] },
          ]),
      },
    },
  },
  'z2o-7b-defaults': {
    id: 'z2o-7b-defaults',
    order: 0,
    shortTitle: 'پارامتر پیش‌فرض',
    title: 'پارامترهای پیش‌فرض و تمیزی توابع',
    subtitle: 'چطور تابعی بسازیم که حتی با ورودی کمتر هم کار کند؟',
    analogy:
      'وقتی در کافه می‌گویی «یک قهوه» بدون اشاره به شکر، باریستا فرض پیش‌فرض را صفر یا استاندارد می‌گیرد؛ در توابع هم می‌توانیم مقدار پیش‌فرض بگذاریم!',
    explanation:
      'اگر در تعریف تابع بنویسی rate = 10، هر وقت کاربر مقدار دوم را نفرستد، خودکار 10 استفاده می‌شود؛ و اگر خودش عددی بفرستد (مثلاً 20)، همان عدد جدید جایگزین می‌شود.',
    quiz: {
      question: 'در تابع def add_tax(price, rate=10) اگر فقط add_tax(100) صدا زده شود مقدار rate چیست؟',
      options: ['0', '10', 'خطا می‌دهد'],
      correctIndex: 1,
      explanation: 'چون برای rate مقدار پیش‌فرض 10 تعریف شده است، هنگام نبود آرگومان دوم از 10 استفاده می‌شود.',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `def welcome(name="Guest"):\n    return f"Hi {name}"\n\nprint(welcome())       # Hi Guest\nprint(welcome("Ali"))  # Hi Ali`,
        snippetOutput: 'Hi Guest\nHi Ali',
        lineBreakdown: [
          { token: 'rate=10', meaning: 'مقدار پیش‌فرض ۱۰ درصد در صورت ارسال نشدن.' },
          { token: '1 + rate / 100', meaning: 'ضریب قیمت نهایی با مالیات.' },
        ],
        pitfall: 'پارامترهای دارای مقدار پیش‌فرض همیشه باید بعد از پارامترهای اجباری قرار بگیرند!',
        taskTitle: 'محاسبه قیمت با مالیات پیش‌فرض',
        taskDesc: 'تابعی به نام apply_tax(price, rate=10) بنویس که قیمت نهایی را با اضافه کردن rate درصد مالیات برگرداند.',
        steps: [
          'پارامتر rate=10 را در امضای تابع نگه دار.',
          'مقدار price * (1 + rate / 100) را return کن.',
        ],
        starterCode: `def apply_tax(price, rate=10):\n    # return price including tax percent\n    `,
        placeholder: 'return price * (1 + rate / 100)',
        exampleHint: '(100) -> 110 | (100, 20) -> 120',
        hint: 'def apply_tax(price, rate=10):\n    return price * (1 + rate / 100)',
        referenceSolution: `def apply_tax(price, rate=10):\n    return price * (1 + rate / 100)`,
        evaluate: (code) =>
          evaluateBeginnerFunction<number | [number, number], number>(code, 'python', ['apply_tax'], [
            { label: 'با مالیات پیش‌فرض ۱۰٪', input: 100, expected: 110 },
            { label: 'با مالیات ۲۰٪', input: [100, 20], expected: 120, multiArg: true },
          ]),
      },
      javascript: {
        codeSnippet: 'function welcome(name = "Guest") {\n  return `Hi ${name}`;\n}\nconsole.log(welcome());\nconsole.log(welcome("Ali"));',
        snippetOutput: 'Hi Guest\nHi Ali',
        lineBreakdown: [
          { token: 'rate = 10', meaning: 'مقدار پیش‌فرض در صورت undefined بودن آرگومان.' },
        ],
        pitfall: 'پارامترهای پیش‌فرض را در انتهای لیست پارامترها بنویس تا فراخوانی تابع ساده بماند.',
        taskTitle: 'محاسبه قیمت با مالیات پیش‌فرض',
        taskDesc: 'تابع applyTax(price, rate = 10) را بنویس که قیمت با احتساب درصد مالیات را برگرداند.',
        steps: [
          'عبارت price * (1 + rate / 100) را return کن.',
        ],
        starterCode: `function applyTax(price, rate = 10) {\n  // return price including tax percent\n  \n}`,
        placeholder: 'return price * (1 + rate / 100);',
        exampleHint: '(100) -> 110 | (100, 20) -> 120',
        hint: 'function applyTax(price, rate = 10) {\n  return price * (1 + rate / 100);\n}',
        referenceSolution: `function applyTax(price, rate = 10) {\n  return price * (1 + rate / 100);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction<number | [number, number], number>(code, 'javascript', ['applyTax'], [
            { label: 'با مالیات پیش‌فرض ۱۰٪', input: 100, expected: 110 },
            { label: 'با مالیات ۲۰٪', input: [100, 20], expected: 120, multiArg: true },
          ]),
      },
      typescript: {
        codeSnippet: 'function welcome(name: string = "Guest"): string {\n  return `Hi ${name}`;\n}\nconsole.log(welcome());',
        snippetOutput: 'Hi Guest',
        lineBreakdown: [
          { token: 'rate: number = 10', meaning: 'هم نوع عددی و هم مقدار پیش‌فرض.' },
        ],
        pitfall: 'وقتی مقدار پیش‌فرض می‌گذاری، پارامتر خودکار هنگام فراخوانی اختیاری می‌شود.',
        taskTitle: 'محاسبه قیمت با مالیات پیش‌فرض',
        taskDesc: 'تابع applyTax را تکمیل کن تا قیمت با مالیات را برگرداند.',
        steps: [
          'مقدار price * (1 + rate / 100) را return کن.',
        ],
        starterCode: `function applyTax(price: number, rate: number = 10): number {\n  // return price including tax percent\n  \n}`,
        placeholder: 'return price * (1 + rate / 100);',
        exampleHint: '(100) -> 110 | (100, 20) -> 120',
        hint: 'function applyTax(price: number, rate: number = 10): number {\n  return price * (1 + rate / 100);\n}',
        referenceSolution: `function applyTax(price: number, rate: number = 10): number {\n  return price * (1 + rate / 100);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction<number | [number, number], number>(code, 'typescript', ['applyTax'], [
            { label: 'با مالیات پیش‌فرض ۱۰٪', input: 100, expected: 110 },
            { label: 'با مالیات ۲۰٪', input: [100, 20], expected: 120, multiArg: true },
          ]),
      },
    },
  },
  'z2o-2d-string-methods': {
    id: 'z2o-2d-string-methods',
    order: 0,
    shortTitle: 'متدهای متن',
    title: 'تمیزکاری متن و متدهای پرکاربرد رشته',
    subtitle: 'پاک کردن فاصله‌های مزاحم و یکسان‌سازی حروف کوچک و بزرگ',
    analogy:
      'وقتی کاربر نام یا تگ را با فاصله اضافی تایپ می‌کند (مثل "  PyThOn "), قبل از ذخیره باید مثل مرتب کردن یک نامه، لبه‌هایش را بچینیم و یکدستش کنیم!',
    explanation:
      'با .strip() در پایتون (یا .trim() در JS/TS) فاصله‌های ابتدا و انتها پاک می‌شوند و با .lower() (یا .toLowerCase()) همه حروف انگلیسی کوچک می‌شوند تا جستجو و مقایسه خطا ندهد.',
    quiz: {
      question: 'اگر text = "  CodeVibe  " باشد خروجی پاکسازی + کوچک‌سازی کدام است؟',
      options: ['"codevibe"', '"  codevibe  "', '"CODEVIBE"'],
      correctIndex: 0,
      explanation: 'strip/trim فاصله‌های دو طرف را پاک می‌کند و lower/toLowerCase حروف را کوچک می‌سازد.',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `raw = "  Espresso  "\nclean = raw.strip().lower()\nprint(clean, len(clean))`,
        snippetOutput: 'espresso 8',
        lineBreakdown: [
          { token: '.strip()', meaning: 'حذف فاصله‌های اضافی ابتدا و انتهای متن.' },
          { token: '.lower()', meaning: 'تبدیل تمام حروف بزرگ به کوچک.' },
        ],
        pitfall: 'متدهای رشته تغییر را روی خودِ متغیر ذخیره نمی‌کنند؛ باید خروجی را return کنی یا در متغیر جدید بگذاری.',
        taskTitle: 'استانداردسازی برچسب (clean_tag)',
        taskDesc: 'تابعی به نام clean_tag(text) بنویس که فاصله‌های ابتدا و انتهای text را حذف و تمام حروف را کوچک کند.',
        steps: [
          'روی text متد .strip() و سپس .lower() را صدا بزن.',
          'رشته تمیز را return کن.',
        ],
        starterCode: `def clean_tag(text):\n    # strip spaces and lowercase\n    `,
        placeholder: 'return text.strip().lower()',
        exampleHint: '"  PyThOn  " -> "python"',
        hint: 'def clean_tag(text):\n    return text.strip().lower()',
        referenceSolution: `def clean_tag(text):\n    return text.strip().lower()`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['clean_tag'], [
            { label: 'با فاصله و حروف بزرگ', input: '  PyThOn  ', expected: 'python' },
            { label: 'متن تمیز', input: 'Web', expected: 'web' },
          ]),
      },
      javascript: {
        codeSnippet: `const raw = "  Espresso  ";\nconst clean = raw.trim().toLowerCase();\nconsole.log(clean, clean.length);`,
        snippetOutput: 'espresso 8',
        lineBreakdown: [
          { token: '.trim()', meaning: 'حذف فاصله‌های اضافی دو سر رشته.' },
          { token: '.toLowerCase()', meaning: 'تبدیل حروف بزرگ به کوچک.' },
        ],
        pitfall: 'در جاوااسکریپت نام متد .trim() و .toLowerCase() است (با پرانتز باز و بسته).',
        taskTitle: 'استانداردسازی برچسب (cleanTag)',
        taskDesc: 'تابع cleanTag(text) را بنویس که فاصله‌های ابتدا و انتها را پاک کند و حروف را کوچک برگرداند.',
        steps: [
          'از زنجیره text.trim().toLowerCase() استفاده کن.',
        ],
        starterCode: `function cleanTag(text) {\n  // trim spaces and lowercase\n  \n}`,
        placeholder: 'return text.trim().toLowerCase();',
        exampleHint: '"  ReactJS  " -> "reactjs"',
        hint: 'function cleanTag(text) {\n  return text.trim().toLowerCase();\n}',
        referenceSolution: `function cleanTag(text) {\n  return text.trim().toLowerCase();\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['cleanTag'], [
            { label: 'با فاصله و حروف بزرگ', input: '  ReactJS  ', expected: 'reactjs' },
            { label: 'متن تمیز', input: 'Web', expected: 'web' },
          ]),
      },
      typescript: {
        codeSnippet: `const raw: string = "  Espresso  ";\nconst clean: string = raw.trim().toLowerCase();\nconsole.log(clean);`,
        snippetOutput: 'espresso',
        lineBreakdown: [
          { token: 'text.trim().toLowerCase()', meaning: 'پاکسازی فاصله و یکدست‌سازی حروف.' },
        ],
        pitfall: 'همیشه ابتدا trim و سپس toLowerCase را زنجیر کن تا رشته خروجی استاندارد شود.',
        taskTitle: 'استانداردسازی برچسب (cleanTag)',
        taskDesc: 'تابع cleanTag را برای پاکسازی رشته ورودی تکمیل کن.',
        steps: [
          'مقدار text.trim().toLowerCase() را return کن.',
        ],
        starterCode: `function cleanTag(text: string): string {\n  // trim spaces and lowercase\n  \n}`,
        placeholder: 'return text.trim().toLowerCase();',
        exampleHint: '"  TypeScript  " -> "typescript"',
        hint: 'function cleanTag(text: string): string {\n  return text.trim().toLowerCase();\n}',
        referenceSolution: `function cleanTag(text: string): string {\n  return text.trim().toLowerCase();\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['cleanTag'], [
            { label: 'با فاصله و حروف بزرگ', input: '  TypeScript  ', expected: 'typescript' },
            { label: 'متن تمیز', input: 'Web', expected: 'web' },
          ]),
      },
    },
  },
  'z2o-3c-modulo': {
    id: 'z2o-3c-modulo',
    order: 0,
    shortTitle: 'تقسیم و باقی‌مانده',
    title: 'تقسیم صحیح (//) و باقی‌مانده (%) در مسائل واقعی',
    subtitle: 'چطور دقیقه‌ها را به ساعت و دقیقه بشکنیم یا زوج و فرد را تشخیص دهیم؟',
    analogy:
      'اگر ۱۳۵ دقیقه زمان داشته باشی، یعنی ۲ ساعت کامل (تقسیم صحیح) و ۱۵ دقیقه اضافه (باقی‌مانده)! این دو عملگر کنار هم تمام تبدیل‌های زمان و صفحه‌بندی را می‌سازند.',
    explanation:
      'عملگر % باقی‌مانده تقسیم را می‌دهد و تقسیم صحیح بخش کامل عدد را برمی‌گرداند (در پایتون // و در JS/TS عبارت Math.floor(a / b)).',
    quiz: {
      question: 'اگر 130 دقیقه را با ساعت و دقیقه بنویسیم، ساعت برابر 130 // 60 و دقیقه برابر 130 % 60 است؛ خروجی چیست؟',
      options: ['[2, 10]', '[1, 70]', '[2, 20]'],
      correctIndex: 0,
      explanation: '۱۳۰ دقیقه برابر ۲ تا ۶۰ دقیقه (۱۲۰) و ۱۰ دقیقه باقی‌مانده است: [2, 10].',
    },
    xp: 25,
    byLanguage: {
      python: {
        codeSnippet: `mins = 135\nhours = mins // 60\nrem = mins % 60\nprint([hours, rem])`,
        snippetOutput: '[2, 15]',
        lineBreakdown: [
          { token: 'total_minutes // 60', meaning: 'تعداد ساعت‌های کامل (بدون اعشار).' },
          { token: 'total_minutes % 60', meaning: 'دقایق باقی‌مانده پس از جدا کردن ساعت‌ها.' },
        ],
        pitfall: 'تقسیم معمولی (/) عدد اعشاری می‌دهد (مثلاً 2.25)؛ برای تعداد ساعت کامل حتماً از // استفاده کن.',
        taskTitle: 'تبدیل دقیقه به ساعت و دقیقه',
        taskDesc: 'تابع split_minutes(total_minutes) را بنویس تا لیستی به شکل [ساعت, دقیقه] برگرداند.',
        steps: [
          'ساعت را با total_minutes // 60 حساب کن.',
          'دقیقه را با total_minutes % 60 حساب کن.',
          'لیست [hours, mins] را return کن.',
        ],
        starterCode: `def split_minutes(total_minutes):\n    # return [hours, minutes]\n    `,
        placeholder: 'return [total_minutes // 60, total_minutes % 60]',
        exampleHint: '135 -> [2, 15] | 45 -> [0, 45]',
        hint: 'def split_minutes(total_minutes):\n    return [total_minutes // 60, total_minutes % 60]',
        referenceSolution: `def split_minutes(total_minutes):\n    return [total_minutes // 60, total_minutes % 60]`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['split_minutes'], [
            { label: '۱۳۵ دقیقه', input: 135, expected: [2, 15] },
            { label: 'کمتر از ۱ ساعت', input: 45, expected: [0, 45] },
          ]),
      },
      javascript: {
        codeSnippet: `const mins = 135;\nconst hours = Math.floor(mins / 60);\nconst rem = mins % 60;\nconsole.log([hours, rem]);`,
        snippetOutput: '[2, 15]',
        lineBreakdown: [
          { token: 'Math.floor(totalMinutes / 60)', meaning: 'بخش صحیح تقسیم بدون اعشار.' },
          { token: 'totalMinutes % 60', meaning: 'باقی‌مانده بر ۶۰.' },
        ],
        pitfall: 'جاوااسکریپت عملگر // ندارد! برای گرد کردن به پایین حتماً از Math.floor(...) استفاده کن.',
        taskTitle: 'تبدیل دقیقه به ساعت و دقیقه',
        taskDesc: 'تابع splitMinutes(totalMinutes) را بنویس تا آرایه [ساعت, دقیقه] را برگرداند.',
        steps: [
          'hours = Math.floor(totalMinutes / 60) و mins = totalMinutes % 60.',
          'آرایه [hours, mins] را برگردان.',
        ],
        starterCode: `function splitMinutes(totalMinutes) {\n  // return [hours, minutes]\n  \n}`,
        placeholder: 'return [Math.floor(totalMinutes / 60), totalMinutes % 60];',
        exampleHint: '135 -> [2, 15] | 45 -> [0, 45]',
        hint: 'function splitMinutes(totalMinutes) {\n  return [Math.floor(totalMinutes / 60), totalMinutes % 60];\n}',
        referenceSolution: `function splitMinutes(totalMinutes) {\n  return [Math.floor(totalMinutes / 60), totalMinutes % 60];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['splitMinutes'], [
            { label: '۱۳۵ دقیقه', input: 135, expected: [2, 15] },
            { label: 'کمتر از ۱ ساعت', input: 45, expected: [0, 45] },
          ]),
      },
      typescript: {
        codeSnippet: `const mins: number = 135;\nconst hours: number = Math.floor(mins / 60);\nconst rem: number = mins % 60;\nconsole.log([hours, rem]);`,
        snippetOutput: '[2, 15]',
        lineBreakdown: [
          { token: 'Math.floor(totalMinutes / 60)', meaning: 'بخش صحیح ساعت.' },
          { token: 'totalMinutes % 60', meaning: 'دقایق باقی‌مانده.' },
        ],
        pitfall: 'نوع برگشتی تابع number[] است (آرایه‌ای شامل دو عدد).',
        taskTitle: 'تبدیل دقیقه به ساعت و دقیقه',
        taskDesc: 'تابع splitMinutes را تکمیل کن.',
        steps: [
          'ساعت و دقیقه باقی‌مانده را در آرایه برگردان.',
        ],
        starterCode: `function splitMinutes(totalMinutes: number): number[] {\n  // return [hours, minutes]\n  \n}`,
        placeholder: 'return [Math.floor(totalMinutes / 60), totalMinutes % 60];',
        exampleHint: '135 -> [2, 15] | 45 -> [0, 45]',
        hint: 'function splitMinutes(totalMinutes: number): number[] {\n  return [Math.floor(totalMinutes / 60), totalMinutes % 60];\n}',
        referenceSolution: `function splitMinutes(totalMinutes: number): number[] {\n  return [Math.floor(totalMinutes / 60), totalMinutes % 60];\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['splitMinutes'], [
            { label: '۱۳۵ دقیقه', input: 135, expected: [2, 15] },
            { label: 'کمتر از ۱ ساعت', input: 45, expected: [0, 45] },
          ]),
      },
    },
  },
  'z2o-6d-loop-control': {
    id: 'z2o-6d-loop-control',
    order: 0,
    shortTitle: 'break و continue',
    title: 'کنترل جریان حلقه با break و continue',
    subtitle: 'چطور وسط حلقه از روی یک داده خراب بپریم یا کل حلقه را متوقف کنیم؟',
    analogy:
      'فرض کن داری میوه‌ها را می‌شماری: اگر میوه لک‌دار دیدی فقط آن را رد می‌کنی و می‌روی سراغ بعدی (continue)؛ اما اگر به علامت «پایان جعبه» رسیدی، کارت را تمام می‌کنی و می‌روی بیرون (break)!',
    explanation:
      'دستور continue بقیه کدهای دور فعلی را نادیده گرفته و مستقیم به عنصر بعدی می‌رود؛ اما دستور break به کل حلقه خاتمه می‌دهد.',
    quiz: {
      question: 'اگر در لیست [5, -1, 3, 0, 9] اعداد منفی را رد (continue) و روی 0 متوقف (break) شویم، جمع نهایی چیست؟',
      options: ['8', '17', '7'],
      correctIndex: 0,
      explanation: '5 جمع می‌شود، -1 رد می‌شود، 3 جمع می‌شود (مجموع 8) و روی 0 حلقه متوقف می‌شود.',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `total = 0\nfor x in [4, -2, 6, 0, 10]:\n    if x < 0:\n        continue\n    if x == 0:\n        break\n    total += x\nprint(total)  # 10`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'if n < 0: continue', meaning: 'نادیده گرفتن اعداد منفی و رفتن به دور بعدی.' },
          { token: 'if n == 0: break', meaning: 'توقف فوری حلقه هنگام رسیدن به صفر.' },
        ],
        pitfall: 'اگر جمع کردن را قبل از if n == 0 یا if n < 0 بنویسی، عدد منفی هم اشتباهی جمع می‌شود!',
        taskTitle: 'جمع تا رسیدن به توقف (sum_until_stop)',
        taskDesc: 'تابعی بنویس که اعداد مثبت لیست را جمع بزند؛ اگر عدد منفی بود نادیده بگیرد (continue) و به محض دیدن 0 متوقف شود (break).',
        steps: [
          'total = 0 بساز و روی nums حلقه بزن.',
          'اگر n < 0 بود continue؛ اگر n == 0 بود break.',
          'در غیر این صورت total += n کن و در پایان return total.',
        ],
        starterCode: `def sum_until_stop(nums):\n    total = 0\n    # skip < 0, break on 0, otherwise add\n    \n    return total`,
        placeholder: 'for n in nums:\n    if n < 0:\n        continue\n    if n == 0:\n        break\n    total += n',
        exampleHint: '[4, -2, 6, 0, 10] -> 10',
        hint: 'def sum_until_stop(nums):\n    total = 0\n    for n in nums:\n        if n < 0:\n            continue\n        if n == 0:\n            break\n        total += n\n    return total',
        referenceSolution: `def sum_until_stop(nums):\n    total = 0\n    for n in nums:\n        if n < 0:\n            continue\n        if n == 0:\n            break\n        total += n\n    return total`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'python', ['sum_until_stop'], [
            { label: 'با منفی و علامت توقف', input: [4, -2, 6, 0, 10], expected: 10 },
            { label: 'شروع با توقف', input: [0, 5, 5], expected: 0 },
          ]),
      },
      javascript: {
        codeSnippet: `let total = 0;\nfor (const x of [4, -2, 6, 0, 10]) {\n  if (x < 0) continue;\n  if (x === 0) break;\n  total += x;\n}\nconsole.log(total);`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'if (n < 0) continue;', meaning: 'پرش به عنصر بعدی.' },
          { token: 'if (n === 0) break;', meaning: 'خروج کامل از حلقه.' },
        ],
        pitfall: 'تفاوت continue و break را قاطی نکن: break حلقه را می‌شکند، continue فقط آن دور را رد می‌کند.',
        taskTitle: 'جمع تا رسیدن به توقف (sumUntilStop)',
        taskDesc: 'تابع sumUntilStop(nums) را طوری بنویس که منفی‌ها را رد کند و روی صفر حلقه را متوقف کند.',
        steps: [
          'برای n < 0 از continue و برای n === 0 از break استفاده کن.',
        ],
        starterCode: `function sumUntilStop(nums) {\n  let total = 0;\n  // skip < 0, break on 0, otherwise add\n  \n  return total;\n}`,
        placeholder: 'for (const n of nums) {\n  if (n < 0) continue;\n  if (n === 0) break;\n  total += n;\n}',
        exampleHint: '[4, -2, 6, 0, 10] -> 10',
        hint: 'function sumUntilStop(nums) {\n  let total = 0;\n  for (const n of nums) {\n    if (n < 0) continue;\n    if (n === 0) break;\n    total += n;\n  }\n  return total;\n}',
        referenceSolution: `function sumUntilStop(nums) {\n  let total = 0;\n  for (const n of nums) {\n    if (n < 0) continue;\n    if (n === 0) break;\n    total += n;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'javascript', ['sumUntilStop'], [
            { label: 'با منفی و علامت توقف', input: [4, -2, 6, 0, 10], expected: 10 },
            { label: 'شروع با توقف', input: [0, 5, 5], expected: 0 },
          ]),
      },
      typescript: {
        codeSnippet: `let total: number = 0;\nfor (const x of [4, -2, 6, 0, 10]) {\n  if (x < 0) continue;\n  if (x === 0) break;\n  total += x;\n}`,
        snippetOutput: '10',
        lineBreakdown: [
          { token: 'continue / break', meaning: 'کنترل دقیق تکرار حلقه.' },
        ],
        pitfall: 'مطمئن شو return total بعد از اتمام حلقه نوشته شده است.',
        taskTitle: 'جمع تا رسیدن به توقف (sumUntilStop)',
        taskDesc: 'تابع sumUntilStop را با continue و break تکمیل کن.',
        steps: [
          'اعداد منفی را رد کن، روی ۰ بشکن و بقیه را در total جمع بزن.',
        ],
        starterCode: `function sumUntilStop(nums: number[]): number {\n  let total: number = 0;\n  // skip < 0, break on 0, otherwise add\n  \n  return total;\n}`,
        placeholder: 'for (const n of nums) {\n  if (n < 0) continue;\n  if (n === 0) break;\n  total += n;\n}',
        exampleHint: '[4, -2, 6, 0, 10] -> 10',
        hint: 'function sumUntilStop(nums: number[]): number {\n  let total: number = 0;\n  for (const n of nums) {\n    if (n < 0) continue;\n    if (n === 0) break;\n    total += n;\n  }\n  return total;\n}',
        referenceSolution: `function sumUntilStop(nums: number[]): number {\n  let total: number = 0;\n  for (const n of nums) {\n    if (n < 0) continue;\n    if (n === 0) break;\n    total += n;\n  }\n  return total;\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction(code, 'typescript', ['sumUntilStop'], [
            { label: 'با منفی و علامت توقف', input: [4, -2, 6, 0, 10], expected: 10 },
            { label: 'شروع با توقف', input: [0, 5, 5], expected: 0 },
          ]),
      },
    },
  },
  'z2o-7c-scope': {
    id: 'z2o-7c-scope',
    order: 0,
    shortTitle: 'محدوده متغیرها',
    title: 'محدوده متغیرها (Scope) و ترکیب محاسبات در تابع',
    subtitle: 'چطور متغیرهای محلی تابع کار می‌کنند و با نظم بدون تداخل با هم کار کنند؟',
    analogy:
      'متغیر داخل هر تابع مثل وسایل داخل آشپزخانه خصوصی همان سرآشپز است؛ آشپزهای دیگر نمی‌توانند مستقیم دست به آن بزنند و فقط نتیجه نهایی (بشقاب آماده‌شده با return) را تحویل می‌گیرند!',
    explanation:
      'متغیری که داخل تابع تعریف می‌شود (مثل sub = price * qty) فقط در همان تابع زنده است (Local Scope). با شکستن فرمول به متغیرهای میانی تمیز داخل تابع، هم خوانایی بالا می‌رود و هم احتمال تداخل نام‌ها صفر می‌شود.',
    quiz: {
      question: 'اگر قیمت 50، تعداد 3 و درصد تخفیف 20 باشد مبلغ نهایی (sub * (1 - discount / 100)) کدام است؟',
      options: ['120', '150', '130'],
      correctIndex: 0,
      explanation: 'مبلغ خام sub = 50 * 3 = 150 است و پس از ۲۰٪ تخفیف برابر 120 می‌شود.',
    },
    xp: 30,
    byLanguage: {
      python: {
        codeSnippet: `def bill_with_fee(price, qty, fee=5):\n    sub = price * qty\n    return sub + fee\n\nprint(bill_with_fee(20, 3))`,
        snippetOutput: '65',
        lineBreakdown: [
          { token: 'sub = price * qty', meaning: 'متغیر محلی فقط برای محاسبه قیمت قبل از تخفیف.' },
          { token: 'discount=0', meaning: 'مقدار پیش‌فرض صفر درصد در صورت نبود تخفیف.' },
        ],
        pitfall: 'اگر داخل تابع نام متغیر محلی را بیرون تابع چاپ کنی، خطای تعریف‌نشده می‌دهد.',
        taskTitle: 'ساخت تابع final_bill(price, qty, discount=0)',
        taskDesc: 'تابعی بنویس که یک متغیر محلی sub = price * qty بسازد و سپس مبلغ نهایی بعد از کسر discount درصد تخفیف را برگرداند.',
        steps: [
          'در خط اول متغیر محلی sub = price * qty بساز.',
          'مقدار sub * (1 - discount / 100) را return کن.',
        ],
        starterCode: `def final_bill(price, qty, discount=0):\n    # compute local sub, apply discount percent\n    `,
        placeholder: 'sub = price * qty\nreturn sub * (1 - discount / 100)',
        exampleHint: '(50, 3, 20) -> 120 | (50, 2) -> 100',
        hint: 'def final_bill(price, qty, discount=0):\n    sub = price * qty\n    return sub * (1 - discount / 100)',
        referenceSolution: `def final_bill(price, qty, discount=0):\n    sub = price * qty\n    return sub * (1 - discount / 100)`,
        evaluate: (code) =>
          evaluateBeginnerFunction<[number, number] | [number, number, number], number>(
            code,
            'python',
            ['final_bill'],
            [
              { label: 'با تخفیف ۲۰٪', input: [50, 3, 20], expected: 120, multiArg: true },
              { label: 'تخفیف پیش‌فرض ۰٪', input: [50, 2], expected: 100, multiArg: true },
            ],
          ),
      },
      javascript: {
        codeSnippet: `function billWithFee(price, qty, fee = 5) {\n  const sub = price * qty;\n  return sub + fee;\n}\nconsole.log(billWithFee(20, 3));`,
        snippetOutput: '65',
        lineBreakdown: [
          { token: 'const sub = price * qty;', meaning: 'متغیر محلی داخل بلوک تابع.' },
          { token: 'discount = 0', meaning: 'تخفیف پیش‌فرض صفر درصد.' },
        ],
        pitfall: 'هر بار که تابع صدا زده می‌شود یک sub تازه و مستقل ساخته می‌شود.',
        taskTitle: 'ساخت تابع finalBill(price, qty, discount = 0)',
        taskDesc: 'مبلغ خام را در متغیر محلی sub حساب کن و پس از اعمال درصد تخفیف نتیجه را برگردان.',
        steps: [
          'const sub = price * qty; بساز و sub * (1 - discount / 100) را برگردان.',
        ],
        starterCode: `function finalBill(price, qty, discount = 0) {\n  // compute local sub, apply discount percent\n  \n}`,
        placeholder: 'const sub = price * qty;\nreturn sub * (1 - discount / 100);',
        exampleHint: '(50, 3, 20) -> 120 | (50, 2) -> 100',
        hint: 'function finalBill(price, qty, discount = 0) {\n  const sub = price * qty;\n  return sub * (1 - discount / 100);\n}',
        referenceSolution: `function finalBill(price, qty, discount = 0) {\n  const sub = price * qty;\n  return sub * (1 - discount / 100);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction<[number, number] | [number, number, number], number>(
            code,
            'javascript',
            ['finalBill'],
            [
              { label: 'با تخفیف ۲۰٪', input: [50, 3, 20], expected: 120, multiArg: true },
              { label: 'تخفیف پیش‌فرض ۰٪', input: [50, 2], expected: 100, multiArg: true },
            ],
          ),
      },
      typescript: {
        codeSnippet: `function billWithFee(price: number, qty: number, fee: number = 5): number {\n  const sub = price * qty;\n  return sub + fee;\n}`,
        snippetOutput: '65',
        lineBreakdown: [
          { token: 'discount: number = 0', meaning: 'پارامتر عددی اختیاری با پیش‌فرض صفر.' },
        ],
        pitfall: 'تایپ‌اسکریپت نوع sub را خودکار number تشخیص می‌دهد (Type Inference).',
        taskTitle: 'ساخت تابع finalBill(price, qty, discount = 0)',
        taskDesc: 'تابع finalBill را با متغیر محلی تمیز تکمیل کن.',
        steps: [
          'sub = price * qty را محاسبه و درصد تخفیف را کسر کن.',
        ],
        starterCode: `function finalBill(price: number, qty: number, discount: number = 0): number {\n  // compute local sub, apply discount percent\n  \n}`,
        placeholder: 'const sub = price * qty;\nreturn sub * (1 - discount / 100);',
        exampleHint: '(50, 3, 20) -> 120 | (50, 2) -> 100',
        hint: 'function finalBill(price: number, qty: number, discount: number = 0): number {\n  const sub = price * qty;\n  return sub * (1 - discount / 100);\n}',
        referenceSolution: `function finalBill(price: number, qty: number, discount: number = 0): number {\n  const sub = price * qty;\n  return sub * (1 - discount / 100);\n}`,
        evaluate: (code) =>
          evaluateBeginnerFunction<[number, number] | [number, number, number], number>(
            code,
            'typescript',
            ['finalBill'],
            [
              { label: 'با تخفیف ۲۰٪', input: [50, 3, 20], expected: 120, multiArg: true },
              { label: 'تخفیف پیش‌فرض ۰٪', input: [50, 2], expected: 100, multiArg: true },
            ],
          ),
      },
    },
  },
};

export const EXTRA_BEGINNER_ORDER_SLOTS = {
  afterOutput: ['z2o-2-types'],
  afterTypes: ['z2o-2b-strings', 'z2o-2d-string-methods', 'z2o-2c-casting'],
  afterOperators: ['z2o-3c-modulo', 'z2o-3b-compare'],
  afterConditions: ['z2o-4b-logic'],
  afterArrays: ['z2o-5b-array-ops'],
  afterLoops: ['z2o-6b-accumulator', 'z2o-6c-while', 'z2o-6d-loop-control'],
  afterFunctions: ['z2o-7b-defaults', 'z2o-7c-scope'],
} as const;

