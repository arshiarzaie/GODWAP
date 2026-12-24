import { compilePythonFunction, pyExprToJs, splitLogicalLines } from './pythonRunner';
import {
  compileGoFunction,
  compileRustFunction,
  runGoScript,
  runRustScript,
} from './goRustRunner';

export type LessonLanguage = 'python' | 'javascript' | 'typescript' | 'go' | 'rust';
export type BeginnerLanguage = LessonLanguage;

export interface BeginnerTestResult {
  label: string;
  passed: boolean;
  detail: string;
}

export interface BeginnerEvaluation {
  allPassed: boolean;
  stdout: string;
  logs: string[];
  tests: BeginnerTestResult[];
  friendlyTip?: string;
}

export interface VariableCheck {
  name: string;
  label: string;
  validate: (value: unknown, exists: boolean) => { passed: boolean; detail: string };
}

export interface StdoutCheck {
  label: string;
  validate: (logs: string[], code: string) => { passed: boolean; detail: string };
}

export interface FunctionCase<TInput = unknown, TExpected = unknown> {
  label: string;
  input: TInput;
  expected: TExpected;
  multiArg?: boolean;
}

const PY_RUNTIME_PRELUDE = `
  const __pyPrint = (...args) => {
    if (typeof __logSink === 'function') {
      __logSink(args.map((v) => {
        if (typeof v === 'string') return v;
        if (typeof v === 'boolean') return v ? 'True' : 'False';
        if (v === null || v === undefined) return 'None';
        return JSON.stringify(v);
      }).join(' '));
    }
  };
  const len = (x) => (x == null ? 0 : typeof x.length === 'number' ? x.length : x.size ?? Object.keys(x).length);
  const sum = (arr) => Array.from(arr).reduce((a, b) => a + b, 0);
  const any = (arr) => Array.from(arr).some(Boolean);
  const all = (arr) => Array.from(arr).every(Boolean);
  const enumerate = (arr, start = 0) => Array.from(arr).map((v, i) => [i + start, v]);
  const range = (a, b, step = 1) => {
    const start = b === undefined ? 0 : a;
    const stop = b === undefined ? a : b;
    const out = [];
    if (step > 0) { for (let i = start; i < stop; i += step) out.push(i); }
    else if (step < 0) { for (let i = start; i > stop; i += step) out.push(i); }
    return out;
  };
  const min = (...xs) => (xs.length === 1 && Array.isArray(xs[0]) ? Math.min(...xs[0]) : Math.min(...xs));
  const max = (...xs) => (xs.length === 1 && Array.isArray(xs[0]) ? Math.max(...xs[0]) : Math.max(...xs));
  const abs = Math.abs;
  const int = (x) => parseInt(x, 10);
  const float = (x) => parseFloat(x);
  const str = (x) => String(x);
  const bool = (x) => Boolean(x);
  const type = (x) => {
    if (typeof x === 'boolean') return 'bool';
    if (typeof x === 'number') return Number.isInteger(x) ? 'int' : 'float';
    if (typeof x === 'string') return 'str';
    if (Array.isArray(x)) return 'list';
    if (x && typeof x === 'object') return 'dict';
    return 'NoneType';
  };
  const sorted = (arr) => [...arr].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const __pySorted = (arr, keyFn = null, reverse = false) => {
    const copy = [...arr];
    copy.sort((a, b) => {
      const ka = keyFn ? keyFn(a) : a;
      const kb = keyFn ? keyFn(b) : b;
      const cmp = ka < kb ? -1 : ka > kb ? 1 : 0;
      return reverse ? -cmp : cmp;
    });
    return copy;
  };
  const list = (x) => Array.from(x ?? []);
  const set = (x) => new Set(x ?? []);
  const __pyAt = (seq, idx) => (idx < 0 ? seq[seq.length + idx] : seq[idx]);
  const __pyReverse = (x) => (typeof x === 'string' ? x.split('').reverse().join('') : [...x].reverse());
  const __pyIter = (x) => (typeof x === 'string' ? x.split('') : Array.isArray(x) ? x : Array.from(x));
  const __pyIn = (needle, haystack) => {
    if (typeof haystack === 'string') return haystack.includes(String(needle));
    if (Array.isArray(haystack)) return haystack.includes(needle);
    if (haystack instanceof Set) return haystack.has(needle);
    if (haystack && typeof haystack === 'object') return Object.prototype.hasOwnProperty.call(haystack, needle);
    return false;
  };
`;

function splitTopLevelCommas(input: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (ch === '<' || ch === '{' || ch === '(' || ch === '[') depth += 1;
    else if (ch === '>' || ch === '}' || ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  if (current) parts.push(current);
  return parts;
}

function findTopLevelChar(input: string, target: string): number {
  let depth = 0;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (ch === '<' || ch === '{' || ch === '(' || ch === '[') depth += 1;
    else if (ch === '>' || ch === '}' || ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === target && depth === 0) return i;
  }
  return -1;
}

function cleanTypeScriptParam(rawParam: string): string {
  const part = rawParam.trim();
  if (!part) return '';
  const eqIdx = findTopLevelChar(part, '=');
  const lhs = eqIdx >= 0 ? part.slice(0, eqIdx).trim() : part;
  const rhs = eqIdx >= 0 ? part.slice(eqIdx + 1).trim() : null;
  const colonIdx = findTopLevelChar(lhs, ':');
  const name = (colonIdx >= 0 ? lhs.slice(0, colonIdx) : lhs).replace(/\?$/, '').trim();
  return rhs !== null ? `${name} = ${rhs}` : name;
}

function stripFunctionSignatureTypes(line: string): string {
  const match = line.match(/\bfunction\s+([A-Za-z_]\w*)\s*\(/);
  if (!match || match.index === undefined) return line;
  const openParenIdx = match.index + match[0].length - 1;
  let depth = 0;
  let closeParenIdx = -1;
  for (let i = openParenIdx; i < line.length; i += 1) {
    if (line[i] === '(') depth += 1;
    else if (line[i] === ')') {
      depth -= 1;
      if (depth === 0) {
        closeParenIdx = i;
        break;
      }
    }
  }
  if (closeParenIdx < 0) return line;
  const openBraceIdx = line.indexOf('{', closeParenIdx + 1);
  if (openBraceIdx < 0) return line;

  const rawParams = line.slice(openParenIdx + 1, closeParenIdx);
  const cleanParams = splitTopLevelCommas(rawParams)
    .map(cleanTypeScriptParam)
    .filter(Boolean)
    .join(', ');

  const before = line.slice(0, openParenIdx + 1);
  const after = line.slice(openBraceIdx);
  return `${before}${cleanParams}) ${after}`;
}

/**
 * Strips common beginner- and intermediate-level TypeScript type annotations
 * so TypeScript code executes cleanly inside the browser JavaScript sandbox.
 */
export function stripTypeScriptTypes(code: string): string {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  return lines
    .map((line) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('//')) return line;

      // Strip variable annotations: `let age: number = 20;` -> `let age = 20;`
      let out = line.replace(
        /\b(let|const|var)\s+([A-Za-z_]\w*)\s*:\s*[^=;\n]+?(\s*=)/g,
        '$1 $2$3',
      );

      // Strip function parameter & return type annotations (supports nested generics/objects)
      if (/\bfunction\s+[A-Za-z_]\w*\s*\(/.test(out)) {
        out = stripFunctionSignatureTypes(out);
      }

      // Strip arrow function parameter & return annotations
      out = out.replace(
        /\(([^()]*:[^()]*)\)\s*(?::\s*[^=]+)?=>/,
        (_m, rawParams: string) => {
          const cleanParams = splitTopLevelCommas(rawParams)
            .map(cleanTypeScriptParam)
            .filter(Boolean)
            .join(', ');
          return `(${cleanParams}) =>`;
        },
      );

      return out;
    })
    .join('\n');
}

function formatLogArg(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'boolean') return String(value);
  if (value === null || value === undefined) return String(value);
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export function translateErrorToPersian(rawError: string, lang: BeginnerLanguage): string {
  const msg = rawError.toLowerCase();

  if (msg.includes('infinite loop')) {
    return 'حلقه بیش از حد تکرار شد! مطمئن شو شرط پایان حلقه درست است.';
  }
  if (msg.includes('is not defined') || msg.includes('nameerror')) {
    const match = rawError.match(/['"]?([A-Za-z_]\w*)['"]?\s+is not defined/);
    const ident = match ? match[1] : 'نام';
    if (lang !== 'python' && (ident === 'True' || ident === 'False')) {
      const langLabel =
        lang === 'javascript'
          ? 'JavaScript'
          : lang === 'typescript'
          ? 'TypeScript'
          : lang === 'go'
          ? 'Go'
          : 'Rust';
      return `در ${langLabel} مقادیر بولین باید با حروف کوچک (${ident.toLowerCase()}) نوشته شوند، نه ${ident}.`;
    }
    if (lang === 'python' && (ident === 'true' || ident === 'false')) {
      const fixed = ident === 'true' ? 'True' : 'False';
      return `در پایتون مقادیر بولین باید با حرف اول بزرگ (${fixed}) نوشته شوند، نه ${ident}.`;
    }
    if (lang === 'python') {
      return `پایتون «${ident}» را نمی‌شناسد. اگر متن است آن را داخل گیومه ("...") بگذار، و اگر نام متغیر است املای آن را بررسی کن.`;
    }
    if (lang === 'go') {
      return `در Go شناسه «${ident}» تعریف نشده است. اگر متغیر تازه است از := استفاده کن و اگر متن است داخل گیومه ("...") بگذار.`;
    }
    if (lang === 'rust') {
      return `در Rust شناسه «${ident}» پیدا نشد. برای تعریف متغیر از let یا let mut و برای متن از گیومه ("...") استفاده کن.`;
    }
    return `کلمه «${ident}» تعریف نشده است. اگر متن است داخل گیومه ("...") بگذار، و اگر نام متغیر است املای آن را بررسی کن.`;
  }
  if (msg.includes('unexpected token') || msg.includes('unexpected identifier') || msg.includes('invalid or unexpected token')) {
    if (lang === 'python') {
      return 'خطای نگارش (Syntax): گیومه‌ها ("...")، پرانتزها ()، دونقطه (:) آخر خط شرط/حلقه/تابع و فاصله‌های اول خط را بررسی کن.';
    }
    if (lang === 'go') {
      return 'خطای نگارش Go: امضای func، آکولادهای { }، := و گیومه‌ها ("...") را بررسی کن.';
    }
    if (lang === 'rust') {
      return 'خطای نگارش Rust: امضای fn، سمیکالن‌ها (;)، آکولادهای { } و گیومه‌ها ("...") را بررسی کن.';
    }
    return 'خطای نگارش (Syntax): گیومه‌ها ("...")، پرانتزها ()، آکولادها {} و عملگرها (+, =, ;) را بررسی کن.';
  }
  if (msg.includes('missing )') || msg.includes('expected )')) {
    return 'یک پرانتز بسته ) جا افتاده است! به ازای هر ( باید یک ) ببندی.';
  }
  if (msg.includes('unexpected end of input')) {
    return 'کد ناتمام مانده است — احتمالاً یک آکولاد } یا پرانتز ) یا گیومه " را نبسته‌ای.';
  }
  if (msg.includes('is not a function')) {
    return 'چیزی که مثل تابع صدا زدی، تابع نیست. نام تابع و پرانتزها () را بررسی کن.';
  }
  if (msg.includes('assignment to constant')) {
    return 'مقدار یک متغیر const را نمی‌توان تغییر داد؛ از let استفاده کن.';
  }

  return `خطا در کد: ${rawError}`;
}

export function translateErrorForLocale(
  rawError: string,
  lang: BeginnerLanguage,
  locale: 'fa' | 'en',
): string {
  if (locale === 'fa') {
    return translateErrorToPersian(rawError, lang);
  }

  const msg = rawError.toLowerCase();
  if (msg.includes('infinite loop')) {
    return 'Infinite loop detected! Double-check that your loop termination condition can become false.';
  }
  if (msg.includes('is not defined') || msg.includes('nameerror')) {
    const match = rawError.match(/['"]?([A-Za-z_]\w*)['"]?\s+is not defined/);
    const ident = match ? match[1] : 'identifier';
    if (lang !== 'python' && (ident === 'True' || ident === 'False')) {
      const langLabel =
        lang === 'javascript'
          ? 'JavaScript'
          : lang === 'typescript'
          ? 'TypeScript'
          : lang === 'go'
          ? 'Go'
          : 'Rust';
      return `In ${langLabel}, booleans must be lowercase (${ident.toLowerCase()}), not ${ident}.`;
    }
    if (lang === 'python' && (ident === 'true' || ident === 'false')) {
      const fixed = ident === 'true' ? 'True' : 'False';
      return `In Python, booleans must be capitalized (${fixed}), not ${ident}.`;
    }
    if (lang === 'python') {
      return `Python doesn't recognize "${ident}". Wrap text in quotes ("..."), or check your variable spelling.`;
    }
    if (lang === 'go') {
      return `In Go, "${ident}" is not defined. Use := to declare a new variable or wrap text in quotes ("...").`;
    }
    if (lang === 'rust') {
      return `In Rust, "${ident}" was not found. Use let or let mut for variables and quotes ("...") for strings.`;
    }
    return `"${ident}" is not defined. Wrap text in quotes ("...") or check your variable spelling.`;
  }
  if (msg.includes('unexpected token') || msg.includes('unexpected identifier') || msg.includes('invalid or unexpected token')) {
    if (lang === 'python') {
      return 'Syntax error: check quotes ("..."), parentheses (), trailing colons (:) on if/for/def, and indentation.';
    }
    if (lang === 'go') {
      return 'Go syntax error: check func signatures, braces { }, := declarations, and quotes ("...").';
    }
    if (lang === 'rust') {
      return 'Rust syntax error: check fn signatures, semicolons (;), braces { }, and quotes ("...").';
    }
    return 'Syntax error: check quotes ("..."), parentheses (), braces {}, and operators (+, =, ;).';
  }
  if (msg.includes('missing )') || msg.includes('expected )')) {
    return 'Missing closing parenthesis ")". Every opening "(" needs a matching ")".';
  }
  if (msg.includes('unexpected end of input')) {
    return 'Code ended unexpectedly — you may have left a brace }, parenthesis ), or quote " unclosed.';
  }
  if (msg.includes('is not a function')) {
    return 'You tried to call something that is not a function. Check the function name and parentheses ().';
  }
  if (msg.includes('assignment to constant')) {
    return 'You cannot reassign a const variable; use let instead.';
  }
  return `Code error: ${rawError}`;
}

export function runPythonScript(
  code: string,
  inspectVars: string[] = [],
): { logs: string[]; vars: Record<string, unknown>; error?: string } {
  const lines = splitLogicalLines(code);
  const jsLines: string[] = [];
  const indentStack: number[] = [0];
  const declaredVars = new Set<string>();
  const topLevelVars = new Set<string>();

  const closeToIndent = (targetIndent: number) => {
    while (indentStack.length > 1 && indentStack[indentStack.length - 1] > targetIndent) {
      indentStack.pop();
      jsLines.push('}');
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const { indent, text: trimmed } = lines[i];
    const currentIndent = indentStack[indentStack.length - 1];
    if (indent < currentIndent) {
      closeToIndent(indent);
    }

    if (trimmed === 'pass') continue;

    const defMatch = trimmed.match(/^def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*:\s*$/);
    if (defMatch) {
      const name = defMatch[1];
      const params = defMatch[2]
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      params.forEach((p) => declaredVars.add(p.split('=')[0].trim()));
      jsLines.push(`function ${name}(${params.join(', ')}) {`);
      indentStack.push(indent + 4);
      continue;
    }

    const forTupleMatch = trimmed.match(/^for\s+([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s+in\s+(.+):\s*$/);
    if (forTupleMatch) {
      const [, v1, v2, iterRaw] = forTupleMatch;
      jsLines.push(`for (const [${v1}, ${v2}] of __pyIter(${pyExprToJs(iterRaw)})) {`);
      indentStack.push(indent + 4);
      continue;
    }

    const forMatch = trimmed.match(/^for\s+([A-Za-z_]\w*)\s+in\s+(.+):\s*$/);
    if (forMatch) {
      const loopVar = forMatch[1];
      const iterJs = pyExprToJs(forMatch[2]);
      jsLines.push(`for (const ${loopVar} of __pyIter(${iterJs})) {`);
      indentStack.push(indent + 4);
      continue;
    }

    const whileMatch = trimmed.match(/^while\s+(.+):\s*$/);
    if (whileMatch) {
      jsLines.push(`let __guard_${i} = 0;`);
      jsLines.push(`while (${pyExprToJs(whileMatch[1])}) {`);
      jsLines.push(`if (++__guard_${i} > 5000) throw new Error('Infinite loop detected');`);
      indentStack.push(indent + 4);
      continue;
    }

    const ifMatch = trimmed.match(/^if\s+(.+):\s*$/);
    if (ifMatch) {
      jsLines.push(`if (${pyExprToJs(ifMatch[1])}) {`);
      indentStack.push(indent + 4);
      continue;
    }
    const elifMatch = trimmed.match(/^elif\s+(.+):\s*$/);
    if (elifMatch) {
      jsLines.push(`else if (${pyExprToJs(elifMatch[1])}) {`);
      indentStack.push(indent + 4);
      continue;
    }
    if (/^else\s*:\s*$/.test(trimmed)) {
      jsLines.push('else {');
      indentStack.push(indent + 4);
      continue;
    }

    const returnMatch = trimmed.match(/^return(?:\s+(.*))?$/);
    if (returnMatch) {
      const expr = returnMatch[1] ? pyExprToJs(returnMatch[1]) : 'null';
      jsLines.push(`return ${expr};`);
      continue;
    }

    const augMatch = trimmed.match(/^([A-Za-z_][\w.\[\]]*)\s*(\+=|-=|\*=|\/=)\s*(.+)$/);
    if (augMatch) {
      jsLines.push(`${augMatch[1]} ${augMatch[2]} ${pyExprToJs(augMatch[3])};`);
      continue;
    }

    const bracketAssignMatch = trimmed.match(/^([A-Za-z_]\w*\[[^\]]+\])\s*=\s*(.+)$/);
    if (bracketAssignMatch) {
      jsLines.push(`${bracketAssignMatch[1]} = ${pyExprToJs(bracketAssignMatch[2])};`);
      continue;
    }

    const assignMatch = trimmed.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (assignMatch && !trimmed.includes('==') && !/^([A-Za-z_]\w*)\s*=/.test(trimmed.slice(0, 0))) {
      // Check it isn't a standalone expression with keyword arg like print(x=1)
      const varName = assignMatch[1];
      const rhs = pyExprToJs(assignMatch[2]);
      if (indentStack.length === 1) topLevelVars.add(varName);
      if (!declaredVars.has(varName)) {
        declaredVars.add(varName);
        jsLines.push(`var ${varName} = ${rhs};`);
      } else {
        jsLines.push(`${varName} = ${rhs};`);
      }
      continue;
    }

    jsLines.push(`${pyExprToJs(trimmed)};`);
  }

  closeToIndent(0);

  const logs: string[] = [];
  const namesToRead = Array.from(new Set([...inspectVars, ...topLevelVars]));
  const varsCapture = namesToRead
    .map((n) => `if (typeof ${n} !== 'undefined') __vars[${JSON.stringify(n)}] = ${n};`)
    .join('\n');

  try {
    const factory = new Function(
      '__logSink',
      `${PY_RUNTIME_PRELUDE}\n${jsLines.join('\n')}\nconst __vars = {};\n${varsCapture}\nreturn __vars;`,
    );
    const vars = factory((line: string) => logs.push(line)) as Record<string, unknown>;
    return { logs, vars };
  } catch (err) {
    return {
      logs,
      vars: {},
      error: err instanceof Error ? err.message : 'Invalid Python syntax',
    };
  }
}

export function runJsScript(
  code: string,
  lang: 'javascript' | 'typescript',
  inspectVars: string[] = [],
): { logs: string[]; vars: Record<string, unknown>; error?: string } {
  const executable = lang === 'typescript' ? stripTypeScriptTypes(code) : code;
  const logs: string[] = [];
  const safeConsole = {
    log: (...args: unknown[]) => logs.push(args.map(formatLogArg).join(' ')),
  };

  // Detect simple top-level variable names to inspect
  const declared = new Set<string>(inspectVars);
  for (const m of executable.matchAll(/\b(?:let|const|var)\s+([A-Za-z_]\w*)/g)) {
    declared.add(m[1]);
  }
  const varsCapture = Array.from(declared)
    .map((n) => `if (typeof ${n} !== 'undefined') __vars[${JSON.stringify(n)}] = ${n};`)
    .join('\n');

  try {
    const factory = new Function(
      'console',
      `${executable}\nconst __vars = {};\n${varsCapture}\nreturn __vars;`,
    );
    const vars = factory(safeConsole) as Record<string, unknown>;
    return { logs, vars };
  } catch (err) {
    return {
      logs,
      vars: {},
      error: err instanceof Error ? err.message : 'Invalid syntax',
    };
  }
}

export function evaluateScriptStdout(
  code: string,
  lang: BeginnerLanguage,
  checks: StdoutCheck[],
): BeginnerEvaluation {
  if (!code.trim()) {
    return {
      allPassed: false,
      logs: [],
      tests: checks.map((c) => ({ label: c.label, passed: false, detail: 'خالی' })),
      stdout: 'ویرایشگر خالی است — کد را بنویس و دکمه اجرا را بزن.',
    };
  }

  const res =
    lang === 'python'
      ? runPythonScript(code)
      : lang === 'go'
      ? runGoScript(code)
      : lang === 'rust'
      ? runRustScript(code)
      : runJsScript(code, lang);

  if (res.error) {
    return {
      allPassed: false,
      logs: res.logs,
      tests: checks.map((c) => ({ label: c.label, passed: false, detail: 'خطا' })),
      stdout: res.error,
      friendlyTip: translateErrorToPersian(res.error, lang),
    };
  }

  const tests = checks.map((c) => {
    const outcome = c.validate(res.logs, code);
    return { label: c.label, passed: outcome.passed, detail: outcome.detail };
  });
  const allPassed = tests.every((t) => t.passed);
  const outputPreview = res.logs.length > 0 ? res.logs.join(' | ') : '(بدون خروجی چاپی)';
  return {
    allPassed,
    logs: res.logs,
    tests,
    stdout: allPassed
      ? `آفرین! خروجی: ${outputPreview}`
      : `خروجی فعلی: ${outputPreview}`,
  };
}

export function evaluateScriptVariables(
  code: string,
  lang: BeginnerLanguage,
  checks: VariableCheck[],
): BeginnerEvaluation {
  if (!code.trim()) {
    return {
      allPassed: false,
      logs: [],
      tests: checks.map((c) => ({ label: c.label, passed: false, detail: 'خالی' })),
      stdout: 'ویرایشگر خالی است — متغیرها را بنویس و دکمه اجرا را بزن.',
    };
  }

  const varNames = checks.map((c) => c.name);
  const res =
    lang === 'python'
      ? runPythonScript(code, varNames)
      : lang === 'go'
      ? runGoScript(code, varNames)
      : lang === 'rust'
      ? runRustScript(code, varNames)
      : runJsScript(code, lang, varNames);

  if (res.error) {
    return {
      allPassed: false,
      logs: res.logs,
      tests: checks.map((c) => ({ label: c.label, passed: false, detail: 'خطا' })),
      stdout: res.error,
      friendlyTip: translateErrorToPersian(res.error, lang),
    };
  }

  const tests = checks.map((c) => {
    const exists = Object.prototype.hasOwnProperty.call(res.vars, c.name);
    const outcome = c.validate(res.vars[c.name], exists);
    return { label: c.label, passed: outcome.passed, detail: outcome.detail };
  });
  const allPassed = tests.every((t) => t.passed);
  return {
    allPassed,
    logs: res.logs,
    tests,
    stdout: allPassed
      ? 'عالی! همه متغیرها دقیق و درست ساخته شدند 🎉'
      : 'برخی از متغیرها هنوز درست نیستند — جزئیات هر تست را ببین.',
  };
}

export function evaluateBeginnerFunction<TInput, TExpected>(
  code: string,
  lang: BeginnerLanguage,
  fnNames: string[],
  cases: Array<FunctionCase<TInput, TExpected>>,
): BeginnerEvaluation {
  if (!code.trim()) {
    return {
      allPassed: false,
      logs: [],
      tests: cases.map((c) => ({ label: c.label, passed: false, detail: 'خالی' })),
      stdout: 'ویرایشگر خالی است — کد تابع را بنویس و دکمه اجرا را بزن.',
    };
  }

  const logs: string[] = [];
  let fn: ((...args: unknown[]) => unknown) | null = null;

  if (lang === 'python' || lang === 'go' || lang === 'rust') {
    const compiled =
      lang === 'python'
        ? compilePythonFunction(code, fnNames, (line) => logs.push(line))
        : lang === 'go'
        ? compileGoFunction(code, fnNames, (line) => logs.push(line))
        : compileRustFunction(code, fnNames, (line) => logs.push(line));
    if (compiled.error || !compiled.fn) {
      const errText = compiled.error ?? `تابع ${fnNames[0]} پیدا نشد.`;
      const hintStart =
        lang === 'python'
          ? `تابع ${fnNames[0]} پیدا نشد. مطمئن شو خط اول را دقیقاً مثل نمونه شروع کرده‌ای (با def و دونقطه آخر خط).`
          : lang === 'go'
          ? `تابع ${fnNames[0]} پیدا نشد. مطمئن شو نام تابع و امضای func دقیقاً مطابق الگو باشد.`
          : `تابع ${fnNames[0]} پیدا نشد. مطمئن شو نام تابع و امضای fn دقیقاً مطابق الگو باشد.`;
      return {
        allPassed: false,
        logs,
        tests: cases.map((c) => ({ label: c.label, passed: false, detail: 'خطا' })),
        stdout: errText,
        friendlyTip:
          errText.includes('is not defined') || errText.includes('تعریف نشده')
            ? hintStart
            : translateErrorToPersian(errText, lang),
      };
    }
    fn = compiled.fn;
  } else {
    const executable = lang === 'typescript' ? stripTypeScriptTypes(code) : code;
    const lookupExpr = fnNames
      .map((n) => `(typeof ${n} === 'function' ? ${n} : null)`)
      .join(' || ');
    const safeConsole = {
      log: (...args: unknown[]) => logs.push(args.map(formatLogArg).join(' ')),
    };
    try {
      const factory = new Function('console', `${executable}\nreturn ${lookupExpr};`);
      const found = factory(safeConsole);
      if (typeof found !== 'function') {
        return {
          allPassed: false,
          logs,
          tests: cases.map((c) => ({ label: c.label, passed: false, detail: 'یافت نشد' })),
          stdout: `تابع ${fnNames[0]} یافت نشد.`,
          friendlyTip: `نام تابع باید دقیقاً «${fnNames[0]}» باشد. از دکمه «درج الگوی اولیه» کمک بگیر.`,
        };
      }
      fn = found as (...args: unknown[]) => unknown;
    } catch (err) {
      const errText = err instanceof Error ? err.message : 'Syntax error';
      return {
        allPassed: false,
        logs,
        tests: cases.map((c) => ({ label: c.label, passed: false, detail: 'خطا' })),
        stdout: errText,
        friendlyTip: translateErrorToPersian(errText, lang),
      };
    }
  }

  let firstActual: unknown = undefined;
  const tests: BeginnerTestResult[] = cases.map((tc, idx) => {
    try {
      const actual = tc.multiArg && Array.isArray(tc.input) ? fn!(...tc.input) : fn!(tc.input);
      if (idx === 0) firstActual = actual;
      const passed =
        typeof actual === 'number' && typeof tc.expected === 'number' && Number.isFinite(actual) && Number.isFinite(tc.expected)
          ? Math.abs(actual - tc.expected) < 1e-9
          : JSON.stringify(actual) === JSON.stringify(tc.expected);
      return {
        label: tc.label,
        passed,
        detail: passed
          ? `موفق (${JSON.stringify(actual)})`
          : `خروجی: ${JSON.stringify(actual)} — انتظار: ${JSON.stringify(tc.expected)}`,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Runtime error';
      return {
        label: tc.label,
        passed: false,
        detail: translateErrorToPersian(msg, lang),
      };
    }
  });

  const allPassed = tests.every((t) => t.passed);
  return {
    allPassed,
    logs,
    tests,
    stdout: allPassed
      ? 'فوق‌العاده! تمام تست‌های این درس پاس شدند 🎉'
      : `هنوز کامل نیست — اولین خروجی: ${JSON.stringify(firstActual)}`,
  };
}
