import {
  evaluateBeginnerFunction,
  evaluateScriptStdout,
  evaluateScriptVariables,
} from '../utils/beginnerEvaluator';
import type { LanguageLessonContent } from './beginnerLessons';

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
      detail: ok ? `عدد اعشاری (${val})` : `یک عدد اعشاری مثل 18.5 بده (فعلی: ${JSON.stringify(val)})`,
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

export const GO_RUST_BEGINNER_CONTENT: Record<
  string,
  { go: LanguageLessonContent; rust: LanguageLessonContent }
> = {
  'z2o-1-output': {
    go: {
      codeSnippet: `package main\nimport "fmt"\n\nfunc main() {\n    // This line is a comment\n    fmt.Println("Salam CodeVibe")\n    fmt.Println(42)\n}`,
      snippetOutput: 'Salam CodeVibe\n42',
      lineBreakdown: [
        { token: 'import "fmt"', meaning: 'وارد کردن بسته استاندارد چاپ و فرمت در Go.' },
        { token: 'fmt.Println(...)', meaning: 'چاپ مقدار و رفتن به خط بعدی.' },
        { token: '"Salam CodeVibe"', meaning: 'رشته متنی داخل گیومه دوتایی.' },
        { token: '42', meaning: 'مقدار عددی بدون نیاز به گیومه.' },
      ],
      pitfall: 'در Go رشته‌ها همیشه با گیومه دوتایی "..." نوشته می‌شوند و Println حتماً با P بزرگ است!',
      taskTitle: 'دو خط چاپ در Go بنویس',
      taskDesc: 'یک پیام شامل کلمه CodeVibe با fmt.Println چاپ کن و در خط بعد عدد 100 را نمایش بده.',
      steps: [
        'داخل func main() بنویس fmt.Println("Salam CodeVibe").',
        'در خط بعد عدد 100 را با fmt.Println(100) چاپ کن.',
      ],
      starterCode: `package main\nimport "fmt"\n\nfunc main() {\n    // Line 1: print text with CodeVibe\n    fmt.Println("")\n    // Line 2: print number 100\n}`,
      placeholder: 'fmt.Println("Salam CodeVibe")\nfmt.Println(100)',
      exampleHint: 'fmt.Println("Salam CodeVibe") | fmt.Println(100)',
      hint: 'package main\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Salam CodeVibe")\n    fmt.Println(100)\n}',
      referenceSolution: `package main\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Salam CodeVibe")\n    fmt.Println(100)\n}`,
      evaluate: (code) =>
        evaluateScriptStdout(code, 'go', [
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
    rust: {
      codeSnippet: `fn main() {\n    // This line is a comment\n    println!("Salam CodeVibe");\n    println!("{}", 42);\n}`,
      snippetOutput: 'Salam CodeVibe\n42',
      lineBreakdown: [
        { token: 'fn main()', meaning: 'نقطه شروع اجرای هر برنامه Rust.' },
        { token: 'println!(...)', meaning: 'ماکرو چاپ در خروجی (علامت ! نشانه ماکرو است).' },
        { token: '"{}"', meaning: 'جای‌نگهدار برای چاپ عدد یا متغیر داخل println!.' },
      ],
      pitfall: 'در Rust ماکروی println! حتماً علامت تعجب (!) و سمیکالن (;) پایان خط دارد.',
      taskTitle: 'دو خط چاپ در Rust بنویس',
      taskDesc: 'یک پیام شامل کلمه CodeVibe و در خط بعدی عدد 100 را با println! چاپ کن.',
      steps: [
        'داخل fn main() بنویس println!("Salam CodeVibe");.',
        'در خط بعد عدد 100 را با println!("{}", 100); چاپ کن.',
      ],
      starterCode: `fn main() {\n    // Line 1: print text with CodeVibe\n    println!("");\n    // Line 2: print number 100\n}`,
      placeholder: 'println!("Salam CodeVibe");\nprintln!("{}", 100);',
      exampleHint: 'println!("Salam CodeVibe"); | println!("{}", 100);',
      hint: `fn main() {\n    println!("Salam CodeVibe");\n    println!("{}", 100);\n}`,
      referenceSolution: `fn main() {\n    println!("Salam CodeVibe");\n    println!("{}", 100);\n}`,
      evaluate: (code) =>
        evaluateScriptStdout(code, 'rust', [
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
  },

  'z2o-2-types': {
    go: {
      codeSnippet: `package main\nimport "fmt"\n\nfunc main() {\n    age := 22          // int\n    price := 45.5      // float64\n    name := "Sara"     // string\n    isOpen := true     // bool\n    fmt.Println(name, age, price, isOpen)\n}`,
      snippetOutput: 'Sara 22 45.5 true',
      lineBreakdown: [
        { token: ':=', meaning: 'تعریف سریع متغیر با تشخیص خودکار نوع (Short declaration).' },
        { token: 'int / float64', meaning: 'عدد صحیح و عدد اعشاری با دقت دوگانه در Go.' },
        { token: 'true / false', meaning: 'مقادیر بولین با حروف کوچک.' },
      ],
      pitfall: 'عملگر := فقط برای ساخت اولیه متغیر است؛ اگر بعداً بخواهی تغییرش بدهی از = استفاده می‌کنی.',
      taskTitle: '۴ متغیر با نوع‌های مختلف در Go بساز',
      taskDesc: 'درون main متغیرهای age (عدد صحیح)، score (عدد اعشاری)، name (رشته متنی) و active (بولین) را تعریف کن.',
      steps: [
        'age := 20 و score := 18.5 بساز.',
        'name := "Ali" و active := true را اضافه کن.',
      ],
      starterCode: `package main\n\nfunc main() {\n    age := 0\n    score := 0\n    name := ""\n    active := false\n}`,
      placeholder: 'age := 20\nscore := 18.5\nname := "Ali"\nactive := true',
      exampleHint: 'age := 20 | score := 18.5 | name := "Ali" | active := true',
      hint: `package main\n\nfunc main() {\n    age := 20\n    score := 18.5\n    name := "Ali"\n    active := true\n}`,
      referenceSolution: `package main\n\nfunc main() {\n    age := 20\n    score := 18.5\n    name := "Ali"\n    active := true\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'go', [
          { name: 'age', label: 'age (عدد صحیح)', validate: (v, e) => checkType(v, e, 'int', 'age') },
          { name: 'score', label: 'score (اعشاری)', validate: (v, e) => checkType(v, e, 'float', 'score') },
          { name: 'name', label: 'name (متن)', validate: (v, e) => checkType(v, e, 'str', 'name') },
          { name: 'active', label: 'active (بولین)', validate: (v, e) => checkType(v, e, 'bool', 'active') },
        ]),
    },
    rust: {
      codeSnippet: `fn main() {\n    let age: i32 = 22;\n    let price: f64 = 45.5;\n    let name = "Sara";\n    let is_open: bool = true;\n    println!("{} {} {} {}", name, age, price, is_open);\n}`,
      snippetOutput: 'Sara 22 45.5 true',
      lineBreakdown: [
        { token: 'let age: i32', meaning: 'تعریف متغیر عدد صحیح ۳۲ بیتی (به‌صورت پیش‌فرض تغییرناپذیر).' },
        { token: 'f64 / bool', meaning: 'نوع عدد اعشاری ۶۴ بیتی و نوع بولین.' },
        { token: 'let mut x', meaning: 'اگر بخواهی مقدار متغیر بعداً عوض شود از mut استفاده می‌کنی.' },
      ],
      pitfall: 'در Rust اگر بعد از let نوع عدد اعشاری را مقداردهی می‌کنی حتماً نقطه اعشار بگذار (مثل 18.5).',
      taskTitle: '۴ متغیر تایپ‌دار در Rust بساز',
      taskDesc: 'متغیرهای age (عدد صحیح)، score (اعشاری)، name (رشته) و active (بولین) را تعریف کن.',
      steps: [
        'از let برای تعریف age، score، name و active استفاده کن.',
      ],
      starterCode: `fn main() {\n    let age: i32 = 0;\n    let score: f64 = 0.0;\n    let name = "";\n    let active: bool = false;\n}`,
      placeholder: 'let age: i32 = 20;\nlet score: f64 = 18.5;\nlet name = "Ali";\nlet active: bool = true;',
      exampleHint: 'let age: i32 = 20; let score: f64 = 18.5;',
      hint: `fn main() {\n    let age: i32 = 20;\n    let score: f64 = 18.5;\n    let name = "Ali";\n    let active: bool = true;\n}`,
      referenceSolution: `fn main() {\n    let age: i32 = 20;\n    let score: f64 = 18.5;\n    let name = "Ali";\n    let active: bool = true;\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'rust', [
          { name: 'age', label: 'age (عدد صحیح)', validate: (v, e) => checkType(v, e, 'int', 'age') },
          { name: 'score', label: 'score (اعشاری)', validate: (v, e) => checkType(v, e, 'float', 'score') },
          { name: 'name', label: 'name (متن)', validate: (v, e) => checkType(v, e, 'str', 'name') },
          { name: 'active', label: 'active (بولین)', validate: (v, e) => checkType(v, e, 'bool', 'active') },
        ]),
    },
  },

  'z2o-2b-strings': {
    go: {
      codeSnippet: `name := "Sara"\nlevel := 3\nmsg := fmt.Sprintf("Hi %s, level %d", name, level)\nfmt.Println(msg)`,
      snippetOutput: 'Hi Sara, level 3',
      lineBreakdown: [
        { token: 'fmt.Sprintf(...)', meaning: 'ساخت رشته فرمت‌شده بدون چاپ مستقیم.' },
        { token: '%s', meaning: 'جای‌نگهدار برای رشته متنی (String).' },
        { token: '%d', meaning: 'جای‌نگهدار برای عدد صحیح (Decimal int).' },
      ],
      pitfall: 'تعداد و ترتیب %s و %d باید دقیقاً با آرگومان‌های بعدی یکی باشد.',
      taskTitle: 'ساخت پیام خوش‌آمدگویی با fmt.Sprintf',
      taskDesc: 'تابع greet(name string, age int) string را بنویس تا متن "Hello <name>, age <age>" را برگرداند.',
      steps: [
        'از fmt.Sprintf("Hello %s, age %d", name, age) استفاده کن و آن را return کن.',
      ],
      starterCode: `func greet(name string, age int) string {\n    // return formatted greeting using fmt.Sprintf\n    return ""\n}`,
      placeholder: 'return fmt.Sprintf("Hello %s, age %d", name, age)',
      exampleHint: '("Ali", 20) -> "Hello Ali, age 20"',
      hint: `func greet(name string, age int) string {\n    return fmt.Sprintf("Hello %s, age %d", name, age)\n}`,
      referenceSolution: `func greet(name string, age int) string {\n    return fmt.Sprintf("Hello %s, age %d", name, age)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['greet'], [
          { label: 'سلام به Ali', input: ['Ali', 20], expected: 'Hello Ali, age 20', multiArg: true },
          { label: 'سلام به Sara', input: ['Sara', 25], expected: 'Hello Sara, age 25', multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `let name = "Sara";\nlet level = 3;\nlet msg = format!("Hi {}, level {}", name, level);\nprintln!("{}", msg);`,
      snippetOutput: 'Hi Sara, level 3',
      lineBreakdown: [
        { token: 'format!(...)', meaning: 'ماکروی استاندارد Rust برای ساخت رشته String جدید.' },
        { token: '{}', meaning: 'جای‌نگهدار هوشمند برای متن و عدد.' },
      ],
      pitfall: 'ماکرو format! با علامت تعجب (!) نوشته می‌شود و خروجی String تولید می‌کند.',
      taskTitle: 'ساخت پیام خوش‌آمدگویی با format!',
      taskDesc: 'تابع greet(name: &str, age: i32) -> String را بنویس تا رشته "Hello <name>, age <age>" را برگرداند.',
      steps: [
        'از ماکرو format!("Hello {}, age {}", name, age) استفاده کن.',
      ],
      starterCode: `fn greet(name: &str, age: i32) -> String {\n    // return formatted greeting\n    String::new()\n}`,
      placeholder: 'format!("Hello {}, age {}", name, age)',
      exampleHint: '("Ali", 20) -> "Hello Ali, age 20"',
      hint: `fn greet(name: &str, age: i32) -> String {\n    format!("Hello {}, age {}", name, age)\n}`,
      referenceSolution: `fn greet(name: &str, age: i32) -> String {\n    format!("Hello {}, age {}", name, age)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['greet'], [
          { label: 'سلام به Ali', input: ['Ali', 20], expected: 'Hello Ali, age 20', multiArg: true },
          { label: 'سلام به Sara', input: ['Sara', 25], expected: 'Hello Sara, age 25', multiArg: true },
        ]),
    },
  },

  'z2o-2d-string-methods': {
    go: {
      codeSnippet: `raw := "  Espresso  "\nclean := strings.ToLower(strings.TrimSpace(raw))\nfmt.Println(clean)`,
      snippetOutput: 'espresso',
      lineBreakdown: [
        { token: 'strings.TrimSpace(s)', meaning: 'حذف فاصله‌های ابتدا و انتهای رشته.' },
        { token: 'strings.ToLower(s)', meaning: 'تبدیل تمام حروف انگلیسی به کوچک.' },
      ],
      pitfall: 'در Go توابع رشته به‌جای متد روی رشته، در پکیج strings قرار دارند (مثل strings.TrimSpace).',
      taskTitle: 'استانداردسازی برچسب (cleanTag)',
      taskDesc: 'تابع cleanTag(text string) string را بنویس تا فاصله‌های اطراف متن را پاک و همه حروف را کوچک کند.',
      steps: [
        'ابتدا strings.TrimSpace(text) و سپس strings.ToLower(...) را صدا بزن.',
      ],
      starterCode: `func cleanTag(text string) string {\n    // trim spaces and lowercase\n    return ""\n}`,
      placeholder: 'return strings.ToLower(strings.TrimSpace(text))',
      exampleHint: '"  Golang  " -> "golang"',
      hint: `func cleanTag(text string) string {\n    return strings.ToLower(strings.TrimSpace(text))\n}`,
      referenceSolution: `func cleanTag(text string) string {\n    return strings.ToLower(strings.TrimSpace(text))\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['cleanTag', 'clean_tag'], [
          { label: 'با فاصله و حروف بزرگ', input: '  Golang  ', expected: 'golang' },
          { label: 'متن تمیز', input: 'Web', expected: 'web' },
        ]),
    },
    rust: {
      codeSnippet: `let raw = "  Espresso  ";\nlet clean = raw.trim().to_lowercase();\nprintln!("{}", clean);`,
      snippetOutput: 'espresso',
      lineBreakdown: [
        { token: '.trim()', meaning: 'حذف فاصله‌های ابتدا و انتهای رشته.' },
        { token: '.to_lowercase()', meaning: 'ساخت String جدید با حروف کوچک.' },
      ],
      pitfall: 'به یاد داشته باش در Rust نام متد .to_lowercase() با آندرلاین است.',
      taskTitle: 'استانداردسازی برچسب (clean_tag)',
      taskDesc: 'تابع clean_tag(text: &str) -> String را تکمیل کن تا فاصله‌ها را پاک و حروف را کوچک برگرداند.',
      steps: [
        'متدهای .trim() و .to_lowercase() را روی text زنجیر کن.',
      ],
      starterCode: `fn clean_tag(text: &str) -> String {\n    // trim spaces and lowercase\n    String::new()\n}`,
      placeholder: 'text.trim().to_lowercase()',
      exampleHint: '"  RustLang  " -> "rustlang"',
      hint: `fn clean_tag(text: &str) -> String {\n    text.trim().to_lowercase()\n}`,
      referenceSolution: `fn clean_tag(text: &str) -> String {\n    text.trim().to_lowercase()\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['clean_tag', 'cleanTag'], [
          { label: 'با فاصله و حروف بزرگ', input: '  RustLang  ', expected: 'rustlang' },
          { label: 'متن تمیز', input: 'Web', expected: 'web' },
        ]),
    },
  },

  'z2o-2c-casting': {
    go: {
      codeSnippet: `rawA, _ := strconv.Atoi("12")\nrawB, _ := strconv.Atoi("8")\nfmt.Println(rawA + rawB)`,
      snippetOutput: '20',
      lineBreakdown: [
        { token: 'strconv.Atoi(s)', meaning: 'تبدیل رشته به عدد صحیح؛ دو مقدار (عدد، خطا) برمی‌گرداند.' },
        { token: 'val, _ := ...', meaning: 'نادیده گرفتن مقدار دوم (خطا) با علامت _.' },
      ],
      pitfall: 'strconv.Atoi دو خروجی برمی‌گرداند؛ بنابراین باید بنویسی val, _ := strconv.Atoi(a).',
      taskTitle: 'جمع زدن دو عدد متنی با strconv.Atoi',
      taskDesc: 'تابع addTextNums(a, b string) int را بنویس که دو رشته عددی را تبدیل و جمع کند.',
      steps: [
        'هر دو ورودی a و b را با strconv.Atoi به عدد تبدیل کن و مجموع را return کن.',
      ],
      starterCode: `func addTextNums(a string, b string) int {\n    // convert using strconv.Atoi and return sum\n    return 0\n}`,
      placeholder: 'x, _ := strconv.Atoi(a)\ny, _ := strconv.Atoi(b)\nreturn x + y',
      exampleHint: '("15", "25") -> 40',
      hint: `func addTextNums(a string, b string) int {\n    x, _ := strconv.Atoi(a)\n    y, _ := strconv.Atoi(b)\n    return x + y\n}`,
      referenceSolution: `func addTextNums(a string, b string) int {\n    x, _ := strconv.Atoi(a)\n    y, _ := strconv.Atoi(b)\n    return x + y\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['addTextNums', 'add_text_nums'], [
          { label: 'جمع ۱۵ و ۲۵', input: ['15', '25'], expected: 40, multiArg: true },
          { label: 'جمع ۰ و ۷', input: ['0', '7'], expected: 7, multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `let raw_a: i32 = "12".parse().unwrap();\nlet raw_b: i32 = "8".parse().unwrap();\nprintln!("{}", raw_a + raw_b);`,
      snippetOutput: '20',
      lineBreakdown: [
        { token: '.parse()', meaning: 'پارس کردن رشته به نوع عدد هدف (مثل i32).' },
        { token: '.unwrap()', meaning: 'استخراج عدد از Result در صورت معتبر بودن رشته.' },
      ],
      pitfall: 'اگر رشته خالی یا غیرعددی باشد .parse().unwrap_or(0) امن‌تر است.',
      taskTitle: 'جمع زدن دو عدد متنی با .parse()',
      taskDesc: 'تابع add_text_nums(a: &str, b: &str) -> i32 را بنویس تا دو رشته را تبدیل و جمع کند.',
      steps: [
        'هر ورودی را با .parse().unwrap_or(0) به عدد صحیح تبدیل کن و برگردان.',
      ],
      starterCode: `fn add_text_nums(a: &str, b: &str) -> i32 {\n    // parse both strings to i32 and add\n    0\n}`,
      placeholder: 'let x: i32 = a.parse().unwrap_or(0);\nlet y: i32 = b.parse().unwrap_or(0);\nx + y',
      exampleHint: '("15", "25") -> 40',
      hint: `fn add_text_nums(a: &str, b: &str) -> i32 {\n    let x: i32 = a.parse().unwrap_or(0);\n    let y: i32 = b.parse().unwrap_or(0);\n    x + y\n}`,
      referenceSolution: `fn add_text_nums(a: &str, b: &str) -> i32 {\n    let x: i32 = a.parse().unwrap_or(0);\n    let y: i32 = b.parse().unwrap_or(0);\n    x + y\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['add_text_nums', 'addTextNums'], [
          { label: 'جمع ۱۵ و ۲۵', input: ['15', '25'], expected: 40, multiArg: true },
          { label: 'جمع ۰ و ۷', input: ['0', '7'], expected: 7, multiArg: true },
        ]),
    },
  },

  'z2o-3-operators': {
    go: {
      codeSnippet: `cups := 3\nprice := 50\ntotal := cups * price\nrem := 7 % 2\nfmt.Println("Total:", total, "Rem:", rem)`,
      snippetOutput: 'Total: 150 Rem: 1',
      lineBreakdown: [
        { token: '*', meaning: 'عملگر ضرب عددی.' },
        { token: '%', meaning: 'باقی‌مانده تقسیم صحیح.' },
        { token: '"Salam " + name', meaning: 'چسباندن دو رشته متنی.' },
      ],
      pitfall: 'در Go هم مثل پایتون نمی‌توان رشته و عدد را مستقیم با + جمع زد.',
      taskTitle: 'فاکتور کافه را حساب کن',
      taskDesc: 'متغیرهای total (ضرب price و count)، rem (باقی‌مانده 10 % 2) و greeting ("Salam " + name) را بساز.',
      steps: [
        'total := price * count، rem := 10 % 2 و greeting := "Salam " + name بنویس.',
      ],
      starterCode: `package main\n\nfunc main() {\n    price := 40\n    count := 3\n    name := "Vibe"\n\n    total := 0\n    rem := 0\n    greeting := ""\n}`,
      placeholder: 'total := price * count\nrem := 10 % 2\ngreeting := "Salam " + name',
      exampleHint: 'total = 120 | rem = 0 | greeting = "Salam Vibe"',
      hint: `package main\n\nfunc main() {\n    price := 40\n    count := 3\n    name := "Vibe"\n\n    total := price * count\n    rem := 10 % 2\n    greeting := "Salam " + name\n}`,
      referenceSolution: `package main\n\nfunc main() {\n    price := 40\n    count := 3\n    name := "Vibe"\n\n    total := price * count\n    rem := 10 % 2\n    greeting := "Salam " + name\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'go', [
          { name: 'total', label: 'total برابر 120', validate: (v) => ({ passed: v === 120, detail: `مقدار: ${v}` }) },
          { name: 'rem', label: 'rem برابر 0', validate: (v) => ({ passed: v === 0, detail: `مقدار: ${v}` }) },
          { name: 'greeting', label: 'greeting برابر "Salam Vibe"', validate: (v) => ({ passed: v === 'Salam Vibe', detail: `مقدار: ${JSON.stringify(v)}` }) },
        ]),
    },
    rust: {
      codeSnippet: `let cups = 3;\nlet price = 50;\nlet total = cups * price;\nlet rem = 7 % 2;\nprintln!("{} {}", total, rem);`,
      snippetOutput: '150 1',
      lineBreakdown: [
        { token: '*', meaning: 'ضرب دو عدد.' },
        { token: '%', meaning: 'باقی‌مانده تقسیم صحیح.' },
        { token: 'format!("Salam {}", name)', meaning: 'چسباندن امن متن در Rust.' },
      ],
      pitfall: 'در Rust برای ساخت رشته ترکیبی، format!("Salam {}", name) تمیزترین روش است.',
      taskTitle: 'فاکتور کافه را حساب کن',
      taskDesc: 'متغیرهای total (ضرب price و count)، rem (باقی‌مانده 10 % 2) و greeting ("Salam " + name) را محاسبه کن.',
      steps: [
        'total، rem و greeting را داخل fn main() مقداردهی کن.',
      ],
      starterCode: `fn main() {\n    let price = 40;\n    let count = 3;\n    let name = "Vibe";\n\n    let total = 0;\n    let rem = 0;\n    let greeting = "";\n}`,
      placeholder: 'let total = price * count;\nlet rem = 10 % 2;\nlet greeting = format!("Salam {}", name);',
      exampleHint: 'total = 120 | rem = 0 | greeting = "Salam Vibe"',
      hint: `fn main() {\n    let price = 40;\n    let count = 3;\n    let name = "Vibe";\n\n    let total = price * count;\n    let rem = 10 % 2;\n    let greeting = format!("Salam {}", name);\n}`,
      referenceSolution: `fn main() {\n    let price = 40;\n    let count = 3;\n    let name = "Vibe";\n\n    let total = price * count;\n    let rem = 10 % 2;\n    let greeting = format!("Salam {}", name);\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'rust', [
          { name: 'total', label: 'total برابر 120', validate: (v) => ({ passed: v === 120, detail: `مقدار: ${v}` }) },
          { name: 'rem', label: 'rem برابر 0', validate: (v) => ({ passed: v === 0, detail: `مقدار: ${v}` }) },
          { name: 'greeting', label: 'greeting برابر "Salam Vibe"', validate: (v) => ({ passed: v === 'Salam Vibe', detail: `مقدار: ${JSON.stringify(v)}` }) },
        ]),
    },
  },

  'z2o-3c-modulo': {
    go: {
      codeSnippet: `mins := 135\nhours := mins / 60\nrem := mins % 60\nfmt.Println([]int{hours, rem})`,
      snippetOutput: '[2,15]',
      lineBreakdown: [
        { token: 'totalMinutes / 60', meaning: 'در Go تقسیم دو عدد int خودکار صحیح (بدون اعشار) است!' },
        { token: '[]int{hours, mins}', meaning: 'ساخت یک اسلایس دوتایی از اعداد صحیح.' },
      ],
      pitfall: 'اگر متغیرها int باشند، تقسیم / در Go مثل // پایتون بخش صحیح را می‌دهد.',
      taskTitle: 'تبدیل دقیقه به ساعت و دقیقه',
      taskDesc: 'تابع splitMinutes(totalMinutes int) []int را بنویس تا اسلایس [ساعت, دقیقه] برگرداند.',
      steps: [
        'ساعت و دقیقه را با / و % حساب کرده و []int{hours, mins} را برگردان.',
      ],
      starterCode: `func splitMinutes(totalMinutes int) []int {\n    // return []int{hours, minutes}\n    return []int{0, 0}\n}`,
      placeholder: 'return []int{totalMinutes / 60, totalMinutes % 60}',
      exampleHint: '135 -> [2, 15]',
      hint: `func splitMinutes(totalMinutes int) []int {\n    return []int{totalMinutes / 60, totalMinutes % 60}\n}`,
      referenceSolution: `func splitMinutes(totalMinutes int) []int {\n    return []int{totalMinutes / 60, totalMinutes % 60}\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['splitMinutes', 'split_minutes'], [
          { label: '۱۳۵ دقیقه', input: 135, expected: [2, 15] },
          { label: 'کمتر از ۱ ساعت', input: 45, expected: [0, 45] },
        ]),
    },
    rust: {
      codeSnippet: `let mins: i32 = 135;\nlet hours = mins / 60;\nlet rem = mins % 60;\nprintln!("{:?}", vec![hours, rem]);`,
      snippetOutput: '[2,15]',
      lineBreakdown: [
        { token: 'total_minutes / 60', meaning: 'در Rust تقسیم دو i32 خودکار عدد صحیح می‌دهد.' },
        { token: 'vec![hours, mins]', meaning: 'ساخت Vec<i32> با ماکرو vec!.' },
      ],
      pitfall: 'برای برگشت لیست اعداد در Rust از vec![...] استفاده می‌کنیم.',
      taskTitle: 'تبدیل دقیقه به ساعت و دقیقه',
      taskDesc: 'تابع split_minutes(total_minutes: i32) -> Vec<i32> را بنویس تا vec![hours, mins] را برگرداند.',
      steps: [
        'ساعت و دقیقه را محاسبه کرده و vec![hours, mins] را برگردان.',
      ],
      starterCode: `fn split_minutes(total_minutes: i32) -> Vec<i32> {\n    // return vec![hours, minutes]\n    vec![]\n}`,
      placeholder: 'vec![total_minutes / 60, total_minutes % 60]',
      exampleHint: '135 -> [2, 15]',
      hint: `fn split_minutes(total_minutes: i32) -> Vec<i32> {\n    vec![total_minutes / 60, total_minutes % 60]\n}`,
      referenceSolution: `fn split_minutes(total_minutes: i32) -> Vec<i32> {\n    vec![total_minutes / 60, total_minutes % 60]\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['split_minutes', 'splitMinutes'], [
          { label: '۱۳۵ دقیقه', input: 135, expected: [2, 15] },
          { label: 'کمتر از ۱ ساعت', input: 45, expected: [0, 45] },
        ]),
    },
  },

  'z2o-3b-compare': {
    go: {
      codeSnippet: `age := 20\nisAdult := age >= 18\nfmt.Println(isAdult)`,
      snippetOutput: 'true',
      lineBreakdown: [
        { token: 'bool', meaning: 'نوع مقدار برگشتی تابع که true یا false است.' },
        { token: 'age >= 18', meaning: 'عبارت مقایسه‌ای که مستقیم مقدار bool می‌سازد.' },
      ],
      pitfall: 'در Go از == و != برای مقایسه استفاده می‌شود و نوع دو طرف مقایسه باید همخوان باشد.',
      taskTitle: 'بررسی سن مجاز',
      taskDesc: 'تابع isAdult(age int) bool را بنویس تا برای age >= 18 مقدار true وگرنه false برگرداند.',
      steps: ['مستقیم عبارت return age >= 18 را بنویس.'],
      starterCode: `func isAdult(age int) bool {\n    // return true if age >= 18\n    return false\n}`,
      placeholder: 'return age >= 18',
      exampleHint: '18 -> true | 15 -> false',
      hint: `func isAdult(age int) bool {\n    return age >= 18\n}`,
      referenceSolution: `func isAdult(age int) bool {\n    return age >= 18\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['isAdult', 'is_adult'], [
          { label: 'سن ۱۸ سال', input: 18, expected: true },
          { label: 'سن ۱۵ سال', input: 15, expected: false },
        ]),
    },
    rust: {
      codeSnippet: `let age = 20;\nlet is_adult = age >= 18;\nprintln!("{}", is_adult);`,
      snippetOutput: 'true',
      lineBreakdown: [
        { token: '-> bool', meaning: 'نوع خروجی تابع بولین است.' },
        { token: 'age >= 18', meaning: 'عبارت بدون سمیکالن در انتهای تابع یعنی return خودکار!' },
      ],
      pitfall: 'در Rust اگر انتهای آخرین خط تابع سمیکالن (;) نگذاری، مقدارش خودکار return می‌شود.',
      taskTitle: 'بررسی سن مجاز',
      taskDesc: 'تابع is_adult(age: i32) -> bool را بنویس.',
      steps: ['عبارت age >= 18 را به‌عنوان خروجی تابع برگردان.'],
      starterCode: `fn is_adult(age: i32) -> bool {\n    // return true if age >= 18\n    false\n}`,
      placeholder: 'age >= 18',
      exampleHint: '18 -> true | 15 -> false',
      hint: `fn is_adult(age: i32) -> bool {\n    age >= 18\n}`,
      referenceSolution: `fn is_adult(age: i32) -> bool {\n    age >= 18\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['is_adult', 'isAdult'], [
          { label: 'سن ۱۸ سال', input: 18, expected: true },
          { label: 'سن ۱۵ سال', input: 15, expected: false },
        ]),
    },
  },

  'z2o-4-conditions': {
    go: {
      codeSnippet: `temp := 30\nif temp > 25 {\n    fmt.Println("Warm")\n} else {\n    fmt.Println("Cool")\n}`,
      snippetOutput: 'Warm',
      lineBreakdown: [
        { token: 'if temp > 25 {', meaning: 'در Go شرط پرانتز لازم ندارد ولی آکولاد { در همان خط اجباری است.' },
        { token: '} else {', meaning: 'else حتماً باید دقیقاً بعد از } خط قبل بیاید.' },
      ],
      pitfall: 'اگر آکولاد { را به خط بعد ببری یا else را زیر } بنویسی، کامپایلر Go خطا می‌دهد!',
      taskTitle: 'بررسی قبولی یا تلاش بیشتر',
      taskDesc: 'اگر score >= 50 بود "PASS" و در غیر این صورت "RETRY" را با fmt.Println چاپ کن.',
      steps: [
        'شرط if score >= 50 { بنویس و داخلش fmt.Println("PASS").',
        'بخش } else { fmt.Println("RETRY") } را اضافه کن.',
      ],
      starterCode: `package main\nimport "fmt"\n\nfunc main() {\n    score := 75\n    // Write your if/else below:\n}`,
      placeholder: 'if score >= 50 {\n    fmt.Println("PASS")\n} else {\n    fmt.Println("RETRY")\n}',
      exampleHint: 'if score >= 50 { fmt.Println("PASS") }',
      hint: `package main\nimport "fmt"\n\nfunc main() {\n    score := 75\n    if score >= 50 {\n        fmt.Println("PASS")\n    } else {\n        fmt.Println("RETRY")\n    }\n}`,
      referenceSolution: `package main\nimport "fmt"\n\nfunc main() {\n    score := 75\n    if score >= 50 {\n        fmt.Println("PASS")\n    } else {\n        fmt.Println("RETRY")\n    }\n}`,
      evaluate: (code) =>
        evaluateScriptStdout(code, 'go', [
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
    rust: {
      codeSnippet: `let temp = 30;\nif temp > 25 {\n    println!("Warm");\n} else {\n    println!("Cool");\n}`,
      snippetOutput: 'Warm',
      lineBreakdown: [
        { token: 'if temp > 25 {', meaning: 'در Rust هم شرط بدون پرانتز نوشته می‌شود.' },
        { token: '} else {', meaning: 'مسیر جایگزین در صورت نادرست بودن شرط.' },
      ],
      pitfall: 'شرط در Rust نیازی به پرانتز ندارد، اما بدنه همیشه داخل آکولاد { } قرار می‌گیرد.',
      taskTitle: 'بررسی قبولی یا تلاش بیشتر',
      taskDesc: 'اگر score >= 50 بود "PASS" و در غیر این صورت "RETRY" را با println! چاپ کن.',
      steps: [
        'با if score >= 50 و else پیام مناسب را چاپ کن.',
      ],
      starterCode: `fn main() {\n    let score = 75;\n    // Write your if/else below:\n}`,
      placeholder: 'if score >= 50 {\n    println!("PASS");\n} else {\n    println!("RETRY");\n}',
      exampleHint: 'if score >= 50 { println!("PASS"); }',
      hint: `fn main() {\n    let score = 75;\n    if score >= 50 {\n        println!("PASS");\n    } else {\n        println!("RETRY");\n    }\n}`,
      referenceSolution: `fn main() {\n    let score = 75;\n    if score >= 50 {\n        println!("PASS");\n    } else {\n        println!("RETRY");\n    }\n}`,
      evaluate: (code) =>
        evaluateScriptStdout(code, 'rust', [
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

  'z2o-4b-logic': {
    go: {
      codeSnippet: `if score >= 90 {\n    return "A"\n} else if score >= 70 {\n    return "B"\n} else {\n    return "C"\n}`,
      snippetOutput: 'B',
      lineBreakdown: [
        { token: '} else if score >= 70 {', meaning: 'شرط میانی در Go.' },
        { token: '&& / ||', meaning: 'عملگر منطقی «و» و «یا».' },
      ],
      pitfall: 'همیشه از محدوده بالاتر (>= 90) شروع کن تا نمره 95 اشتباهی "B" نگیرد.',
      taskTitle: 'تبدیل نمره به رتبه A/B/C',
      taskDesc: 'تابع gradeLabel(score int) string را بنویس: >= 90 => "A"، >= 70 => "B" و بقیه => "C".',
      steps: ['زنجیره if / else if / else را تکمیل کن.'],
      starterCode: `func gradeLabel(score int) string {\n    // return "A", "B", or "C"\n    return ""\n}`,
      placeholder: 'if score >= 90 {\n    return "A"\n} else if score >= 70 {\n    return "B"\n}\nreturn "C"',
      exampleHint: '95 -> "A" | 75 -> "B" | 50 -> "C"',
      hint: `func gradeLabel(score int) string {\n    if score >= 90 {\n        return "A"\n    } else if score >= 70 {\n        return "B"\n    }\n    return "C"\n}`,
      referenceSolution: `func gradeLabel(score int) string {\n    if score >= 90 {\n        return "A"\n    } else if score >= 70 {\n        return "B"\n    }\n    return "C"\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['gradeLabel', 'grade_label'], [
          { label: 'نمره ۹۵', input: 95, expected: 'A' },
          { label: 'نمره ۷۵', input: 75, expected: 'B' },
          { label: 'نمره ۴۰', input: 40, expected: 'C' },
        ]),
    },
    rust: {
      codeSnippet: `if score >= 90 {\n    "A"\n} else if score >= 70 {\n    "B"\n} else {\n    "C"\n}`,
      snippetOutput: 'B',
      lineBreakdown: [
        { token: 'if ... { "A" } else { "C" }', meaning: 'در Rust حتی می‌توانی نتیجه if/else را مستقیم return کنی.' },
      ],
      pitfall: 'اگر return می‌نویسی، رشته‌های ثابت "A".to_string() یا خروجی String برگردان.',
      taskTitle: 'تبدیل نمره به رتبه A/B/C',
      taskDesc: 'تابع grade_label(score: i32) -> &\'static str را بنویس.',
      steps: ['از if / else if / else برای بازگرداندن "A"، "B" یا "C" استفاده کن.'],
      starterCode: `fn grade_label(score: i32) -> &'static str {\n    // return "A", "B", or "C"\n    ""\n}`,
      placeholder: 'if score >= 90 {\n    "A"\n} else if score >= 70 {\n    "B"\n} else {\n    "C"\n}',
      exampleHint: '95 -> "A" | 75 -> "B" | 50 -> "C"',
      hint: `fn grade_label(score: i32) -> &'static str {\n    if score >= 90 {\n        return "A";\n    } else if score >= 70 {\n        return "B";\n    }\n    "C"\n}`,
      referenceSolution: `fn grade_label(score: i32) -> &'static str {\n    if score >= 90 {\n        return "A";\n    } else if score >= 70 {\n        return "B";\n    }\n    "C"\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['grade_label', 'gradeLabel'], [
          { label: 'نمره ۹۵', input: 95, expected: 'A' },
          { label: 'نمره ۷۵', input: 75, expected: 'B' },
          { label: 'نمره ۴۰', input: 40, expected: 'C' },
        ]),
    },
  },

  'z2o-5-arrays': {
    go: {
      codeSnippet: `drinks := []string{"Latte", "Tea", "Mocha"}\nfmt.Println(drinks[0])      // Latte\nfmt.Println(len(drinks))    // 3`,
      snippetOutput: 'Latte\n3',
      lineBreakdown: [
        { token: '[]int{10, 20}', meaning: 'اسلایس (Slice) از اعداد صحیح در Go.' },
        { token: 'len(numbers)', meaning: 'تابع استاندارد len() برای گرفتن طول اسلایس.' },
      ],
      pitfall: 'در Go اسلایس‌ها با []T{...} ساخته می‌شوند (با آکولاد نه کروشه!).',
      taskTitle: 'کار با اسلایس اعداد در Go',
      taskDesc: 'اسلایس numbers := []int{10, 20, 30, 40} داده شده. متغیر first را برابر اولین عضو و count را برابر طولش بگذار.',
      steps: [
        'first := numbers[0] و count := len(numbers) بنویس.',
      ],
      starterCode: `package main\n\nfunc main() {\n    numbers := []int{10, 20, 30, 40}\n    first := 0\n    count := 0\n}`,
      placeholder: 'first := numbers[0]\ncount := len(numbers)',
      exampleHint: 'first := numbers[0] | count := len(numbers)',
      hint: `package main\n\nfunc main() {\n    numbers := []int{10, 20, 30, 40}\n    first := numbers[0]\n    count := len(numbers)\n}`,
      referenceSolution: `package main\n\nfunc main() {\n    numbers := []int{10, 20, 30, 40}\n    first := numbers[0]\n    count := len(numbers)\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'go', [
          { name: 'first', label: 'first برابر 10', validate: (v) => ({ passed: v === 10, detail: `مقدار: ${v}` }) },
          { name: 'count', label: 'count برابر 4', validate: (v) => ({ passed: v === 4, detail: `مقدار: ${v}` }) },
        ]),
    },
    rust: {
      codeSnippet: `let drinks = vec!["Latte", "Tea", "Mocha"];\nprintln!("{} {}", drinks[0], drinks.len());`,
      snippetOutput: 'Latte 3',
      lineBreakdown: [
        { token: 'vec![...]', meaning: 'وکتور (آرایه پویا) در Rust.' },
        { token: 'numbers.len()', meaning: 'متد گرفتن تعداد عناصر وکتور.' },
      ],
      pitfall: 'توجه کن در Rust ایندکس وکتور [0] از صفر شروع می‌شود و متد طول .len() پرانتز دارد.',
      taskTitle: 'کار با وکتور اعداد در Rust',
      taskDesc: 'وکتور numbers = vec![10, 20, 30, 40] داده شده. متغیرهای first و count را مقداردهی کن.',
      steps: [
        'let first = numbers[0]; و let count = numbers.len(); بنویس.',
      ],
      starterCode: `fn main() {\n    let numbers = vec![10, 20, 30, 40];\n    let first = 0;\n    let count = 0;\n}`,
      placeholder: 'let first = numbers[0];\nlet count = numbers.len();',
      exampleHint: 'let first = numbers[0]; let count = numbers.len();',
      hint: `fn main() {\n    let numbers = vec![10, 20, 30, 40];\n    let first = numbers[0];\n    let count = numbers.len();\n}`,
      referenceSolution: `fn main() {\n    let numbers = vec![10, 20, 30, 40];\n    let first = numbers[0];\n    let count = numbers.len();\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'rust', [
          { name: 'first', label: 'first برابر 10', validate: (v) => ({ passed: v === 10, detail: `مقدار: ${v}` }) },
          { name: 'count', label: 'count برابر 4', validate: (v) => ({ passed: v === 4, detail: `مقدار: ${v}` }) },
        ]),
    },
  },

  'z2o-5b-array-ops': {
    go: {
      codeSnippet: `items := []int{10, 20, 30}\nfmt.Println(items[0], items[len(items)-1])`,
      snippetOutput: '10 30',
      lineBreakdown: [
        { token: 'items[len(items)-1]', meaning: 'ایندکس آخرین عضو در Go همیشه len - 1 است.' },
      ],
      pitfall: 'Go مثل پایتون ایندکس منفی ([-1]) ندارد و باعث خطا می‌شود!',
      taskTitle: 'برگرداندن اولین و آخرین عضو',
      taskDesc: 'تابع firstAndLast(items []int) []int را بنویس تا اسلایس [اولین, آخرین] را برگرداند.',
      steps: ['از items[0] و items[len(items)-1] داخل []int{...} استفاده کن.'],
      starterCode: `func firstAndLast(items []int) []int {\n    // return []int{first, last}\n    return []int{}\n}`,
      placeholder: 'return []int{items[0], items[len(items)-1]}',
      exampleHint: '[10, 20, 30] -> [10, 30]',
      hint: `func firstAndLast(items []int) []int {\n    return []int{items[0], items[len(items)-1]}\n}`,
      referenceSolution: `func firstAndLast(items []int) []int {\n    return []int{items[0], items[len(items)-1]}\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['firstAndLast', 'first_and_last'], [
          { label: 'لیست سه‌عضوی', input: [10, 20, 30], expected: [10, 30] },
          { label: 'لیست تک‌عضوی', input: [42], expected: [42, 42] },
        ]),
    },
    rust: {
      codeSnippet: `let items = vec![10, 20, 30];\nprintln!("{} {}", items[0], items[items.len() - 1]);`,
      snippetOutput: '10 30',
      lineBreakdown: [
        { token: 'items[items.len() - 1]', meaning: 'دسترسی امن به آخرین عنصر وکتور.' },
      ],
      pitfall: 'در وکتور تک‌عضوی، خانه [0] و [len - 1] هر دو به یک عنصر اشاره می‌کنند.',
      taskTitle: 'برگرداندن اولین و آخرین عضو',
      taskDesc: 'تابع first_and_last(items: Vec<i32>) -> Vec<i32> را تکمیل کن.',
      steps: ['وکتور vec![items[0], items[items.len() - 1]] را برگردان.'],
      starterCode: `fn first_and_last(items: Vec<i32>) -> Vec<i32> {\n    // return vec![first, last]\n    vec![]\n}`,
      placeholder: 'vec![items[0], items[items.len() - 1]]',
      exampleHint: '[10, 20, 30] -> [10, 30]',
      hint: `fn first_and_last(items: Vec<i32>) -> Vec<i32> {\n    vec![items[0], items[items.len() - 1]]\n}`,
      referenceSolution: `fn first_and_last(items: Vec<i32>) -> Vec<i32> {\n    vec![items[0], items[items.len() - 1]]\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['first_and_last', 'firstAndLast'], [
          { label: 'لیست سه‌عضوی', input: [10, 20, 30], expected: [10, 30] },
          { label: 'لیست تک‌عضوی', input: [42], expected: [42, 42] },
        ]),
    },
  },

  'z2o-6-loops': {
    go: {
      codeSnippet: `nums := []int{4, 2, 7}\ntotal := 0\nfor _, n := range nums {\n    total += n\n}\nfmt.Println(total)`,
      snippetOutput: '13',
      lineBreakdown: [
        { token: 'for _, n := range nums', meaning: 'پیمایش اسلایس؛ _ ایندکس را نادیده می‌گیرد و n مقدار است.' },
        { token: 'total += n', meaning: 'جمع کردن عدد مثبت به انباشتگر total.' },
      ],
      pitfall: 'اگر بنویسی for n := range nums بدون _، متغیر n شماره ایندکس را می‌گیرد نه مقدار را!',
      taskTitle: 'جمع اعداد مثبت یک اسلایس در Go',
      taskDesc: 'اسلایس nums := []int{-3, 5, 2, -1, 8} داده شده. با حلقه for ... range فقط اعداد > 0 را در total جمع بزن.',
      steps: [
        'حلقه for _, n := range nums { بنویس و شرط if n > 0 { total += n } را داخلش بگذار.',
      ],
      starterCode: `package main\n\nfunc main() {\n    nums := []int{-3, 5, 2, -1, 8}\n    total := 0\n    // Write loop and if below:\n}`,
      placeholder: 'for _, n := range nums {\n    if n > 0 {\n        total += n\n    }\n}',
      exampleHint: 'total == 15',
      hint: `package main\n\nfunc main() {\n    nums := []int{-3, 5, 2, -1, 8}\n    total := 0\n    for _, n := range nums {\n        if n > 0 {\n            total += n\n        }\n    }\n}`,
      referenceSolution: `package main\n\nfunc main() {\n    nums := []int{-3, 5, 2, -1, 8}\n    total := 0\n    for _, n := range nums {\n        if n > 0 {\n            total += n\n        }\n    }\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'go', [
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
    rust: {
      codeSnippet: `let nums = vec![4, 2, 7];\nlet mut total = 0;\nfor n in nums {\n    total += n;\n}\nprintln!("{}", total);`,
      snippetOutput: '13',
      lineBreakdown: [
        { token: 'let mut total = 0;', meaning: 'کلیدواژه mut اجازه می‌دهد مقدار total داخل حلقه تغییر کند.' },
        { token: 'for n in nums', meaning: 'پیمایش تمیز تک‌تک عناصر وکتور.' },
      ],
      pitfall: 'اگر mut را قبل از total فراموش کنی، Rust اجازه تغییر دادن total را نمی‌دهد!',
      taskTitle: 'جمع اعداد مثبت یک وکتور در Rust',
      taskDesc: 'با حلقه for فقط عددهای مثبت وکتور nums = vec![-3, 5, 2, -1, 8] را در total جمع بزن.',
      steps: [
        'از let mut total = 0; و حلقه for n in nums استفاده کن.',
      ],
      starterCode: `fn main() {\n    let nums = vec![-3, 5, 2, -1, 8];\n    let mut total = 0;\n    // Write loop and if below:\n}`,
      placeholder: 'for n in nums {\n    if n > 0 {\n        total += n;\n    }\n}',
      exampleHint: 'total == 15',
      hint: `fn main() {\n    let nums = vec![-3, 5, 2, -1, 8];\n    let mut total = 0;\n    for n in nums {\n        if n > 0 {\n            total += n;\n        }\n    }\n}`,
      referenceSolution: `fn main() {\n    let nums = vec![-3, 5, 2, -1, 8];\n    let mut total = 0;\n    for n in nums {\n        if n > 0 {\n            total += n;\n        }\n    }\n}`,
      evaluate: (code) =>
        evaluateScriptVariables(code, 'rust', [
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

  'z2o-6b-accumulator': {
    go: {
      codeSnippet: `count := 0\nfor _, x := range []int{2, 10, 4, 12} {\n    if x >= 10 { count += 1 }\n}`,
      snippetOutput: '2',
      lineBreakdown: [
        { token: 'count := 0', meaning: 'شمارنده با مقدار اولیه صفر.' },
        { token: 'count += 1', meaning: 'افزایش شمارنده به ازای هر عدد مثبت.' },
      ],
      pitfall: 'عدد 0 بزرگتر از صفر نیست؛ پس شرط باید دقیقاً n > 0 باشد.',
      taskTitle: 'شمارش اعداد مثبت (countPositives)',
      taskDesc: 'تابع countPositives(nums []int) int را برای شمارش اعداد > 0 تکمیل کن.',
      steps: ['روی nums حلقه بزن و وقتی n > 0 بود count += 1 کن.'],
      starterCode: `func countPositives(nums []int) int {\n    count := 0\n    // loop and count n > 0\n    return count\n}`,
      placeholder: 'for _, n := range nums {\n    if n > 0 {\n        count += 1\n    }\n}',
      exampleHint: '[-1, 5, 0, 8] -> 2',
      hint: `func countPositives(nums []int) int {\n    count := 0\n    for _, n := range nums {\n        if n > 0 {\n            count += 1\n        }\n    }\n    return count\n}`,
      referenceSolution: `func countPositives(nums []int) int {\n    count := 0\n    for _, n := range nums {\n        if n > 0 {\n            count += 1\n        }\n    }\n    return count\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['countPositives', 'count_positives'], [
          { label: 'ترکیب مثبت و منفی', input: [-1, 5, 0, 8], expected: 2 },
          { label: 'بدون مثبت', input: [-3, 0, -2], expected: 0 },
        ]),
    },
    rust: {
      codeSnippet: `let mut count = 0;\nfor n in vec![2, 10, 4, 12] {\n    if n >= 10 { count += 1; }\n}`,
      snippetOutput: '2',
      lineBreakdown: [
        { token: 'let mut count = 0;', meaning: 'شمارنده قابل تغییر.' },
      ],
      pitfall: 'mut را برای متغیر count فراموش نکن.',
      taskTitle: 'شمارش اعداد مثبت (count_positives)',
      taskDesc: 'تابع count_positives(nums: Vec<i32>) -> i32 را بنویس.',
      steps: ['روی nums حلقه بزن، اعداد > 0 را بشمار و count را برگردان.'],
      starterCode: `fn count_positives(nums: Vec<i32>) -> i32 {\n    let mut count = 0;\n    // loop and count n > 0\n    count\n}`,
      placeholder: 'for n in nums {\n    if n > 0 {\n        count += 1;\n    }\n}',
      exampleHint: '[-1, 5, 0, 8] -> 2',
      hint: `fn count_positives(nums: Vec<i32>) -> i32 {\n    let mut count = 0;\n    for n in nums {\n        if n > 0 {\n            count += 1;\n        }\n    }\n    count\n}`,
      referenceSolution: `fn count_positives(nums: Vec<i32>) -> i32 {\n    let mut count = 0;\n    for n in nums {\n        if n > 0 {\n            count += 1;\n        }\n    }\n    count\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['count_positives', 'countPositives'], [
          { label: 'ترکیب مثبت و منفی', input: [-1, 5, 0, 8], expected: 2 },
          { label: 'بدون مثبت', input: [-3, 0, -2], expected: 0 },
        ]),
    },
  },

  'z2o-6c-while': {
    go: {
      codeSnippet: `n := 3\nsteps := []int{}\nfor n > 0 {\n    steps = append(steps, n)\n    n -= 1\n}`,
      snippetOutput: '[3,2,1]',
      lineBreakdown: [
        { token: 'for n > 0 {', meaning: 'در Go کلیدواژه while وجود ندارد — از خود for به شکل شرطی استفاده می‌شود!' },
        { token: 'append(out, n)', meaning: 'افزودن عنصر جدید به انتهای اسلایس.' },
      ],
      pitfall: 'append خروجی اسلایس جدید می‌دهد؛ پس حتماً بنویس out = append(out, n).',
      taskTitle: 'شمارش معکوس با حلقه شرطی Go',
      taskDesc: 'تابع countdown(n int) []int را با حلقه for n > 0 بنویس.',
      steps: ['در هر تکرار n را به out append کن و n -= 1 بنویس.'],
      starterCode: `func countdown(n int) []int {\n    out := []int{}\n    // for n > 0 loop\n    return out\n}`,
      placeholder: 'for n > 0 {\n    out = append(out, n)\n    n -= 1\n}',
      exampleHint: '3 -> [3, 2, 1] | 0 -> []',
      hint: `func countdown(n int) []int {\n    out := []int{}\n    for n > 0 {\n        out = append(out, n)\n        n -= 1\n    }\n    return out\n}`,
      referenceSolution: `func countdown(n int) []int {\n    out := []int{}\n    for n > 0 {\n        out = append(out, n)\n        n -= 1\n    }\n    return out\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['countdown'], [
          { label: 'شمارش از ۳', input: 3, expected: [3, 2, 1] },
          { label: 'ورودی صفر', input: 0, expected: [] },
        ]),
    },
    rust: {
      codeSnippet: `let mut n = 3;\nlet mut steps = vec![];\nwhile n > 0 {\n    steps.push(n);\n    n -= 1;\n}`,
      snippetOutput: '[3,2,1]',
      lineBreakdown: [
        { token: 'while n > 0 {', meaning: 'حلقه while تا زمان درستی شرط.' },
        { token: 'out.push(n);', meaning: 'افزودن عنصر به انتهای وکتور mut.' },
      ],
      pitfall: 'هم n و هم out هر دو در بدنه حلقه تغییر می‌کنند، پس هر دو نیاز به mut دارند.',
      taskTitle: 'شمارش معکوس با while در Rust',
      taskDesc: 'تابع countdown(mut n: i32) -> Vec<i32> را با حلقه while تکمیل کن.',
      steps: ['تا وقتی n > 0 است، out.push(n) و n -= 1 را اجرا کن.'],
      starterCode: `fn countdown(mut n: i32) -> Vec<i32> {\n    let mut out = vec![];\n    // while loop here\n    out\n}`,
      placeholder: 'while n > 0 {\n    out.push(n);\n    n -= 1;\n}',
      exampleHint: '3 -> [3, 2, 1] | 0 -> []',
      hint: `fn countdown(mut n: i32) -> Vec<i32> {\n    let mut out = vec![];\n    while n > 0 {\n        out.push(n);\n        n -= 1;\n    }\n    out\n}`,
      referenceSolution: `fn countdown(mut n: i32) -> Vec<i32> {\n    let mut out = vec![];\n    while n > 0 {\n        out.push(n);\n        n -= 1;\n    }\n    out\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['countdown'], [
          { label: 'شمارش از ۳', input: 3, expected: [3, 2, 1] },
          { label: 'ورودی صفر', input: 0, expected: [] },
        ]),
    },
  },

  'z2o-6d-loop-control': {
    go: {
      codeSnippet: `total := 0\nfor _, x := range []int{4, -2, 6, 0, 10} {\n    if x < 0 { continue }\n    if x == 0 { break }\n    total += x\n}`,
      snippetOutput: '10',
      lineBreakdown: [
        { token: 'if n < 0 { continue }', meaning: 'پرش به دور بعدی بدون جمع زدن عدد منفی.' },
        { token: 'if n == 0 { break }', meaning: 'خروج فوری از حلقه.' },
      ],
      pitfall: 'شرط break و continue باید قبل از خط total += n قرار بگیرد.',
      taskTitle: 'جمع تا رسیدن به توقف (sumUntilStop)',
      taskDesc: 'تابع sumUntilStop(nums []int) int را طوری بنویس که منفی‌ها را رد و روی 0 متوقف شود.',
      steps: ['در حلقه for _, n := range nums از continue و break استفاده کن.'],
      starterCode: `func sumUntilStop(nums []int) int {\n    total := 0\n    // skip < 0, break on 0, otherwise add\n    return total\n}`,
      placeholder: 'for _, n := range nums {\n    if n < 0 { continue }\n    if n == 0 { break }\n    total += n\n}',
      exampleHint: '[4, -2, 6, 0, 10] -> 10',
      hint: `func sumUntilStop(nums []int) int {\n    total := 0\n    for _, n := range nums {\n        if n < 0 {\n            continue\n        }\n        if n == 0 {\n            break\n        }\n        total += n\n    }\n    return total\n}`,
      referenceSolution: `func sumUntilStop(nums []int) int {\n    total := 0\n    for _, n := range nums {\n        if n < 0 {\n            continue\n        }\n        if n == 0 {\n            break\n        }\n        total += n\n    }\n    return total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['sumUntilStop', 'sum_until_stop'], [
          { label: 'با منفی و علامت توقف', input: [4, -2, 6, 0, 10], expected: 10 },
          { label: 'شروع با توقف', input: [0, 5, 5], expected: 0 },
        ]),
    },
    rust: {
      codeSnippet: `let mut total = 0;\nfor x in vec![4, -2, 6, 0, 10] {\n    if x < 0 { continue; }\n    if x == 0 { break; }\n    total += x;\n}`,
      snippetOutput: '10',
      lineBreakdown: [
        { token: 'continue; / break;', meaning: 'کنترل جریان حلقه در Rust دقیقاً با سمیکالن.' },
      ],
      pitfall: 'اگر mut را برای total نگذاری، خط total += n خطا می‌دهد.',
      taskTitle: 'جمع تا رسیدن به توقف (sum_until_stop)',
      taskDesc: 'تابع sum_until_stop(nums: Vec<i32>) -> i32 را بنویس.',
      steps: ['منفی‌ها را با continue رد کن و با دیدن 0 حلقه را break کن.'],
      starterCode: `fn sum_until_stop(nums: Vec<i32>) -> i32 {\n    let mut total = 0;\n    // skip < 0, break on 0, otherwise add\n    total\n}`,
      placeholder: 'for n in nums {\n    if n < 0 { continue; }\n    if n == 0 { break; }\n    total += n;\n}',
      exampleHint: '[4, -2, 6, 0, 10] -> 10',
      hint: `fn sum_until_stop(nums: Vec<i32>) -> i32 {\n    let mut total = 0;\n    for n in nums {\n        if n < 0 {\n            continue;\n        }\n        if n == 0 {\n            break;\n        }\n        total += n;\n    }\n    total\n}`,
      referenceSolution: `fn sum_until_stop(nums: Vec<i32>) -> i32 {\n    let mut total = 0;\n    for n in nums {\n        if n < 0 {\n            continue;\n        }\n        if n == 0 {\n            break;\n        }\n        total += n;\n    }\n    total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['sum_until_stop', 'sumUntilStop'], [
          { label: 'با منفی و علامت توقف', input: [4, -2, 6, 0, 10], expected: 10 },
          { label: 'شروع با توقف', input: [0, 5, 5], expected: 0 },
        ]),
    },
  },

  'z2o-7-functions': {
    go: {
      codeSnippet: `func doubleNumber(x int) int {\n    return x * 2\n}\nfmt.Println(doubleNumber(5)) // 10`,
      snippetOutput: '10',
      lineBreakdown: [
        { token: 'func name(p1, p2 int) int', meaning: 'تعریف تابع با نوع ورودی و نوع خروجی در Go.' },
        { token: 'return price * count', meaning: 'برگرداندن حاصل‌ضرب به بیرون تابع.' },
      ],
      pitfall: 'در Go کلیدواژه تعریف تابع func است و نوع خروجی بعد از پرانتز پارامترها نوشته می‌شود.',
      taskTitle: 'اولین تابع مستقل تو در Go',
      taskDesc: 'تابع calcTotal(price int, count int) int را بنویس تا حاصل‌ضرب را برگرداند.',
      steps: ['درون تابع بنویس return price * count.'],
      starterCode: `func calcTotal(price int, count int) int {\n    // return the result\n    return 0\n}`,
      placeholder: 'return price * count',
      exampleHint: 'calcTotal(50, 3) -> 150',
      hint: `func calcTotal(price int, count int) int {\n    return price * count\n}`,
      referenceSolution: `func calcTotal(price int, count int) int {\n    return price * count\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['calcTotal', 'calc_total'], [
          { label: 'سفارش ۳×۵۰', input: [50, 3], expected: 150, multiArg: true },
          { label: 'سفارش ۲×۱۲۰', input: [120, 2], expected: 240, multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `fn double_number(x: i32) -> i32 {\n    x * 2\n}\nprintln!("{}", double_number(5)); // 10`,
      snippetOutput: '10',
      lineBreakdown: [
        { token: 'fn', meaning: 'کلیدواژه تعریف تابع در Rust.' },
        { token: '-> i32', meaning: 'نوع خروجی با فلش -> مشخص می‌شود.' },
        { token: 'price * count', meaning: 'عبارت آخر بدون سمیکالن یعنی return!' },
      ],
      pitfall: 'اگر آخر خط خروجی سمیکالن ; بگذاری بدون کلمه return، تابع مقدار برنمی‌گرداند.',
      taskTitle: 'اولین تابع مستقل تو در Rust',
      taskDesc: 'تابع calc_total(price: i32, count: i32) -> i32 را تکمیل کن.',
      steps: ['حاصل‌ضرب price * count را برگردان.'],
      starterCode: `fn calc_total(price: i32, count: i32) -> i32 {\n    // return the result\n    0\n}`,
      placeholder: 'price * count',
      exampleHint: 'calc_total(50, 3) -> 150',
      hint: `fn calc_total(price: i32, count: i32) -> i32 {\n    price * count\n}`,
      referenceSolution: `fn calc_total(price: i32, count: i32) -> i32 {\n    price * count\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['calc_total', 'calcTotal'], [
          { label: 'سفارش ۳×۵۰', input: [50, 3], expected: 150, multiArg: true },
          { label: 'سفارش ۲×۱۲۰', input: [120, 2], expected: 240, multiArg: true },
        ]),
    },
  },

  'z2o-7b-defaults': {
    go: {
      codeSnippet: `func applyTax(price float64, rates ...float64) float64 {\n    rate := 10.0\n    if len(rates) > 0 { rate = rates[0] }\n    return price * (1 + rate/100)\n}`,
      snippetOutput: '110',
      lineBreakdown: [
        { token: 'rates ...float64', meaning: 'پارامتر اختیاری Variadic در Go؛ وقتی ارسال نشود طولش صفر است.' },
        { token: 'rate := 10.0', meaning: 'مقدار پیش‌فرض ۱۰ درصد در نبود آرگومان دوم.' },
      ],
      pitfall: 'Go پارامتر پیش‌فرض مستقیم ندارد؛ الگوی استاندارد آن پارامتر اختیاری ...T است.',
      taskTitle: 'محاسبه قیمت با مالیات پیش‌فرض',
      taskDesc: 'تابع applyTax(price float64, rates ...float64) float64 را طوری بنویس که پیش‌فرض نرخ ۱۰٪ و در صورت ارسال، نرخ جدید را اعمال کند.',
      steps: [
        'rate := 10.0 بگذار و اگر len(rates) > 0 بود rate = rates[0] قرار بده.',
        'مقدار price * (1 + rate / 100.0) را برگردان.',
      ],
      starterCode: `func applyTax(price float64, rates ...float64) float64 {\n    rate := 10.0\n    // override rate if provided, then return price with tax\n    return 0\n}`,
      placeholder: 'if len(rates) > 0 { rate = rates[0] }\nreturn price * (1 + rate/100.0)',
      exampleHint: '(100) -> 110 | (100, 20) -> 120',
      hint: `func applyTax(price float64, rates ...float64) float64 {\n    rate := 10.0\n    if len(rates) > 0 {\n        rate = rates[0]\n    }\n    return price * (1 + rate/100.0)\n}`,
      referenceSolution: `func applyTax(price float64, rates ...float64) float64 {\n    rate := 10.0\n    if len(rates) > 0 {\n        rate = rates[0]\n    }\n    return price * (1 + rate/100.0)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction<number | [number, number], number>(code, 'go', ['applyTax', 'apply_tax'], [
          { label: 'با مالیات پیش‌فرض ۱۰٪', input: 100, expected: 110 },
          { label: 'با مالیات ۲۰٪', input: [100, 20], expected: 120, multiArg: true },
        ]),
    },
    rust: {
      codeSnippet: `fn apply_tax(price: f64, rate: Option<f64>) -> f64 {\n    let r = rate.unwrap_or(10.0);\n    price * (1.0 + r / 100.0)\n}`,
      snippetOutput: '110',
      lineBreakdown: [
        { token: 'rate: Option<f64>', meaning: 'در Rust پارامتر اختیاری با Option<T> مدل می‌شود.' },
        { token: '.unwrap_or(10.0)', meaning: 'اگر None بود مقدار پیش‌فرض 10.0 را برمی‌گرداند.' },
      ],
      pitfall: 'در Rust اعداد اعشاری با .0 نوشته می‌شوند تا نوع f64 حفظ شود (مثل 100.0).',
      taskTitle: 'محاسبه قیمت با مالیات پیش‌فرض',
      taskDesc: 'تابع apply_tax(price: f64, rate: Option<f64>) -> f64 را تکمیل کن.',
      steps: [
        'نرخ را با rate.unwrap_or(10.0) بگیر و قیمت نهایی را برگردان.',
      ],
      starterCode: `fn apply_tax(price: f64, rate: Option<f64>) -> f64 {\n    let r = rate.unwrap_or(10.0);\n    // return price including tax percent\n    0.0\n}`,
      placeholder: 'price * (1.0 + r / 100.0)',
      exampleHint: '(100) -> 110 | (100, 20) -> 120',
      hint: `fn apply_tax(price: f64, rate: Option<f64>) -> f64 {\n    let r = rate.unwrap_or(10.0);\n    price * (1.0 + r / 100.0)\n}`,
      referenceSolution: `fn apply_tax(price: f64, rate: Option<f64>) -> f64 {\n    let r = rate.unwrap_or(10.0);\n    price * (1.0 + r / 100.0)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction<number | [number, number], number>(code, 'rust', ['apply_tax', 'applyTax'], [
          { label: 'با مالیات پیش‌فرض ۱۰٪', input: 100, expected: 110 },
          { label: 'با مالیات ۲۰٪', input: [100, 20], expected: 120, multiArg: true },
        ]),
    },
  },

  'z2o-7c-scope': {
    go: {
      codeSnippet: `func billWithFee(price, qty float64, fees ...float64) float64 {\n    sub := price * qty\n    fee := 5.0\n    if len(fees) > 0 { fee = fees[0] }\n    return sub + fee\n}`,
      snippetOutput: '65',
      lineBreakdown: [
        { token: 'sub := price * qty', meaning: 'متغیر محلی داخل اسکوپ تابع.' },
        { token: 'discounts ...float64', meaning: 'تخفیف اختیاری با پیش‌فرض صفر درصد.' },
      ],
      pitfall: 'متغیرهای محلی sub و disc فقط داخل تابع finalBill وجود دارند.',
      taskTitle: 'ساخت تابع finalBill(price, qty, discounts...)',
      taskDesc: 'مبلغ خام را در متغیر محلی sub محاسبه کن و پس از اعمال درصد تخفیف نتیجه را برگردان.',
      steps: [
        'sub := price * qty بساز و disc را پیش‌فرض 0.0 بگیر.',
        'مقدار sub * (1 - disc/100.0) را برگردان.',
      ],
      starterCode: `func finalBill(price float64, qty float64, discounts ...float64) float64 {\n    sub := price * qty\n    disc := 0.0\n    // override disc if provided and return final amount\n    return 0\n}`,
      placeholder: 'if len(discounts) > 0 { disc = discounts[0] }\nreturn sub * (1 - disc/100.0)',
      exampleHint: '(50, 3, 20) -> 120 | (50, 2) -> 100',
      hint: `func finalBill(price float64, qty float64, discounts ...float64) float64 {\n    sub := price * qty\n    disc := 0.0\n    if len(discounts) > 0 {\n        disc = discounts[0]\n    }\n    return sub * (1 - disc/100.0)\n}`,
      referenceSolution: `func finalBill(price float64, qty float64, discounts ...float64) float64 {\n    sub := price * qty\n    disc := 0.0\n    if len(discounts) > 0 {\n        disc = discounts[0]\n    }\n    return sub * (1 - disc/100.0)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction<[number, number] | [number, number, number], number>(
          code,
          'go',
          ['finalBill', 'final_bill'],
          [
            { label: 'با تخفیف ۲۰٪', input: [50, 3, 20], expected: 120, multiArg: true },
            { label: 'تخفیف پیش‌فرض ۰٪', input: [50, 2], expected: 100, multiArg: true },
          ],
        ),
    },
    rust: {
      codeSnippet: `fn bill_with_fee(price: f64, qty: f64, fee: Option<f64>) -> f64 {\n    let sub = price * qty;\n    sub + fee.unwrap_or(5.0)\n}`,
      snippetOutput: '65',
      lineBreakdown: [
        { token: 'let sub = price * qty;', meaning: 'متغیر محلی داخل بلوک تابع.' },
        { token: 'discount.unwrap_or(0.0)', meaning: 'تخفیف پیش‌فرض صفر در صورت عدم ارسال.' },
      ],
      pitfall: 'هر متغیر let داخل بدنه تابع محلی است و با پایان تابع آزاد می‌شود.',
      taskTitle: 'ساخت تابع final_bill(price, qty, discount)',
      taskDesc: 'متغیر محلی sub را بساز و بعد از کسر تخفیف درصد مبلغ نهایی را برگردان.',
      steps: ['sub * (1.0 - d / 100.0) را برگردان.'],
      starterCode: `fn final_bill(price: f64, qty: f64, discount: Option<f64>) -> f64 {\n    let sub = price * qty;\n    let d = discount.unwrap_or(0.0);\n    // apply discount percent\n    0.0\n}`,
      placeholder: 'sub * (1.0 - d / 100.0)',
      exampleHint: '(50, 3, 20) -> 120 | (50, 2) -> 100',
      hint: `fn final_bill(price: f64, qty: f64, discount: Option<f64>) -> f64 {\n    let sub = price * qty;\n    let d = discount.unwrap_or(0.0);\n    sub * (1.0 - d / 100.0)\n}`,
      referenceSolution: `fn final_bill(price: f64, qty: f64, discount: Option<f64>) -> f64 {\n    let sub = price * qty;\n    let d = discount.unwrap_or(0.0);\n    sub * (1.0 - d / 100.0)\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction<[number, number] | [number, number, number], number>(
          code,
          'rust',
          ['final_bill', 'finalBill'],
          [
            { label: 'با تخفیف ۲۰٪', input: [50, 3, 20], expected: 120, multiArg: true },
            { label: 'تخفیف پیش‌فرض ۰٪', input: [50, 2], expected: 100, multiArg: true },
          ],
        ),
    },
  },

  'z2o-8-project': {
    go: {
      codeSnippet: `func applyBonus(points []float64) float64 {\n    total := 0.0\n    for _, p := range points { total += p }\n    if total >= 50 { return total + 10 }\n    return total\n}`,
      snippetOutput: '65  (input: [20, 35])',
      lineBreakdown: [
        { token: 'total := 0.0', meaning: 'جمع‌کن اعشاری برای پشتیبانی از تخفیف 0.8.' },
        { token: 'for _, p := range prices', meaning: 'پیمایش اسلایس قیمت‌ها.' },
      ],
      pitfall: 'اگر نوع total را int بگیری ضرب در 0.8 در Go خطای نوع می‌دهد؛ پس از float64 استفاده کن.',
      taskTitle: 'ساخت ماژول نهایی checkoutTotal',
      taskDesc: 'تابع checkoutTotal(prices []float64) float64 را بنویس: جمع قیمت‌ها اگر >= 100 بود total * 0.8 وگرنه total.',
      steps: [
        'total := 0.0 بساز و با حلقه جمع بزن.',
        'بعد از حلقه اگر total >= 100 بود return total * 0.8.',
      ],
      starterCode: `func checkoutTotal(prices []float64) float64 {\n    total := 0.0\n    // 1. sum prices with a loop\n    // 2. apply 20% discount if total >= 100\n    return total\n}`,
      placeholder: 'for _, p := range prices { total += p }\nif total >= 100 { return total * 0.8 }\nreturn total',
      exampleHint: '[60, 40] -> 80 | [30, 20] -> 50',
      hint: `func checkoutTotal(prices []float64) float64 {\n    total := 0.0\n    for _, p := range prices {\n        total += p\n    }\n    if total >= 100 {\n        return total * 0.8\n    }\n    return total\n}`,
      referenceSolution: `func checkoutTotal(prices []float64) float64 {\n    total := 0.0\n    for _, p := range prices {\n        total += p\n    }\n    if total >= 100 {\n        return total * 0.8\n    }\n    return total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'go', ['checkoutTotal', 'checkout_total'], [
          { label: 'سفارش بالای ۱۰۰ (تخفیف‌دار)', input: [60, 40], expected: 80 },
          { label: 'سفارش زیر ۱۰۰ (بدون تخفیف)', input: [30, 20], expected: 50 },
        ]),
    },
    rust: {
      codeSnippet: `fn apply_bonus(points: Vec<f64>) -> f64 {\n    let mut total = 0.0;\n    for p in points { total += p; }\n    if total >= 50.0 { total + 10.0 } else { total }\n}`,
      snippetOutput: '65  (input: [20, 35])',
      lineBreakdown: [
        { token: 'let mut total = 0.0;', meaning: 'جمع‌کن اعشاری f64.' },
        { token: 'if total >= 100.0', meaning: 'اعمال ۲۰٪ تخفیف روی فاکتور بالای ۱۰۰.' },
      ],
      pitfall: 'در مقایسه f64 اعداد را اعشاری بنویس (100.0 و 0.8).',
      taskTitle: 'ساخت ماژول نهایی checkout_total',
      taskDesc: 'تابع checkout_total(prices: Vec<f64>) -> f64 را تکمیل کن.',
      steps: [
        'جمع قیمت‌ها را حساب کن؛ اگر >= 100.0 بود total * 0.8 وگرنه total را برگردان.',
      ],
      starterCode: `fn checkout_total(prices: Vec<f64>) -> f64 {\n    let mut total = 0.0;\n    // 1. sum prices with a loop\n    // 2. apply 20% discount if total >= 100.0\n    total\n}`,
      placeholder: 'for p in prices { total += p; }\nif total >= 100.0 { total * 0.8 } else { total }',
      exampleHint: '[60, 40] -> 80 | [30, 20] -> 50',
      hint: `fn checkout_total(prices: Vec<f64>) -> f64 {\n    let mut total = 0.0;\n    for p in prices {\n        total += p;\n    }\n    if total >= 100.0 {\n        return total * 0.8;\n    }\n    total\n}`,
      referenceSolution: `fn checkout_total(prices: Vec<f64>) -> f64 {\n    let mut total = 0.0;\n    for p in prices {\n        total += p;\n    }\n    if total >= 100.0 {\n        return total * 0.8;\n    }\n    total\n}`,
      evaluate: (code) =>
        evaluateBeginnerFunction(code, 'rust', ['checkout_total', 'checkoutTotal'], [
          { label: 'سفارش بالای ۱۰۰ (تخفیف‌دار)', input: [60, 40], expected: 80 },
          { label: 'سفارش زیر ۱۰۰ (بدون تخفیف)', input: [30, 20], expected: 50 },
        ]),
    },
  },
};
