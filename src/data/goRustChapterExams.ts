import { evaluateBeginnerFunction } from '../utils/beginnerEvaluator';
import type { ChapterExamLangTask } from './chapterExams';

export const GO_RUST_CHAPTER_EXAMS: Record<
  string,
  { go: ChapterExamLangTask; rust: ChapterExamLangTask }
> = {
  'beg-ch-1': {
    go: {
      taskTitle: 'ساخت شناسه کاربری (formatBadge)',
      taskDesc: 'تابع formatBadge(name string, level int) string را در Go بنویس که فاصله‌های ابتدا و انتهای name را پاک کند، حروف آن را بزرگ کند و به شکل "NAME#level" برگرداند.',
      requirements: [
        'ورودی ("  sara ", 5) باید خروجی "SARA#5" بدهد.',
        'از strings.TrimSpace، strings.ToUpper و fmt.Sprintf استفاده کن.',
      ],
      starterCode: `import (\n    "fmt"\n    "strings"\n)\n\nfunc formatBadge(name string, level int) string {\n    // trim, upper, format NAME#level\n    return ""\n}`,
      placeholder: 'clean := strings.ToUpper(strings.TrimSpace(name))\nreturn fmt.Sprintf("%s#%d", clean, level)',
      exampleHint: '("  sara ", 5) → "SARA#5"',
      referenceSolution: `func formatBadge(name string, level int) string {\n    clean := strings.ToUpper(strings.TrimSpace(name))\n    return fmt.Sprintf("%s#%d", clean, level)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['formatBadge'], [
          { label: 'پاکسازی فاصله و حروف بزرگ', input: ['  sara ', 5], expected: 'SARA#5', multiArg: true },
          { label: 'نام بدون فاصله', input: ['ali', 12], expected: 'ALI#12', multiArg: true },
        ]),
    },
    rust: {
      taskTitle: 'ساخت شناسه کاربری (format_badge)',
      taskDesc: 'تابع format_badge(name: &str, level: i32) -> String را در Rust پیاده‌سازی کن تا فاصله‌ها را پاک و شناسه "NAME#level" بسازد.',
      requirements: [
        'ورودی ("  sara ", 5) باید خروجی "SARA#5" بدهد.',
        'از .trim()، .to_uppercase() و ماکروی format! استفاده کن.',
      ],
      starterCode: `fn format_badge(name: &str, level: i32) -> String {\n    // trim, to_uppercase, format!\n    String::new()\n}`,
      placeholder: 'let clean = name.trim().to_uppercase();\nformat!("{}#{}", clean, level)',
      exampleHint: '("  sara ", 5) → "SARA#5"',
      referenceSolution: `fn format_badge(name: &str, level: i32) -> String {\n    let clean = name.trim().to_uppercase();\n    format!("{}#{}", clean, level)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['format_badge'], [
          { label: 'پاکسازی فاصله و حروف بزرگ', input: ['  sara ', 5], expected: 'SARA#5', multiArg: true },
          { label: 'نام بدون فاصله', input: ['ali', 12], expected: 'ALI#12', multiArg: true },
        ]),
    },
  },

  'beg-ch-2': {
    go: {
      taskTitle: 'بسته‌بندی کالا (calcPacks)',
      taskDesc: 'تعداد کل کالا به صورت رشته (itemsStr) و ظرفیت هر جعبه (packSize) داده شده؛ اسلایس دوتایی []int{تعداد جعبه کامل, باقی‌مانده} را در Go برگردان.',
      requirements: [
        'ابتدا itemsStr را با strconv.Atoi به عدد تبدیل کن.',
        'از تقسیم صحیح / و باقی‌مانده % روی int استفاده کن.',
      ],
      starterCode: `import "strconv"\n\nfunc calcPacks(itemsStr string, packSize int) []int {\n    // convert itemsStr and return []int{fullPacks, leftover}\n    return []int{0, 0}\n}`,
      placeholder: 'n, _ := strconv.Atoi(itemsStr)\nreturn []int{n / packSize, n % packSize}',
      exampleHint: '("27", 6) → [4, 3]',
      referenceSolution: `func calcPacks(itemsStr string, packSize int) []int {\n    n, _ := strconv.Atoi(itemsStr)\n    return []int{n / packSize, n % packSize}\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['calcPacks'], [
          { label: 'تقسیم با باقی‌مانده', input: ['27', 6], expected: [4, 3], multiArg: true },
          { label: 'تقسیم بدون باقی‌مانده', input: ['10', 5], expected: [2, 0], multiArg: true },
        ]),
    },
    rust: {
      taskTitle: 'بسته‌بندی کالا (calc_packs)',
      taskDesc: 'تعداد کل کالا به صورت رشته (items_str) و ظرفیت جعبه (pack_size) داده شده؛ وکتور vec![بسته کامل, باقی‌مانده] را در Rust برگردان.',
      requirements: [
        'رشته را با .parse::<i32>().unwrap() به عدد تبدیل کن.',
        'با / (تقسیم صحیح) و % باقی‌مانده را حساب کن.',
      ],
      starterCode: `fn calc_packs(items_str: &str, pack_size: i32) -> Vec<i32> {\n    // parse items_str and return vec![full_packs, leftover]\n    vec![0, 0]\n}`,
      placeholder: 'let n: i32 = items_str.parse().unwrap();\nvec![n / pack_size, n % pack_size]',
      exampleHint: '("27", 6) → [4, 3]',
      referenceSolution: `fn calc_packs(items_str: &str, pack_size: i32) -> Vec<i32> {\n    let n: i32 = items_str.parse().unwrap();\n    vec![n / pack_size, n % pack_size]\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['calc_packs'], [
          { label: 'تقسیم با باقی‌مانده', input: ['27', 6], expected: [4, 3], multiArg: true },
          { label: 'تقسیم بدون باقی‌مانده', input: ['10', 5], expected: [2, 0], multiArg: true },
        ]),
    },
  },

  'beg-ch-3': {
    go: {
      taskTitle: 'بررسی ابتدا و انتهای لیست (checkEndpoints)',
      taskDesc: 'در Go اگر اسلایس scores حداقل ۲ عضو داشت و هم اولین و هم آخرین عضو >= minScore بود true، وگرنه false برگردان.',
      requirements: [
        'بررسی len(scores) >= 2 و scores[0] و scores[len(scores)-1].',
      ],
      starterCode: `func checkEndpoints(scores []int, minScore int) bool {\n    // check len(scores) >= 2 and first & last >= minScore\n    return false\n}`,
      placeholder: 'if len(scores) < 2 {\n    return false\n}\nreturn scores[0] >= minScore && scores[len(scores)-1] >= minScore',
      exampleHint: '([80, 40, 90], 70) → true | ([90], 70) → false',
      referenceSolution: `func checkEndpoints(scores []int, minScore int) bool {\n    if len(scores) < 2 {\n        return false\n    }\n    return scores[0] >= minScore && scores[len(scores)-1] >= minScore\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['checkEndpoints'], [
          { label: 'هر دو سمت قبول', input: [[80, 40, 90], 70], expected: true, multiArg: true },
          { label: 'انتها زیر حد نصاب', input: [[80, 95, 50], 70], expected: false, multiArg: true },
          { label: 'لیست تک‌عضوی', input: [[90], 70], expected: false, multiArg: true },
        ]),
    },
    rust: {
      taskTitle: 'بررسی ابتدا و انتهای لیست (check_endpoints)',
      taskDesc: 'تابع check_endpoints(scores: Vec<i32>, min_score: i32) -> bool را در Rust بنویس.',
      requirements: [
        'طول scores.len() >= 2 و اولین و آخرین عضو >= min_score.',
      ],
      starterCode: `fn check_endpoints(scores: Vec<i32>, min_score: i32) -> bool {\n    // check len >= 2 and first & last >= min_score\n    false\n}`,
      placeholder: 'if scores.len() < 2 {\n    return false;\n}\nscores[0] >= min_score && scores[scores.len() - 1] >= min_score',
      exampleHint: '([80, 40, 90], 70) → true | ([90], 70) → false',
      referenceSolution: `fn check_endpoints(scores: Vec<i32>, min_score: i32) -> bool {\n    if scores.len() < 2 {\n        return false;\n    }\n    scores[0] >= min_score && scores[scores.len() - 1] >= min_score\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['check_endpoints'], [
          { label: 'هر دو سمت قبول', input: [[80, 40, 90], 70], expected: true, multiArg: true },
          { label: 'انتها زیر حد نصاب', input: [[80, 95, 50], 70], expected: false, multiArg: true },
          { label: 'لیست تک‌عضوی', input: [[90], 70], expected: false, multiArg: true },
        ]),
    },
  },

  'beg-ch-4': {
    go: {
      taskTitle: 'جمع تا رسیدن به صفر (sumUntilStop)',
      taskDesc: 'روی اسلایس nums حلقه بزن: در عدد 0 با break متوقف شو، اعداد منفی را با continue رد کن و مجموع مثبت‌های قبل از 0 را برگردان.',
      requirements: [
        '[5, -2, 10, 0, 100] → 15.',
      ],
      starterCode: `func sumUntilStop(nums []int) int {\n    total := 0\n    // break on 0, continue on n < 0\n    return -1\n}`,
      placeholder: 'for _, n := range nums {\n    if n == 0 { break }\n    if n < 0 { continue }\n    total += n\n}\nreturn total',
      exampleHint: '[5, -2, 10, 0, 100] → 15',
      referenceSolution: `func sumUntilStop(nums []int) int {\n    total := 0\n    for _, n := range nums {\n        if n == 0 {\n            break\n        }\n        if n < 0 {\n            continue\n        }\n        total += n\n    }\n    return total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['sumUntilStop'], [
          { label: 'رد کردن منفی و توقف در صفر', input: [5, -2, 10, 0, 100], expected: 15 },
          { label: 'بدون صفر با منفی', input: [-1, -3, 4, 6], expected: 10 },
          { label: 'شروع با صفر', input: [0, 50], expected: 0 },
        ]),
    },
    rust: {
      taskTitle: 'جمع تا رسیدن به صفر (sum_until_stop)',
      taskDesc: 'تابع sum_until_stop(nums: Vec<i32>) -> i32 را طوری بنویس که در 0 متوقف شود، منفی‌ها را نادیده بگیرد و مجموع مثبت‌ها را برگرداند.',
      requirements: [
        '[5, -2, 10, 0, 100] → 15.',
      ],
      starterCode: `fn sum_until_stop(nums: Vec<i32>) -> i32 {\n    let mut total = 0;\n    // break on 0, continue on n < 0\n    -1\n}`,
      placeholder: 'for n in nums {\n    if n == 0 { break; }\n    if n < 0 { continue; }\n    total += n;\n}\ntotal',
      exampleHint: '[5, -2, 10, 0, 100] → 15',
      referenceSolution: `fn sum_until_stop(nums: Vec<i32>) -> i32 {\n    let mut total = 0;\n    for n in nums {\n        if n == 0 {\n            break;\n        }\n        if n < 0 {\n            continue;\n        }\n        total += n;\n    }\n    total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['sum_until_stop'], [
          { label: 'رد کردن منفی و توقف در صفر', input: [5, -2, 10, 0, 100], expected: 15 },
          { label: 'بدون صفر با منفی', input: [-1, -3, 4, 6], expected: 10 },
          { label: 'شروع با صفر', input: [0, 50], expected: 0 },
        ]),
    },
  },

  'beg-ch-5': {
    go: {
      taskTitle: 'محاسبه فاکتور با کارمزد اختیاری (calcBill)',
      taskDesc: 'در Go از پارامتر variadic برای کارمزد اختیاری (پیش‌فرض ۵) استفاده کن: جمع مقادیر مثبت amounts به علاوه کارمزد (اگر مجموع <= 0 بود خروجی 0).',
      requirements: [
        'اگر fees ارسال نشد کارمزد 5 لحاظ شود.',
        'calcBill([40, 60]) → 105 و calcBill([40, 60], 12) → 112 و calcBill([]) → 0.',
      ],
      starterCode: `func calcBill(amounts []int, fees ...int) int {\n    // sum positive amounts; fee defaults to 5; return 0 if total <= 0\n    return -1\n}`,
      placeholder: 'fee := 5\nif len(fees) > 0 { fee = fees[0] }\ntotal := 0\nfor _, x := range amounts {\n    if x > 0 { total += x }\n}\nif total <= 0 { return 0 }\nreturn total + fee',
      exampleHint: '([40, 60]) → 105  |  ([40, 60], 12) → 112',
      referenceSolution: `func calcBill(amounts []int, fees ...int) int {\n    fee := 5\n    if len(fees) > 0 {\n        fee = fees[0]\n    }\n    total := 0\n    for _, x := range amounts {\n        if x > 0 {\n            total += x\n        }\n    }\n    if total <= 0 {\n        return 0\n    }\n    return total + fee\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['calcBill'], [
          { label: 'استفاده از کارمزد پیش‌فرض (۵)', input: [40, 60], expected: 105 },
          { label: 'کارمزد دلخواه (۱۲)', input: [[40, 60], 12], expected: 112, multiArg: true },
          { label: 'سبد خالی', input: [], expected: 0 },
        ]),
    },
    rust: {
      taskTitle: 'محاسبه فاکتور با کارمزد اختیاری (calc_bill)',
      taskDesc: 'تابع calc_bill(amounts: Vec<i32>, fee: Option<i32>) -> i32 را با unwrap_or(5) بنویس تا مجموع اعداد مثبت به علاوه کارمزد (یا 0 برای سبد خالی) برگردد.',
      requirements: [
        'از fee.unwrap_or(5) برای مقدار پیش‌فرض ۵ استفاده کن.',
      ],
      starterCode: `fn calc_bill(amounts: Vec<i32>, fee: Option<i32>) -> i32 {\n    // sum positive amounts; fee defaults to 5; return 0 if total <= 0\n    -1\n}`,
      placeholder: 'let used_fee = fee.unwrap_or(5);\nlet mut total = 0;\nfor x in amounts {\n    if x > 0 { total += x; }\n}\nif total <= 0 { return 0; }\ntotal + used_fee',
      exampleHint: '([40, 60], None) → 105  |  ([40, 60], Some(12)) → 112',
      referenceSolution: `fn calc_bill(amounts: Vec<i32>, fee: Option<i32>) -> i32 {\n    let used_fee = fee.unwrap_or(5);\n    let mut total = 0;\n    for x in amounts {\n        if x > 0 {\n            total += x;\n        }\n    }\n    if total <= 0 {\n        return 0;\n    }\n    total + used_fee\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['calc_bill'], [
          { label: 'استفاده از کارمزد پیش‌فرض (۵)', input: [40, 60], expected: 105 },
          { label: 'کارمزد دلخواه (۱۲)', input: [[40, 60], 12], expected: 112, multiArg: true },
          { label: 'سبد خالی', input: [], expected: 0 },
        ]),
    },
  },

  'adv-ch-1': {
    go: {
      taskTitle: 'جمع خرید مشتریان ویژه (totalVipSpend)',
      taskDesc: 'مجموع o.Price * o.Qty را برای سفارش‌هایی که o.Tier == "vip" دارند در Go محاسبه و برگردان.',
      requirements: [
        'پشتیبانی از اسلایس خالی یا بدون VIP (خروجی 0).',
      ],
      starterCode: `func totalVipSpend(orders []Order) int {\n    // sum Price * Qty where Tier == "vip"\n    return -1\n}`,
      placeholder: 'total := 0\nfor _, o := range orders {\n    if o.Tier == "vip" {\n        total += o.Price * o.Qty\n    }\n}\nreturn total',
      exampleHint: '[{tier:"vip",price:50,qty:2}] → 100',
      referenceSolution: `func totalVipSpend(orders []Order) int {\n    total := 0\n    for _, o := range orders {\n        if o.Tier == "vip" {\n            total += o.Price * o.Qty\n        }\n    }\n    return total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['totalVipSpend'], [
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
    rust: {
      taskTitle: 'جمع خرید مشتریان ویژه (total_vip_spend)',
      taskDesc: 'تابع total_vip_spend(orders: Vec<Order>) -> i32 را برای جمع سفارش‌های "vip" در Rust بنویس.',
      requirements: [
        'از .filter(|o| o.tier == "vip").map(|o| o.price * o.qty).sum() استفاده کن.',
      ],
      starterCode: `fn total_vip_spend(orders: Vec<Order>) -> i32 {\n    // filter vip & sum price * qty\n    -1\n}`,
      placeholder: 'orders.into_iter().filter(|o| o.tier == "vip").map(|o| o.price * o.qty).sum()',
      exampleHint: '[{tier:"vip",price:50,qty:2}] → 100',
      referenceSolution: `fn total_vip_spend(orders: Vec<Order>) -> i32 {\n    orders\n        .into_iter()\n        .filter(|o| o.tier == "vip")\n        .map(|o| o.price * o.qty)\n        .sum()\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['total_vip_spend'], [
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

  'adv-ch-2': {
    go: {
      taskTitle: 'برترین‌های آزمون (highScorers)',
      taskDesc: 'در Go دانش‌آموزانی با Score >= minScore را فیلتر کن، بر اساس Score نزولی مرتب کن و نام‌های strings.TrimSpace‌شده آن‌ها را برگردان.',
      requirements: [
        'فیلتر، sort.Slice نزولی بر اساس امتیاز، و TrimSpace نام‌ها.',
      ],
      starterCode: `import (\n    "sort"\n    "strings"\n)\n\nfunc highScorers(students []Student, minScore int) []string {\n    // filter -> sort desc -> map trimmed names\n    return []string{"pending"}\n}`,
      placeholder: 'passed := []Student{}\nfor _, s := range students {\n    if s.Score >= minScore { passed = append(passed, s) }\n}\nsort.Slice(passed, func(i, j int) bool { return passed[i].Score > passed[j].Score })\nnames := []string{}\nfor _, s := range passed { names = append(names, strings.TrimSpace(s.Name)) }\nreturn names',
      exampleHint: '([{name:" Ali ",score:92}], 80) → ["Ali"]',
      referenceSolution: `func highScorers(students []Student, minScore int) []string {\n    passed := []Student{}\n    for _, s := range students {\n        if s.Score >= minScore {\n            passed = append(passed, s)\n        }\n    }\n    sort.Slice(passed, func(i, j int) bool {\n        return passed[i].Score > passed[j].Score\n    })\n    names := []string{}\n    for _, s := range passed {\n        names = append(names, strings.TrimSpace(s.Name))\n    }\n    return names\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['highScorers'], [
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
    rust: {
      taskTitle: 'برترین‌های آزمون (high_scorers)',
      taskDesc: 'تابع high_scorers(students: Vec<Student>, min_score: i32) -> Vec<String> را برای استخراج نام برترین‌ها در Rust پیاده‌سازی کن.',
      requirements: [
        'فیلتر s.score >= min_score، مرتب‌سازی نزولی و trim نام‌ها.',
      ],
      starterCode: `fn high_scorers(students: Vec<Student>, min_score: i32) -> Vec<String> {\n    // filter -> sort desc -> map trimmed name\n    vec!["pending".to_string()]\n}`,
      placeholder: 'let mut passed: Vec<_> = students.into_iter().filter(|s| s.score >= min_score).collect();\npassed.sort_by(|a, b| b.score.cmp(&a.score));\npassed.into_iter().map(|s| s.name.trim().to_string()).collect()',
      exampleHint: '([{name:" Ali ",score:92}], 80) → ["Ali"]',
      referenceSolution: `fn high_scorers(students: Vec<Student>, min_score: i32) -> Vec<String> {\n    let mut passed: Vec<_> = students\n        .into_iter()\n        .filter(|s| s.score >= min_score)\n        .collect();\n    passed.sort_by(|a, b| b.score.cmp(&a.score));\n    passed.into_iter().map(|s| s.name.trim().to_string()).collect()\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['high_scorers'], [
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

  'adv-ch-3': {
    go: {
      taskTitle: 'پرتکرارترین برچسب (mostFrequentTag)',
      taskDesc: 'پرتکرارترین برچسب را در اسلایس tags پیدا و برگردان (در صورت خالی بودن "" برگردان).',
      requirements: [
        'شمارش با map[string]int و پیدا کردن بیشترین تکرار.',
      ],
      starterCode: `func mostFrequentTag(tags []string) string {\n    // count tags and return most frequent (or "" if empty)\n    return "__none__"\n}`,
      placeholder: 'counts := make(map[string]int)\nbest := ""\nmax := 0\nfor _, t := range tags {\n    counts[t]++\n    if counts[t] > max { max = counts[t]; best = t }\n}\nreturn best',
      exampleHint: '["js", "py", "js", "ts", "js"] → "js"',
      referenceSolution: `func mostFrequentTag(tags []string) string {\n    counts := make(map[string]int)\n    best := ""\n    max := 0\n    for _, t := range tags {\n        counts[t]++\n        if counts[t] > max {\n            max = counts[t]\n            best = t\n        }\n    }\n    return best\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['mostFrequentTag'], [
          { label: 'پرتکرارترین تگ', input: ['js', 'py', 'js', 'ts', 'js'], expected: 'js' },
          { label: 'تگ دوم بیشتر', input: ['api', 'db', 'db'], expected: 'db' },
          { label: 'لیست خالی', input: [], expected: '' },
        ]),
    },
    rust: {
      taskTitle: 'پرتکرارترین برچسب (most_frequent_tag)',
      taskDesc: 'تابع most_frequent_tag(tags: Vec<String>) -> String را در Rust پیاده‌سازی کن.',
      requirements: [
        'شمارش با HashMap و بازگرداندن پرتکرارترین برچسب یا "".',
      ],
      starterCode: `use std::collections::HashMap;\n\nfn most_frequent_tag(tags: Vec<String>) -> String {\n    // count with HashMap and return most frequent tag or ""\n    "__none__".to_string()\n}`,
      placeholder: 'let mut counts = HashMap::new();\nfor t in tags {\n    *counts.entry(t).or_insert(0) += 1;\n}\nlet mut best = String::new();\nlet mut max = 0;\nfor (k, v) in counts {\n    if v > max { max = v; best = k; }\n}\nbest',
      exampleHint: '["js", "py", "js", "ts", "js"] → "js"',
      referenceSolution: `fn most_frequent_tag(tags: Vec<String>) -> String {\n    let mut counts = HashMap::new();\n    for t in tags {\n        *counts.entry(t).or_insert(0) += 1;\n    }\n    let mut best = String::new();\n    let mut max = 0;\n    for (k, v) in counts {\n        if v > max {\n            max = v;\n            best = k;\n        }\n    }\n    best\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['most_frequent_tag'], [
          { label: 'پرتکرارترین تگ', input: ['js', 'py', 'js', 'ts', 'js'], expected: 'js' },
          { label: 'تگ دوم بیشتر', input: ['api', 'db', 'db'], expected: 'db' },
          { label: 'لیست خالی', input: [], expected: '' },
        ]),
    },
  },

  'adv-ch-4': {
    go: {
      taskTitle: 'موتور کیف پول مالی (processWallet)',
      taskDesc: 'تراکنش‌های txs را از روی موجودی اولیه (اختیاری، پیش‌فرض 0) پردازش کن: مبلغ <= 0 نادیده گرفته شود، deposit اضافه شود و withdraw فقط در صورت کافی بودن موجودی کم شود.',
      requirements: [
        'initialBalance اختیاری با پیش‌فرض 0.',
        'موجودی هرگز نباید منفی شود و مبلغ‌های <= 0 باید رد شوند.',
      ],
      starterCode: `func processWallet(txs []Tx, initial ...int) int {\n    // balance defaults to 0 if initial not given\n    // handle deposit, guarded withdraw, ignore amount <= 0\n    return -1\n}`,
      placeholder: 'balance := 0\nif len(initial) > 0 { balance = initial[0] }\nfor _, tx := range txs {\n    if tx.Amount <= 0 { continue }\n    if tx.Type == "deposit" {\n        balance += tx.Amount\n    } else if tx.Type == "withdraw" && balance >= tx.Amount {\n        balance -= tx.Amount\n    }\n}\nreturn balance',
      exampleHint: '([{type:"deposit",amount:100},{type:"withdraw",amount:40}], 10) → 70',
      referenceSolution: `func processWallet(txs []Tx, initial ...int) int {\n    balance := 0\n    if len(initial) > 0 {\n        balance = initial[0]\n    }\n    for _, tx := range txs {\n        if tx.Amount <= 0 {\n            continue\n        }\n        if tx.Type == "deposit" {\n            balance += tx.Amount\n        } else if tx.Type == "withdraw" && balance >= tx.Amount {\n            balance -= tx.Amount\n        }\n    }\n    return balance\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['processWallet'], [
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
    rust: {
      taskTitle: 'موتور کیف پول مالی (process_wallet)',
      taskDesc: 'تابع process_wallet(txs: Vec<Tx>, initial_balance: Option<i32>) -> i32 را با نگهبان مبلغ <= 0 و محافظ موجودی منفی در Rust بنویس.',
      requirements: [
        'از initial_balance.unwrap_or(0) استفاده کن (در فیلد نوع به دلیل رزرو بودن می‌توانی tx.r#type بنویسی).',
      ],
      starterCode: `fn process_wallet(txs: Vec<Tx>, initial_balance: Option<i32>) -> i32 {\n    let mut balance = initial_balance.unwrap_or(0);\n    // handle deposit, guarded withdraw, ignore amount <= 0\n    -1\n}`,
      placeholder: 'for tx in txs {\n    if tx.amount <= 0 { continue; }\n    if tx.r#type == "deposit" {\n        balance += tx.amount;\n    } else if tx.r#type == "withdraw" && balance >= tx.amount {\n        balance -= tx.amount;\n    }\n}\nbalance',
      exampleHint: '([{type:"deposit",amount:100},{type:"withdraw",amount:40}], Some(10)) → 70',
      referenceSolution: `fn process_wallet(txs: Vec<Tx>, initial_balance: Option<i32>) -> i32 {\n    let mut balance = initial_balance.unwrap_or(0);\n    for tx in txs {\n        if tx.amount <= 0 {\n            continue;\n        }\n        if tx.r#type == "deposit" {\n            balance += tx.amount;\n        } else if tx.r#type == "withdraw" && balance >= tx.amount {\n            balance -= tx.amount;\n        }\n    }\n    balance\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['process_wallet'], [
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
};
