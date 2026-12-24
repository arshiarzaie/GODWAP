export interface AnalogousPattern {
  title: string;
  codePy: string;
  codeJs: string;
  explanation: string;
}

export interface ConceptLessonInfo {
  title: string;
  definition: string;
  codeExamplePy: string;
  codeExampleJs: string;
  tip: string;
}

export interface ChallengeExtra {
  pseudoHint: string;
  edgeCases: string[];
  complexity: string;
  skeletonPy: string;
  skeletonJs: string;
  skeletonTs: string;
  referenceSolution: string;
  referenceSolutionPy: string;
  analogousPattern: AnalogousPattern;
  conceptLesson: ConceptLessonInfo;
}

export const CHALLENGE_EXTRAS: Record<string, ChallengeExtra> = {
  'ch-sum-positives': {
    pseudoHint: '1) total = 0\n2) برای هر عدد n در nums:\n   اگر n > 0 بود -> total += n\n3) برگردان total',
    edgeCases: [
      'اگر لیست خالی [] باشد باید دقیقاً 0 برگردد.',
      'عدد 0 مثبت محسوب نمی‌شود؛ فقط n > 0 را جمع بزن (یا فرقی با >= ندارد ولی منفی‌ها را هرگز اضافه نکن).',
    ],
    complexity: 'زمان: O(n) | حافظه: O(1)',
    skeletonPy: `def sum_positives(nums):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function sumPositives(nums) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function sumPositives(nums: number[]): number {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function sumPositives(nums) {
  return nums.reduce((acc, n) => (n > 0 ? acc + n : acc), 0);
}`,
    referenceSolutionPy: `def sum_positives(nums):
    total = 0
    for n in nums:
        if n > 0:
            total += n
    return total`,
    analogousPattern: {
      title: 'الگوی مشابه: شمارش تعداد اعداد منفی لیست',
      codePy: `def count_negatives(values):\n    count = 0\n    for v in values:\n        if v < 0:\n            count += 1\n    return count`,
      codeJs: `function countNegatives(values) {\n  let count = 0;\n  for (const v of values) {\n    if (v < 0) count += 1;\n  }\n  return count;\n}`,
      explanation: 'الگوی انباشتگر (Accumulator): یک متغیر بیرون حلقه می‌سازیم و داخل حلقه فقط مقادیر واجد شرط را اعمال می‌کنیم.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: انباشتگر و پیمایش شرطی',
      definition: 'برای تجمیع انتخابی، همیشه متغیر نتیجه را بیرون حلقه مقداردهی اولیه کن و داخل حلقه با شرط فیلتر کن.',
      codeExamplePy: `total = 0\nfor x in items:\n    if condition:\n        total += x`,
      codeExampleJs: `let total = 0;\nfor (const x of items) {\n  if (condition) total += x;\n}`,
      tip: 'مراقب باش دستور return را بعد از اتمام کامل حلقه بنویسی، نه داخل آن!',
    },
  },
  'ch-second-largest': {
    pseudoHint: '1) اعضای تکراری را با Set حذف کن\n2) به صورت عددی از بزرگ به کوچک مرتب کن\n3) اگر طول کمتر از 2 بود None/null برگردان\n4) وگرنه خانه دوم (ایندکس 1) را برگردان',
    edgeCases: [
      'اگر بزرگ‌ترین عدد تکرار شده باشد مثل [20, 20, 10]، دومین عدد یکتا 10 است نه 20!',
      'اعداد منفی مثل [-1, -5, -2]: در JS تابع مقایسه (a, b) => b - a ضروری است.',
    ],
    complexity: 'زمان: O(n log n) | حافظه: O(n)',
    skeletonPy: `def second_largest(nums):\n    # بدون تکراری، مرتب نزولی، خانه [1]\n    pass`,
    skeletonJs: `function secondLargest(nums) {\n  // remove duplicates, sort descending, return index 1 or null\n}`,
    skeletonTs: `function secondLargest(nums: number[]): number | null {\n  // remove duplicates, sort descending, return index 1 or null\n}`,
    referenceSolution: `function secondLargest(nums) {
  const unique = [...new Set(nums)].sort((a, b) => b - a);
  return unique.length < 2 ? null : unique[1];
}`,
    referenceSolutionPy: `def second_largest(nums):
    unique = sorted(set(nums), reverse=True)
    if len(unique) < 2:
        return None
    return unique[1]`,
    analogousPattern: {
      title: 'الگوی مشابه: یافتن کوچک‌ترین مقدار یکتا',
      codePy: `def smallest_unique(items):\n    ordered = sorted(set(items))\n    if len(ordered) == 0:\n        return None\n    return ordered[0]`,
      codeJs: `function smallestUnique(items) {\n  const ordered = [...new Set(items)].sort((a, b) => a - b);\n  return ordered.length === 0 ? null : ordered[0];\n}`,
      explanation: 'با تبدیل به Set تکراری‌ها حذف و با مرتب‌سازی عددی می‌توانیم هر رتبه دلخواه را استخراج کنیم.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: Set + مرتب‌سازی عددی امن',
      definition: 'در جاوااسکریپت sort() بدون تابع مقایسه اعداد را مثل رشته مرتب می‌کند و در پایتون sorted(set(...), reverse=True) خروجی مرتب نزولی می‌دهد.',
      codeExamplePy: `ordered = sorted(set(data), reverse=True)`,
      codeExampleJs: `const ordered = [...new Set(data)].sort((a, b) => b - a);`,
      tip: 'اگر طول آرایه یکتا کمتر از 2 شد، فوراً با Guard Clause مقدار null/None برگردان.',
    },
  },
  'ch-reverse-words': {
    pseudoHint: '1) فاصله‌های ابتدای و انتهای متن را پاک کن\n2) اگر متن خالی شد "" برگردان\n3) کلمات را بر اساس فاصله‌های سفید بشکن\n4) لیست کلمات را برعکس کن و با یک فاصله به هم بچسبان',
    edgeCases: [
      'اگر فاصله اضافه بین کلمات یا دو سر جمله باشد ("  hello   world  ") باید فقط یک فاصله بینشان بماند.',
      'رشته کاملاً خالی "" یا فقط فاصله "   " باید "" برگرداند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def reverse_words(sentence):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function reverseWords(sentence) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function reverseWords(sentence: string): string {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function reverseWords(sentence) {
  const trimmed = sentence.trim();
  if (!trimmed) return '';
  return trimmed.split(/\\s+/).reverse().join(' ');
}`,
    referenceSolutionPy: `def reverse_words(sentence):
    trimmed = sentence.strip()
    if not trimmed:
        return ""
    words = trimmed.split()
    rev = words[::-1]
    return " ".join(rev)`,
    analogousPattern: {
      title: 'الگوی مشابه: نرمال‌سازی فاصله‌ها و چسباندن با ویرگول',
      codePy: `def join_tags(raw_tags):\n    clean = raw_tags.strip()\n    if not clean:\n        return ""\n    parts = clean.split()\n    return ", ".join(parts)`,
      codeJs: `function joinTags(rawTags) {\n  const clean = rawTags.trim();\n  if (!clean) return "";\n  return clean.split(/\\s+/).join(", ");\n}`,
      explanation: 'تجزیه رشته با split روی فاصله‌های سفید (\\s+) و چسباندن مجدد با join یکی از پایه‌ای‌ترین الگوهای متنی است.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: خط لوله split → transform → join',
      definition: 'برای دستکاری کلمات یک جمله، اول فاصله‌های اطراف را پاک و با split کلمات را جدا کن، سپس آرایه کلمات را برعکس و join کن.',
      codeExamplePy: `words = text.strip().split()`,
      codeExampleJs: `const words = text.trim().split(/\\s+/);`,
      tip: 'حواست به حالت رشته فقط فاصله باشد که خروجی آرایه [""] نشود.',
    },
  },
  'ch-codevibe-seq': {
    pseudoHint: '1) آرایه خروجی خالی بساز\n2) برای i از 1 تا n (شامل خود n):\n   - اول بخش‌پذیری همزمان بر 3 و 5 (یا 15) را چک کن\n   - بعد بخش‌پذیری بر 3\n   - بعد بخش‌پذیری بر 5\n   - در غیر این صورت خود i\n3) آرایه خروجی را برگردان',
    edgeCases: [
      'اگر شرط % 3 را قبل از % 15 بگذاری، برای عدد 15 به اشتباه "Code" برمی‌گردانی!',
      'برای n = 0 یا منفی، حلقه نباید اجرا شود و [] برگردد.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def code_vibe_seq(n):\n    # حلقه از 1 تا n\n    pass`,
    skeletonJs: `function codeVibeSeq(n) {\n  // loop 1..n\n}`,
    skeletonTs: `function codeVibeSeq(n: number): Array<number | string> {\n  // loop 1..n\n}`,
    referenceSolution: `function codeVibeSeq(n) {
  const out = [];
  for (let i = 1; i <= n; i += 1) {
    if (i % 15 === 0) out.push('CodeVibe');
    else if (i % 3 === 0) out.push('Code');
    else if (i % 5 === 0) out.push('Vibe');
    else out.push(i);
  }
  return out;
}`,
    referenceSolutionPy: `def code_vibe_seq(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("CodeVibe")
        elif i % 3 == 0:
            out.append("Code")
        elif i % 5 == 0:
            out.append("Vibe")
        else:
            out.append(i)
    return out`,
    analogousPattern: {
      title: 'الگوی مشابه: اولویت شرط خاص بر شرط عام',
      codePy: `def classify_temp(t):\n    if t >= 100:\n        return "Boil"\n    elif t >= 30:\n        return "Hot"\n    return "Normal"`,
      codeJs: `function classifyTemp(t) {\n  if (t >= 100) return "Boil";\n  if (t >= 30) return "Hot";\n  return "Normal";\n}`,
      explanation: 'در زنجیره if / elif همیشه شرط محدودتر و خاص‌تر (مثل % 15) باید اول بررسی شود.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: بخش‌پذیری با % و ترتیب شروط',
      definition: 'عبارت a % b == 0 یعنی a بدون باقی‌مانده بر b بخش‌پذیر است. در پایتون range(1, n + 1) خود n را هم شامل می‌شود.',
      codeExamplePy: `for i in range(1, n + 1): ...`,
      codeExampleJs: `for (let i = 1; i <= n; i += 1) { ... }`,
      tip: 'مطمئن شو حلقه از 1 شروع می‌شود و تا <= n ادامه دارد.',
    },
  },
  'ch-missing-number': {
    pseudoHint: '1) n = طول آرایه nums\n2) مجموع کامل بازه 0 تا n را با فرمول n * (n + 1) / 2 حساب کن\n3) مجموع عناصر واقعی آرایه را حساب کن\n4) اختلاف دو مجموع را برگردان',
    edgeCases: [
      'اگر آرایه [0, 1] باشد طول n=2 است و عدد گم‌شده 2 است!',
      'مجموع را در پایتون با تقسیم صحیح // 2 حساب کن تا عدد صحیح بماند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(1)',
    skeletonPy: `def find_missing(nums):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function findMissing(nums) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function findMissing(nums: number[]): number {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function findMissing(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  const actual = nums.reduce((a, b) => a + b, 0);
  return expected - actual;
}`,
    referenceSolutionPy: `def find_missing(nums):
    n = len(nums)
    expected = (n * (n + 1)) // 2
    return expected - sum(nums)`,
    analogousPattern: {
      title: 'الگوی مشابه: بررسی تعادل مجموع یک سری عددی',
      codePy: `def average_expected(n):\n    total = (n * (n + 1)) // 2\n    return total / n`,
      codeJs: `function averageExpected(n) {\n  const total = (n * (n + 1)) / 2;\n  return total / n;\n}`,
      explanation: 'به‌جای مرتب‌سازی یا جستجوی تک‌تک اعداد، فرمول جمع گاوس مسئله را در زمان O(n) و حافظه O(1) حل می‌کند.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: فرمول جمع گاوس',
      definition: 'مجموع همه اعداد صحیح از 0 تا n همیشه برابر n * (n + 1) / 2 است. اگر یک عدد غایب باشد، دقیقاً به‌اندازه همان عدد از مجموع کل کم شده است.',
      codeExamplePy: `expected = (n * (n + 1)) // 2`,
      codeExampleJs: `const expected = (n * (n + 1)) / 2;`,
      tip: 'برای لیست [] (طول 0)، خروجی فرمول 0 - 0 = 0 است.',
    },
  },
  'ch-anagram': {
    pseudoHint: '1) تابع کمکی نرمال‌سازی بساز: کوچک‌سازی حروف + حذف تمام فاصله‌ها\n2) کاراکترهای هر رشته نرمال‌شده را مرتب کن\n3) بررسی کن آیا دو رشته مرتب‌شده دقیقاً برابرند یا نه',
    edgeCases: [
      'باید تمام فاصله‌ها حذف شوند نه فقط دو سر رشته (مثل "dormitory" و "dirty room").',
      'حروف بزرگ و کوچک نباید تفاوت ایجاد کنند ("Listen" و "Silent").',
    ],
    complexity: 'زمان: O(n log n) | حافظه: O(n)',
    skeletonPy: `def is_anagram(a, b):\n    # حذف فاصله، حروف کوچک و مقایسه\n    pass`,
    skeletonJs: `function isAnagram(a, b) {\n  // lowercase, remove spaces, compare\n}`,
    skeletonTs: `function isAnagram(a: string, b: string): boolean {\n  // lowercase, remove spaces, compare\n}`,
    referenceSolution: `function isAnagram(a, b) {
  const norm = (s) => s.toLowerCase().replace(/\\s+/g, '').split('').sort().join('');
  return norm(a) === norm(b);
}`,
    referenceSolutionPy: `def is_anagram(a, b):
    clean_a = sorted(a.lower().replace(" ", ""))
    clean_b = sorted(b.lower().replace(" ", ""))
    return "".join(clean_a) == "".join(clean_b)`,
    analogousPattern: {
      title: 'الگوی مشابه: نرمال‌سازی دو رشته پیش از مقایسه',
      codePy: `def same_letters_ignore_case(s1, s2):\n    k1 = s1.strip().lower()\n    k2 = s2.strip().lower()\n    return k1 == k2`,
      codeJs: `function sameLettersIgnoreCase(s1, s2) {\n  return s1.trim().toLowerCase() === s2.trim().toLowerCase();\n}`,
      explanation: 'تبدیل داده‌های خام به فرم استاندارد (Canonical Form) مقایسه دو ورودی نامرتب را ساده می‌کند.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: فرم استاندارد (Canonicalization)',
      definition: 'دو کلمه هم‌حروف پس از حذف فاصله، کوچک‌سازی و مرتب‌سازی کاراکترهایشان دقیقاً یک رشته یکسان می‌سازند.',
      codeExamplePy: `sorted(s.lower().replace(" ", ""))`,
      codeExampleJs: `s.toLowerCase().replace(/\\s+/g, '').split('').sort().join('')`,
      tip: 'می‌توانی با شمردن تکرار هر حرف در یک دیکشنری هم این مسئله را با زمان O(n) حل کنی!',
    },
  },
  'ch-compress-text': {
    pseudoHint: '1) اگر text خالی بود "" برگردان\n2) متغیر خروجی و شمارنده count = 1 بساز\n3) از ایندکس 1 تا انتها جلو برو:\n   - اگر کاراکتر فعلی == قبلی بود count += 1\n   - وگرنه حرف قبلی + count را به خروجی بچسبان و count = 1\n4) آخرین دسته را فراموش نکن به خروجی اضافه کنی',
    edgeCases: [
      'رشته خالی "" باید "" برگرداند (نه خطای دسترسی به اندیس -1 یا undefined).',
      'تکرارهای غیرمجاور مثل "aabaa" نباید با هم جمع شوند و باید "a2b1a2" بدهد.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def compress_text(text):\n    # Run-Length Encoding\n    pass`,
    skeletonJs: `function compressText(text) {\n  // Run-Length Encoding\n}`,
    skeletonTs: `function compressText(text: string): string {\n  // Run-Length Encoding\n}`,
    referenceSolution: `function compressText(text) {
  if (!text) return '';
  let out = '';
  let count = 1;
  for (let i = 1; i <= text.length; i += 1) {
    if (text[i] === text[i - 1]) {
      count += 1;
    } else {
      out += text[i - 1] + count;
      count = 1;
    }
  }
  return out;
}`,
    referenceSolutionPy: `def compress_text(text):
    if not text:
        return ""
    out = ""
    count = 1
    for i in range(1, len(text)):
        if text[i] == text[i - 1]:
            count += 1
        else:
            out += text[i - 1] + str(count)
            count = 1
    out += text[-1] + str(count)
    return out`,
    analogousPattern: {
      title: 'الگوی مشابه: پیدا کردن طولانی‌ترین توالی یکسان',
      codePy: `def max_streak(s):\n    if not s:\n        return 0\n    best = 1\n    cur = 1\n    for i in range(1, len(s)):\n        cur = cur + 1 if s[i] == s[i - 1] else 1\n        if cur > best:\n            best = cur\n    return best`,
      codeJs: `function maxStreak(s) {\n  if (!s) return 0;\n  let best = 1, cur = 1;\n  for (let i = 1; i < s.length; i++) {\n    cur = s[i] === s[i - 1] ? cur + 1 : 1;\n    best = Math.max(best, cur);\n  }\n  return best;\n}`,
      explanation: 'در هر دو مسئله، با مقایسه هر کاراکتر با عنصر قبلی (i و i-1) مرز تغییر کاراکترها را تشخیص می‌دهیم.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: مقایسه عناصر مجاور و ثبت دسته پایانی',
      definition: 'وقتی در یک حلقه تغییر گروه را تشخیص می‌دهی، معمولاً آخرین گروه داخل حلقه ثبت نمی‌شود و باید پس از پایان حلقه (یا با اندیس پایان) آن را هم اضافه کنی.',
      codeExamplePy: `for i in range(1, len(text)): ...`,
      codeExampleJs: `for (let i = 1; i < text.length; i++) { ... }`,
      tip: 'اگر text تک‌کاراکتری مثل "x" باشد، حلقه اجرا نمی‌شود و خروجی باید "x1" باشد.',
    },
  },
  'ch-two-sum': {
    pseudoHint: '1) یک Map یا دیکشنری خالی seen بساز (عدد -> ایندکس)\n2) برای هر ایندکس i و عدد num:\n   - need = target - num را حساب کن\n   - اگر need در seen بود -> فوراً [seen[need], i] را برگردان\n   - در غیر این صورت seen[num] = i را ذخیره کن',
    edgeCases: [
      'اعداد تکراری مثل [3, 3] و target=6: نباید یک عنصر را دوبار با خودش جمع بزنی؛ با ذخیره کردن *بعد* از جستجو این مشکل حل می‌شود!',
      'اندیس‌ها باید به ترتیب صعودی باشند ([ایندکس_قدیمی, ایندکس_جدید]).',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def two_sum(nums, target):\n    # استفاده از دیکشنری برای یافتن جفت در یک عبور\n    pass`,
    skeletonJs: `function twoSum(nums, target) {\n  // return [i, j] where nums[i] + nums[j] === target\n}`,
    skeletonTs: `function twoSum(nums: number[], target: number): number[] {\n  // return [i, j] where nums[i] + nums[j] === target\n}`,
    referenceSolution: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i += 1) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`,
    referenceSolutionPy: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []`,
    analogousPattern: {
      title: 'الگوی مشابه: بررسی وجود دو عدد متضاد (x و -x)',
      codePy: `def has_opposite_pair(nums):\n    seen = set()\n    for n in nums:\n        if -n in seen:\n            return True\n        seen.add(n)\n    return False`,
      codeJs: `function hasOppositePair(nums) {\n  const seen = new Set();\n  for (const n of nums) {\n    if (seen.has(-n)) return true;\n    seen.add(n);\n  }\n  return false;\n}`,
      explanation: 'به‌جای دو حلقه تودرتو (O(n²))، مکمل هر عنصر را در Hash Map/Set در زمان O(1) جستجو می‌کنیم.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: تبدیل جستجوی O(n²) به O(n) با Hash Map',
      definition: 'برای هر عدد x، دقیقاً می‌دانیم دنبال چه عددی می‌گردیم (target - x). با نگه‌داشتن ایندکس اعداد قبلی در Map یا dict، فقط یک بار روی لیست حرکت می‌کنیم.',
      codeExamplePy: `for i, num in enumerate(nums): ...`,
      codeExampleJs: `const seen = new Map(); // seen.has(need)`,
      tip: 'اول بررسی کن need در seen هست یا نه، و بعد عدد فعلی را در seen ثبت کن!',
    },
  },
  'ch-valid-brackets': {
    pseudoHint: '1) نگاشت هر پرانتز بسته به پرانتز باز متناظرش بساز\n2) پشته stack = [] بساز\n3) برای هر کاراکتر ch در s:\n   - اگر باز بود به stack اضافه کن\n   - اگر بسته بود: اگر stack خالی است یا بالای stack جفت ch نیست False برگردان\n4) در پایان بررسی کن آیا stack کاملاً خالی شده است یا نه',
    edgeCases: [
      'اگر رشته با پرانتز بسته شروع شود (مثل ")") یا فقط باز باشد ("(((") باید False برگردد.',
      'توالی‌های متقاطع مثل "([)]" نامعتبرند با اینکه تعداد پرانتزهای باز و بسته مساوی است!',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def is_valid_brackets(s):\n    # با استفاده از Stack بررسی کن\n    pass`,
    skeletonJs: `function isValidBrackets(s) {\n  // check balanced brackets using a stack\n}`,
    skeletonTs: `function isValidBrackets(s: string): boolean {\n  // check balanced brackets using a stack\n}`,
    referenceSolution: `function isValidBrackets(s) {
  const pairs = { ')': '(', '}': '{', ']': '[' };
  const stack = [];
  for (const ch of s) {
    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else if (stack.pop() !== pairs[ch]) {
      return false;
    }
  }
  return stack.length === 0;
}`,
    referenceSolutionPy: `def is_valid_brackets(s):
    pairs = {")": "(", "}": "{", "]": "["}
    stack = []
    for ch in s:
        if ch in "({[":
            stack.append(ch)
        else:
            if len(stack) == 0 or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0`,
    analogousPattern: {
      title: 'الگوی مشابه: دکمه Undo با پشته (Stack)',
      codePy: `def apply_ops(ops):\n    stack = []\n    for op in ops:\n        if op == "UNDO":\n            if len(stack) > 0:\n                stack.pop()\n        else:\n            stack.append(op)\n    return stack`,
      codeJs: `function applyOps(ops) {\n  const stack = [];\n  for (const op of ops) {\n    if (op === "UNDO") stack.pop();\n    else stack.push(op);\n  }\n  return stack;\n}`,
      explanation: 'پشته (LIFO) همیشه آخرین مورد بازشده را در بالای خودش نگه می‌دارد و با pop برمی‌دارد.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: ساختار پشته (LIFO)',
      definition: 'آخرین پرانتز بازی که باز می‌شود، اولین پرانتزی است که باید بسته شود! این دقیقاً رفتار پشته با push/append و pop است.',
      codeExamplePy: `if len(stack) == 0 or stack.pop() != expected: return False`,
      codeExampleJs: `if (stack.pop() !== pairs[ch]) return false;`,
      tip: 'فراموش نکن در انتهای تابع چک کنی stack خالی باشد.',
    },
  },
  'ch-binary-search': {
    pseudoHint: '1) left = 0 و right = len(nums) - 1\n2) تا وقتی left <= right:\n   - mid = بخش صحیح (left + right) / 2\n   - اگر nums[mid] == target -> برگردان mid\n   - اگر nums[mid] < target -> left = mid + 1\n   - وگرنه -> right = mid - 1\n3) اگر حلقه تمام شد برگردان -1',
    edgeCases: [
      'آرایه خالی [] -> حلقه با 0 <= -1 اصلاً اجرا نمی‌شود و سریع -1 برمی‌گردد.',
      'شرط حلقه باید left <= right باشد نه left < right (تا حالت آرایه تک‌عضوی هم بررسی شود).',
    ],
    complexity: 'زمان: O(log n) | حافظه: O(1)',
    skeletonPy: `def binary_search(nums, target):\n    # با left و right در آرایه مرتب جستجو کن\n    pass`,
    skeletonJs: `function binarySearch(nums, target) {\n  // binary search returning index or -1\n}`,
    skeletonTs: `function binarySearch(nums: number[], target: number): number {\n  // binary search returning index or -1\n}`,
    referenceSolution: `function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
    referenceSolutionPy: `def binary_search(nums, target):
    left = 0
    right = len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    analogousPattern: {
      title: 'الگوی مشابه: یافتن نقطه میانی در بازه مرتب',
      codePy: `def find_first_at_least(nums, target):\n    left = 0\n    right = len(nums) - 1\n    ans = -1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] >= target:\n            ans = mid\n            right = mid - 1\n        else:\n            left = mid + 1\n    return ans`,
      codeJs: `function findFirstAtLeast(nums, target) {\n  let left = 0, right = nums.length - 1, ans = -1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (nums[mid] >= target) { ans = mid; right = mid - 1; }\n    else left = mid + 1;\n  }\n  return ans;\n}`,
      explanation: 'با جابه‌جایی left = mid + 1 یا right = mid - 1 در هر گام نیمی از فضای جستجو حذف می‌شود.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: تقسیم بازه جستجو (Divide & Conquer)',
      definition: 'در آرایه مرتب هر مقایسه نیمی از عناصر را حذف می‌کند؛ حتی در آرایه ۱ میلیونی تنها ۲۰ گام لازم است!',
      codeExamplePy: `mid = (left + right) // 2`,
      codeExampleJs: `const mid = Math.floor((left + right) / 2);`,
      tip: 'حتماً mid را یک واحد تغییر بده (mid + 1 یا mid - 1) تا حلقه گیر نکند.',
    },
  },
  'pj-password-strength': {
    pseudoHint: '1) بررسی طول: >= 8\n2) بررسی وجود حداقل یک رقم 0 تا 9\n3) بررسی وجود حداقل یک حرف بزرگ A تا Z\n4) فقط اگر هر سه برقرار بودند True برگردان',
    edgeCases: [
      'رمز کوتاه مثل "Ab12" با وجود داشتن حرف بزرگ و عدد باید رد شود.',
      'رمز فقط حروف و عدد اما بدون حرف بزرگ باید رد شود.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(1)',
    skeletonPy: `def is_strong_password(pwd):\n    # طول >= 8، حداقل یک رقم، حداقل یک حرف بزرگ\n    pass`,
    skeletonJs: `function isStrongPassword(pwd) {\n  // length >= 8, digit, uppercase\n}`,
    skeletonTs: `function isStrongPassword(pwd: string): boolean {\n  // length >= 8, digit, uppercase\n}`,
    referenceSolution: `function isStrongPassword(pwd) {
  return pwd.length >= 8 && /\\d/.test(pwd) && /[A-Z]/.test(pwd);
}`,
    referenceSolutionPy: `def is_strong_password(pwd):
    has_digit = any(ch.isdigit() for ch in pwd)
    has_upper = any(ch.isupper() for ch in pwd)
    return len(pwd) >= 8 and has_digit and has_upper`,
    analogousPattern: {
      title: 'الگوی مشابه: بررسی شناسه کاربری معتبر',
      codePy: `def valid_username(name):\n    has_letter = any(ch.islower() or ch.isupper() for ch in name)\n    return len(name) >= 3 and has_letter`,
      codeJs: `function validUsername(name) {\n  return name.length >= 3 && /[a-zA-Z]/.test(name);\n}`,
      explanation: 'شکستن شرط‌های چندگانه به متغیرهای خوانا باعث می‌شود دیباگ کردن اعتبارسنجی سریع و واضح باشد.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: ترکیب قوانین اعتبارسنجی',
      definition: 'در پایتون any(ch.isdigit() for ch in pwd) و در JS عبارت باقاعده /[0-9]/.test(pwd) وجود کاراکتر هدف را بررسی می‌کند.',
      codeExamplePy: `any(ch.isdigit() for ch in pwd)`,
      codeExampleJs: `/\\d/.test(pwd) && /[A-Z]/.test(pwd)`,
      tip: 'طول رمز باید حداقل 8 باشد (>= 8 نه > 8).',
    },
  },
  'pj-cart-calculator': {
    pseudoHint: '1) subtotal = 0\n2) برای هر آیتم: subtotal += item.price * item.qty\n3) تخفیف را اعمال کن: subtotal * (1 - discount / 100)',
    edgeCases: [
      'اگر سبد خرید [] خالی باشد خروجی 0 برگردد.',
      'تخفیف 0 درصد باید دقیقاً همان جمع کل را برگرداند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(1)',
    skeletonPy: `def calc_cart_total(items, discount_percent):\n    # محاسبه مجموع و اعمال درصد تخفیف\n    pass`,
    skeletonJs: `function calcCartTotal(items, discountPercent) {\n  // sum price * qty then apply discountPercent\n}`,
    skeletonTs: `function calcCartTotal(items: Array<{ price: number; qty: number }>, discountPercent: number): number {\n  // sum price * qty then apply discountPercent\n}`,
    referenceSolution: `function calcCartTotal(items, discountPercent) {
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  return subtotal * (1 - discountPercent / 100);
}`,
    referenceSolutionPy: `def calc_cart_total(items, discount_percent):
    subtotal = sum(it["price"] * it["qty"] for it in items)
    return subtotal * (1 - discount_percent / 100)`,
    analogousPattern: {
      title: 'الگوی مشابه: محاسبه وزن کل محموله با کسر بسته‌بندی',
      codePy: `def net_weight(boxes, tare_percent):\n    gross = sum(b["kg"] * b["count"] for b in boxes)\n    return gross * (1 - tare_percent / 100)`,
      codeJs: `function netWeight(boxes, tarePercent) {\n  const gross = boxes.reduce((s, b) => s + b.kg * b.count, 0);\n  return gross * (1 - tarePercent / 100);\n}`,
      explanation: 'در مدل‌های فاکتور، اول جمع ردیف‌ها (price × qty) را می‌گیریم و در گام آخر ضریب درصد را اعمال می‌کنیم.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: کار با آرایه اشیاء و تخفیف درصدی',
      definition: 'ضریب قیمت پس از d درصد تخفیف همیشه برابر (1 - d / 100) است.',
      codeExamplePy: `subtotal = sum(it["price"] * it["qty"] for it in items)`,
      codeExampleJs: `const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);`,
      tip: 'اگر آرایه خالی بود reduce با مقدار اولیه 0 بدون خطا صفر می‌دهد.',
    },
  },
  'pj-slug-generator': {
    pseudoHint: '1) کل رشته را به حروف کوچک تبدیل کن\n2) تمام کاراکترهای غیر [a-z0-9] را با فاصله جایگزین کن\n3) فاصله‌های اضافی را جمع کن و کلمات را با "-" به هم بچسبان',
    edgeCases: [
      'علائم نگارشی متوالی مثل ", " یا "!" نباید "--" خط تیره دوتایی بسازند.',
      'ابتدا و انتهای slug هرگز نباید "-" باشد.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def create_slug(title):\n    # ساخت نامک URL استاندارد\n    pass`,
    skeletonJs: `function createSlug(title) {\n  // return clean kebab-case URL slug\n}`,
    skeletonTs: `function createSlug(title: string): string {\n  // return clean kebab-case URL slug\n}`,
    referenceSolution: `function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}`,
    referenceSolutionPy: `def create_slug(title):
    cleaned = ""
    for ch in title.lower():
        if ch.isalnum():
            cleaned += ch
        else:
            cleaned += " "
    parts = cleaned.split()
    return "-".join(parts)`,
    analogousPattern: {
      title: 'الگوی مشابه: ساخت شناسه فایل از اسم دلخواه',
      codePy: `def clean_filename(name):\n    buf = ""\n    for ch in name.lower():\n        buf += ch if ch.isalnum() else " "\n    parts = buf.split()\n    return "_".join(parts)`,
      codeJs: `function cleanFilename(name) {\n  return name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');\n}`,
      explanation: 'تبدیل همه کاراکترهای غیرمجاز به فاصله و استفاده از split() + join("-") خودکار تکرارها و ابتدا/انتها را پاک می‌کند!',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: پاکسازی رشته با کاراکترهای مجاز',
      definition: 'با تبدیل کاراکترهای غیرحرفی/غیرعددی به فاصله و سپس split() + join("-") هیچ‌وقت خط تیره اضافه نمی‌ماند.',
      codeExamplePy: `if ch.isalnum(): ...`,
      codeExampleJs: `.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')`,
      tip: 'اگر با متن ورودی "  Learn   TS  " تست کنی نباید بیشتر از یک "-" بین کلمات باشد.',
    },
  },
  'pj-query-parser': {
    pseudoHint: '1) اگر ابتدای رشته "?" بود برش بده\n2) اگر رشته خالی بود آبجکت خالی {} برگردان\n3) رشته را روی "&" بشکن\n4) هر جفت را با "=" به کلید و مقدار تقسیم و ذخیره کن',
    edgeCases: [
      'اگر ورودی فقط "?" یا "" باشد باید آبجکت خالی {} برگردانده شود.',
      'ممکن است علامت "?" در ابتدا نباشد مثل "sort=xp".',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def parse_query(query):\n    # پارس رشته کوئری به دیکشنری\n    pass`,
    skeletonJs: `function parseQuery(query) {\n  // parse query string into object\n}`,
    skeletonTs: `function parseQuery(query: string): Record<string, string> {\n  // parse query string into object\n}`,
    referenceSolution: `function parseQuery(query) {
  const clean = query.startsWith('?') ? query.slice(1) : query;
  if (!clean) return {};
  const out = {};
  for (const part of clean.split('&')) {
    const [k, v = ''] = part.split('=');
    if (k) out[k] = v;
  }
  return out;
}`,
    referenceSolutionPy: `def parse_query(query):
    clean = query[1:] if query.startswith("?") else query
    if not clean:
        return {}
    out = {}
    for part in clean.split("&"):
        pieces = part.split("=")
        key = pieces[0]
        val = pieces[1] if len(pieces) > 1 else ""
        if key:
            out[key] = val
    return out`,
    analogousPattern: {
      title: 'الگوی مشابه: پارس رشته تنظیمات کلید:مقدار',
      codePy: `def parse_headers(raw):\n    res = {}\n    for line in raw.split(";"):\n        if ":" in line:\n            parts = line.split(":")\n            res[parts[0].strip()] = parts[1].strip()\n    return res`,
      codeJs: `function parseHeaders(raw) {\n  const res = {};\n  for (const line of raw.split(";")) {\n    if (line.includes(":")) {\n      const [k, v] = line.split(":");\n      res[k.trim()] = v.trim();\n    }\n  }\n  return res;\n}`,
      explanation: 'تجزیه دومرحله‌ای رشته‌های ساختاریافته (اول جداکننده ردیف، بعد جداکننده کلید-مقدار).',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: پارس دو مرحله‌ای رشته به آبجکت',
      definition: 'ابتدا پیشوند اضافی (?) را بررسی و جدا کن، سپس با split("&") و split("=") دیکشنری بساز.',
      codeExamplePy: `clean = query[1:] if query.startswith("?") else query`,
      codeExampleJs: `const clean = query.startsWith('?') ? query.slice(1) : query;`,
      tip: 'حالت خالی را چک کن تا کلید خالی {"": ""} ساخته نشود!',
    },
  },
  'pj-paginator': {
    pseudoHint: '1) اگر page < 1 یا perPage < 1 بود [] برگردان\n2) start = (page - 1) * perPage\n3) برش از start تا start + perPage را برگردان',
    edgeCases: [
      'شماره صفحه در این مسئله از 1 شروع می‌شود نه 0 (1-based indexing).',
      'اگر صفحه از تعداد صفحات واقعی بیشتر باشد، slice خودکار [] برمی‌گرداند.',
    ],
    complexity: 'زمان: O(k) | حافظه: O(k)',
    skeletonPy: `def paginate(items, page, per_page):\n    # برش آیتم‌های صفحه مورد نظر\n    pass`,
    skeletonJs: `function paginate(items, page, perPage) {\n  // return items slice for 1-based page\n}`,
    skeletonTs: `function paginate<T>(items: T[], page: number, perPage: number): T[] {\n  // return items slice for 1-based page\n}`,
    referenceSolution: `function paginate(items, page, perPage) {
  if (page < 1 || perPage < 1) return [];
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}`,
    referenceSolutionPy: `def paginate(items, page, per_page):
    if page < 1 or per_page < 1:
        return []
    start = (page - 1) * per_page
    end = start + per_page
    return items[start:end]`,
    analogousPattern: {
      title: 'الگوی مشابه: برش دسته‌های ثابت (Chunking)',
      codePy: `def take_window(arr, offset, size):\n    if offset < 0 or size <= 0:\n        return []\n    end = offset + size\n    return arr[offset:end]`,
      codeJs: `function takeWindow(arr, offset, size) {\n  if (offset < 0 || size <= 0) return [];\n  return arr.slice(offset, offset + size);\n}`,
      explanation: 'فرمول (page - 1) * perPage صفحه 1-مبنا را به اندیس 0-مبنای آرایه تبدیل می‌کند.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: تبدیل شماره صفحه (1-based) به اندیس آرایه',
      definition: 'صفحه ۱ از اندیس 0، صفحه ۲ از perPage و به‌طور کلی صفحه k از (k - 1) * perPage شروع می‌شود.',
      codeExamplePy: `start = (page - 1) * per_page`,
      codeExampleJs: `const start = (page - 1) * perPage;`,
      tip: 'برای page <= 0 همیشه به عنوان Guard Clause لیست خالی [] برگردان.',
    },
  },
  'pj-rate-limiter': {
    pseudoHint: '1) درخواست‌هایی که زمانشان t > now - 60 است را نگه دار (یا بشمار)\n2) اگر تعداد درخواست‌های بازه اخیر < limit بود True وگرنه False برگردان',
    edgeCases: [
      'درخواست‌های دقیقاً برابر now - 60 منقضی شده محسوب می‌شوند (> نه >=).',
      'اگر تعداد درخواست‌های اخیر دقیقاً برابر limit باشد، درخواست جدید مجاز نیست (< نه <=).',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def allow_request(timestamps, now, limit):\n    # بررسی سقف ۶۰ ثانیه اخیر\n    pass`,
    skeletonJs: `function allowRequest(timestamps, now, limit) {\n  // return true if requests in (now - 60, now] < limit\n}`,
    skeletonTs: `function allowRequest(timestamps: number[], now: number, limit: number): boolean {\n  // return true if requests in (now - 60, now] < limit\n}`,
    referenceSolution: `function allowRequest(timestamps, now, limit) {
  const recent = timestamps.filter((t) => t > now - 60);
  return recent.length < limit;
}`,
    referenceSolutionPy: `def allow_request(timestamps, now, limit):
    recent = [t for t in timestamps if t > now - 60]
    return len(recent) < limit`,
    analogousPattern: {
      title: 'الگوی مشابه: بررسی ظرفیت باقی‌مانده در پنجره زمانی',
      codePy: `def has_slot(events, cutoff, cap):\n    active = [e for e in events if e >= cutoff]\n    return len(active) < cap`,
      codeJs: `function hasSlot(events, cutoff, cap) {\n  const active = events.filter((e) => e >= cutoff);\n  return active.length < cap;\n}`,
      explanation: 'الگوی Sliding Window: رویدادهای قدیمی‌تر از آستانه زمان را نادیده می‌گیریم و فقط پنجره فعال را با سقف مقایسه می‌کنیم.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: محدودیت نرخ با پنجره لغزان (Sliding Window)',
      definition: 'فیلتر کردن رکوردها بر اساس بازه زمانی و مقایسه تعداد باقی‌مانده با limit هسته اصلی Rate Limiter است.',
      codeExamplePy: `recent = [t for t in timestamps if t > now - 60]`,
      codeExampleJs: `const recent = timestamps.filter((t) => t > now - 60);`,
      tip: 'اگر سابقه timestamps خالی باشد، تعداد 0 < limit (برای limit>=1) برابر True است.',
    },
  },
  'pj-search-ranker': {
    pseudoHint: '1) کلیدواژه را به حروف کوچک تبدیل کن\n2) محصولاتی که keyword در نام کوچک‌شده آن‌ها هست فیلتر کن\n3) نتایج فیلترشده را بر اساس rating از زیاد به کم مرتب کن\n4) فقط فیلد name هر محصول را استخراج کن و برگردان',
    edgeCases: [
      'جستجو نباید به حروف بزرگ و کوچک حساس باشد ("lat" باید "Iced Latte" را پیدا کند).',
      'اگر keyword رشته خالی "" باشد همه محصولات باید برگردند و بر اساس rating مرتب شوند.',
    ],
    complexity: 'زمان: O(n log n) | حافظه: O(n)',
    skeletonPy: `def search_products(products, keyword):\n    # 1) فیلتر 2) مرتب نزولی بر اساس rating 3) نام‌ها\n    pass`,
    skeletonJs: `function searchProducts(products, keyword) {\n  // filter by keyword -> sort desc by rating -> map to name\n}`,
    skeletonTs: `function searchProducts(products: Array<{ name: string; price: number; rating: number }>, keyword: string): string[] {\n  // filter by keyword -> sort desc by rating -> map to name\n}`,
    referenceSolution: `function searchProducts(products, keyword) {
  const kw = keyword.toLowerCase();
  return products
    .filter((p) => p.name.toLowerCase().includes(kw))
    .sort((a, b) => b.rating - a.rating)
    .map((p) => p.name);
}`,
    referenceSolutionPy: `def search_products(products, keyword):
    kw = keyword.lower()
    matched = [p for p in products if kw in p["name"].lower()]
    ordered = sorted(matched, key=lambda p: p["rating"], reverse=True)
    return [p["name"] for p in ordered]`,
    analogousPattern: {
      title: 'الگوی مشابه: رتبه‌بندی پست‌های برگزیده یک دسته',
      codePy: `def top_posts_in_tag(posts, tag):\n    filtered = [p for p in posts if p["tag"] == tag]\n    ordered = sorted(filtered, key=lambda p: p["likes"], reverse=True)\n    return [p["title"] for p in ordered]`,
      codeJs: `function topPostsInTag(posts, tag) {\n  return posts\n    .filter((p) => p.tag === tag)\n    .sort((a, b) => b.likes - a.likes)\n    .map((p) => p.title);\n}`,
      explanation: 'زنجیره کلاسیک Filter → Sort → Map یکی از تمیزترین معماری‌های پردازش داده در بک‌اند و فرانت‌اند است.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: خط لوله Filter → Sort → Map',
      definition: 'اول حجم داده را با Filter کم کن، سپس فقط موارد باقی‌مانده را Sort کن و در گام نهایی با Map فیلد خروجی را استخراج کن.',
      codeExamplePy: `ordered = sorted(matched, key=lambda p: p["rating"], reverse=True)`,
      codeExampleJs: `products.filter(...).sort((a, b) => b.rating - a.rating).map(...)`,
      tip: 'برای اینکه آرایه اصلی دستکاری نشود، همیشه Sort را بعد از Filter (که آرایه جدید می‌سازد) انجام بده.',
    },
  },
  'pj-merge-inventory': {
    pseudoHint: '1) یک کپی تازه از آبجکت current بساز تا ورودی اصلی تغییر نکند\n2) روی جفت‌های کلید و مقدار incoming حلقه بزن\n3) برای هر کلید، مقدار جدید را با مقدار موجود در کپی (یا 0 اگر نبود) جمع بزن\n4) آبجکت ادغام‌شده را برگردان',
    edgeCases: [
      'آبجکت‌های ورودی current و incoming هرگز نباید مستقیماً تغییر کنند (Immutability).',
      'کالایی که در current نبوده باید از مقدار پیش‌فرض 0 جمع شود نه undefined/KeyError.',
    ],
    complexity: 'زمان: O(n + m) | حافظه: O(n + m)',
    skeletonPy: `def merge_inventory(current, incoming):\n    # بدون تغییر ورودی‌ها، مجموع موجودی را برگردان\n    pass`,
    skeletonJs: `function mergeInventory(current, incoming) {\n  // return a new merged object summing quantities\n}`,
    skeletonTs: `function mergeInventory(current: Record<string, number>, incoming: Record<string, number>): Record<string, number> {\n  // return a new merged object summing quantities\n}`,
    referenceSolution: `function mergeInventory(current, incoming) {
  const merged = { ...current };
  for (const [k, v] of Object.entries(incoming)) {
    merged[k] = (merged[k] ?? 0) + v;
  }
  return merged;
}`,
    referenceSolutionPy: `def merge_inventory(current, incoming):
    merged = {}
    for k, v in current.items():
        merged[k] = v
    for k, v in incoming.items():
        merged[k] = merged.get(k, 0) + v
    return merged`,
    analogousPattern: {
      title: 'الگوی مشابه: ادغام و بیشینه‌گیری امتیاز دو جدول',
      codePy: `def merge_max_scores(a, b):\n    out = {}\n    for k, v in a.items():\n        out[k] = v\n    for k, v in b.items():\n        prev = out.get(k, 0)\n        out[k] = v if v > prev else prev\n    return out`,
      codeJs: `function mergeMaxScores(a, b) {\n  const out = { ...a };\n  for (const [k, v] of Object.entries(b)) {\n    out[k] = Math.max(out[k] ?? 0, v);\n  }\n  return out;\n}`,
      explanation: 'کپی ایمن از نقشه اول + به‌روزرسانی کلیدهای نقشه دوم بدون تغییر دادن ورودی‌ها.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: ادغام غیرمخرب دیکشنری / آبجکت',
      definition: 'همیشه ابتدا یک کپی سطحی بساز، سپس کلیدهای منبع دوم را با پیش‌فرض 0 در کپی ادغام کن.',
      codeExamplePy: `merged[k] = merged.get(k, 0) + v`,
      codeExampleJs: `merged[k] = (merged[k] ?? 0) + v;`,
      tip: 'برای جمع زدن مقادیر عددی، عملگر ?? 0 از خراب شدن عدد 0 جلوگیری می‌کند.',
    },
  },
  'pj-lru-cache': {
    pseudoHint: '1) آرایه‌ای برای ترتیب استفاده (order) و دیکشنری/Map برای مقدار (store) بساز\n2) در get(k): اگر در order بود، کلید را به انتهای order منتقل کن و مقدارش را به خروجی اضافه کن؛ وگرنه -1\n3) در put(k, v): اگر k وجود داشت فقط به انتها ببر و مقدار را آپدیت کن؛ وگرنه اگر ظرفیت پر شده اولین عنصر order (قدیمی‌ترین) را حذف کن و بعد k را به انتها اضافه کن',
    edgeCases: [
      'عملیات get موفق هم کلید را تازه‌ترین می‌کند و زمان حذفش را عقب می‌اندازد.',
      'در put برای کلیدی که از قبل وجود دارد نباید ظرفیت اضافه مصرف شود یا کلید دیگری حذف گردد.',
    ],
    complexity: 'زمان: O(ops × capacity) یا O(ops) با Map | حافظه: O(capacity)',
    skeletonPy: `def simulate_lru(capacity, ops):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function simulateLru(capacity, ops) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function simulateLru(capacity: number, ops: Array<[string, string, number?]>): number[] {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function simulateLru(capacity, ops) {
  const cache = new Map();
  const out = [];
  for (const op of ops) {
    const kind = op[0];
    const key = op[1];
    if (kind === 'get') {
      if (cache.has(key)) {
        const val = cache.get(key);
        cache.delete(key);
        cache.set(key, val);
        out.push(val);
      } else {
        out.push(-1);
      }
    } else if (kind === 'put') {
      const val = op[2];
      if (cache.has(key)) {
        cache.delete(key);
      } else if (cache.size >= capacity && capacity > 0) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
      }
      if (capacity > 0) cache.set(key, val);
    }
  }
  return out;
}`,
    referenceSolutionPy: `def simulate_lru(capacity, ops):
    order = []
    store = {}
    out = []
    for op in ops:
        kind = op[0]
        key = op[1]
        if kind == "get":
            if key in order:
                order = [k for k in order if k != key]
                order.append(key)
                out.append(store[key])
            else:
                out.append(-1)
        elif kind == "put":
            val = op[2]
            if key in order:
                order = [k for k in order if k != key]
            elif len(order) >= capacity and capacity > 0:
                order.pop(0)
            if capacity > 0:
                order.append(key)
                store[key] = val
    return out`,
    analogousPattern: {
      title: 'الگوی مشابه: نگهداری N تاریخچه اخیر بازدید (Recent History)',
      codePy: `def push_recent(history, item, limit):\n    cleaned = [x for x in history if x != item]\n    cleaned.append(item)\n    if len(cleaned) > limit:\n        cleaned.pop(0)\n    return cleaned`,
      codeJs: `function pushRecent(history, item, limit) {\n  const next = history.filter((x) => x !== item);\n  next.push(item);\n  if (next.length > limit) next.shift();\n  return next;\n}`,
      explanation: 'حذف کلید قدیمی از مکان فعلی و انتقالش به انتها، هم در تاریخچه اخیر و هم در LRU Cache کاربرد دارد.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: ترکیب Lookup سریع + ترتیب زمانی (LRU)',
      definition: 'در JavaScript ساختار Map ترتیب درج کلیدها را نگه می‌دارد؛ با delete و set دوباره، کلید به انتها (تازه‌ترین) می‌رود.',
      codeExamplePy: `order = [k for k in order if k != key]\norder.append(key)`,
      codeExampleJs: `cache.delete(key);\ncache.set(key, val);`,
      tip: 'مراقب باش هنگام put روی کلید تکراری، بدون نیاز عنصر اول را پاک نکنی!',
    },
  },
  'pj-permission-guard': {
    pseudoHint: '1) بررسی کن آیا کلید role در roleMap وجود دارد (اگر نه False/false)\n2) لیست مجوزهای نقش را بردار (می‌توانی برای سرعت بیشتر به Set تبدیل کنی)\n3) برای هر عمل act در actions: اگر در مجوزها نبود False/false\n4) در پایان True/true برگردان',
    edgeCases: [
      'اگر نام نقش در roleMap نباشد نباید خطای Undefined/KeyError بدهد؛ باید false برگردد.',
      'اگر لیست actions خالی باشد و نقش معتبر باشد، خروجی true است.',
    ],
    complexity: 'زمان: O(p + a) | حافظه: O(p)',
    skeletonPy: `def check_permissions(role_map, role, actions):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function checkPermissions(roleMap, role, actions) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function checkPermissions(roleMap: Record<string, string[]>, role: string, actions: string[]): boolean {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function checkPermissions(roleMap, role, actions) {
  if (!Object.prototype.hasOwnProperty.call(roleMap, role)) return false;
  const allowed = new Set(roleMap[role]);
  return actions.every((act) => allowed.has(act));
}`,
    referenceSolutionPy: `def check_permissions(role_map, role, actions):
    if role not in role_map:
        return False
    allowed = set(role_map[role])
    for act in actions:
        if act not in allowed:
            return False
    return True`,
    analogousPattern: {
      title: 'الگوی مشابه: بررسی پوشش کامل پیش‌نیازهای درس',
      codePy: `def can_enroll(completed, required):\n    done_set = set(completed)\n    for req in required:\n        if req not in done_set:\n            return False\n    return True`,
      codeJs: `function canEnroll(completed, required) {\n  const done = new Set(completed);\n  return required.every((r) => done.has(r));\n}`,
      explanation: 'تبدیل لیست مجازها به Set جستجوی تک‌تک شرط‌ها را به O(1) کاهش می‌دهد.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: کنترل دسترسی مبتنی بر نقش (RBAC)',
      definition: 'برای امنیت واقعی در بک‌اند همیشه وجود نقش را چک کن و سپس با every/all مطمئن شو تمام دسترسی‌های درخواستی صادر شده‌اند.',
      codeExamplePy: `if role not in role_map:\n    return False`,
      codeExampleJs: `const allowed = new Set(roleMap[role]);\nreturn actions.every((a) => allowed.has(a));`,
      tip: 'برای جلوگیری از دسترسی ناخواسته به کلیدهای پیش‌فرض Object در JS از Object.hasOwn یا hasOwnProperty استفاده کن.',
    },
  },

  // ================= DEBUG LAB EXTRAS (BUGGY STARTERS + FIXES) =================
  'dbg-even-average': {
    pseudoHint: '1) total = 0 و count = 0\n2) فقط اعدادی که n % 2 == 0 هستند را جمع بزن و count += 1 کن\n3) اگر count == 0 بود 0 برگردان\n4) وگرنه total / count',
    edgeCases: [
      'اگر لیست خالی باشد یا هیچ عدد زوجی نداشته باشد، تقسیم بر count باعث DivisionByZero یا NaN می‌شود.',
      'عدد 0 و اعداد زوج منفی مثل -2 باقی‌مانده تقسیم بر 2 برابر 0 دارند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(1)',
    skeletonPy: `def average_evens(nums):\n    total = 0\n    for n in nums:\n        if n % 2 == 1:\n            total += n\n    return total / len(nums)`,
    skeletonJs: `function averageEvens(nums) {\n  let total = 0;\n  for (const n of nums) {\n    if (n % 2 === 1) {\n      total += n;\n    }\n  }\n  return total / nums.length;\n}`,
    skeletonTs: `function averageEvens(nums: number[]): number {\n  let total = 0;\n  for (const n of nums) {\n    if (n % 2 === 1) {\n      total += n;\n    }\n  }\n  return total / nums.length;\n}`,
    referenceSolution: `function averageEvens(nums) {
  let total = 0;
  let count = 0;
  for (const n of nums) {
    if (n % 2 === 0) {
      total += n;
      count += 1;
    }
  }
  return count === 0 ? 0 : total / count;
}`,
    referenceSolutionPy: `def average_evens(nums):
    total = 0
    count = 0
    for n in nums:
        if n % 2 == 0:
            total += n
            count += 1
    if count == 0:
        return 0
    return total / count`,
    analogousPattern: {
      title: 'الگوی مشابه: میانگین امن نمرات قبولی (>= 10)',
      codePy: `def avg_passing(scores):\n    total = 0\n    count = 0\n    for s in scores:\n        if s >= 10:\n            total += s\n            count += 1\n    return 0 if count == 0 else total / count`,
      codeJs: `function avgPassing(scores) {\n  const valid = scores.filter((s) => s >= 10);\n  return valid.length === 0 ? 0 : valid.reduce((a, b) => a + b, 0) / valid.length;\n}`,
      explanation: 'در محاسبه میانگین شرطی هم صورت (total) و هم مخرج (count) باید فقط شامل عناصر واجد شرط باشند.',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: گارد تقسیم بر صفر و شمارنده جداگانه',
      definition: 'هرگاه میانگین زیرمجموعه‌ای از داده‌ها را می‌گیری، نباید بر کل طول آرایه تقسیم کنی؛ تعداد واقعی موارد فیلترشده را بشمار.',
      codeExamplePy: `if count == 0:\n    return 0`,
      codeExampleJs: `return count === 0 ? 0 : total / count;`,
      tip: 'باقی‌مانده عدد منفی -4 بر 2 در پایتون و جاوااسکریپت هر دو برابر 0 است.',
    },
  },
  'dbg-discount-tier': {
    pseudoHint: '1) اگر amount < 0 بود 0 برگردان\n2) اول بزرگ‌ترین آستانه (amount >= 500 -> * 0.8) را چک کن\n3) بعد آستانه بعدی (amount >= 200 -> * 0.9)\n4) در غیر این صورت خود amount',
    edgeCases: [
      'مقدار دقیق 200 و 500 باید شامل تخفیف شود (>= نه >).',
      'اعداد منفی نباید مبلغ منفی برگردانند؛ باید 0 شوند.',
    ],
    complexity: 'زمان: O(1) | حافظه: O(1)',
    skeletonPy: `def calc_tier_discount(amount):\n    if amount > 200:\n        return amount * 0.9\n    elif amount > 500:\n        return amount * 0.8\n    return amount`,
    skeletonJs: `function calcTierDiscount(amount) {\n  if (amount > 200) {\n    return amount * 0.9;\n  } else if (amount > 500) {\n    return amount * 0.8;\n  }\n  return amount;\n}`,
    skeletonTs: `function calcTierDiscount(amount: number): number {\n  if (amount > 200) {\n    return amount * 0.9;\n  } else if (amount > 500) {\n    return amount * 0.8;\n  }\n  return amount;\n}`,
    referenceSolution: `function calcTierDiscount(amount) {
  if (amount < 0) return 0;
  if (amount >= 500) return amount * 0.8;
  if (amount >= 200) return amount * 0.9;
  return amount;
}`,
    referenceSolutionPy: `def calc_tier_discount(amount):
    if amount < 0:
        return 0
    if amount >= 500:
        return amount * 0.8
    if amount >= 200:
        return amount * 0.9
    return amount`,
    analogousPattern: {
      title: 'الگوی مشابه: رده‌بندی امتیاز از بالا به پایین',
      codePy: `def get_grade(score):\n    if score >= 90:\n        return "A"\n    if score >= 75:\n        return "B"\n    return "C"`,
      codeJs: `function getGrade(score) {\n  if (score >= 90) return "A";\n  if (score >= 75) return "B";\n  return "C";\n}`,
      explanation: 'در بازه‌های پلکانی، همیشه از سخت‌ترین / بزرگ‌ترین شرط شروع کن تا شاخه‌های پایین‌تر، ورودی‌های بالا را نبلعند.',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: ترتیب شاخه‌های شرطی و مرز دقیق',
      definition: 'اگر شرط `amount >= 200` قبل از `amount >= 500` بیاید، عدد ۶۰۰ همان شاخه اول را انتخاب می‌کند و هرگز به تخفیف ۲۰٪ نمی‌رسد.',
      codeExamplePy: `if amount >= 500: ...\nelif amount >= 200: ...`,
      codeExampleJs: `if (amount >= 500) ...\nelse if (amount >= 200) ...`,
      tip: 'همیشه روی مقادیر مرزی (مثل خود 200 و 500) تست بنویس تا > و >= اشتباه نشوند.',
    },
  },
  'dbg-unique-order': {
    pseudoHint: '1) لیست خروجی خالی بساز\n2) روی عناصر items حلقه بزن\n3) اگر عنصر هنوز در خروجی نبود (not in / !includes)، اضافه کن\n4) بدون sort کردن خروجی را برگردان',
    edgeCases: [
      'باید اولین محل حضور هر آیتم حفظ شود: [3, 1, 3] -> [3, 1] نه [1, 3].',
      'ورودی می‌تواند عدد یا رشته باشد.',
    ],
    complexity: 'زمان: O(n) با Set کمکی | حافظه: O(n)',
    skeletonPy: `def unique_ordered(items):\n    seen = []\n    for item in items:\n        if item in seen:\n            seen.append(item)\n    return sorted(seen)`,
    skeletonJs: `function uniqueOrdered(items) {\n  const seen = [];\n  for (const item of items) {\n    if (seen.includes(item)) {\n      seen.push(item);\n    }\n  }\n  return seen.sort();\n}`,
    skeletonTs: `function uniqueOrdered<T>(items: T[]): T[] {\n  const seen: T[] = [];\n  for (const item of items) {\n    if (seen.includes(item)) {\n      seen.push(item);\n    }\n  }\n  return seen.sort();\n}`,
    referenceSolution: `function uniqueOrdered(items) {
  const result = [];
  const seen = new Set();
  for (const item of items) {
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}`,
    referenceSolutionPy: `def unique_ordered(items):
    result = []
    seen = set()
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result`,
    analogousPattern: {
      title: 'الگوی مشابه: پاکسازی تاریخچه بازدید بدون تکرار',
      codePy: `def dedupe_urls(urls):\n    out = []\n    for u in urls:\n        if u not in out:\n            out.append(u)\n    return out`,
      codeJs: `function dedupeUrls(urls) {\n  return [...new Set(urls)];\n}`,
      explanation: 'در JS ساختار Set ترتیب درج را حفظ می‌کند و در Python استفاده همزمان از set کمکی و list خروجی، هم ترتیب را حفظ می‌کند و هم سرعت O(n) می‌دهد.',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: شرط معکوس و حفظ ترتیب داده',
      definition: 'عبارت `if item in seen` فقط تکراری‌ها را اضافه می‌کرد و لیست خالی می‌ماند! ضمناً مرتب‌سازی اضافی ترتیب اصلی را از بین می‌برد.',
      codeExamplePy: `if item not in seen:\n    seen.add(item)\n    result.append(item)`,
      codeExampleJs: `if (!seen.has(item)) {\n  seen.add(item);\n  result.push(item);\n}`,
      tip: 'اگر مطمئن نیستی چرا خروجی خالی است، شرط داخل حلقه را کلمه به کلمه فارسی بخوان.',
    },
  },
  'dbg-safe-divide': {
    pseudoHint: '1) ابتدا اگر b == 0 بود None/null برگردان\n2) نسبت a / b را حساب کن\n3) تا ۲ رقم اعشار گرد کن و برگردان',
    edgeCases: [
      'اگر مخرج 0 باشد باید null/None برگردد، نه Infinity یا 0.',
      'تقسیم‌های طولانی مثل 7 / 3 باید دقیقاً 2.33 برگردانند (نه 2 و نه 2.3333333).',
    ],
    complexity: 'زمان: O(1) | حافظه: O(1)',
    skeletonPy: `def safe_divide(a, b):\n    result = a // b\n    return result`,
    skeletonJs: `function safeDivide(a, b) {\n  const result = Math.floor(a / b);\n  return result;\n}`,
    skeletonTs: `function safeDivide(a: number, b: number): number | null {\n  const result = Math.floor(a / b);\n  return result;\n}`,
    referenceSolution: `function safeDivide(a, b) {
  if (b === 0) return null;
  return Math.round((a / b) * 100) / 100;
}`,
    referenceSolutionPy: `def safe_divide(a, b):
    if b == 0:
        return None
    return round(a / b, 2)`,
    analogousPattern: {
      title: 'الگوی مشابه: محاسبه درصد امن با سقف مخرج صفر',
      codePy: `def calc_ratio(part, total):\n    if total == 0:\n        return 0\n    return round((part / total) * 100, 1)`,
      codeJs: `function calcRatio(part, total) {\n  if (total === 0) return 0;\n  return Math.round((part / total) * 1000) / 10;\n}`,
      explanation: 'تقسیم صحیح (`//` یا `Math.floor`) اعشار را دور می‌ریزد؛ برای دقت مالی و علمی از `/` به همراه گرد کردن کنترل‌شده استفاده کن.',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: تفاوت تقسیم صحیح با اعشاری و گارد مخرج',
      definition: 'عملگر `//` در پایتون تقسیم صحیح است و `// 0` خطا می‌دهد. همیشه قبل از تقسیم `b == 0` را چک کن.',
      codeExamplePy: `if b == 0:\n    return None\nreturn round(a / b, 2)`,
      codeExampleJs: `if (b === 0) return null;\nreturn Math.round((a / b) * 100) / 100;`,
      tip: 'برای برگرداندن عدد گردشده (نه رشته)، از `Math.round(val * 100) / 100` به جای `.toFixed(2)` استفاده کن.',
    },
  },
  'dbg-word-counter': {
    pseudoHint: '1) جمله را trim/strip کن؛ اگر خالی بود {} برگردان\n2) به حروف کوچک تبدیل کن و با فاصله‌های متوالی split کن\n3) شمارنده هر کلمه را در دیکشنری افزایش بده',
    edgeCases: [
      'رشته فقط فاصله `"   "` نباید `{ "": 1 }` تولید کند؛ باید `{}` برگرداند.',
      '"Code" و "code" یک کلمه حساب می‌شوند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(k)',
    skeletonPy: `def count_words(sentence):\n    counts = {}\n    for w in sentence.split(" "):\n        counts[w] = 1\n    return counts`,
    skeletonJs: `function countWords(sentence) {\n  const counts = {};\n  for (const w of sentence.split(" ")) {\n    counts[w] = 1;\n  }\n  return counts;\n}`,
    skeletonTs: `function countWords(sentence: string): Record<string, number> {\n  const counts: Record<string, number> = {};\n  for (const w of sentence.split(" ")) {\n    counts[w] = 1;\n  }\n  return counts;\n}`,
    referenceSolution: `function countWords(sentence) {
  const cleaned = sentence.trim().toLowerCase();
  if (!cleaned) return {};
  const counts = {};
  for (const w of cleaned.split(/\\s+/)) {
    counts[w] = (counts[w] ?? 0) + 1;
  }
  return counts;
}`,
    referenceSolutionPy: `def count_words(sentence):
    cleaned = sentence.strip().lower()
    if not cleaned:
        return {}
    counts = {}
    for w in cleaned.split():
        counts[w] = counts.get(w, 0) + 1
    return counts`,
    analogousPattern: {
      title: 'الگوی مشابه: شمارش حروف تمیز بدون فاصله',
      codePy: `def char_freq(s):\n    freq = {}\n    for ch in s.lower().replace(" ", ""):\n        freq[ch] = freq.get(ch, 0) + 1\n    return freq`,
      codeJs: `function charFreq(s) {\n  const freq = {};\n  for (const ch of s.toLowerCase().replaceAll(" ", "")) {\n    freq[ch] = (freq[ch] ?? 0) + 1;\n  }\n  return freq;\n}`,
      explanation: 'در شمارشگرها باید مقدار قبلی را با `get(..., 0) + 1` افزایش دهیم، نه اینکه هر بار `= 1` بنویسیم!',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: باگ بازنویسی (= 1) و split(" ") روی فاصله دوتایی',
      definition: 'نوشتن `counts[w] = 1` شمارش قبلی را پاک می‌کند! همچنین `split(" ")` در برابر دو فاصله پشت‌سرهم رشته خالی "" می‌سازد.',
      codeExamplePy: `counts[w] = counts.get(w, 0) + 1`,
      codeExampleJs: `counts[w] = (counts[w] ?? 0) + 1;`,
      tip: 'برای جدا کردن کلمات همیشه اول `.strip()` و اگر غیرخالی بود با الگوی فاصله‌های متوالی جدا کن.',
    },
  },
  'dbg-clamp-range': {
    pseudoHint: '1) اگر val < min_val -> برگردان min_val\n2) اگر val > max_val -> برگردان max_val\n3) وگرنه برگردان val',
    edgeCases: [
      'اعداد منفی هم مثل -5 در بازه [0, 10] باید به 0 محدود شوند.',
      'مقدار دقیقاً برابر با مرزها باید بدون تغییر برگردد.',
    ],
    complexity: 'زمان: O(1) | حافظه: O(1)',
    skeletonPy: `def clamp_value(val, min_val, max_val):\n    if val > min_val:\n        return min_val\n    if val < max_val:\n        return max_val\n    return val`,
    skeletonJs: `function clampValue(val, minVal, maxVal) {\n  if (val > minVal) return minVal;\n  if (val < maxVal) return maxVal;\n  return val;\n}`,
    skeletonTs: `function clampValue(val: number, minVal: number, maxVal: number): number {\n  if (val > minVal) return minVal;\n  if (val < maxVal) return maxVal;\n  return val;\n}`,
    referenceSolution: `function clampValue(val, minVal, maxVal) {
  if (val < minVal) return minVal;
  if (val > maxVal) return maxVal;
  return val;
}`,
    referenceSolutionPy: `def clamp_value(val, min_val, max_val):
    if val < min_val:
        return min_val
    if val > max_val:
        return max_val
    return val`,
    analogousPattern: {
      title: 'الگوی مشابه: محدودسازی شماره صفحه معتبر',
      codePy: `def clamp_page(p, total_pages):\n    return max(1, min(p, total_pages))`,
      codeJs: `function clampPage(p, totalPages) {\n  return Math.max(1, Math.min(p, totalPages));\n}`,
      explanation: 'تابع clamp برای نگه داشتن مقدار بین کف و سقف به کار می‌رود (برعکس: کمتر از کف به کف و بیشتر از سقف به سقف می‌چسبد).',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: وارونگی علامت‌های مقایسه (< و >)',
      definition: 'اشتباه گرفتن `<` و `>` یکی از رایج‌ترین باگ‌های شرطی است؛ با آزمایش یک عدد خارج از سقف و یک عدد پایین‌تر از کف فوراً لو می‌رود.',
      codeExamplePy: `if val < min_val: return min_val`,
      codeExampleJs: `if (val < minVal) return minVal;`,
      tip: 'می‌توانی با `min(max_val, max(min_val, val))` هم بدون if این کار را تمیز بنویسی.',
    },
  },
  'dbg-immutable-add': {
    pseudoHint: '1) کپی تمیز از لیست بساز (list(tags) یا [...tags])\n2) clean = new_tag.strip().lower()\n3) اگر clean غیرخالی بود و در کپی وجود نداشت، به کپی اضافه کن\n4) کپی را برگردان',
    edgeCases: [
      'رشته با فقط فاصله مثل "  " نباید به عنوان تگ خالی اضافه شود.',
      'لیست اصلی tags نباید پس از فراخوانی تغییر کند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def add_tag_safe(tags, new_tag):\n    tags.append(new_tag)\n    return tags`,
    skeletonJs: `function addTagSafe(tags, newTag) {\n  tags.push(newTag);\n  return tags;\n}`,
    skeletonTs: `function addTagSafe(tags: string[], newTag: string): string[] {\n  tags.push(newTag);\n  return tags;\n}`,
    referenceSolution: `function addTagSafe(tags, newTag) {
  const clean = newTag.trim().toLowerCase();
  const next = [...tags];
  if (clean && !next.includes(clean)) {
    next.push(clean);
  }
  return next;
}`,
    referenceSolutionPy: `def add_tag_safe(tags, new_tag):
    clean = new_tag.strip().lower()
    next_tags = list(tags)
    if clean and clean not in next_tags:
        next_tags.append(clean)
    return next_tags`,
    analogousPattern: {
      title: 'الگوی مشابه: حذف امن یک آیتم بدون تغییر لیست ورودی',
      codePy: `def remove_tag_safe(tags, target):\n    return [t for t in tags if t != target]`,
      codeJs: `function removeTagSafe(tags, target) {\n  return tags.filter((t) => t !== target);\n}`,
      explanation: 'تغییرناپذیری (Immutability) از باگ‌های ناخواسته در مدیریت State جلوگیری می‌کند.',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: اعتبارسنجی + کپی غیرمخرب لیست',
      definition: 'پیش از افزودن تگ هم باید آن را نرمال‌سازی و اعتبارسنجی کرد (خالی و تکراری نباشد) و هم روی یک کپی کار کرد.',
      codeExamplePy: `next_tags = list(tags)\nif clean and clean not in next_tags: ...`,
      codeExampleJs: `const next = [...tags];\nif (clean && !next.includes(clean)) next.push(clean);`,
      tip: 'اگر رشته خالی باشد در پایتون و JS مقدار falsy دارد، پس `if clean:` بعد از `.strip()` کافیست.',
    },
  },
  'dbg-window-max': {
    pseudoHint: '1) اگر k <= 0 یا k > len(nums) بود None/null برگردان\n2) جمع پنجره اول (k عنصر اول) را در window_sum و best ذخیره کن\n3) از اندیس k تا انتهای آرایه حرکت کن: عنصر جدید را جمع و قدیمی‌ترین عنصر پنجره را کم کن و best را آپدیت کن',
    edgeCases: [
      'اگر همه اعداد منفی باشند مانند [-4, -2, -1]، قرار دادن best = 0 جواب غلط 0 می‌دهد!',
      'اندیس آخرین پنجره شامل عنصر آخر آرایه است (نباید با <= یا range اشتباه جا بماند).',
    ],
    complexity: 'زمان: O(n) | حافظه: O(1)',
    skeletonPy: `def max_window_sum(nums, k):\n    best = 0\n    for i in range(len(nums) - k):\n        s = sum(nums[i:i + k])\n        if s > best:\n            best = s\n    return best`,
    skeletonJs: `function maxWindowSum(nums, k) {\n  let best = 0;\n  for (let i = 0; i < nums.length - k; i += 1) {\n    let s = 0;\n    for (let j = i; j < i + k; j += 1) s += nums[j];\n    if (s > best) best = s;\n  }\n  return best;\n}`,
    skeletonTs: `function maxWindowSum(nums: number[], k: number): number | null {\n  let best = 0;\n  for (let i = 0; i < nums.length - k; i += 1) {\n    let s = 0;\n    for (let j = i; j < i + k; j += 1) s += nums[j];\n    if (s > best) best = s;\n  }\n  return best;\n}`,
    referenceSolution: `function maxWindowSum(nums, k) {
  if (k <= 0 || k > nums.length) return null;
  let windowSum = 0;
  for (let i = 0; i < k; i += 1) {
    windowSum += nums[i];
  }
  let best = windowSum;
  for (let i = k; i < nums.length; i += 1) {
    windowSum += nums[i] - nums[i - k];
    if (windowSum > best) best = windowSum;
  }
  return best;
}`,
    referenceSolutionPy: `def max_window_sum(nums, k):
    if k <= 0 or k > len(nums):
        return None
    window_sum = sum(nums[:k])
    best = window_sum
    for i in range(k, len(nums)):
        window_sum = window_sum + nums[i] - nums[i - k]
        if window_sum > best:
            best = window_sum
    return best`,
    analogousPattern: {
      title: 'الگوی مشابه: یافتن ماکزیمم لیست شامل اعداد منفی',
      codePy: `def max_in_list(arr):\n    if len(arr) == 0:\n        return None\n    best = arr[0]\n    for x in arr[1:]:\n        if x > best:\n            best = x\n    return best`,
      codeJs: `function maxInList(arr) {\n  if (arr.length === 0) return null;\n  let best = arr[0];\n  for (let i = 1; i < arr.length; i += 1) {\n    if (arr[i] > best) best = arr[i];\n  }\n  return best;\n}`,
      explanation: 'در مسائل بیشینه‌گیری با ورودی‌های منفی، مقدار اولیه best را همیشه از خود داده‌ها (پنجره اول) بردار، نه از صفر!',
    },
    conceptLesson: {
      title: 'مفهوم دیباگ: باگ Off-by-one و مقدار اولیه صفر',
      definition: 'عبارت `range(len(nums) - k)` اندیس `len(nums) - k` را نمی‌بیند (یک واحد کم دارد)! همچنین `best = 0` روی اعداد منفی شکست می‌خورد.',
      codeExamplePy: `best = sum(nums[:k])`,
      codeExampleJs: `for (let i = 0; i <= nums.length - k; i += 1)`,
      tip: 'با روش Sliding Window به جای جمع مجدد کل پنجره، در زمان O(n) مسئله را حل می‌کنی.',
    },
  },

  // ================= DATA & AUTOMATION EXTRAS =================
  'dt-csv-parser': {
    pseudoHint: '1) سطرها را با "\\n" جدا کن\n2) از ایندکس 1 (بعد از هدر) حلقه بزن\n3) سطر خالی را رد کن\n4) بخش اول را trim و بخش دوم را int کن و در { name, score } بریز',
    edgeCases: [
      'متن ممکن است خط خالی بین سطرها یا در انتها داشته باشد.',
      'فاصله اطراف نام باید با strip/trim حذف شود.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def parse_csv_users(csv):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function parseCsvUsers(csv) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function parseCsvUsers(csv: string): Array<{ name: string; score: number }> {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function parseCsvUsers(csv) {
  const lines = csv.split('\\n').slice(1);
  const out = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const [namePart, scorePart] = line.split(',');
    out.push({ name: namePart.trim(), score: Number(scorePart.trim()) });
  }
  return out;
}`,
    referenceSolutionPy: `def parse_csv_users(csv):
    lines = csv.split("\\n")[1:]
    out = []
    for raw in lines:
        line = raw.strip()
        if not line:
            continue
        parts = line.split(",")
        out.append({"name": parts[0].strip(), "score": int(parts[1].strip())})
    return out`,
    analogousPattern: {
      title: 'الگوی مشابه: پارس کلید-مقدار از فایل کانفیگ .env',
      codePy: `def parse_env(text):\n    cfg = {}\n    for line in text.split("\\n"):\n        s = line.strip()\n        if not s:\n            continue\n        k, v = s.split("=")\n        cfg[k.strip()] = v.strip()\n    return cfg`,
      codeJs: `function parseEnv(text) {\n  const cfg = {};\n  for (const raw of text.split("\\n")) {\n    const s = raw.trim();\n    if (!s) continue;\n    const [k, v] = s.split("=");\n    cfg[k.trim()] = v.trim();\n  }\n  return cfg;\n}`,
      explanation: 'الگوی ثابت پارسینگ متن: تقسیم به سطر -> رد کردن هدر/خالی -> تقسیم با جداکننده -> تبدیل نوع داده.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: ETL پایه و تبدیل متن CSV به آبجکت ساختاریافته',
      definition: 'داده‌های جدولی معمولاً به صورت رشته متنی می‌آیند و باید هدر آن‌ها جدا و فیلدهای عددی از رشته به Number/int تبدیل شوند.',
      codeExamplePy: `lines = csv.split("\\n")[1:]`,
      codeExampleJs: `const lines = csv.split("\\n").slice(1);`,
      tip: 'اگر فقط یک سطر هدر وجود داشته باشد، `slice(1)` آرایه خالی برمی‌گرداند و خروجی ایمن `[]` است.',
    },
  },
  'dt-sales-summary': {
    pseudoHint: '1) آبجکت/دیکشنری summary = {} بساز\n2) برای هر رکورد rec: کلید cat = rec.category\n3) summary[cat] = (summary[cat] ?? 0) + rec.amount\n4) برگردان summary',
    edgeCases: [
      'ورودی خالی باید دقیقاً `{}` برگرداند.',
      'دسته‌بندی جدید که قبلاً دیده نشده باید از ۰ شروع شود.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(k)',
    skeletonPy: `def sales_by_category(records):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function salesByCategory(records) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function salesByCategory(records: Array<{ category: string; amount: number }>): Record<string, number> {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function salesByCategory(records) {
  const summary = {};
  for (const r of records) {
    summary[r.category] = (summary[r.category] ?? 0) + r.amount;
  }
  return summary;
}`,
    referenceSolutionPy: `def sales_by_category(records):
    summary = {}
    for r in records:
        cat = r["category"]
        summary[cat] = summary.get(cat, 0) + r["amount"]
    return summary`,
    analogousPattern: {
      title: 'الگوی مشابه: محاسبه زمان تمرکز کل هر کاربر',
      codePy: `def focus_minutes(sessions):\n    totals = {}\n    for s in sessions:\n        u = s["user"]\n        totals[u] = totals.get(u, 0) + s["mins"]\n    return totals`,
      codeJs: `function focusMinutes(sessions) {\n  const totals = {};\n  for (const s of sessions) {\n    totals[s.user] = (totals[s.user] ?? 0) + s.mins;\n  }\n  return totals;\n}`,
      explanation: 'الگوی Group & Sum پایه گزارش‌های تحلیلی و داشبوردهای فروش است.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: تجمیع گروه‌بندی‌شده (Group By + Sum)',
      definition: 'با یک حلقه و استفاده از نقشه کلید-مقدار می‌توان گزارش‌های تجمیعی را در زمان خطی O(n) ساخت.',
      codeExamplePy: `summary[cat] = summary.get(cat, 0) + r["amount"]`,
      codeExampleJs: `summary[r.category] = (summary[r.category] ?? 0) + r.amount;`,
      tip: 'مراقب تفاوت دسترسی به دیکشنری در پایتون `r["amount"]` با آبجکت در جاوااسکریپت `r.amount` باش.',
    },
  },
  'dt-log-errors': {
    pseudoHint: '1) counts = { INFO: 0, WARN: 0, ERROR: 0 }\n2) برای هر خط در lines: بررسی کن کدام برچسب در خط وجود دارد و همان کلید را 1 واحد زیاد کن\n3) برگردان counts',
    edgeCases: [
      'حتی اگر لاگ خالی باشد یا هیچ خطایی نباشد، هر سه کلید INFO, WARN, ERROR باید با مقدار 0 حضور داشته باشند.',
      'خطوطی که هیچ‌کدام از برچسب‌های INFO، WARN یا ERROR را ندارند نباید باعث خطا شوند.',
    ],
    complexity: 'زمان: O(n × L) | حافظه: O(1)',
    skeletonPy: `def count_log_levels(lines):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function countLogLevels(lines) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function countLogLevels(lines: string[]): { INFO: number; WARN: number; ERROR: number } {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function countLogLevels(lines) {
  const counts = { INFO: 0, WARN: 0, ERROR: 0 };
  for (const line of lines) {
    if (line.includes('ERROR')) counts.ERROR += 1;
    else if (line.includes('WARN')) counts.WARN += 1;
    else if (line.includes('INFO')) counts.INFO += 1;
  }
  return counts;
}`,
    referenceSolutionPy: `def count_log_levels(lines):
    counts = {"INFO": 0, "WARN": 0, "ERROR": 0}
    for line in lines:
        if "ERROR" in line:
            counts["ERROR"] += 1
        elif "WARN" in line:
            counts["WARN"] += 1
        elif "INFO" in line:
            counts["INFO"] += 1
    return counts`,
    analogousPattern: {
      title: 'الگوی مشابه: آمارگیری وضعیت کدهای پاسخ HTTP',
      codePy: `def status_buckets(codes):\n    out = {"2xx": 0, "4xx": 0, "5xx": 0}\n    for c in codes:\n        if c >= 500:\n            out["5xx"] += 1\n        elif c >= 400:\n            out["4xx"] += 1\n        elif c >= 200:\n            out["2xx"] += 1\n    return out`,
      codeJs: `function statusBuckets(codes) {\n  const out = { "2xx": 0, "4xx": 0, "5xx": 0 };\n  for (const c of codes) {\n    if (c >= 500) out["5xx"] += 1;\n    else if (c >= 400) out["4xx"] += 1;\n    else if (c >= 200) out["2xx"] += 1;\n  }\n  return out;\n}`,
      explanation: 'در اسکریپت‌های مانیتورینگ سرور، همیشه خروجی را با تمام کلیدهای صفرشده اولیه برگردان تا نمودار خراب نشود.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: تحلیل و دسته‌بندی لاگ‌های متنی',
      definition: 'مقداردهی اولیه کلیدهای ثابت تضمین می‌کند ساختار خروجی در هر شرایطی یکنواخت بماند.',
      codeExamplePy: `if "ERROR" in line: counts["ERROR"] += 1`,
      codeExampleJs: `if (line.includes("ERROR")) counts.ERROR += 1;`,
      tip: 'اگر خط همزمان پیام دیگری داشت، چک کردن دقیق برچسب `"INFO"`, `"WARN"`, `"ERROR"` کافیست.',
    },
  },
  'dt-normalize-phones': {
    pseudoHint: '1) خروجی و یک set برای جلوگیری از تکرار بساز\n2) برای هر شماره، فاصله‌ها و "-" را پاک کن\n3) چک کن طول == 11، شروع با "09"، همه کاراکترها رقم و تکراری نباشد\n4) به لیست خروجی اضافه کن',
    edgeCases: [
      'شماره‌های یکسان با فرمت‌های مختلف ("0912-345-6789" و "0912 345 6789") پس از تمیزکاری یکی هستند و نباید دو بار ثبت شوند.',
      'رشته‌های شامل حروف یا کمتر/بیشتر از ۱۱ رقم باید حذف شوند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def normalize_phones(raw_list):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function normalizePhones(rawList) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function normalizePhones(rawList: string[]): string[] {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function normalizePhones(rawList) {
  const seen = new Set();
  const out = [];
  for (const raw of rawList) {
    const clean = raw.replace(/[-\\s]/g, '');
    if (/^09\\d{9}$/.test(clean) && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  }
  return out;
}`,
    referenceSolutionPy: `def normalize_phones(raw_list):
    seen = set()
    out = []
    for raw in raw_list:
        clean = raw.replace("-", "").replace(" ", "")
        if len(clean) == 11 and clean.startswith("09") and clean.isdigit() and clean not in seen:
            seen.add(clean)
            out.append(clean)
    return out`,
    analogousPattern: {
      title: 'الگوی مشابه: پاکسازی و یکتاسازی ایمیل‌های لیست پستی',
      codePy: `def clean_emails(items):\n    seen = set()\n    out = []\n    for e in items:\n        s = e.strip().lower()\n        if "@" in s and s not in seen:\n            seen.add(s)\n            out.append(s)\n    return out`,
      codeJs: `function cleanEmails(items) {\n  const seen = new Set();\n  const out = [];\n  for (const e of items) {\n    const s = e.trim().toLowerCase();\n    if (s.includes("@") && !seen.has(s)) {\n      seen.add(s);\n      out.push(s);\n    }\n  }\n  return out;\n}`,
      explanation: 'پاکسازی و نرمال‌سازی باید قبل از یکتاسازی انجام شود تا فرمت‌های ظاهری متفاوت یک رکورد به عنوان دو مورد مختلف ثبت نشوند.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: خط لوله پاکسازی داده (Sanitize → Validate → Dedupe)',
      definition: 'همیشه به ترتیب عمل کن: ۱) حذف کاراکترهای زائد ۲) اعتبارسنجی الگو ۳) حذف تکراری با حفظ ترتیب.',
      codeExamplePy: `clean = raw.replace("-", "").replace(" ", "")`,
      codeExampleJs: `const clean = raw.replace(/[-\\s]/g, "");`,
      tip: 'حواست باشد شماره‌هایی که با ۰ شروع می‌شوند هرگز نباید به عدد (int/Number) تبدیل شوند چون صفر اول حذف می‌شود!',
    },
  },
  'dt-top-performers': {
    pseudoHint: '1) اگر n <= 0 بود [] برگردان\n2) آرایه کپی را با ترتیب xp نزولی و در تساوی name صعودی مرتب کن\n3) فقط n مورد اول را بردار و نام‌هایشان را برگردان',
    edgeCases: [
      'اگر دو کاربر xp مساوی داشتند (مثلاً هر دو 350)، ترتیب الفبایی نام (`localeCompare` یا مقایسه `<`) تعیین‌کننده است.',
      'اگر n از تعداد کاربران بیشتر باشد نباید خطا بدهد.',
    ],
    complexity: 'زمان: O(n log n) | حافظه: O(n)',
    skeletonPy: `def top_performers(users, n):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function topPerformers(users, n) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function topPerformers(users: Array<{ name: string; xp: number }>, n: number): string[] {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function topPerformers(users, n) {
  if (n <= 0) return [];
  return [...users]
    .sort((a, b) => (b.xp !== a.xp ? b.xp - a.xp : a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
    .slice(0, n)
    .map((u) => u.name);
}`,
    referenceSolutionPy: `def top_performers(users, n):
    if n <= 0:
        return []
    by_name = sorted(users, key=lambda u: u["name"])
    ordered = sorted(by_name, key=lambda u: u["xp"], reverse=True)
    return [u["name"] for u in ordered[:n]]`,
    analogousPattern: {
      title: 'الگوی مشابه: برترین محصولات با شکستن تساوی بر اساس نام',
      codePy: `def top_items(items, limit):\n    s1 = sorted(items, key=lambda x: x["title"])\n    s2 = sorted(s1, key=lambda x: x["votes"], reverse=True)\n    return s2[:limit]`,
      codeJs: `function topItems(items, limit) {\n  return [...items].sort((a, b) => b.votes - a.votes || a.title.localeCompare(b.title)).slice(0, limit);\n}`,
      explanation: 'در مرتب‌سازی پایدار پایتون، می‌توانی ابتدا کلید فرعی (نام) و سپس کلید اصلی (امتیاز نزولی) را مرتب کنی.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: مرتب‌سازی چندکلیدی پایدار (Multi-Key Sort)',
      definition: 'مرتب‌سازی با شرط ثانویه تضمین می‌کند رتبه‌بندی‌های هم‌امتیاز همیشه خروجی یکتا و قابل پیش‌بینی داشته باشند.',
      codeExamplePy: `by_name = sorted(users, key=lambda u: u["name"])`,
      codeExampleJs: `.sort((a, b) => b.xp - a.xp || (a.name < b.name ? -1 : 1))`,
      tip: 'برای برش ایمن وقتی n = 0 است، همیشه یک گارد `if n <= 0: return []` بگذار.',
    },
  },
  'dt-moving-average': {
    pseudoHint: '1) اگر w <= 0 یا w > len(values) بود [] برگردان\n2) برای هر اندیس i از 0 تا len(values) - w:\n   میانگین پنجره به طول w را حساب کن و تا ۲ رقم اعشار گرد کن\n3) لیست میانگین‌ها را برگردان',
    edgeCases: [
      'اگر w > تعداد داده‌ها باشد یا w <= 0، خروجی حتماً `[]` است.',
      'اعشارهای تکراری مثل 2.33333 باید به 2.33 گرد شوند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def moving_average(values, w):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function movingAverage(values, w) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function movingAverage(values: number[], w: number): number[] {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function movingAverage(values, w) {
  if (w <= 0 || w > values.length) return [];
  const out = [];
  let winSum = 0;
  for (let i = 0; i < w; i += 1) winSum += values[i];
  out.push(Math.round((winSum / w) * 100) / 100);
  for (let i = w; i < values.length; i += 1) {
    winSum += values[i] - values[i - w];
    out.push(Math.round((winSum / w) * 100) / 100);
  }
  return out;
}`,
    referenceSolutionPy: `def moving_average(values, w):
    if w <= 0 or w > len(values):
        return []
    out = []
    win_sum = sum(values[:w])
    out.append(round(win_sum / w, 2))
    for i in range(w, len(values)):
        win_sum = win_sum + values[i] - values[i - w]
        out.append(round(win_sum / w, 2))
    return out`,
    analogousPattern: {
      title: 'الگوی مشابه: محاسبه نرخ تغییر هر جفت عنصر متوالی',
      codePy: `def diffs(arr):\n    return [arr[i] - arr[i - 1] for i in range(1, len(arr))]`,
      codeJs: `function diffs(arr) {\n  const out = [];\n  for (let i = 1; i < arr.length; i += 1) out.push(arr[i] - arr[i - 1]);\n  return out;\n}`,
      explanation: 'میانگین متحرک برای صاف کردن نوسان داده‌های سری زمانی (مثل قیمت سهام یا دما) استفاده می‌شود.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: میانگین متحرک با پنجره لغزان',
      definition: 'با نگه داشتن مجموع پنجره فعلی و کم کردن قدیمی‌ترین عضو + جمع زدن عضو جدید، میانگین کل لیست در زمان O(n) محاسبه می‌شود.',
      codeExamplePy: `win_sum = win_sum + values[i] - values[i - w]`,
      codeExampleJs: `winSum += values[i] - values[i - w];`,
      tip: 'گرد کردن هر میانگین با ۲ رقم اعشار از خطای نمایش ممیز شناور جلوگیری می‌کند.',
    },
  },
  'dt-group-month': {
    pseudoHint: '1) totals = {}\n2) برای هر تراکنش tx: month = 7 کاراکتر اول tx.date\n3) totals[month] = (totals[month] ?? 0) + tx.amount\n4) برگردان totals',
    edgeCases: [
      'فرمت تاریخ "YYYY-MM-DD" است؛ پس 7 کاراکتر اول دقیقاً کلید ماه است.',
      'لیست خالی تراکنش‌ها باید `{}` برگرداند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(m)',
    skeletonPy: `def sum_by_month(txs):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function sumByMonth(txs) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function sumByMonth(txs: Array<{ date: string; amount: number }>): Record<string, number> {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function sumByMonth(txs) {
  const totals = {};
  for (const tx of txs) {
    const month = tx.date.slice(0, 7);
    totals[month] = (totals[month] ?? 0) + tx.amount;
  }
  return totals;
}`,
    referenceSolutionPy: `def sum_by_month(txs):
    totals = {}
    for tx in txs:
        month = tx["date"][:7]
        totals[month] = totals.get(month, 0) + tx["amount"]
    return totals`,
    analogousPattern: {
      title: 'الگوی مشابه: شمارش رویدادها به تفکیک سال',
      codePy: `def count_by_year(dates):\n    out = {}\n    for d in dates:\n        y = d[:4]\n        out[y] = out.get(y, 0) + 1\n    return out`,
      codeJs: `function countByYear(dates) {\n  const out = {};\n  for (const d of dates) {\n    const y = d.slice(0, 4);\n    out[y] = (out[y] ?? 0) + 1;\n  }\n  return out;\n}`,
      explanation: 'در فرمت استاندارد ISO تاریخ ("YYYY-MM-DD") با یک برش ساده رشته می‌توان سال یا ماه را استخراج کرد.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: تجمیع سری زمانی بر اساس برش تاریخ ISO',
      definition: 'استخراج بخش `"YYYY-MM"` با slicing ساده سریع‌تر و کم‌هزینه‌تر از پارس کردن کامل آبجکت Date است.',
      codeExamplePy: `month = tx["date"][:7]`,
      codeExampleJs: `const month = tx.date.slice(0, 7);`,
      tip: 'برای محاسبه سریع گزارش مالی، همان کلید رشته‌ای برش‌خورده را مستقیماً در دیکشنری جمع بگذار.',
    },
  },
  'dt-above-average': {
    pseudoHint: '1) اگر لیست خالی بود [] برگردان\n2) میانگین avg را با مجموع تقسیم بر طول حساب کن\n3) فقط اعدادی که > avg هستند (اکیداً بزرگ‌تر) را برگردان',
    edgeCases: [
      'اگر همه اعداد برابر باشند (مثل [5, 5, 5]) هیچ عددی اکیداً بزرگ‌تر از میانگین نیست؛ خروجی باید `[]` شود.',
      'لیست خالی نباید تقسیم بر صفر ایجاد کند.',
    ],
    complexity: 'زمان: O(n) | حافظه: O(n)',
    skeletonPy: `def filter_above_average(nums):\n    # کدت را اینجا بنویس\n    pass`,
    skeletonJs: `function filterAboveAverage(nums) {\n  // کدت را اینجا بنویس\n}`,
    skeletonTs: `function filterAboveAverage(nums: number[]): number[] {\n  // کدت را اینجا بنویس\n}`,
    referenceSolution: `function filterAboveAverage(nums) {
  if (nums.length === 0) return [];
  const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
  return nums.filter((n) => n > avg);
}`,
    referenceSolutionPy: `def filter_above_average(nums):
    if len(nums) == 0:
        return []
    avg = sum(nums) / len(nums)
    return [n for n in nums if n > avg]`,
    analogousPattern: {
      title: 'الگوی مشابه: فیلتر کردن اقلام ارزان‌تر از میانگین سبد',
      codePy: `def below_avg(prices):\n    if not prices:\n        return []\n    avg = sum(prices) / len(prices)\n    return [p for p in prices if p < avg]`,
      codeJs: `function belowAvg(prices) {\n  if (!prices.length) return [];\n  const avg = prices.reduce((a, b) => a + b, 0) / prices.length;\n  return prices.filter((p) => p < avg);\n}`,
      explanation: 'مسائل آماری دوگذره: گذر اول میانگین/آستانه را می‌سازد و گذر دوم فیلتر را انجام می‌دهد.',
    },
    conceptLesson: {
      title: 'مفهوم کلیدی: تحلیل آماری دوگذره (Two-Pass Filtering)',
      definition: 'برای مقایسه تک‌تک داده‌ها با یک شاخص کل (مثل میانگین یا میانه)، ابتدا شاخص را حساب کن و سپس لیست را فیلتر کن.',
      codeExamplePy: `avg = sum(nums) / len(nums)\nreturn [n for n in nums if n > avg]`,
      codeExampleJs: `const avg = nums.reduce((a, b) => a + b, 0) / nums.length;\nreturn nums.filter((n) => n > avg);`,
      tip: 'حواست به تفاوت اکیداً بزرگ‌تر `>` با `>=` در صورت مسئله باشد.',
    },
  },
};
