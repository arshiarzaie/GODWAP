import { evaluateBeginnerFunction } from '../utils/beginnerEvaluator';
import type { LanguageLessonContent } from './beginnerLessons';

export const GO_RUST_ADVANCED_CONTENT: Record<
  string,
  { go: LanguageLessonContent; rust: LanguageLessonContent }
> = {
  'adv-1-dict': {
    go: {
      codeSnippet: `prices := map[string]int{"tea": 25, "latte": 50}\nif val, ok := prices["tea"]; ok {\n    fmt.Println(val)\n} else {\n    fmt.Println(0)\n}`,
      snippetOutput: '25',
      lineBreakdown: [
        { token: 'map[string]int{...}', meaning: 'نگاشت (Map) با کلیدهای متنی و مقادیر عدد صحیح.' },
        { token: 'val, ok := m[key]', meaning: 'الگوی استاندارد Go برای خواندن ایمن کلید و بررسی وجود آن (comma ok).' },
      ],
      pitfall: 'در Go اگر کلیدی در map نباشد مقدار صفر (برای int برابر 0) برمی‌گردد؛ اما استفاده از val, ok := inventory[item] خوانایی و اطمینان بیشتری دارد.',
      taskTitle: 'خواندن امن موجودی انبار',
      taskDesc: 'تابعی به نام getStock(inventory map[string]int, item string) int در Go بنویس که موجودی item را برگرداند و اگر نبود 0 برگرداند.',
      steps: [
        'مقدار item را با val, ok := inventory[item] بخوان.',
        'اگر ok درست بود val و در غیر این صورت 0 را return کن.',
      ],
      starterCode: `func getStock(inventory map[string]int, item string) int {\n    // return stock or 0\n    \n}`,
      placeholder: 'if val, ok := inventory[item]; ok {\n    return val\n}\nreturn 0',
      exampleHint: '({"coffee": 5}, "coffee") → 5 | "tea" → 0',
      hint: 'func getStock(inventory map[string]int, item string) int {\n    if val, ok := inventory[item]; ok {\n        return val\n    }\n    return 0\n}',
      referenceSolution: `func getStock(inventory map[string]int, item string) int {\n    if val, ok := inventory[item]; ok {\n        return val\n    }\n    return 0\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['getStock'], [
          { label: 'کالای موجود', input: [{ coffee: 5, milk: 2 }, 'coffee'], expected: 5, multiArg: true },
          { label: 'کالای ناموجود', input: [{ coffee: 5 }, 'tea'], expected: 0, multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `use std::collections::HashMap;\nlet prices = HashMap::from([("tea", 25), ("latte", 50)]);\nprintln!("{}", prices.get("tea").copied().unwrap_or(0));`,
      snippetOutput: '25',
      lineBreakdown: [
        { token: 'HashMap<String, i32>', meaning: 'ساختار کلید-مقدار امن در کتابخانه استاندارد Rust.' },
        { token: '.get(item).copied().unwrap_or(0)', meaning: 'گرفتن Option مقدار و جایگزینی امن با 0 در صورت نبودن کلید.' },
      ],
      pitfall: 'در Rust نوشتن inventory[item] در زمان نبودن کلید باعث panic می‌شود؛ همیشه .get(item).copied().unwrap_or(0) ایمن است.',
      taskTitle: 'خواندن امن موجودی انبار',
      taskDesc: 'تابعی به نام get_stock(inventory: HashMap<String, i32>, item: &str) -> i32 بنویس تا موجودی item یا 0 را برگرداند.',
      steps: [
        'مقدار inventory.get(item).copied().unwrap_or(0) را برگردان.',
      ],
      starterCode: `use std::collections::HashMap;\n\nfn get_stock(inventory: HashMap<String, i32>, item: &str) -> i32 {\n    // return stock or 0\n    \n}`,
      placeholder: 'inventory.get(item).copied().unwrap_or(0)',
      exampleHint: '({"coffee": 5}, "coffee") → 5 | "tea" → 0',
      hint: 'fn get_stock(inventory: HashMap<String, i32>, item: &str) -> i32 {\n    return inventory.get(item).copied().unwrap_or(0);\n}',
      referenceSolution: `fn get_stock(inventory: HashMap<String, i32>, item: &str) -> i32 {\n    inventory.get(item).copied().unwrap_or(0)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['get_stock'], [
          { label: 'کالای موجود', input: [{ coffee: 5, milk: 2 }, 'coffee'], expected: 5, multiArg: true },
          { label: 'کالای ناموجود', input: [{ coffee: 5 }, 'tea'], expected: 0, multiArg: true },
        ]),
    },
  },

  'adv-1b-nested': {
    go: {
      codeSnippet: `type User struct {\n    Name string\n    Age  int\n}\nfor _, u := range users {\n    if u.Name == "Ali" {\n        fmt.Println(u.Age)\n    }\n}`,
      snippetOutput: '24',
      lineBreakdown: [
        { token: 'u.Name == targetName', meaning: 'مقایسه فیلد ساختار User در حلقه.' },
        { token: 'return u.Age / return nil', meaning: 'در Go برای بازگرداندن مقدار اختیاری می‌توان از any یا اشاره‌گر استفاده کرد.' },
      ],
      pitfall: 'هرگز داخل حلقه در شاخه else دستور return nil نگذار؛ وگرنه فقط اولین کاربر بررسی می‌شود!',
      taskTitle: 'یافتن سن کاربر از روی نام',
      taskDesc: 'تابع findUserAge(users []User, targetName string) any را بنویس تا سن کاربر منطبق یا nil برگرداند.',
      steps: [
        'با for _, u := range users لیست را بگرد.',
        'اگر u.Name == targetName بود return u.Age.',
        'در پایان حلقه return nil.',
      ],
      starterCode: `func findUserAge(users []User, targetName string) any {\n    // loop and return u.Age or nil\n    \n    return nil\n}`,
      placeholder: 'for _, u := range users {\n    if u.Name == targetName {\n        return u.Age\n    }\n}',
      exampleHint: '([{name:"Ali",age:24}], "Ali") -> 24',
      hint: 'func findUserAge(users []User, targetName string) any {\n    for _, u := range users {\n        if u.Name == targetName {\n            return u.Age\n        }\n    }\n    return nil\n}',
      referenceSolution: `func findUserAge(users []User, targetName string) any {\n    for _, u := range users {\n        if u.Name == targetName {\n            return u.Age\n        }\n    }\n    return nil\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['findUserAge'], [
          { label: 'کاربر موجود', input: [[{ name: 'Ali', age: 24 }, { name: 'Sara', age: 28 }], 'Sara'], expected: 28, multiArg: true },
          { label: 'کاربر ناموجود', input: [[{ name: 'Ali', age: 24 }], 'Reza'], expected: null, multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `for u in users {\n    if u.name == "Ali" {\n        return Some(u.age);\n    }\n}\nNone`,
      snippetOutput: '24',
      lineBreakdown: [
        { token: 'Option<i32>', meaning: 'تایپ استاندارد Rust برای مقداری که ممکن است وجود نداشته باشد (Some یا None).' },
        { token: 'Some(u.age)', meaning: 'برگرداندن مقدار سن داخل Option.' },
      ],
      pitfall: 'در Rust اگر کاربر پیدا نشد به‌جای مقدار جادویی، از None برگردانی کاملاً استاندارد و ایمن است.',
      taskTitle: 'یافتن سن کاربر از روی نام',
      taskDesc: 'تابع find_user_age(users: Vec<User>, target_name: &str) -> Option<i32> را بنویس تا Some(سن) یا None برگرداند.',
      steps: [
        'روی users حلقه بزن.',
        'اگر u.name == target_name بود return Some(u.age);',
        'بعد از حلقه None برگردان.',
      ],
      starterCode: `fn find_user_age(users: Vec<User>, target_name: &str) -> Option<i32> {\n    // loop and return Some(u.age) or None\n    \n    None\n}`,
      placeholder: 'for u in users {\n    if u.name == target_name {\n        return Some(u.age);\n    }\n}',
      exampleHint: '([{name:"Ali",age:24}], "Ali") -> 24',
      hint: 'fn find_user_age(users: Vec<User>, target_name: &str) -> Option<i32> {\n    for u in users {\n        if u.name == target_name {\n            return Some(u.age);\n        }\n    }\n    None\n}',
      referenceSolution: `fn find_user_age(users: Vec<User>, target_name: &str) -> Option<i32> {\n    for u in users {\n        if u.name == target_name {\n            return Some(u.age);\n        }\n    }\n    None\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['find_user_age'], [
          { label: 'کاربر موجود', input: [[{ name: 'Ali', age: 24 }, { name: 'Sara', age: 28 }], 'Sara'], expected: 28, multiArg: true },
          { label: 'کاربر ناموجود', input: [[{ name: 'Ali', age: 24 }], 'Reza'], expected: null, multiArg: true },
        ]),
    },
  },

  'adv-2-transform': {
    go: {
      codeSnippet: `out := []int{}\nfor _, n := range []int{1, 2, 3, 4} {\n    if n%2 == 0 {\n        out = append(out, n*2)\n    }\n}\nfmt.Println(out)`,
      snippetOutput: '[4, 8]',
      lineBreakdown: [
        { token: 'out := []int{}', meaning: 'اسلایس خالی غیر-nil تا هنگام خالی بودن خروجی [] باشد.' },
        { token: 'out = append(out, n*2)', meaning: 'افزودن عضو تبدیل‌شده پس از فیلتر.' },
      ],
      pitfall: 'اگر بنویسی var out []int و هیچ عددی شرط را نداشته باشد، در JSON مقدار nil برمی‌گردد؛ برای [] خالی بنویس out := []int{}.',
      taskTitle: 'فیلتر و دوبرابر کردن اعداد مثبت',
      taskDesc: 'تابع doublePositives(nums []int) []int را در Go بنویس تا اعداد > 0 را در 2 ضرب و برگرداند.',
      steps: [
        'اسلایس out := []int{} بساز.',
        'برای هر n در nums اگر n > 0 بود، append(out, n*2) را بزن و return out کن.',
      ],
      starterCode: `func doublePositives(nums []int) []int {\n    out := []int{}\n    // filter n > 0 and append n * 2\n    \n    return out\n}`,
      placeholder: 'for _, n := range nums {\n    if n > 0 {\n        out = append(out, n*2)\n    }\n}',
      exampleHint: '[-2, 3, 0, 5] → [6, 10]',
      hint: 'func doublePositives(nums []int) []int {\n    out := []int{}\n    for _, n := range nums {\n        if n > 0 {\n            out = append(out, n*2)\n        }\n    }\n    return out\n}',
      referenceSolution: `func doublePositives(nums []int) []int {\n    out := []int{}\n    for _, n := range nums {\n        if n > 0 {\n            out = append(out, n*2)\n        }\n    }\n    return out\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['doublePositives'], [
          { label: 'ترکیب مثبت و منفی', input: [-2, 3, 0, 5], expected: [6, 10] },
          { label: 'بدون عدد مثبت', input: [-1, -5, 0], expected: [] },
        ]),
    },
    rust: {
      codeSnippet: `let nums = vec![1, 2, 3, 4];\nlet out: Vec<i32> = nums.into_iter().filter(|&n| n % 2 == 0).map(|n| n * 2).collect();\nprintln!("{:?}", out);`,
      snippetOutput: '[4, 8]',
      lineBreakdown: [
        { token: '.filter(|&n| n > 0)', meaning: 'نگه‌داشتن اعداد مثبت با iterator.' },
        { token: '.map(|n| n * 2).collect()', meaning: 'دو برابر کردن هر عضو و ساخت Vec جدید.' },
      ],
      pitfall: 'به‌خاطر zero-cost abstraction در Rust، زنجیره filter/map هم خوانا است و هم بدون سربار اضافه به کد سریع کامپایل می‌شود!',
      taskTitle: 'فیلتر و دوبرابر کردن اعداد مثبت',
      taskDesc: 'تابع double_positives(nums: Vec<i32>) -> Vec<i32> را با filter و map یا حلقه تکمیل کن.',
      steps: [
        'روی nums با .into_iter().filter(|&n| n > 0).map(|n| n * 2).collect() نتیجه را بساز.',
      ],
      starterCode: `fn double_positives(nums: Vec<i32>) -> Vec<i32> {\n    // filter n > 0 then map n * 2\n    \n}`,
      placeholder: 'nums.into_iter().filter(|&n| n > 0).map(|n| n * 2).collect()',
      exampleHint: '[-2, 3, 0, 5] → [6, 10]',
      hint: 'fn double_positives(nums: Vec<i32>) -> Vec<i32> {\n    nums.into_iter().filter(|&n| n > 0).map(|n| n * 2).collect()\n}',
      referenceSolution: `fn double_positives(nums: Vec<i32>) -> Vec<i32> {\n    nums.into_iter().filter(|&n| n > 0).map(|n| n * 2).collect()\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['double_positives'], [
          { label: 'ترکیب مثبت و منفی', input: [-2, 3, 0, 5], expected: [6, 10] },
          { label: 'بدون عدد مثبت', input: [-1, -5, 0], expected: [] },
        ]),
    },
  },

  'adv-2b-reduce': {
    go: {
      codeSnippet: `total := 0\nfor _, o := range orders {\n    if o.Paid {\n        total += o.Amount\n    }\n}`,
      snippetOutput: '50',
      lineBreakdown: [
        { token: 'if o.Active', meaning: 'بررسی وضعیت بولین سفارش فعال.' },
        { token: 'total += o.Amount', meaning: 'جمع کردن مبالغ سفارش‌های تاییدشده.' },
      ],
      pitfall: 'اگر هیچ سفارشی Active نباشد، حلقه چیزی اضافه نمی‌کند و 0 برگردانده می‌شود.',
      taskTitle: 'جمع سفارش‌های فعال',
      taskDesc: 'تابع sumActiveTotals(orders []Order) int را در Go بنویس تا جمع Amount سفارش‌های دارای Active == true را برگرداند.',
      steps: [
        'total := 0 بساز و با شرط if o.Active جمع بزن.',
      ],
      starterCode: `func sumActiveTotals(orders []Order) int {\n    total := 0\n    // add o.Amount when o.Active is true\n    \n    return total\n}`,
      placeholder: 'for _, o := range orders {\n    if o.Active {\n        total += o.Amount\n    }\n}',
      exampleHint: '[{active:true,amount:40},{active:false,amount:90}] -> 40',
      hint: 'func sumActiveTotals(orders []Order) int {\n    total := 0\n    for _, o := range orders {\n        if o.Active {\n            total += o.Amount\n        }\n    }\n    return total\n}',
      referenceSolution: `func sumActiveTotals(orders []Order) int {\n    total := 0\n    for _, o := range orders {\n        if o.Active {\n            total += o.Amount\n        }\n    }\n    return total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['sumActiveTotals'], [
          { label: 'سفارش‌های ترکیبی', input: [{ active: true, amount: 40 }, { active: false, amount: 90 }, { active: true, amount: 60 }], expected: 100 },
          { label: 'همه غیرفعال', input: [{ active: false, amount: 50 }], expected: 0 },
        ]),
    },
    rust: {
      codeSnippet: `let total: i32 = orders.iter().filter(|o| o.paid).map(|o| o.amount).sum();`,
      snippetOutput: '50',
      lineBreakdown: [
        { token: '.filter(|o| o.active)', meaning: 'انتخاب سفارش‌های فعال.' },
        { token: '.map(|o| o.amount).sum()', meaning: 'تبدیل به مبلغ و محاسبه مجموع.' },
      ],
      pitfall: 'متد .sum() روی iterator خالی با خیال راحت مقدار 0 برمی‌گرداند.',
      taskTitle: 'جمع سفارش‌های فعال',
      taskDesc: 'تابع sum_active_totals(orders: Vec<Order>) -> i32 را با فیلتر و جمع‌زننده در Rust پیاده‌سازی کن.',
      steps: [
        'سفارش‌های o.active را فیلتر، o.amount را map و با .sum() جمع بزن.',
      ],
      starterCode: `fn sum_active_totals(orders: Vec<Order>) -> i32 {\n    // filter o.active, map o.amount, sum\n    \n}`,
      placeholder: 'orders.into_iter().filter(|o| o.active).map(|o| o.amount).sum()',
      exampleHint: '[{active:true,amount:40},{active:false,amount:90}] -> 40',
      hint: 'fn sum_active_totals(orders: Vec<Order>) -> i32 {\n    orders.into_iter().filter(|o| o.active).map(|o| o.amount).sum()\n}',
      referenceSolution: `fn sum_active_totals(orders: Vec<Order>) -> i32 {\n    orders.into_iter().filter(|o| o.active).map(|o| o.amount).sum()\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['sum_active_totals'], [
          { label: 'سفارش‌های ترکیبی', input: [{ active: true, amount: 40 }, { active: false, amount: 90 }, { active: true, amount: 60 }], expected: 100 },
          { label: 'همه غیرفعال', input: [{ active: false, amount: 50 }], expected: 0 },
        ]),
    },
  },

  'adv-2c-sorting': {
    go: {
      codeSnippet: `cp := append([]int{}, scores...)\nsort.Slice(cp, func(i, j int) bool {\n    return cp[i] > cp[j]\n})\nfmt.Println(cp[:2])`,
      snippetOutput: '[92, 85]',
      lineBreakdown: [
        { token: 'append([]int{}, scores...)', meaning: 'ساخت یک کپی تازه از اسلایس تا ورودی تغییر نکند.' },
        { token: 'sort.Slice(cp, func(i, j int) bool { ... })', meaning: 'مرتب‌سازی سفارشی بر اساس مقایسه دو ایندکس.' },
      ],
      pitfall: 'قبل از برش cp[:k] حتماً چک کن اگر k > len(cp) بود k را برابر len(cp) قرار بدهی تا panic رخ ندهد!',
      taskTitle: 'استخراج k امتیاز برتر در topScores(scores, k)',
      taskDesc: 'در Go تابعی بنویس که کپی scores را نزولی مرتب کند و حداکثر k عضو اول را برگرداند.',
      steps: [
        'کپی cp بساز و با sort.Slice نزولی مرتب کن.',
        'اگر k > len(cp) بود k = len(cp).',
        'مقدار cp[:k] را برگردان.',
      ],
      starterCode: `import "sort"\n\nfunc topScores(scores []int, k int) []int {\n    // copy, sort descending, guard k, return cp[:k]\n    \n}`,
      placeholder: 'cp := append([]int{}, scores...)\nsort.Slice(cp, func(i, j int) bool {\n    return cp[i] > cp[j]\n})\nif k > len(cp) {\n    k = len(cp)\n}\nreturn cp[:k]',
      exampleHint: '([45, 92, 68, 85], 2) -> [92, 85]',
      hint: 'func topScores(scores []int, k int) []int {\n    cp := append([]int{}, scores...)\n    sort.Slice(cp, func(i, j int) bool {\n        return cp[i] > cp[j]\n    })\n    if k > len(cp) {\n        k = len(cp)\n    }\n    return cp[:k]\n}',
      referenceSolution: `func topScores(scores []int, k int) []int {\n    cp := append([]int{}, scores...)\n    sort.Slice(cp, func(i, j int) bool {\n        return cp[i] > cp[j]\n    })\n    if k > len(cp) {\n        k = len(cp)\n    }\n    return cp[:k]\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['topScores'], [
          { label: '۲ امتیاز برتر', input: [[45, 92, 68, 85], 2], expected: [92, 85], multiArg: true },
          { label: 'k بزرگتر از طول لیست', input: [[10, 30], 5], expected: [30, 10], multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `let mut cp = scores.clone();\ncp.sort_by(|a, b| b.cmp(a));\ncp.truncate(2);`,
      snippetOutput: '[92, 85]',
      lineBreakdown: [
        { token: '.sort_by(|a, b| b.cmp(a))', meaning: 'مرتب‌سازی نزولی با مقایسه معکوس b نسبت به a.' },
        { token: '.truncate(k)', meaning: 'برش امن حداکثر تا k عنصر (اگر کوتاه‌تر بود دست نمی‌خورد!).' },
      ],
      pitfall: 'در Rust اگر بنویسی cp[0..k] و k از طول بزرگتر باشد panic می‌گیری؛ اما cp.truncate(k) کاملاً امن است!',
      taskTitle: 'استخراج k امتیاز برتر در top_scores(scores, k)',
      taskDesc: 'تابع top_scores(scores: Vec<i32>, k: usize) -> Vec<i32> را بنویس تا k امتیاز بزرگتر را به ترتیب نزولی برگرداند.',
      steps: [
        'کپی قابل تغییر let mut cp = scores.clone(); بساز.',
        'با cp.sort_by(|a, b| b.cmp(a)); مرتب و با cp.truncate(k); برش بزن و برگردان.',
      ],
      starterCode: `fn top_scores(scores: Vec<i32>, k: usize) -> Vec<i32> {\n    // clone, sort desc, truncate(k), return\n    \n}`,
      placeholder: 'let mut cp = scores.clone();\ncp.sort_by(|a, b| b.cmp(a));\ncp.truncate(k);\ncp',
      exampleHint: '([45, 92, 68, 85], 2) -> [92, 85]',
      hint: 'fn top_scores(scores: Vec<i32>, k: usize) -> Vec<i32> {\n    let mut cp = scores.clone();\n    cp.sort_by(|a, b| b.cmp(a));\n    cp.truncate(k);\n    cp\n}',
      referenceSolution: `fn top_scores(scores: Vec<i32>, k: usize) -> Vec<i32> {\n    let mut cp = scores.clone();\n    cp.sort_by(|a, b| b.cmp(a));\n    cp.truncate(k);\n    cp\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['top_scores'], [
          { label: '۲ امتیاز برتر', input: [[45, 92, 68, 85], 2], expected: [92, 85], multiArg: true },
          { label: 'k بزرگتر از طول لیست', input: [[10, 30], 5], expected: [30, 10], multiArg: true },
        ]),
    },
  },

  'adv-3-strings': {
    go: {
      codeSnippet: `clean := strings.TrimSpace("  Code Vibe  ")\nclean = strings.ToLower(clean)\nclean = strings.ReplaceAll(clean, " ", "-")\nfmt.Println(clean)`,
      snippetOutput: 'code-vibe',
      lineBreakdown: [
        { token: 'strings.TrimSpace(title)', meaning: 'پاک کردن فاصله‌های دو سر متن.' },
        { token: 'strings.ToLower(...)', meaning: 'تبدیل تمام حروف به کوچک.' },
        { token: 'strings.ReplaceAll(..., " ", "-")', meaning: 'تبدیل فاصله‌های وسط به خط تیره.' },
      ],
      pitfall: 'اول TrimSpace و ToLower را اجرا کن و بعد ReplaceAll بزن تا فاصله‌های دو سر تبدیل به خط تیره نشوند.',
      taskTitle: 'ساخت نامک لینک (Slug)',
      taskDesc: 'تابع makeSlug(title string) string را در Go بنویس تا متن تمیز و خط‌تیره‌گذاری‌شده برگرداند.',
      steps: [
        'از بسته strings توابع TrimSpace، ToLower و ReplaceAll را به ترتیب اعمال کن.',
      ],
      starterCode: `import "strings"\n\nfunc makeSlug(title string) string {\n    // TrimSpace -> ToLower -> ReplaceAll(" ", "-")\n    \n}`,
      placeholder: 's := strings.TrimSpace(title)\ns = strings.ToLower(s)\nreturn strings.ReplaceAll(s, " ", "-")',
      exampleHint: '"  Learn Go  " → "learn-go"',
      hint: 'func makeSlug(title string) string {\n    s := strings.TrimSpace(title)\n    s = strings.ToLower(s)\n    return strings.ReplaceAll(s, " ", "-")\n}',
      referenceSolution: `func makeSlug(title string) string {\n    s := strings.TrimSpace(title)\n    s = strings.ToLower(s)\n    return strings.ReplaceAll(s, " ", "-")\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['makeSlug'], [
          { label: 'عنوان با فاصله اضافه', input: '  Learn Go  ', expected: 'learn-go' },
          { label: 'عنوان چندکلمه‌ای', input: 'Code Vibe Cafe', expected: 'code-vibe-cafe' },
        ]),
    },
    rust: {
      codeSnippet: `let clean = "  Code Vibe  ".trim().to_lowercase().replace(" ", "-");\nprintln!("{}", clean);`,
      snippetOutput: 'code-vibe',
      lineBreakdown: [
        { token: '.trim()', meaning: 'حذف فاصله‌های ابتدا و انتهای &str.' },
        { token: '.to_lowercase().replace(" ", "-")', meaning: 'کوچک کردن حروف و جایگزینی تمام فاصله‌ها با خط تیره (در Rust متد .replace همه تکرارها را عوض می‌کند).' },
      ],
      pitfall: 'توجه کن در Rust برعکس جاوااسکریپت، .replace(" ", "-") همه فاصله‌ها را جایگزین می‌کند!',
      taskTitle: 'ساخت نامک لینک (Slug)',
      taskDesc: 'تابع make_slug(title: &str) -> String را در Rust پیاده‌سازی کن.',
      steps: [
        'زنجیره title.trim().to_lowercase().replace(" ", "-") را برگردان.',
      ],
      starterCode: `fn make_slug(title: &str) -> String {\n    // trim -> to_lowercase -> replace\n    \n}`,
      placeholder: 'title.trim().to_lowercase().replace(" ", "-")',
      exampleHint: '"  Learn Rust  " → "learn-rust"',
      hint: 'fn make_slug(title: &str) -> String {\n    title.trim().to_lowercase().replace(" ", "-")\n}',
      referenceSolution: `fn make_slug(title: &str) -> String {\n    title.trim().to_lowercase().replace(" ", "-")\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['make_slug'], [
          { label: 'عنوان با فاصله اضافه', input: '  Learn Rust  ', expected: 'learn-rust' },
          { label: 'عنوان چندکلمه‌ای', input: 'Code Vibe Cafe', expected: 'code-vibe-cafe' },
        ]),
    },
  },

  'adv-3b-validation': {
    go: {
      codeSnippet: `hasDigit := false\nhasUpper := false\nfor _, ch := range "Vibe9" {\n    if unicode.IsDigit(ch) { hasDigit = true }\n    if unicode.IsUpper(ch) { hasUpper = true }\n}`,
      snippetOutput: 'true',
      lineBreakdown: [
        { token: 'for _, ch := range pwd', meaning: 'پیمایش حرف‌به‌حرف کاراکترها (rune).' },
        { token: 'unicode.IsDigit(ch) / IsUpper(ch)', meaning: 'توابع بسته unicode برای تشخیص رقم و حرف بزرگ.' },
      ],
      pitfall: 'هر سه شرط (len(pwd) >= 8 و hasDigit و hasUpper) باید با && بررسی شوند.',
      taskTitle: 'ساخت تابع isValidPassword(pwd)',
      taskDesc: 'تابع isValidPassword(pwd string) bool را بنویس که طول >= 8، حداقل یک رقم و حداقل یک حرف بزرگ را بررسی کند.',
      steps: [
        'اگر len(pwd) < 8 بود همان ابتدا false برگردان.',
        'در حلقه روی کاراکترها با unicode.IsDigit و unicode.IsUpper پرچم‌ها را چک کن.',
        'در پایان hasDigit && hasUpper را برگردان.',
      ],
      starterCode: `import "unicode"\n\nfunc isValidPassword(pwd string) bool {\n    if len(pwd) < 8 {\n        return false\n    }\n    hasDigit := false\n    hasUpper := false\n    // check characters\n    \n    return hasDigit && hasUpper\n}`,
      placeholder: 'for _, ch := range pwd {\n    if unicode.IsDigit(ch) { hasDigit = true }\n    if unicode.IsUpper(ch) { hasUpper = true }\n}',
      exampleHint: '"CodeVibe9" -> true | "codevibe" -> false',
      hint: 'func isValidPassword(pwd string) bool {\n    if len(pwd) < 8 {\n        return false\n    }\n    hasDigit := false\n    hasUpper := false\n    for _, ch := range pwd {\n        if unicode.IsDigit(ch) {\n            hasDigit = true\n        }\n        if unicode.IsUpper(ch) {\n            hasUpper = true\n        }\n    }\n    return hasDigit && hasUpper\n}',
      referenceSolution: `func isValidPassword(pwd string) bool {\n    if len(pwd) < 8 {\n        return false\n    }\n    hasDigit := false\n    hasUpper := false\n    for _, ch := range pwd {\n        if unicode.IsDigit(ch) {\n            hasDigit = true\n        }\n        if unicode.IsUpper(ch) {\n            hasUpper = true\n        }\n    }\n    return hasDigit && hasUpper\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['isValidPassword'], [
          { label: 'رمز قوی معتبر', input: 'CodeVibe9', expected: true },
          { label: 'بدون عدد', input: 'CodeVibe', expected: false },
          { label: 'کوتاه‌تر از ۸', input: 'Ab1', expected: false },
        ]),
    },
    rust: {
      codeSnippet: `let has_digit = pwd.chars().any(|ch| ch.is_ascii_digit());\nlet has_upper = pwd.chars().any(|ch| ch.is_ascii_uppercase());`,
      snippetOutput: 'true',
      lineBreakdown: [
        { token: '.chars().any(|ch| ch.is_ascii_digit())', meaning: 'بررسی وجود حداقل یک رقم در رشته.' },
        { token: '.chars().any(|ch| ch.is_ascii_uppercase())', meaning: 'بررسی وجود حداقل یک حرف بزرگ انگلیسی.' },
      ],
      pitfall: 'تمام سه شرط طول و رقم و حرف بزرگ را با && ترکیب کن.',
      taskTitle: 'ساخت تابع is_valid_password(pwd)',
      taskDesc: 'تابع is_valid_password(pwd: &str) -> bool را در Rust بنویس تا اعتبار رمز را بررسی کند.',
      steps: [
        'سه متغیر شرط یا عبارت ترکیبی را با pwd.len() >= 8 و متدهای chars().any(...) بنویس.',
      ],
      starterCode: `fn is_valid_password(pwd: &str) -> bool {\n    // check len >= 8, has digit, has uppercase\n    \n}`,
      placeholder: 'let has_digit = pwd.chars().any(|ch| ch.is_ascii_digit());\nlet has_upper = pwd.chars().any(|ch| ch.is_ascii_uppercase());\npwd.len() >= 8 && has_digit && has_upper',
      exampleHint: '"CodeVibe9" -> true | "codevibe" -> false',
      hint: 'fn is_valid_password(pwd: &str) -> bool {\n    let has_digit = pwd.chars().any(|ch| ch.is_ascii_digit());\n    let has_upper = pwd.chars().any(|ch| ch.is_ascii_uppercase());\n    pwd.len() >= 8 && has_digit && has_upper\n}',
      referenceSolution: `fn is_valid_password(pwd: &str) -> bool {\n    let has_digit = pwd.chars().any(|ch| ch.is_ascii_digit());\n    let has_upper = pwd.chars().any(|ch| ch.is_ascii_uppercase());\n    pwd.len() >= 8 && has_digit && has_upper\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['is_valid_password'], [
          { label: 'رمز قوی معتبر', input: 'CodeVibe9', expected: true },
          { label: 'بدون عدد', input: 'CodeVibe', expected: false },
          { label: 'کوتاه‌تر از ۸', input: 'Ab1', expected: false },
        ]),
    },
  },

  'adv-3c-matrix': {
    go: {
      codeSnippet: `grid := [][]int{{1, 2}, {3, 4}}\ntotal := 0\nfor _, row := range grid {\n    for _, val := range row {\n        total += val\n    }\n}`,
      snippetOutput: '10',
      lineBreakdown: [
        { token: 'grid [][]int', meaning: 'اسلایس دوبعدی (آرایه‌ای از سطرهای عدد صحیح).' },
        { token: 'for _, row := range grid / for _, val := range row', meaning: 'دو حلقه تودرتو برای پیمایش کل ماتریس.' },
      ],
      pitfall: 'اگر فقط یک حلقه بزنی، row یک اسلایس است و با += به total اضافه نمی‌شود.',
      taskTitle: 'جمع کل اعداد جدول sumMatrix(grid)',
      taskDesc: 'تابع sumMatrix(grid [][]int) int را بنویس تا جمع تمام خانه‌های ماتریس برگردد.',
      steps: [
        'total := 0 بساز و با دو حلقه تودرتو هر val را به total اضافه کن.',
      ],
      starterCode: `func sumMatrix(grid [][]int) int {\n    total := 0\n    // nested range loop\n    \n    return total\n}`,
      placeholder: 'for _, row := range grid {\n    for _, val := range row {\n        total += val\n    }\n}',
      exampleHint: '[[1, 2], [3, 4]] -> 10',
      hint: 'func sumMatrix(grid [][]int) int {\n    total := 0\n    for _, row := range grid {\n        for _, val := range row {\n            total += val\n        }\n    }\n    return total\n}',
      referenceSolution: `func sumMatrix(grid [][]int) int {\n    total := 0\n    for _, row := range grid {\n        for _, val := range row {\n            total += val\n        }\n    }\n    return total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['sumMatrix'], [
          { label: 'جدول ۲×۲', input: [[1, 2], [3, 4]], expected: 10 },
          { label: 'جدول با ردیف خالی', input: [[5, -2], [], [7]], expected: 10 },
        ]),
    },
    rust: {
      codeSnippet: `let grid = vec![vec![1, 2], vec![3, 4]];\nlet mut total = 0;\nfor row in grid {\n    for val in row { total += val; }\n}`,
      snippetOutput: '10',
      lineBreakdown: [
        { token: 'Vec<Vec<i32>>', meaning: 'وکتور دوبعدی از اعداد صحیح.' },
        { token: 'for row in grid / for val in row', meaning: 'حلقه تودرتو روی سطر و ستون.' },
      ],
      pitfall: 'اگر ردیفی خالی باشد حلقه درونی هیچ تکراری انجام نمی‌دهد و برنامه خطایی نمی‌دهد.',
      taskTitle: 'جمع کل اعداد جدول sum_matrix(grid)',
      taskDesc: 'تابع sum_matrix(grid: Vec<Vec<i32>>) -> i32 را پیاده‌سازی کن.',
      steps: [
        'total = 0 بساز و با دو حلقه تودرتو همه خانه‌ها را جمع بزن.',
      ],
      starterCode: `fn sum_matrix(grid: Vec<Vec<i32>>) -> i32 {\n    let mut total = 0;\n    // nested loop\n    \n    total\n}`,
      placeholder: 'for row in grid {\n    for val in row {\n        total += val;\n    }\n}',
      exampleHint: '[[1, 2], [3, 4]] -> 10',
      hint: 'fn sum_matrix(grid: Vec<Vec<i32>>) -> i32 {\n    let mut total = 0;\n    for row in grid {\n        for val in row {\n            total += val;\n        }\n    }\n    total\n}',
      referenceSolution: `fn sum_matrix(grid: Vec<Vec<i32>>) -> i32 {\n    let mut total = 0;\n    for row in grid {\n        for val in row {\n            total += val;\n        }\n    }\n    total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['sum_matrix'], [
          { label: 'جدول ۲×۲', input: [[1, 2], [3, 4]], expected: 10 },
          { label: 'جدول با ردیف خالی', input: [[5, -2], [], [7]], expected: 10 },
        ]),
    },
  },

  'adv-4-sets-sort': {
    go: {
      codeSnippet: `seen := map[int]bool{}\nunique := []int{}\nfor _, n := range nums {\n    if !seen[n] {\n        seen[n] = true\n        unique = append(unique, n)\n    }\n}`,
      snippetOutput: '[9, 5, 2]',
      lineBreakdown: [
        { token: 'seen := map[int]bool{}', meaning: 'شبیه‌سازی Set در Go با map دارای مقدار bool.' },
        { token: 'sort.Slice(unique, ...)', meaning: 'مرتب‌سازی نزولی مقادیر یکتا.' },
      ],
      pitfall: 'اگر کمتر از ۲ مقدار یکتا وجود داشت، قبل از خواندن unique[1] حتماً return nil کن!',
      taskTitle: 'یافتن دومین عدد بزرگ',
      taskDesc: 'تابع secondLargest(nums []int) any را بنویس تا دومین عدد بزرگ یکتا یا nil برگرداند.',
      steps: [
        'اعداد یکتا را در unique جمع کن و نزولی مرتب کن.',
        'اگر len(unique) < 2 بود return nil وگرنه return unique[1].',
      ],
      starterCode: `import "sort"\n\nfunc secondLargest(nums []int) any {\n    // collect unique values, sort desc, return unique[1] or nil\n    \n}`,
      placeholder: 'seen := map[int]bool{}\nunique := []int{}\nfor _, n := range nums {\n    if !seen[n] {\n        seen[n] = true\n        unique = append(unique, n)\n    }\n}\nsort.Slice(unique, func(i, j int) bool { return unique[i] > unique[j] })\nif len(unique) < 2 { return nil }\nreturn unique[1]',
      exampleHint: '[4, 9, 9, 2] → 4 | [7, 7] → nil',
      hint: 'func secondLargest(nums []int) any {\n    seen := map[int]bool{}\n    unique := []int{}\n    for _, n := range nums {\n        if !seen[n] {\n            seen[n] = true\n            unique = append(unique, n)\n        }\n    }\n    sort.Slice(unique, func(i, j int) bool {\n        return unique[i] > unique[j]\n    })\n    if len(unique) < 2 {\n        return nil\n    }\n    return unique[1]\n}',
      referenceSolution: `func secondLargest(nums []int) any {\n    seen := map[int]bool{}\n    unique := []int{}\n    for _, n := range nums {\n        if !seen[n] {\n            seen[n] = true\n            unique = append(unique, n)\n        }\n    }\n    sort.Slice(unique, func(i, j int) bool {\n        return unique[i] > unique[j]\n    })\n    if len(unique) < 2 {\n        return nil\n    }\n    return unique[1]\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['secondLargest'], [
          { label: 'دارای عدد تکراری', input: [4, 9, 9, 2], expected: 4 },
          { label: 'فقط یک مقدار یکتا', input: [7, 7, 7], expected: null },
        ]),
    },
    rust: {
      codeSnippet: `let mut seen = HashSet::new();\nlet mut unique = Vec::new();\nfor n in nums {\n    if seen.insert(n) { unique.push(n); }\n}\nunique.sort_by(|a, b| b.cmp(a));`,
      snippetOutput: '[9, 5, 2]',
      lineBreakdown: [
        { token: 'seen.insert(n)', meaning: 'متد insert در HashSet فقط اگر عنصر جدید باشد true برمی‌گرداند!' },
        { token: 'unique.sort_by(|a, b| b.cmp(a))', meaning: 'مرتب‌سازی نزولی مقادیر یکتا.' },
      ],
      pitfall: 'اگر تعداد اعضای یکتا کمتر از 2 بود باید None برگردانی.',
      taskTitle: 'یافتن دومین عدد بزرگ',
      taskDesc: 'تابع second_largest(nums: Vec<i32>) -> Option<i32> را بنویس تا Some(دومین بزرگ) یا None برگرداند.',
      steps: [
        'تکراری‌ها را با HashSet حذف و unique را نزولی مرتب کن.',
        'اگر unique.len() < 2 بود None وگرنه Some(unique[1]) برگردان.',
      ],
      starterCode: `use std::collections::HashSet;\n\nfn second_largest(nums: Vec<i32>) -> Option<i32> {\n    // dedupe, sort desc, return Some(unique[1]) or None\n    \n}`,
      placeholder: 'let mut seen = HashSet::new();\nlet mut unique = Vec::new();\nfor n in nums {\n    if seen.insert(n) {\n        unique.push(n);\n    }\n}\nunique.sort_by(|a, b| b.cmp(a));\nif unique.len() < 2 {\n    return None;\n}\nSome(unique[1])',
      exampleHint: '[4, 9, 9, 2] → 4 | [7, 7] → None',
      hint: 'fn second_largest(nums: Vec<i32>) -> Option<i32> {\n    let mut seen = HashSet::new();\n    let mut unique = Vec::new();\n    for n in nums {\n        if seen.insert(n) {\n            unique.push(n);\n        }\n    }\n    unique.sort_by(|a, b| b.cmp(a));\n    if unique.len() < 2 {\n        return None;\n    }\n    Some(unique[1])\n}',
      referenceSolution: `fn second_largest(nums: Vec<i32>) -> Option<i32> {\n    let mut seen = HashSet::new();\n    let mut unique = Vec::new();\n    for n in nums {\n        if seen.insert(n) {\n            unique.push(n);\n        }\n    }\n    unique.sort_by(|a, b| b.cmp(a));\n    if unique.len() < 2 {\n        return None;\n    }\n    Some(unique[1])\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['second_largest'], [
          { label: 'دارای عدد تکراری', input: [4, 9, 9, 2], expected: 4 },
          { label: 'فقط یک مقدار یکتا', input: [7, 7, 7], expected: null },
        ]),
    },
  },

  'adv-4b-dedupe': {
    go: {
      codeSnippet: `seen := map[int]bool{}\nresult := []int{}\nfor _, x := range []int{3, 1, 3, 2, 1} {\n    if !seen[x] {\n        seen[x] = true\n        result = append(result, x)\n    }\n}`,
      snippetOutput: '[3, 1, 2]',
      lineBreakdown: [
        { token: 'if !seen[x]', meaning: 'فقط اگر قبلاً دیده نشده بود.' },
        { token: 'result = append(result, x)', meaning: 'اضافه کردن با حفظ ترتیب مشاهده.' },
      ],
      pitfall: 'تکرار روی کلیدهای map در Go ترتیب تضمینی ندارد؛ پس خروجی را همیشه داخل اسلایس result بساز.',
      taskTitle: 'پیاده‌سازی uniqueOrdered(items)',
      taskDesc: 'تابع uniqueOrdered(items []int) []int را در Go بنویس تا تکراری‌ها با حفظ ترتیب حذف شوند.',
      steps: [
        'seen := map[int]bool{} و result := []int{} بساز و اولین مشاهده‌ها را اضافه کن.',
      ],
      starterCode: `func uniqueOrdered(items []int) []int {\n    seen := map[int]bool{}\n    result := []int{}\n    // loop and keep first occurrences\n    \n    return result\n}`,
      placeholder: 'for _, x := range items {\n    if !seen[x] {\n        seen[x] = true\n        result = append(result, x)\n    }\n}',
      exampleHint: '[3, 1, 3, 2] -> [3, 1, 2]',
      hint: 'func uniqueOrdered(items []int) []int {\n    seen := map[int]bool{}\n    result := []int{}\n    for _, x := range items {\n        if !seen[x] {\n            seen[x] = true\n            result = append(result, x)\n        }\n    }\n    return result\n}',
      referenceSolution: `func uniqueOrdered(items []int) []int {\n    seen := map[int]bool{}\n    result := []int{}\n    for _, x := range items {\n        if !seen[x] {\n            seen[x] = true\n            result = append(result, x)\n        }\n    }\n    return result\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['uniqueOrdered'], [
          { label: 'اعداد تکراری', input: [3, 1, 3, 2, 1], expected: [3, 1, 2] },
          { label: 'لیست خالی', input: [], expected: [] },
        ]),
    },
    rust: {
      codeSnippet: `let mut seen = HashSet::new();\nlet mut result = Vec::new();\nfor x in items {\n    if seen.insert(x) {\n        result.push(x);\n    }\n}`,
      snippetOutput: '[3, 1, 2]',
      lineBreakdown: [
        { token: 'if seen.insert(x)', meaning: 'هم درج می‌کند و هم اگر تکراری نبود true می‌دهد!' },
        { token: 'result.push(x)', meaning: 'حفظ ترتیب دقیق عناصر در Vec خروجی.' },
      ],
      pitfall: 'HashSet ترتیب را نگه نمی‌دارد، بنابراین هم‌زمان با چک کردن در seen، مقدار را داخل result بریز.',
      taskTitle: 'پیاده‌سازی unique_ordered(items)',
      taskDesc: 'تابع unique_ordered(items: Vec<i32>) -> Vec<i32> را بنویس.',
      steps: [
        'اگر seen.insert(x) درست بود result.push(x); را صدا بزن.',
      ],
      starterCode: `use std::collections::HashSet;\n\nfn unique_ordered(items: Vec<i32>) -> Vec<i32> {\n    let mut seen = HashSet::new();\n    let mut result = Vec::new();\n    // loop and keep first occurrences\n    \n    result\n}`,
      placeholder: 'for x in items {\n    if seen.insert(x) {\n        result.push(x);\n    }\n}',
      exampleHint: '[3, 1, 3, 2] -> [3, 1, 2]',
      hint: 'fn unique_ordered(items: Vec<i32>) -> Vec<i32> {\n    let mut seen = HashSet::new();\n    let mut result = Vec::new();\n    for x in items {\n        if seen.insert(x) {\n            result.push(x);\n        }\n    }\n    result\n}',
      referenceSolution: `fn unique_ordered(items: Vec<i32>) -> Vec<i32> {\n    let mut seen = HashSet::new();\n    let mut result = Vec::new();\n    for x in items {\n        if seen.insert(x) {\n            result.push(x);\n        }\n    }\n    result\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['unique_ordered'], [
          { label: 'اعداد تکراری', input: [3, 1, 3, 2, 1], expected: [3, 1, 2] },
          { label: 'لیست خالی', input: [], expected: [] },
        ]),
    },
  },

  'adv-5-frequency': {
    go: {
      codeSnippet: `counts := make(map[string]int)\nfor _, item := range []string{"a", "b", "a"} {\n    counts[item]++\n}\nfmt.Println(counts)`,
      snippetOutput: '{"a":2,"b":1}',
      lineBreakdown: [
        { token: 'counts := make(map[string]int)', meaning: 'ساخت map خالی که مقدار پیش‌فرض هر کلید تازه در آن 0 است.' },
        { token: 'counts[w]++', meaning: 'به زیبایی ۱ واحد به تعداد تکرار اضافه می‌کند (نیازی به چک اولیه نیست!).' },
      ],
      pitfall: 'حتماً map را با make(map[string]int) مقداردهی کن؛ نوشتن روی map nil باعث panic می‌شود!',
      taskTitle: 'شمارش تعداد تکرار عناصر لیست',
      taskDesc: 'تابع countWords(items []string) map[string]int را بنویس.',
      steps: [
        'روی items حلقه بزن و بنویس counts[w]++.',
      ],
      starterCode: `func countWords(items []string) map[string]int {\n    counts := make(map[string]int)\n    // loop and increment counts\n    \n    return counts\n}`,
      placeholder: 'for _, w := range items {\n    counts[w]++\n}',
      exampleHint: '["latte","tea","latte"] → {"latte":2,"tea":1}',
      hint: 'func countWords(items []string) map[string]int {\n    counts := make(map[string]int)\n    for _, w := range items {\n        counts[w]++\n    }\n    return counts\n}',
      referenceSolution: `func countWords(items []string) map[string]int {\n    counts := make(map[string]int)\n    for _, w := range items {\n        counts[w]++\n    }\n    return counts\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['countWords'], [
          { label: 'سفارش‌های تکراری', input: ['latte', 'tea', 'latte'], expected: { latte: 2, tea: 1 } },
          { label: 'لیست خالی', input: [], expected: {} },
        ]),
    },
    rust: {
      codeSnippet: `let mut counts = HashMap::new();\nfor item in items {\n    *counts.entry(item).or_insert(0) += 1;\n}`,
      snippetOutput: '{"a":2,"b":1}',
      lineBreakdown: [
        { token: 'counts.entry(w).or_insert(0)', meaning: 'الگوی معروف Rust: اگر کلید نبود 0 بگذار و سپس ارجاع به آن را بده.' },
        { token: '*counts.entry(w).or_insert(0) += 1', meaning: 'افزایش مستقیم شمارنده داخل HashMap.' },
      ],
      pitfall: 'عملگر * برای افزایش مقدار داخل مرجع برگردانده‌شده توسط or_insert(0) لازم است.',
      taskTitle: 'شمارش تعداد تکرار عناصر لیست',
      taskDesc: 'تابع count_words(items: Vec<String>) -> HashMap<String, i32> را بنویس.',
      steps: [
        'روی items حلقه بزن و شمارنده را با entry(w).or_insert(0) افزایش بده.',
      ],
      starterCode: `use std::collections::HashMap;\n\nfn count_words(items: Vec<String>) -> HashMap<String, i32> {\n    let mut counts = HashMap::new();\n    // loop and update counts\n    \n    counts\n}`,
      placeholder: 'for w in items {\n    *counts.entry(w).or_insert(0) += 1;\n}',
      exampleHint: '["latte","tea","latte"] → {"latte":2,"tea":1}',
      hint: 'fn count_words(items: Vec<String>) -> HashMap<String, i32> {\n    let mut counts = HashMap::new();\n    for w in items {\n        *counts.entry(w).or_insert(0) += 1;\n    }\n    counts\n}',
      referenceSolution: `fn count_words(items: Vec<String>) -> HashMap<String, i32> {\n    let mut counts = HashMap::new();\n    for w in items {\n        *counts.entry(w).or_insert(0) += 1;\n    }\n    counts\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['count_words'], [
          { label: 'سفارش‌های تکراری', input: ['latte', 'tea', 'latte'], expected: { latte: 2, tea: 1 } },
          { label: 'لیست خالی', input: [], expected: {} },
        ]),
    },
  },

  'adv-5b-groupby': {
    go: {
      codeSnippet: `groups := make(map[string][]string)\nfor _, it := range items {\n    groups[it.Cat] = append(groups[it.Cat], it.Name)\n}`,
      snippetOutput: '{"drink":["tea"]}',
      lineBreakdown: [
        { token: 'map[string][]string', meaning: 'نگاشت نام دسته‌بندی به اسلایس نام کالاها.' },
        { token: 'append(groups[it.Cat], it.Name)', meaning: 'در Go متد append روی اسلایس nil هم کار می‌کند و خودکار اسلایس جدید می‌سازد!' },
      ],
      pitfall: 'اگرچه append روی مقدار صفر map کار می‌کند، اول با make(map[string][]string) خود map را بساز.',
      taskTitle: 'گروه‌بندی محصولات بر اساس cat',
      taskDesc: 'تابع groupByCat(items []Item) map[string][]string را بنویس.',
      steps: [
        'روی items حلقه بزن و بنویس groups[it.Cat] = append(groups[it.Cat], it.Name).',
      ],
      starterCode: `func groupByCat(items []Item) map[string][]string {\n    groups := make(map[string][]string)\n    // group it.Name under it.Cat\n    \n    return groups\n}`,
      placeholder: 'for _, it := range items {\n    groups[it.Cat] = append(groups[it.Cat], it.Name)\n}',
      exampleHint: '[{cat:"drink",name:"tea"}] -> {"drink":["tea"]}',
      hint: 'func groupByCat(items []Item) map[string][]string {\n    groups := make(map[string][]string)\n    for _, it := range items {\n        groups[it.Cat] = append(groups[it.Cat], it.Name)\n    }\n    return groups\n}',
      referenceSolution: `func groupByCat(items []Item) map[string][]string {\n    groups := make(map[string][]string)\n    for _, it := range items {\n        groups[it.Cat] = append(groups[it.Cat], it.Name)\n    }\n    return groups\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['groupByCat'], [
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
    rust: {
      codeSnippet: `let mut groups = HashMap::new();\nfor it in items {\n    groups.entry(it.cat).or_insert_with(Vec::new).push(it.name);\n}`,
      snippetOutput: '{"drink":["tea"]}',
      lineBreakdown: [
        { token: 'groups.entry(it.cat).or_insert_with(Vec::new)', meaning: 'اگر کلید دسته وجود نداشت یک Vec خالی می‌سازد.' },
        { token: '.push(it.name)', meaning: 'افزودن نام محصول به لیست همان دسته.' },
      ],
      pitfall: 'استفاده از entry API باعث می‌شود تنها یک بار در HashMap جستجو شود.',
      taskTitle: 'گروه‌بندی محصولات بر اساس cat',
      taskDesc: 'تابع group_by_cat(items: Vec<Item>) -> HashMap<String, Vec<String>> را بنویس.',
      steps: [
        'در حلقه با groups.entry(it.cat).or_insert_with(Vec::new).push(it.name); دسته‌ها را پر کن.',
      ],
      starterCode: `use std::collections::HashMap;\n\nfn group_by_cat(items: Vec<Item>) -> HashMap<String, Vec<String>> {\n    let mut groups = HashMap::new();\n    // group names by cat\n    \n    groups\n}`,
      placeholder: 'for it in items {\n    groups.entry(it.cat).or_insert_with(Vec::new).push(it.name);\n}',
      exampleHint: '[{cat:"drink",name:"tea"}] -> {"drink":["tea"]}',
      hint: 'fn group_by_cat(items: Vec<Item>) -> HashMap<String, Vec<String>> {\n    let mut groups = HashMap::new();\n    for it in items {\n        groups.entry(it.cat).or_insert_with(Vec::new).push(it.name);\n    }\n    groups\n}',
      referenceSolution: `fn group_by_cat(items: Vec<Item>) -> HashMap<String, Vec<String>> {\n    let mut groups = HashMap::new();\n    for it in items {\n        groups.entry(it.cat).or_insert_with(Vec::new).push(it.name);\n    }\n    groups\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['group_by_cat'], [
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
  },

  'adv-5c-guard': {
    go: {
      codeSnippet: `func safePercent(part, total float64) float64 {\n    if total == 0 {\n        return 0\n    }\n    return (part / total) * 100\n}`,
      snippetOutput: '0',
      lineBreakdown: [
        { token: 'if b == 0 { return 0 }', meaning: 'نگهبان جلوگیری از تقسیم بر صفر پیش از محاسبه.' },
        { token: 'a, b float64', meaning: 'استفاده از float64 برای حفظ دقت اعشاری تقسیم.' },
      ],
      pitfall: 'اگر نوع پارامترها int باشد تقسیم صحیح می‌شود؛ در تقسیم دقیق از float64 استفاده کن.',
      taskTitle: 'تقسیم ایمن safeDivide(a, b)',
      taskDesc: 'تابع safeDivide(a, b float64) float64 را در Go بنویس تا اگر b == 0 بود 0 برگرداند.',
      steps: [
        'اول بررسی کن if b == 0 { return 0 } و سپس return a / b.',
      ],
      starterCode: `func safeDivide(a, b float64) float64 {\n    // guard against zero division\n    \n}`,
      placeholder: 'if b == 0 {\n    return 0\n}\nreturn a / b',
      exampleHint: '(10, 2) -> 5 | (10, 0) -> 0',
      hint: 'func safeDivide(a, b float64) float64 {\n    if b == 0 {\n        return 0\n    }\n    return a / b\n}',
      referenceSolution: `func safeDivide(a, b float64) float64 {\n    if b == 0 {\n        return 0\n    }\n    return a / b\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['safeDivide'], [
          { label: 'تقسیم عادی', input: [10, 2], expected: 5, multiArg: true },
          { label: 'تقسیم بر صفر', input: [10, 0], expected: 0, multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `fn safe_percent(part: f64, total: f64) -> f64 {\n    if total == 0.0 {\n        return 0.0;\n    }\n    (part / total) * 100.0\n}`,
      snippetOutput: '0',
      lineBreakdown: [
        { token: 'if b == 0.0 { return 0.0; }', meaning: 'خروج سریع هنگام مخرج صفر در اعداد اعشاری.' },
      ],
      pitfall: 'در Rust در مقایسه float معمولاً 0.0 می‌نویسند و بدون آن تقسیم صحیح یا inf رخ می‌دهد.',
      taskTitle: 'تقسیم ایمن safe_divide(a, b)',
      taskDesc: 'تابع safe_divide(a: f64, b: f64) -> f64 را در Rust تکمیل کن.',
      steps: [
        'حالت b == 0.0 را با return 0.0 محافظت کن وگرنه a / b را برگردان.',
      ],
      starterCode: `fn safe_divide(a: f64, b: f64) -> f64 {\n    // guard against zero division\n    \n}`,
      placeholder: 'if b == 0.0 {\n    return 0.0;\n}\na / b',
      exampleHint: '(10, 2) -> 5 | (10, 0) -> 0',
      hint: 'fn safe_divide(a: f64, b: f64) -> f64 {\n    if b == 0.0 {\n        return 0.0;\n    }\n    a / b\n}',
      referenceSolution: `fn safe_divide(a: f64, b: f64) -> f64 {\n    if b == 0.0 {\n        return 0.0;\n    }\n    a / b\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['safe_divide'], [
          { label: 'تقسیم عادی', input: [10, 2], expected: 5, multiArg: true },
          { label: 'تقسیم بر صفر', input: [10, 0], expected: 0, multiArg: true },
        ]),
    },
  },

  'adv-5d-two-pointer': {
    go: {
      codeSnippet: `clean := strings.ToLower(strings.TrimSpace(" Level "))\nleft, right := 0, len(clean)-1\nfor left < right {\n    if clean[left] != clean[right] { return false }\n    left++\n    right--\n}`,
      snippetOutput: 'true',
      lineBreakdown: [
        { token: 'for left < right', meaning: 'در Go حلقه while با همین دستور for نوشته می‌شود!' },
        { token: 'left++; right--', meaning: 'حرکت دو اشاره‌گر از دو سر به وسط.' },
      ],
      pitfall: 'اگر داخل حلقه left++ یا right-- را فراموش کنی حلقه بی‌نهایت می‌شود.',
      taskTitle: 'بررسی پالیندروم با دو اشاره‌گر',
      taskDesc: 'تابع isPalindrome(text string) bool را در Go با دو اشاره‌گر بنویس.',
      steps: [
        'clean := strings.ToLower(strings.TrimSpace(text)) بساز.',
        'left := 0 و right := len(clean) - 1 بگذار و در حلقه دو طرف را مقایسه کن.',
      ],
      starterCode: `import "strings"\n\nfunc isPalindrome(text string) bool {\n    clean := strings.ToLower(strings.TrimSpace(text))\n    left := 0\n    right := len(clean) - 1\n    // two pointers loop\n    \n    return true\n}`,
      placeholder: 'for left < right {\n    if clean[left] != clean[right] {\n        return false\n    }\n    left++\n    right--\n}',
      exampleHint: '" Level " -> true | "Code" -> false',
      hint: 'func isPalindrome(text string) bool {\n    clean := strings.ToLower(strings.TrimSpace(text))\n    left := 0\n    right := len(clean) - 1\n    for left < right {\n        if clean[left] != clean[right] {\n            return false\n        }\n        left++\n        right--\n    }\n    return true\n}',
      referenceSolution: `func isPalindrome(text string) bool {\n    clean := strings.ToLower(strings.TrimSpace(text))\n    left := 0\n    right := len(clean) - 1\n    for left < right {\n        if clean[left] != clean[right] {\n            return false\n        }\n        left++\n        right--\n    }\n    return true\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['isPalindrome'], [
          { label: 'کلمه متقارن با حرف بزرگ', input: ' Level ', expected: true },
          { label: 'کلمه نامتقارن', input: 'CodeVibe', expected: false },
        ]),
    },
    rust: {
      codeSnippet: `let clean = text.trim().to_lowercase();\nlet chars: Vec<char> = clean.chars().collect();\nlet mut left = 0;\nlet mut right = chars.len() - 1;`,
      snippetOutput: 'true',
      lineBreakdown: [
        { token: 'let chars: Vec<char> = clean.chars().collect();', meaning: 'تبدیل رشته به بردار کاراکترها برای ایندکس‌گذاری مستقیم در Rust.' },
        { token: 'while left < right', meaning: 'مقایسه دو سر رشته تا رسیدن به وسط.' },
      ],
      pitfall: 'اگر chars خالی باشد نباید right = chars.len() - 1 زیر صفر برود (برای رشته غیرخالی همیشه امن است، اما چک کردن !chars.is_empty() عادت خوبی است).',
      taskTitle: 'بررسی پالیندروم با دو اشاره‌گر',
      taskDesc: 'تابع is_palindrome(text: &str) -> bool را با دو اشاره‌گر در Rust تکمیل کن.',
      steps: [
        'chars را از روی text.trim().to_lowercase() بساز.',
        'تا وقتی left < right کاراکترها را مقایسه کن و در صورت عدم تطابق false برگردان.',
      ],
      starterCode: `fn is_palindrome(text: &str) -> bool {\n    let clean = text.trim().to_lowercase();\n    let chars: Vec<char> = clean.chars().collect();\n    if chars.is_empty() { return true; }\n    let mut left = 0;\n    let mut right = chars.len() - 1;\n    // two pointers loop\n    \n    true\n}`,
      placeholder: 'while left < right {\n    if chars[left] != chars[right] {\n        return false;\n    }\n    left += 1;\n    right -= 1;\n}',
      exampleHint: '" Level " -> true | "Code" -> false',
      hint: 'fn is_palindrome(text: &str) -> bool {\n    let clean = text.trim().to_lowercase();\n    let chars: Vec<char> = clean.chars().collect();\n    if chars.is_empty() { return true; }\n    let mut left = 0;\n    let mut right = chars.len() - 1;\n    while left < right {\n        if chars[left] != chars[right] {\n            return false;\n        }\n        left += 1;\n        right -= 1;\n    }\n    true\n}',
      referenceSolution: `fn is_palindrome(text: &str) -> bool {\n    let clean = text.trim().to_lowercase();\n    let chars: Vec<char> = clean.chars().collect();\n    if chars.is_empty() { return true; }\n    let mut left = 0;\n    let mut right = chars.len() - 1;\n    while left < right {\n        if chars[left] != chars[right] {\n            return false;\n        }\n        left += 1;\n        right -= 1;\n    }\n    true\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['is_palindrome'], [
          { label: 'کلمه متقارن با حرف بزرگ', input: ' Level ', expected: true },
          { label: 'کلمه نامتقارن', input: 'CodeVibe', expected: false },
        ]),
    },
  },

  'adv-6-capstone': {
    go: {
      codeSnippet: `subtotal := 0.0\nfor _, it := range items {\n    subtotal += float64(it.Price) * float64(it.Qty)\n}\nfmt.Println(subtotal * (1 - discount/100))`,
      snippetOutput: '90',
      lineBreakdown: [
        { token: 'float64(it.Price) * float64(it.Qty)', meaning: 'تبدیل عدد صحیح قیمت و تعداد به float64 برای اعمال دقیق تخفیف.' },
        { token: 'subtotal * (1 - discountPercent / 100)', meaning: 'مبلغ نهایی پس از کسر درصد تخفیف.' },
      ],
      pitfall: 'اگر discountPercent به صورت int باشد، discountPercent / 100 در Go همیشه 0 می‌شود! حتماً به float64 تبدیل کن.',
      taskTitle: 'پیاده‌سازی cartTotal(items, discountPercent)',
      taskDesc: 'موتور محاسبه سبد خرید را با احتساب درصد تخفیف در Go پیاده‌سازی کن.',
      steps: [
        'مجموع float64(it.Price) * float64(it.Qty) را در subtotal جمع بزن.',
        'مقدار subtotal * (1 - discountPercent/100) را برگردان.',
      ],
      starterCode: `func cartTotal(items []CartItem, discountPercent float64) float64 {\n    subtotal := 0.0\n    // sum price * qty\n    \n    // apply discount and return\n    \n}`,
      placeholder: 'for _, it := range items {\n    subtotal += float64(it.Price) * float64(it.Qty)\n}\nreturn subtotal * (1 - discountPercent/100)',
      exampleHint: '([{price:50,qty:2}], 10) → 90',
      hint: 'func cartTotal(items []CartItem, discountPercent float64) float64 {\n    subtotal := 0.0\n    for _, it := range items {\n        subtotal += float64(it.Price) * float64(it.Qty)\n    }\n    return subtotal * (1 - discountPercent/100)\n}',
      referenceSolution: `func cartTotal(items []CartItem, discountPercent float64) float64 {\n    subtotal := 0.0\n    for _, it := range items {\n        subtotal += float64(it.Price) * float64(it.Qty)\n    }\n    return subtotal * (1 - discountPercent/100)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['cartTotal'], [
          { label: 'سبد با ۱۰٪ تخفیف', input: [[{ price: 50, qty: 2 }], 10], expected: 90, multiArg: true },
          { label: 'چند کالا با ۲۰٪ تخفیف', input: [[{ price: 100, qty: 1 }, { price: 50, qty: 2 }], 20], expected: 160, multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `let subtotal: f64 = items.iter().map(|it| it.price * it.qty).sum();\nprintln!("{}", subtotal * (1.0 - discount / 100.0));`,
      snippetOutput: '90',
      lineBreakdown: [
        { token: 'items.into_iter().map(|it| it.price * it.qty).sum()', meaning: 'محاسبه جمع سبد در یک خط.' },
        { token: 'subtotal * (1.0 - discount_percent / 100.0)', meaning: 'محاسبه قیمت نهایی با عدد اعشاری f64.' },
      ],
      pitfall: 'در Rust تقسیم اعشاری باید با 100.0 باشد تا نتیجه اعشاری دقیق به‌دست آید.',
      taskTitle: 'پیاده‌سازی cart_total(items, discount_percent)',
      taskDesc: 'تابع cart_total(items: Vec<CartItem>, discount_percent: f64) -> f64 را در Rust بنویس.',
      steps: [
        'جمع it.price * it.qty را حساب کن و تخفیف (1.0 - discount_percent / 100.0) را اعمال کن.',
      ],
      starterCode: `fn cart_total(items: Vec<CartItem>, discount_percent: f64) -> f64 {\n    let subtotal: f64 = items.into_iter().map(|it| it.price * it.qty).sum();\n    // apply discount and return\n    \n}`,
      placeholder: 'subtotal * (1.0 - discount_percent / 100.0)',
      exampleHint: '([{price:50,qty:2}], 10) → 90',
      hint: 'fn cart_total(items: Vec<CartItem>, discount_percent: f64) -> f64 {\n    let subtotal: f64 = items.into_iter().map(|it| it.price * it.qty).sum();\n    subtotal * (1.0 - discount_percent / 100.0)\n}',
      referenceSolution: `fn cart_total(items: Vec<CartItem>, discount_percent: f64) -> f64 {\n    let subtotal: f64 = items.into_iter().map(|it| it.price * it.qty).sum();\n    subtotal * (1.0 - discount_percent / 100.0)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['cart_total'], [
          { label: 'سبد با ۱۰٪ تخفیف', input: [[{ price: 50, qty: 2 }], 10], expected: 90, multiArg: true },
          { label: 'چند کالا با ۲۰٪ تخفیف', input: [[{ price: 100, qty: 1 }, { price: 50, qty: 2 }], 20], expected: 160, multiArg: true },
        ]),
    },
  },

  'adv-6b-mini-engine': {
    go: {
      codeSnippet: `filtered := []Product{}\nfor _, p := range products {\n    if p.Rating >= minRating { filtered = append(filtered, p) }\n}\nsort.Slice(filtered, func(i, j int) bool { return filtered[i].Rating > filtered[j].Rating })`,
      snippetOutput: '["Mocha","Tea"]',
      lineBreakdown: [
        { token: 'if p.Rating >= minRating', meaning: 'فیلتر کردن محصولات واجد شرایط.' },
        { token: 'sort.Slice(filtered, ...)', meaning: 'مرتب‌سازی نزولی روی کپی فیلترشده بر اساس Rating.' },
        { token: 'names = append(names, p.Name)', meaning: 'ساخت اسلایس نهایی نام محصولات.' },
      ],
      pitfall: 'اگر هیچ محصولی امتیاز کافی نداشت، با names := []string{} یک اسلایس خالی برگردان.',
      taskTitle: 'ساخت تابع rankProducts(products, minRating)',
      taskDesc: 'محصولات با Rating >= minRating را فیلتر، نزولی مرتب و اسلایس نام آن‌ها را برگردان.',
      steps: [
        'محصولات واجد شرایط را در filtered بریز.',
        'با sort.Slice بر اساس Rating نزولی مرتب کن.',
        'نام هر محصول را در اسلایس names بگذار و برگردان.',
      ],
      starterCode: `import "sort"\n\nfunc rankProducts(products []Product, minRating float64) []string {\n    filtered := []Product{}\n    // 1) filter, 2) sort desc by Rating, 3) map names\n    \n}`,
      placeholder: 'for _, p := range products {\n    if p.Rating >= minRating {\n        filtered = append(filtered, p)\n    }\n}\nsort.Slice(filtered, func(i, j int) bool {\n    return filtered[i].Rating > filtered[j].Rating\n})\nnames := []string{}\nfor _, p := range filtered {\n    names = append(names, p.Name)\n}\nreturn names',
      exampleHint: '([{name:"Tea",rating:4.6},{name:"Mocha",rating:4.9}], 4.5) -> ["Mocha","Tea"]',
      hint: 'func rankProducts(products []Product, minRating float64) []string {\n    filtered := []Product{}\n    for _, p := range products {\n        if p.Rating >= minRating {\n            filtered = append(filtered, p)\n        }\n    }\n    sort.Slice(filtered, func(i, j int) bool {\n        return filtered[i].Rating > filtered[j].Rating\n    })\n    names := []string{}\n    for _, p := range filtered {\n        names = append(names, p.Name)\n    }\n    return names\n}',
      referenceSolution: `func rankProducts(products []Product, minRating float64) []string {\n    filtered := []Product{}\n    for _, p := range products {\n        if p.Rating >= minRating {\n            filtered = append(filtered, p)\n        }\n    }\n    sort.Slice(filtered, func(i, j int) bool {\n        return filtered[i].Rating > filtered[j].Rating\n    })\n    names := []string{}\n    for _, p := range filtered {\n        names = append(names, p.Name)\n    }\n    return names\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['rankProducts'], [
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
    rust: {
      codeSnippet: `let mut filtered: Vec<_> = products.into_iter().filter(|p| p.rating >= min_rating).collect();\nfiltered.sort_by(|a, b| b.rating.partial_cmp(&a.rating).unwrap());\nlet names: Vec<String> = filtered.into_iter().map(|p| p.name).collect();`,
      snippetOutput: '["Mocha","Tea"]',
      lineBreakdown: [
        { token: '.filter(|p| p.rating >= min_rating)', meaning: 'انتخاب محصولات با امتیاز کافی.' },
        { token: '.sort_by(|a, b| b.rating.partial_cmp(&a.rating).unwrap())', meaning: 'مرتب‌سازی نزولی روی اعداد اعشاری f64 در Rust.' },
        { token: '.map(|p| p.name).collect()', meaning: 'تبدیل به Vec<String> نام محصولات.' },
      ],
      pitfall: 'برای مقایسه اعداد اعشاری در Rust به‌جای cmp از partial_cmp(...).unwrap() استفاده می‌شود.',
      taskTitle: 'ساخت تابع rank_products(products, min_rating)',
      taskDesc: 'موتور رتبه‌بندی محصولات را با فیلتر، مرتب‌سازی نزولی و نگاشت نام‌ها در Rust بنویس.',
      steps: [
        'محصولات واجد شرایط را فیلتر، بر اساس b.rating.partial_cmp(&a.rating).unwrap() مرتب و نامشان را جمع‌آوری کن.',
      ],
      starterCode: `fn rank_products(products: Vec<Product>, min_rating: f64) -> Vec<String> {\n    // 1) filter >= min_rating\n    // 2) sort desc by rating\n    // 3) map to p.name\n    \n}`,
      placeholder: 'let mut filtered: Vec<_> = products.into_iter().filter(|p| p.rating >= min_rating).collect();\nfiltered.sort_by(|a, b| b.rating.partial_cmp(&a.rating).unwrap());\nfiltered.into_iter().map(|p| p.name).collect()',
      exampleHint: '([{name:"Tea",rating:4.6},{name:"Mocha",rating:4.9}], 4.5) -> ["Mocha","Tea"]',
      hint: 'fn rank_products(products: Vec<Product>, min_rating: f64) -> Vec<String> {\n    let mut filtered: Vec<_> = products.into_iter().filter(|p| p.rating >= min_rating).collect();\n    filtered.sort_by(|a, b| b.rating.partial_cmp(&a.rating).unwrap());\n    filtered.into_iter().map(|p| p.name).collect()\n}',
      referenceSolution: `fn rank_products(products: Vec<Product>, min_rating: f64) -> Vec<String> {\n    let mut filtered: Vec<_> = products.into_iter().filter(|p| p.rating >= min_rating).collect();\n    filtered.sort_by(|a, b| b.rating.partial_cmp(&a.rating).unwrap());\n    filtered.into_iter().map(|p| p.name).collect()\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['rank_products'], [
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
};
