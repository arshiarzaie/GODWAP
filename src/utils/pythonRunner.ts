// Enhanced in-browser Python subset transpiler & evaluator for No-AI Zone.
// Supports functions, indentation blocks, multi-line statements, print() log capture,
// negative indexing, lambda expressions, comprehensions, slicing, dicts, sets, and built-ins.

export function splitLogicalLines(code: string): Array<{ indent: number; text: string }> {
  const rawLines = code.replace(/\r\n/g, '\n').split('\n');
  const logical: Array<{ indent: number; text: string }> = [];
  let buffer = '';
  let bufferIndent = 0;
  let depth = 0;

  const updateDepth = (line: string) => {
    let inQuote: string | null = null;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (inQuote) {
        if (ch === '\\') {
          i += 1;
        } else if (ch === inQuote) {
          inQuote = null;
        }
        continue;
      }
      if (ch === '"' || ch === "'") {
        inQuote = ch;
      } else if (ch === '#') {
        break;
      } else if (ch === '(' || ch === '[' || ch === '{') {
        depth += 1;
      } else if (ch === ')' || ch === ']' || ch === '}') {
        depth = Math.max(0, depth - 1);
      }
    }
  };

  const stripInlineComment = (line: string): string => {
    let inQuote: string | null = null;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (inQuote) {
        if (ch === '\\') i += 1;
        else if (ch === inQuote) inQuote = null;
      } else if (ch === '"' || ch === "'") {
        inQuote = ch;
      } else if (ch === '#') {
        return line.slice(0, i);
      }
    }
    return line;
  };

  for (const raw of rawLines) {
    const clean = stripInlineComment(raw);
    if (!clean.trim()) continue;

    if (depth === 0) {
      const indentMatch = clean.match(/^(\s*)/);
      bufferIndent = indentMatch ? indentMatch[1].replace(/\t/g, '    ').length : 0;
      buffer = clean.trim();
    } else {
      buffer += ' ' + clean.trim();
    }

    updateDepth(clean);
    if (depth === 0 && buffer.trim()) {
      logical.push({ indent: bufferIndent, text: buffer.trim() });
      buffer = '';
    }
  }

  if (buffer.trim()) {
    logical.push({ indent: bufferIndent, text: buffer.trim() });
  }

  return logical;
}

function transformSortedCalls(input: string): string {
  let out = '';
  let i = 0;
  while (i < input.length) {
    if (
      input.startsWith('sorted', i) &&
      (i === 0 || !/[A-Za-z0-9_]/.test(input[i - 1])) &&
      /^\s*\(/.test(input.slice(i + 6))
    ) {
      const openIdx = input.indexOf('(', i + 6);
      let depth = 1;
      let j = openIdx + 1;
      while (j < input.length && depth > 0) {
        if (input[j] === '(' || input[j] === '[' || input[j] === '{') depth += 1;
        else if (input[j] === ')' || input[j] === ']' || input[j] === '}') depth -= 1;
        j += 1;
      }
      if (depth === 0) {
        const inner = input.slice(openIdx + 1, j - 1);
        // Split top-level commas
        const parts: string[] = [];
        let cur = '';
        let d = 0;
        for (let k = 0; k < inner.length; k += 1) {
          const ch = inner[k];
          if (ch === '(' || ch === '[' || ch === '{') d += 1;
          else if (ch === ')' || ch === ']' || ch === '}') d -= 1;
          if (ch === ',' && d === 0) {
            parts.push(cur.trim());
            cur = '';
          } else {
            cur += ch;
          }
        }
        if (cur.trim()) parts.push(cur.trim());

        const arrExpr = transformSortedCalls(parts[0] ?? '[]');
        let keyExpr = 'null';
        let revExpr = 'false';
        for (let p = 1; p < parts.length; p += 1) {
          const part = parts[p];
          if (/^key\s*=/.test(part)) {
            keyExpr = transformSortedCalls(part.replace(/^key\s*=\s*/, ''));
          } else if (/^reverse\s*=/.test(part)) {
            const rawRev = part.replace(/^reverse\s*=\s*/, '').trim();
            revExpr = rawRev === 'True' ? 'true' : rawRev === 'False' ? 'false' : rawRev;
          }
        }
        out += `__pySorted(${arrExpr}, ${keyExpr}, ${revExpr})`;
        i = j;
        continue;
      }
    }
    out += input[i];
    i += 1;
  }
  return out;
}

export function pyExprToJs(expr: string): string {
  let s = expr.trim();

  // Protect string literals before token replacements
  const strings: string[] = [];
  s = s.replace(/(['"])((?:\\.|(?!\1).)*)\1/g, (m) => {
    const idx = strings.length;
    strings.push(m);
    return `__STR_${idx}__`;
  });

  // Transform f-strings? Basic f__STR_idx__ already captured as literal; handle simple f"..." if preceded by f
  s = s.replace(/\bf(__STR_\d+__)/g, (_m, token) => {
    const idx = Number(token.replace('__STR_', '').replace('__', ''));
    const rawLit = strings[idx] ?? '""';
    const inner = rawLit.slice(1, -1).replace(/\{([^}]+)\}/g, (_fm, innerExpr) => `\${${pyExprToJs(innerExpr)}}`);
    strings[idx] = `\`${inner}\``;
    return token;
  });

  // Lambda expressions: lambda a, b: expr -> (a, b) => (expr)
  s = s.replace(
    /\blambda\s+([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*:\s*((?:[^,)\]\[]|\[[^\[\]]*\])+)/g,
    (_m, args, body) => `(${args}) => (${body})`,
  );

  // sorted(arr, key=..., reverse=True) with full nested-paren support
  s = transformSortedCalls(s);

  // Generator expressions inside sum(...) / any(...) / all(...) with balanced parens
  // Handles nested calls like `any(ch.isdigit() for ch in pwd)` and bracket indexing like `sum(o["amount"] for o in orders)`
  for (const fnName of ['sum', 'any', 'all']) {
    let idx = 0;
    while (idx < s.length) {
      const found = s.indexOf(fnName, idx);
      if (found < 0) break;
      const beforeOk = found === 0 || !/[A-Za-z0-9_.]/.test(s[found - 1]);
      let after = found + fnName.length;
      while (after < s.length && /\s/.test(s[after])) after += 1;
      if (!beforeOk || s[after] !== '(') {
        idx = found + fnName.length;
        continue;
      }
      let depth = 1;
      let j = after + 1;
      while (j < s.length && depth > 0) {
        if (s[j] === '(') depth += 1;
        else if (s[j] === ')') depth -= 1;
        j += 1;
      }
      if (depth !== 0) {
        idx = found + fnName.length;
        continue;
      }
      const inner = s.slice(after + 1, j - 1);
      if (/\bfor\b/.test(inner) && /\bin\b/.test(inner) && !inner.trim().startsWith('[')) {
        const replacement = `${fnName}([${inner}])`;
        s = `${s.slice(0, found)}${replacement}${s.slice(j)}`;
        idx = found + replacement.length;
      } else {
        idx = j;
      }
    }
  }

  // List comprehensions: [expr for var in iterable if cond] or [expr for var in iterable]
  // Uses nested-bracket-safe segment so expressions like o["amount"] work cleanly
  const compSeg = '(?:[^\\[\\]]|\\[[^\\[\\]]*\\])+?';
  s = s.replace(
    new RegExp(`\\[(${compSeg})\\s+for\\s+([A-Za-z_]\\w*)\\s+in\\s+(${compSeg})\\s+if\\s+(${compSeg})\\]`, 'g'),
    (_m, mapExpr, varName, iterExpr, condExpr) =>
      `__pyIter(${iterExpr}).filter((${varName}) => ${condExpr}).map((${varName}) => ${mapExpr})`,
  );
  s = s.replace(
    new RegExp(`\\[(${compSeg})\\s+for\\s+([A-Za-z_]\\w*)\\s+in\\s+(${compSeg})\\]`, 'g'),
    (_m, mapExpr, varName, iterExpr) =>
      `__pyIter(${iterExpr}).map((${varName}) => ${mapExpr})`,
  );

  // Common slice idioms: x[::-1], x[a:b] (including chained calls like s.split("\n")[1:] and tx["date"][:7])
  s = s.replace(/([A-Za-z_]\w*)\[::-1\]/g, '__pyReverse($1)');
  s = s.replace(/([A-Za-z_]\w*|\)|\])\[([^\[\]:]+):([^\[\]:]+)\]/g, '$1.slice($2, $3)');
  s = s.replace(/([A-Za-z_]\w*|\)|\])\[:([^\[\]:]+)\]/g, '$1.slice(0, $2)');
  s = s.replace(/([A-Za-z_]\w*|\)|\])\[([^\[\]:]+):\]/g, '$1.slice($2)');

  // Negative indexing: arr[-1], s[-2]
  s = s.replace(/([A-Za-z_]\w*)\[(-\d+)\]/g, '__pyAt($1, $2)');

  // Python ternary: a if cond else b -> (cond ? a : b)
  s = s.replace(
    /^(.+?)\s+if\s+(.+?)\s+else\s+(.+)$/,
    (_m, truthy, cond, falsy) => `((${cond}) ? (${truthy}) : (${falsy}))`,
  );

  // Balanced operand extractors for operators (`not in`, `in`, `**`, `//`)
  const extractBalancedLhs = (cur: string, opStart: number): { start: number; end: number } | null => {
    let lEnd = opStart - 1;
    while (lEnd >= 0 && /\s/.test(cur[lEnd])) lEnd -= 1;
    if (lEnd < 0) return null;

    let lStart = lEnd;
    while (lStart >= 0) {
      const ch = cur[lStart];
      if (ch === ')' || ch === ']') {
        const open = ch === ')' ? '(' : '[';
        let depth = 1;
        lStart -= 1;
        while (lStart >= 0 && depth > 0) {
          if (cur[lStart] === ch) depth += 1;
          else if (cur[lStart] === open) depth -= 1;
          lStart -= 1;
        }
        if (lStart >= 0 && /[A-Za-z0-9_.]/.test(cur[lStart])) {
          continue;
        }
        break;
      } else if (/[A-Za-z0-9_.]/.test(ch)) {
        while (lStart >= 0 && /[A-Za-z0-9_.]/.test(cur[lStart])) lStart -= 1;
        if (lStart >= 0 && (cur[lStart] === ')' || cur[lStart] === ']')) {
          continue;
        }
        break;
      } else {
        break;
      }
    }
    const start = lStart + 1;
    if (start > lEnd) return null;
    return { start, end: lEnd + 1 };
  };

  const extractBalancedRhs = (cur: string, opEnd: number): { start: number; end: number } | null => {
    let rStart = opEnd;
    while (rStart < cur.length && /\s/.test(cur[rStart])) rStart += 1;
    if (rStart >= cur.length) return null;

    let rEnd = rStart;
    if ((cur[rEnd] === '-' || cur[rEnd] === '+') && rEnd + 1 < cur.length && /[A-Za-z0-9_(]/.test(cur[rEnd + 1])) {
      rEnd += 1;
    }
    while (rEnd < cur.length) {
      const ch = cur[rEnd];
      if (ch === '(' || ch === '[') {
        const close = ch === '(' ? ')' : ']';
        let depth = 1;
        rEnd += 1;
        while (rEnd < cur.length && depth > 0) {
          if (cur[rEnd] === ch) depth += 1;
          else if (cur[rEnd] === close) depth -= 1;
          rEnd += 1;
        }
        if (rEnd < cur.length && (cur[rEnd] === '.' || cur[rEnd] === '(' || cur[rEnd] === '[')) {
          continue;
        }
        break;
      } else if (/[A-Za-z0-9_.]/.test(ch)) {
        while (rEnd < cur.length && /[A-Za-z0-9_.]/.test(cur[rEnd])) rEnd += 1;
        if (rEnd < cur.length && (cur[rEnd] === '(' || cur[rEnd] === '[')) {
          continue;
        }
        break;
      } else {
        break;
      }
    }
    if (rStart >= rEnd) return null;
    return { start: rStart, end: rEnd };
  };

  // `x not in y` and `x in y` (must run BEFORE standalone `\bnot\s+` -> `!`)
  {
    let searchFrom = 0;
    while (searchFrom < s.length) {
      const slice = s.slice(searchFrom);
      const m = slice.match(/\b(?:(not)\s+)?in\b/);
      if (!m || m.index === undefined) break;
      const opStart = searchFrom + m.index;
      const opEnd = opStart + m[0].length;
      const isNotIn = Boolean(m[1]);
      const lhsSpan = extractBalancedLhs(s, opStart);
      const rhsSpan = extractBalancedRhs(s, opEnd);
      if (!lhsSpan || !rhsSpan || /\bfor\s+$/.test(s.slice(0, lhsSpan.start))) {
        searchFrom = opEnd;
        continue;
      }
      const lhs = s.slice(lhsSpan.start, lhsSpan.end);
      const rhs = s.slice(rhsSpan.start, rhsSpan.end);
      const replaced = `${isNotIn ? '!' : ''}__pyIn(${lhs}, ${rhs})`;
      s = `${s.slice(0, lhsSpan.start)}${replaced}${s.slice(rhsSpan.end)}`;
      searchFrom = lhsSpan.start + replaced.length;
    }
  }

  // Python operators & literals
  s = s
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
    .replace(/\bNone\b/g, 'null')
    .replace(/\band\b/g, '&&')
    .replace(/\bor\b/g, '||')
    .replace(/\bnot\s+/g, '!')
    .replace(/==/g, '===')
    .replace(/!=/g, '!==');

  const replaceBalancedOp = (input: string, op: '//' | '**', wrapper: (lhs: string, rhs: string) => string): string => {
    let cur = input;
    let searchFrom = 0;
    while (searchFrom < cur.length) {
      const idx = cur.indexOf(op, searchFrom);
      if (idx < 0) break;

      const lhsSpan = extractBalancedLhs(cur, idx);
      const rhsSpan = extractBalancedRhs(cur, idx + op.length);
      if (!lhsSpan || !rhsSpan) {
        searchFrom = idx + op.length;
        continue;
      }
      const lhs = cur.slice(lhsSpan.start, lhsSpan.end);
      const rhs = cur.slice(rhsSpan.start, rhsSpan.end);
      const replaced = wrapper(lhs, rhs);
      cur = `${cur.slice(0, lhsSpan.start)}${replaced}${cur.slice(rhsSpan.end)}`;
      searchFrom = lhsSpan.start + replaced.length;
    }
    return cur;
  };

  s = replaceBalancedOp(s, '**', (l, r) => `Math.pow((${l}), (${r}))`);
  s = replaceBalancedOp(s, '//', (l, r) => `Math.floor((${l}) / (${r}))`);

  // Common Python methods & builtins
  s = s
    .replace(/\bprint\s*\(/g, '__pyPrint(')
    .replace(/\.append\(/g, '.push(')
    .replace(/\.add\(/g, '.add(')
    .replace(/\.discard\(/g, '.delete(')
    .replace(/\.lower\(\)/g, '.toLowerCase()')
    .replace(/\.upper\(\)/g, '.toUpperCase()')
    .replace(/\.strip\(\)/g, '.trim()')
    .replace(/\.replace\(/g, '.replaceAll(')
    .replace(/\.split\(\)/g, '.trim().split(/\\s+/)')
    .replace(/\.startswith\(/g, '.startsWith(')
    .replace(/\.endswith\(/g, '.endsWith(')
    .replace(/\.isdigit\(\)/g, '.match(/^\\d+$/) !== null')
    .replace(/\.isupper\(\)/g, '.match(/^[A-Z]+$/) !== null')
    .replace(/\.islower\(\)/g, '.match(/^[a-z]+$/) !== null')
    .replace(/\.isalnum\(\)/g, '.match(/^[A-Za-z0-9]+$/) !== null')
    .replace(/(__STR_\d+__)\.join\(([^)]+)\)/g, '($2).join($1)')
    .replace(/([A-Za-z_]\w*)\.get\(([^,]+),\s*([^)]+)\)/g, '($1[$2] ?? $3)')
    .replace(/([A-Za-z_]\w*)\.get\(([^)]+)\)/g, '($1[$2] ?? null)')
    .replace(/([A-Za-z_]\w*)\.pop\(\)/g, '__pyPop($1)')
    .replace(/([A-Za-z_]\w*)\.pop\(([^,()]+),\s*([^()]+)\)/g, '__pyPop($1, $2, $3)')
    .replace(/([A-Za-z_]\w*)\.pop\(([^()]+)\)/g, '__pyPop($1, $2)')
    .replace(/([A-Za-z_]\w*)\.setdefault\(([^,]+),\s*([^)]+)\)/g, '($1[$2] ??= $3)')
    .replace(/([A-Za-z_]\w*)\.items\(\)/g, 'Object.entries($1)')
    .replace(/([A-Za-z_]\w*)\.keys\(\)/g, 'Object.keys($1)')
    .replace(/([A-Za-z_]\w*)\.values\(\)/g, 'Object.values($1)');

  // Restore strings
  s = s.replace(/__STR_(\d+)__/g, (_m, idx) => strings[Number(idx)]);
  return s;
}

export function compilePythonFunction(
  code: string,
  fnNames: string[],
  logSink?: (line: string) => void,
): { fn: ((...args: unknown[]) => unknown) | null; error?: string } {
  const lines = splitLogicalLines(code);
  const jsLines: string[] = [];
  const indentStack: number[] = [0];
  const declaredVars = new Set<string>();
  let matchedFnName: string | null = null;

  const closeToIndent = (targetIndent: number) => {
    while (indentStack.length > 1 && indentStack[indentStack.length - 1] > targetIndent) {
      indentStack.pop();
      jsLines.push('}');
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const { indent, text: trimmed } = lines[i];

    // Skip top-level test print statements so test runner runs the target function cleanly
    if (indent === 0 && /^print\s*\(/.test(trimmed)) {
      continue;
    }

    const currentIndent = indentStack[indentStack.length - 1];
    if (indent < currentIndent) {
      closeToIndent(indent);
    }

    if (trimmed === 'pass') continue;

    // Function definition
    const defMatch = trimmed.match(/^def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*:\s*$/);
    if (defMatch) {
      const name = defMatch[1];
      const params = defMatch[2]
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      declaredVars.clear();
      params.forEach((p) => declaredVars.add(p.split('=')[0].trim()));
      if (fnNames.includes(name)) matchedFnName = name;
      jsLines.push(`function ${name}(${params.join(', ')}) {`);
      indentStack.push(indent + 4);
      continue;
    }

    // Tuple unpacking for loop: for k, v in iterable:
    const forTupleMatch = trimmed.match(/^for\s+([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s+in\s+(.+):\s*$/);
    if (forTupleMatch) {
      const [, v1, v2, iterRaw] = forTupleMatch;
      jsLines.push(`for (const [${v1}, ${v2}] of __pyIter(${pyExprToJs(iterRaw)})) {`);
      indentStack.push(indent + 4);
      continue;
    }

    // for var in iterable:
    const forMatch = trimmed.match(/^for\s+([A-Za-z_]\w*)\s+in\s+(.+):\s*$/);
    if (forMatch) {
      const loopVar = forMatch[1];
      const iterJs = pyExprToJs(forMatch[2]);
      jsLines.push(`for (const ${loopVar} of __pyIter(${iterJs})) {`);
      indentStack.push(indent + 4);
      continue;
    }

    // while cond:
    const whileMatch = trimmed.match(/^while\s+(.+):\s*$/);
    if (whileMatch) {
      jsLines.push(`let __guard_${i} = 0;`);
      jsLines.push(`while (${pyExprToJs(whileMatch[1])}) {`);
      jsLines.push(`if (++__guard_${i} > 5000) throw new Error('Infinite loop detected');`);
      indentStack.push(indent + 4);
      continue;
    }

    // if / elif / else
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

    // return expr
    const returnMatch = trimmed.match(/^return(?:\s+(.*))?$/);
    if (returnMatch) {
      const expr = returnMatch[1] ? pyExprToJs(returnMatch[1]) : 'null';
      jsLines.push(`return ${expr};`);
      continue;
    }

    // Tuple swap / unpacking assignment: a, b = b, a
    const tupleAssign = trimmed.match(/^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)+)\s*=\s*(.+)$/);
    if (tupleAssign && !trimmed.includes('==')) {
      const vars = tupleAssign[1].split(',').map((v) => v.trim());
      const rhs = tupleAssign[2].trim();
      const rhsJs = rhs.startsWith('[') || rhs.startsWith('(')
        ? pyExprToJs(rhs.replace(/^\((.*)\)$/, '[$1]'))
        : `[${rhs.split(',').map((p) => pyExprToJs(p)).join(', ')}]`;
      const needsDecl = vars.some((v) => !declaredVars.has(v));
      vars.forEach((v) => declaredVars.add(v));
      jsLines.push(`${needsDecl ? 'let ' : ''}[${vars.join(', ')}] = ${rhsJs};`);
      continue;
    }

    // Augmented assignment
    const augMatch = trimmed.match(/^([A-Za-z_][\w.\[\]]*)\s*(\+=|-=|\*=|\/=)\s*(.+)$/);
    if (augMatch) {
      jsLines.push(`${augMatch[1]} ${augMatch[2]} ${pyExprToJs(augMatch[3])};`);
      continue;
    }

    // Bracket assignment: dict[k] = expr
    const bracketAssignMatch = trimmed.match(/^([A-Za-z_]\w*\[[^\]]+\])\s*=\s*(.+)$/);
    if (bracketAssignMatch) {
      jsLines.push(`${bracketAssignMatch[1]} = ${pyExprToJs(bracketAssignMatch[2])};`);
      continue;
    }

    // Simple assignment
    const assignMatch = trimmed.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (assignMatch && !trimmed.startsWith('==')) {
      const varName = assignMatch[1];
      const rhs = pyExprToJs(assignMatch[2]);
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

  if (!matchedFnName) {
    return { fn: null, error: `NameError: function '${fnNames[0]}' is not defined` };
  }

  const runtimePrelude = `
    const __pyPrint = (...args) => {
      if (typeof __logSink === 'function') {
        __logSink(args.map((v) => (typeof v === 'string' ? v : JSON.stringify(v))).join(' '));
      }
    };
    const len = (x) => (x == null ? 0 : typeof x.length === 'number' ? x.length : x.size ?? Object.keys(x).length);
    const sum = (arr) => Array.from(arr).reduce((a, b) => a + b, 0);
    const any = (arr) => Array.from(arr).some(Boolean);
    const all = (arr) => Array.from(arr).every(Boolean);
    const enumerate = (arr, start = 0) => Array.from(arr).map((v, i) => [i + start, v]);
    const zip = (a, b) => {
      const arrA = Array.from(a);
      const arrB = Array.from(b);
      const n = Math.min(arrA.length, arrB.length);
      const out = [];
      for (let i = 0; i < n; i += 1) out.push([arrA[i], arrB[i]]);
      return out;
    };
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
    const round = (x, digits = 0) => {
      const factor = Math.pow(10, digits);
      return Math.round(Number(x) * factor) / factor;
    };
    const int = (x) => parseInt(x, 10);
    const float = (x) => parseFloat(x);
    const str = (x) => String(x);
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
    const __pyPop = (col, key, fallback) => {
      if (Array.isArray(col)) {
        if (key === undefined) return col.pop();
        const idx = key < 0 ? col.length + key : key;
        return col.splice(idx, 1)[0];
      }
      if (col && typeof col === 'object') {
        if (Object.prototype.hasOwnProperty.call(col, key)) {
          const val = col[key];
          delete col[key];
          return val;
        }
        return fallback;
      }
      return undefined;
    };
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

  try {
    const factory = new Function(
      '__logSink',
      `${runtimePrelude}\n${jsLines.join('\n')}\nreturn typeof ${matchedFnName} === 'function' ? ${matchedFnName} : null;`,
    );
    const fn = factory(logSink);
    if (typeof fn !== 'function') {
      return { fn: null, error: `NameError: function '${fnNames[0]}' is not defined` };
    }
    return { fn: fn as (...args: unknown[]) => unknown };
  } catch (err) {
    return {
      fn: null,
      error: `SyntaxError: ${err instanceof Error ? err.message : 'Invalid Python syntax'}`,
    };
  }
}
