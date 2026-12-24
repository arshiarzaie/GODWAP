// Lightweight in-browser transpiler & evaluator for Go and Rust subsets.
// Supports functions, main() or top-level scripts, fmt.Println / println!,
// Go := / slices / maps / sort / strconv / strings, Rust vec! / HashMap / HashSet /
// Option (Some/None/unwrap_or) / iterators / implicit returns.

function formatValueForLog(val: unknown): string {
  if (typeof val === 'string') return val;
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (val === null || val === undefined) return 'nil';
  if (val instanceof Set) return JSON.stringify(Array.from(val));
  if (val instanceof Map) return JSON.stringify(Object.fromEntries(val.entries()));
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function createRustMapShim(initial?: Record<string, unknown>) {
  const data: Record<string, unknown> = initial ? { ...initial } : {};
  return new Proxy(data, {
    get(target, prop) {
      if (prop === 'insert') {
        return (k: string, v: unknown) => {
          target[k] = v;
        };
      }
      if (prop === 'get') {
        return (k: string) => {
          if (!Object.prototype.hasOwnProperty.call(target, k)) return undefined;
          const v = target[k];
          return {
            copied: () => ({ unwrap_or: (def: unknown) => (v === undefined ? def : v) }),
            cloned: () => ({ unwrap_or: (def: unknown) => (v === undefined ? def : v) }),
            unwrap_or: (def: unknown) => (v === undefined ? def : v),
            unwrap: () => v,
            __raw: v,
          };
        };
      }
      if (prop === 'entry') {
        return (k: string) => ({
          or_insert: (def: unknown) => {
            if (!Object.prototype.hasOwnProperty.call(target, k)) {
              target[k] = Array.isArray(def) ? [...def] : def && typeof def === 'object' ? { ...def } : def;
            }
            return target[k];
          },
          __key: k,
          __target: target,
        });
      }
      if (prop === 'contains_key') {
        return (k: string) => Object.prototype.hasOwnProperty.call(target, k);
      }
      if (prop === 'len' || prop === 'length') {
        return prop === 'len' ? () => Object.keys(target).length : Object.keys(target).length;
      }
      if (prop === 'toJSON') {
        return () => target;
      }
      return target[prop as string];
    },
  });
}

function createGoIntMapShim(initial?: Record<string, number>) {
  const data: Record<string, number> = initial ? { ...initial } : {};
  return new Proxy(data, {
    get(target, prop) {
      if (prop === 'toJSON') return () => target;
      if (typeof prop === 'symbol') return (target as Record<symbol, unknown>)[prop];
      return Object.prototype.hasOwnProperty.call(target, prop) ? target[prop] : 0;
    },
    set(target, prop, value) {
      if (typeof prop === 'string') {
        target[prop] = Number(value);
        return true;
      }
      return false;
    },
  });
}

function installRuntimeHelpers(logSink?: (line: string) => void) {
  const printFn = (...args: unknown[]) => {
    if (logSink) {
      logSink(args.map(formatValueForLog).join(' '));
    }
  };

  const formatPercent = (fmtStr: unknown, ...args: unknown[]): string => {
    const template = String(fmtStr ?? '');
    let idx = 0;
    return template.replace(/%(?:\.\d+)?[sdfvq]/g, (spec) => {
      const arg = args[idx++];
      if (spec.endsWith('f')) {
        const decMatch = spec.match(/\.(\d+)f/);
        const num = Number(arg ?? 0);
        return decMatch ? num.toFixed(Number(decMatch[1])) : String(num);
      }
      if (spec === '%q') return JSON.stringify(String(arg ?? ''));
      return formatValueForLog(arg);
    });
  };

  const formatRust = (fmtStr: unknown, ...args: unknown[]): string => {
    const template = String(fmtStr ?? '');
    let idx = 0;
    return template.replace(/\{(?::\??)?\}/g, () => formatValueForLog(args[idx++]));
  };

  const __len = (x: unknown): number => {
    if (x == null) return 0;
    if (typeof x === 'string' || Array.isArray(x)) return x.length;
    if (x instanceof Set || x instanceof Map) return x.size;
    if (typeof x === 'object') return Object.keys(x as Record<string, unknown>).length;
    return 0;
  };

  const __iter = (x: unknown): unknown[] => {
    if (x == null) return [];
    if (typeof x === 'string') return x.split('');
    if (Array.isArray(x)) return x;
    if (x instanceof Set) return Array.from(x);
    if (x instanceof Map) return Array.from(x.entries());
    if (typeof x === 'object') return Object.entries(x as Record<string, unknown>);
    return [];
  };

  const __entries = (x: unknown): Array<[unknown, unknown]> => {
    if (x == null) return [];
    if (Array.isArray(x)) return x.map((v, i) => [i, v]);
    if (typeof x === 'string') return x.split('').map((c, i) => [i, c]);
    if (x instanceof Map) return Array.from(x.entries());
    if (typeof x === 'object') return Object.entries(x as Record<string, unknown>);
    return [];
  };

  const __range = (start: number, end: number, inclusive = false): number[] => {
    const out: number[] = [];
    if (inclusive) {
      for (let i = start; i <= end; i += 1) out.push(i);
    } else {
      for (let i = start; i < end; i += 1) out.push(i);
    }
    return out;
  };

  const __caseGet = (obj: unknown, key: string): unknown => {
    if (obj == null || typeof obj !== 'object') return undefined;
    const rec = obj as Record<string, unknown>;
    if (key in rec) return rec[key];
    const lower = key.toLowerCase();
    for (const k of Object.keys(rec)) {
      if (k.toLowerCase() === lower) return rec[k];
    }
    return undefined;
  };

  const __normalizeOut = (val: unknown): unknown => {
    if (val === undefined) return null;
    if (val instanceof Map) {
      const obj: Record<string, unknown> = {};
      for (const [k, v] of val.entries()) obj[String(k)] = __normalizeOut(v);
      return obj;
    }
    if (val instanceof Set) return Array.from(val).map(__normalizeOut);
    if (Array.isArray(val)) return val.map(__normalizeOut);
    if (val && typeof val === 'object') {
      const raw = val as Record<string, unknown>;
      const plain = typeof (raw as { toJSON?: () => unknown }).toJSON === 'function'
        ? ((raw as { toJSON: () => Record<string, unknown> }).toJSON())
        : raw;
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(plain)) {
        out[k] = __normalizeOut(v);
      }
      return out;
    }
    return val;
  };

  const __wrapInput = (val: unknown): unknown => {
    if (Array.isArray(val)) return val.map(__wrapInput);
    if (val && typeof val === 'object') {
      const copy: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
        copy[k] = __wrapInput(v);
      }
      return new Proxy(copy, {
        get(target, prop) {
          if (typeof prop === 'string') {
            if (prop in target) return target[prop];
            if (prop === 'get') {
              return (k: string) => __caseGet(target, k);
            }
            const lower = prop.toLowerCase();
            if (lower === 'r_type' && 'type' in target) return target.type;
            for (const k of Object.keys(target)) {
              if (k.toLowerCase() === lower) return target[k];
            }
          }
          return undefined;
        },
        set(target, prop, value) {
          if (typeof prop === 'string') {
            target[prop] = value;
            return true;
          }
          return false;
        },
        has(target, prop) {
          if (typeof prop === 'string') {
            if (prop in target) return true;
            const lower = prop.toLowerCase();
            return Object.keys(target).some((k) => k.toLowerCase() === lower);
          }
          return false;
        },
      });
    }
    return val;
  };

  return {
    __print: printFn,
    __printf: (fmt: unknown, ...args: unknown[]) => {
      if (logSink) logSink(formatPercent(fmt, ...args).replace(/\n$/, ''));
    },
    __sprintf: formatPercent,
    __rsFormat: formatRust,
    __rsPrintln: (fmt: unknown, ...args: unknown[]) => {
      if (args.length === 0) {
        printFn(fmt);
      } else {
        printFn(formatRust(fmt, ...args));
      }
    },
    __len,
    __iter,
    __entries,
    __range,
    __append: (arr: unknown[], ...items: unknown[]) => [...(Array.isArray(arr) ? arr : []), ...items],
    __sliceZero: () => [],
    __mapZero: () => ({}),
    __goIntMap: createGoIntMapShim,
    __rsMapNew: createRustMapShim,
    __rsSetNew: () => new SetShim(),
    __goMapLookup: (m: unknown, k: string) => {
      if (m && typeof m === 'object' && Object.prototype.hasOwnProperty.call(m, k)) {
        return [(m as Record<string, unknown>)[k], true];
      }
      return [0, false];
    },
    __goMapVal: (m: unknown, k: string, defVal: unknown = 0) => {
      if (m && typeof m === 'object' && Object.prototype.hasOwnProperty.call(m, k)) {
        return (m as Record<string, unknown>)[k];
      }
      return defVal;
    },
    __rsOptSome: (v: unknown) => v,
    __rsUnwrapOr: (v: unknown, def: unknown) => (v === undefined || v === null ? def : v),
    __rsMapEntryInc: (obj: Record<string, number>, key: string, delta = 1) => {
      obj[key] = (obj[key] ?? 0) + delta;
    },
    __rsMapEntryPush: (obj: Record<string, unknown[]>, key: string, item: unknown) => {
      if (!Array.isArray(obj[key])) obj[key] = [];
      obj[key].push(item);
    },
    __rsMethod: {
      trim: (s: string) => String(s).trim(),
      lower: (s: string) => String(s).toLowerCase(),
      upper: (s: string) => String(s).toUpperCase(),
      replace: (s: string, a: string, b: string) => String(s).split(a).join(b),
      hasDigit: (s: string) => /[0-9]/.test(String(s)),
      hasUpper: (s: string) => /[A-Z]/.test(String(s)),
      isDigit: (c: string) => /^[0-9]$/.test(String(c)),
      isUpper: (c: string) => /^[A-Z]$/.test(String(c)),
      toInt: (s: string) => parseInt(String(s).trim(), 10),
      parseNum: (s: unknown, defVal = 0) => {
        const n = Number(String(s).trim());
        return Number.isNaN(n) ? defVal : n;
      },
    },
    __strings: {
      TrimSpace: (s: string) => String(s).trim(),
      ToLower: (s: string) => String(s).toLowerCase(),
      ToUpper: (s: string) => String(s).toUpperCase(),
      ReplaceAll: (s: string, a: string, b: string) => String(s).split(a).join(b),
      Replace: (s: string, a: string, b: string, n: number) =>
        n < 0 ? String(s).split(a).join(b) : String(s).replace(a, b),
      Split: (s: string, sep: string) => String(s).split(sep),
      Join: (arr: string[], sep: string) => arr.join(sep),
      Contains: (s: string, sub: string) => String(s).includes(sub),
    },
    __strconv: {
      Atoi: (s: string) => {
        const n = parseInt(String(s).trim(), 10);
        return Number.isNaN(n) ? [0, new Error(`invalid integer: ${s}`)] : [n, null];
      },
      Itoa: (n: number) => String(Math.trunc(Number(n))),
    },
    __unicode: {
      IsDigit: (c: string) => /^[0-9]$/.test(String(c)),
      IsUpper: (c: string) => /^[A-Z]$/.test(String(c)),
    },
    __sort: {
      Ints: (arr: number[]) => arr.sort((a, b) => a - b),
      Strings: (arr: string[]) => arr.sort(),
      Slice: (arr: unknown[], lessFn: (i: number, j: number) => boolean) => {
        const indexed = arr.map((item, idx) => ({ item, idx }));
        indexed.sort((a, b) => (lessFn(a.idx, b.idx) ? -1 : lessFn(b.idx, a.idx) ? 1 : 0));
        for (let k = 0; k < indexed.length; k += 1) arr[k] = indexed[k].item;
      },
    },
    __math: {
      Floor: Math.floor,
      Ceil: Math.ceil,
      Abs: Math.abs,
      Max: Math.max,
      Min: Math.min,
    },
    __normalizeOut,
    __wrapInput,
  };
}

class SetShim<T = unknown> extends Set<T> {
  insert(val: T): boolean {
    if (this.has(val)) return false;
    this.add(val);
    return true;
  }
  contains(val: T): boolean {
    return this.has(val);
  }
}

function splitTopLevelCommas(input: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let inQuote: string | null = null;
  let cur = '';
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (inQuote) {
      cur += ch;
      if (ch === '\\') {
        i += 1;
        if (i < input.length) cur += input[i];
      } else if (ch === inQuote) {
        inQuote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{' || ch === '<') depth += 1;
    else if (ch === ')' || ch === ']' || ch === '}' || ch === '>') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function stripLineAndBlockComments(code: string): string {
  let out = '';
  let inQuote: string | null = null;
  for (let i = 0; i < code.length; i += 1) {
    const ch = code[i];
    const next = code[i + 1];
    if (inQuote) {
      out += ch;
      if (ch === '\\' && inQuote !== '`') {
        i += 1;
        if (i < code.length) out += code[i];
      } else if (ch === inQuote) {
        inQuote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      out += ch;
      continue;
    }
    if (ch === '/' && next === '/') {
      while (i < code.length && code[i] !== '\n') i += 1;
      out += '\n';
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i += 1;
      i += 1;
      continue;
    }
    out += ch;
  }
  return out;
}

function findMatchingDelimiter(src: string, openIdx: number, openCh: string, closeCh: string): number {
  let depth = 0;
  let inQuote: string | null = null;
  for (let i = openIdx; i < src.length; i += 1) {
    const ch = src[i];
    if (inQuote) {
      if (ch === '\\' && inQuote !== '`') i += 1;
      else if (ch === inQuote) inQuote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      continue;
    }
    if (ch === openCh) depth += 1;
    else if (ch === closeCh) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function goZeroValueForType(typeStr: string): string {
  const t = typeStr.trim();
  if (t.startsWith('[]')) return '[]';
  if (t.startsWith('map[')) return /(?:int|int32|int64|float64|float32)$/.test(t) ? '__goIntMap()' : '{}';
  if (t === 'string') return '""';
  if (t === 'bool') return 'false';
  if (t.startsWith('*')) return 'null';
  return '0';
}

function parseGoParams(rawParams: string): {
  paramNames: string[];
  intParams: string[];
  floatParams: string[];
} {
  const groups = splitTopLevelCommas(rawParams);
  const paramNames: string[] = [];
  const intParams: string[] = [];
  const floatParams: string[] = [];

  // Handle shared types like `a, b int` or `price, qty float64`
  const pendingNames: string[] = [];
  for (const grp of groups) {
    if (!grp) continue;
    const tokens = grp.trim().split(/\s+/);
    if (tokens.length === 1) {
      pendingNames.push(tokens[0]);
      paramNames.push(tokens[0]);
    } else {
      const name = tokens[0];
      const typeRest = tokens.slice(1).join(' ');
      const isVariadic = typeRest.startsWith('...');
      const baseType = typeRest.replace(/^\.\.\./, '');
      const groupNames = [...pendingNames, name];
      pendingNames.length = 0;

      paramNames.push(isVariadic ? `...${name}` : name);
      if (/^(int|int32|int64|uint|rune)$/.test(baseType)) {
        intParams.push(...groupNames);
      } else if (/^(float64|float32)$/.test(baseType)) {
        floatParams.push(...groupNames);
      }
    }
  }
  return { paramNames, intParams, floatParams };
}

function transpileGoLiteralsAndCalls(expr: string, intVars: Set<string>): string {
  let out = expr.trim();

  // Strip pointer deref / address-of where simple `&ident` or `*ident` at term boundary
  out = out.replace(/(^|[=(,\s])&([A-Za-z_]\w*)/g, '$1$2');
  // Strip Go runtime type assertions like `val.(string)` or `val.(float64)`
  out = out.replace(/\.\((?:string|int|int64|int32|float64|float32|bool)\)/g, '');

  // Empty map / slice make
  out = out.replace(/\bmake\s*\(\s*map\[[^\]]+\](?:int|int32|int64|float64)\s*(?:,\s*[^)]+)?\)/g, '__goIntMap()');
  out = out.replace(/\bmake\s*\(\s*map\[[^\]]+\][A-Za-z0-9_\[\]{}*]+\s*(?:,\s*[^)]+)?\)/g, '{}');
  out = out.replace(/\bmake\s*\(\s*\[\][A-Za-z0-9_\[\]{}*]+\s*,\s*([^,)]+)(?:,\s*[^)]+)?\)/g, 'new Array($1).fill(0)');

  // Go map literal: map[string]int{"tea": 25} or map[string]any{...}
  let guard = 0;
  while (/\bmap\[[^\]]+\](?:[A-Za-z0-9_\[\]{}*]+)?\s*\{/.test(out) && guard++ < 25) {
    const m = out.match(/\bmap\[[^\]]+\]([A-Za-z0-9_\[\]{}*]+)?\s*\{/);
    if (!m || m.index === undefined) break;
    const isIntMap = /^(?:int|int32|int64|float64)$/.test((m[1] ?? '').trim());
    const braceStart = out.indexOf('{', m.index);
    const braceEnd = findMatchingDelimiter(out, braceStart, '{', '}');
    if (braceEnd < 0) break;
    const inner = out.slice(braceStart + 1, braceEnd);
    out = out.slice(0, m.index) + (isIntMap ? `__goIntMap({${inner}})` : `{${inner}}`) + out.slice(braceEnd + 1);
  }

  // Go 2D slice literal: [][]int{{1, 2}, {3, 4}}
  guard = 0;
  while (/\[\]\[\][A-Za-z0-9_]+\s*\{/.test(out) && guard++ < 25) {
    const m = out.match(/\[\]\[\][A-Za-z0-9_]+\s*\{/);
    if (!m || m.index === undefined) break;
    const braceStart = out.indexOf('{', m.index);
    const braceEnd = findMatchingDelimiter(out, braceStart, '{', '}');
    if (braceEnd < 0) break;
    const inner = out.slice(braceStart + 1, braceEnd).replace(/\{/g, '[').replace(/\}/g, ']');
    out = out.slice(0, m.index) + `[${inner}]` + out.slice(braceEnd + 1);
  }

  // Go 1D struct/map slice literal or typed slice: []T{ ... }
  guard = 0;
  while (/\[\](?:map\[[^\]]+\]\w+|\w+)\s*\{/.test(out) && guard++ < 25) {
    const m = out.match(/\[\](?:map\[[^\]]+\]\w+|\w+)\s*\{/);
    if (!m || m.index === undefined) break;
    const braceStart = out.indexOf('{', m.index);
    const braceEnd = findMatchingDelimiter(out, braceStart, '{', '}');
    if (braceEnd < 0) break;
    const inner = out.slice(braceStart + 1, braceEnd);
    out = out.slice(0, m.index) + `[${inner}]` + out.slice(braceEnd + 1);
  }

  // Go slice spread: `scores...` -> `...scores`
  out = out.replace(/\b([A-Za-z_]\w*)\.\.\./g, '...$1');

  // Inline closure `func(i, j int) bool { ... }` -> `function(i, j) { ... }`
  out = out.replace(/\bfunc\s*\(([^)]*)\)\s*(?:[^{]*)\{/g, (_m, params: string) => {
    const { paramNames } = parseGoParams(params);
    return `function(${paramNames.join(', ')}) {`;
  });

  // Type conversions & built-ins
  out = out.replace(/\bfloat64\s*\(/g, 'Number(');
  out = out.replace(/\bfloat32\s*\(/g, 'Number(');
  out = out.replace(/\b(?:int64|int32|int)\s*\(/g, 'Math.trunc(Number(');
  // Balance added paren for Math.trunc(Number(...)) using targeted helper instead:
  out = out.replace(/Math\.trunc\(Number\(/g, '__goIntCast(');

  out = out.replace(/\bstring\s*\(/g, 'String(');
  out = out.replace(/\blen\s*\(/g, '__len(');
  out = out.replace(/\bappend\s*\(/g, '__append(');
  out = out.replace(/\bnil\b/g, 'null');

  // Package stdlib calls
  out = out.replace(/\bfmt\.Println\s*\(/g, '__print(');
  out = out.replace(/\bfmt\.Printf\s*\(/g, '__printf(');
  out = out.replace(/\bfmt\.Sprintf\s*\(/g, '__sprintf(');
  out = out.replace(/\bstrings\./g, '__strings.');
  out = out.replace(/\bstrconv\./g, '__strconv.');
  out = out.replace(/\bunicode\./g, '__unicode.');
  out = out.replace(/\bsort\./g, '__sort.');
  out = out.replace(/\bmath\./g, '__math.');

  // Go integer division for known integer operands (e.g. `totalMinutes / 60`, `n / packSize`)
  out = out.replace(/\b([A-Za-z_]\w*|\d+)\s*\/\s*([A-Za-z_]\w*|\d+)\b/g, (full, lhs: string, rhs: string) => {
    const lhsIsInt = /^\d+$/.test(lhs) || intVars.has(lhs);
    const rhsIsInt = /^\d+$/.test(rhs) || intVars.has(rhs);
    if (lhsIsInt && rhsIsInt) {
      return `Math.trunc((${lhs}) / (${rhs}))`;
    }
    return full;
  });

  // Slice notation: arr[:k] -> arr.slice(0, k), arr[a:b] -> arr.slice(a, b), arr[a:] -> arr.slice(a)
  out = out.replace(/([A-Za-z_]\w*)\[([^:\]]*):([^\]]*)\]/g, (_m, target: string, a: string, b: string) => {
    const start = a.trim() || '0';
    const end = b.trim();
    return end ? `${target}.slice(${start}, ${end})` : `${target}.slice(${start})`;
  });

  return out;
}

export function transpileGoToJs(
  code: string,
  inspectVars: string[] = [],
): { js: string; topLevelVars: string[] } {
  const cleaned = stripLineAndBlockComments(code).replace(/\r\n/g, '\n');

  // Remove `package ...` and `import (...)` / `import "..."`
  let body = cleaned.replace(/^\s*package\s+[A-Za-z_]\w*\s*$/gm, '');
  body = body.replace(/^\s*import\s*\([\s\S]*?\)\s*$/gm, '');
  body = body.replace(/^\s*import\s+"[^"]+"\s*$/gm, '');
  // Remove top-level struct definitions
  body = body.replace(/^\s*type\s+[A-Za-z_]\w*\s+struct\s*\{[\s\S]*?\}\s*$/gm, '');

  const lines = body.split('\n');
  const jsLines: string[] = [];
  const intVars = new Set<string>();
  const topLevelVars = new Set<string>(inspectVars);
  let braceDepth = 0;
  let inMainBody = false;
  let mainDepth = -1;
  let loopGuardIdx = 0;

  const extraCloseAtDepth: number[] = [];

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    // Function declaration: `func name(params) returnType {`
    const funcMatch = trimmed.match(/^func\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*(.*?)\{\s*$/);
    if (funcMatch) {
      const [, fnName, rawParams] = funcMatch;
      if (fnName === 'main') {
        inMainBody = true;
        mainDepth = braceDepth;
        braceDepth += 1;
        continue;
      }
      const { paramNames, intParams } = parseGoParams(rawParams);
      intParams.forEach((p) => intVars.add(p));
      jsLines.push(`function ${fnName}(${paramNames.join(', ')}) {`);
      braceDepth += 1;
      continue;
    }

    // Track closing braces (avoid closing suppressed `func main()` brace)
    if (trimmed === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      if (inMainBody && braceDepth === mainDepth) {
        inMainBody = false;
        mainDepth = -1;
        continue;
      }
      jsLines.push('}');
      while (
        extraCloseAtDepth.length > 0 &&
        extraCloseAtDepth[extraCloseAtDepth.length - 1] === braceDepth
      ) {
        extraCloseAtDepth.pop();
        jsLines.push('}');
      }
      continue;
    }

    const isTopScope = braceDepth === 0 || (inMainBody && braceDepth === mainDepth + 1);

    // `else if v, ok := m[k]; cond {` or `} else if v, ok := m[k]; cond {`
    const elseIfMapOkMatch = trimmed.match(
      /^(?:\}\s*)?else\s+if\s+([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*:=\s*([A-Za-z_]\w*)\[([^\]]+)\]\s*;\s*([^{]+?)\s*\{\s*$/,
    );
    if (elseIfMapOkMatch) {
      const [, vName, okName, mapName, keyExpr, condRaw] = elseIfMapOkMatch;
      if (trimmed.startsWith('}')) braceDepth = Math.max(0, braceDepth - 1);
      const condJs = transpileGoLiteralsAndCalls(condRaw, intVars);
      jsLines.push(
        `${trimmed.startsWith('}') ? '} ' : ''}else { const [${vName}, ${okName}] = __goMapLookup(${mapName}, ${transpileGoLiteralsAndCalls(keyExpr, intVars)}); if (${condJs}) {`,
      );
      extraCloseAtDepth.push(braceDepth);
      braceDepth += 1;
      continue;
    }

    // `else if cond {` or `} else if cond {`
    const elseIfMatch = trimmed.match(/^(?:\}\s*)?else\s+if\s+(.+?)\s*\{\s*$/);
    if (elseIfMatch) {
      if (trimmed.startsWith('}')) braceDepth = Math.max(0, braceDepth - 1);
      const condJs = transpileGoLiteralsAndCalls(elseIfMatch[1], intVars);
      jsLines.push(`${trimmed.startsWith('}') ? '} ' : ''}else if (${condJs}) {`);
      braceDepth += 1;
      continue;
    }

    if (/^(?:\}\s*)?else\s*\{\s*$/.test(trimmed)) {
      if (trimmed.startsWith('}')) braceDepth = Math.max(0, braceDepth - 1);
      jsLines.push(`${trimmed.startsWith('}') ? '} ' : ''}else {`);
      braceDepth += 1;
      continue;
    }

    // `if v, ok := m[k]; ok {`
    const ifMapOkMatch = trimmed.match(
      /^if\s+([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*:=\s*([A-Za-z_]\w*)\[([^\]]+)\]\s*;\s*([^{]+?)\s*\{\s*$/,
    );
    if (ifMapOkMatch) {
      const [, vName, okName, mapName, keyExpr, condRaw] = ifMapOkMatch;
      const condJs = transpileGoLiteralsAndCalls(condRaw, intVars);
      jsLines.push(
        `{ const [${vName}, ${okName}] = __goMapLookup(${mapName}, ${transpileGoLiteralsAndCalls(keyExpr, intVars)}); if (${condJs}) {`,
      );
      extraCloseAtDepth.push(braceDepth);
      braceDepth += 1;
      continue;
    }

    // Single-line `if cond { stmt }`
    const singleIfMatch = trimmed.match(/^if\s+(.+?)\s*\{\s*([^}]+?)\s*\}\s*$/);
    if (singleIfMatch) {
      const [, condRaw, innerRaw] = singleIfMatch;
      const innerTrimmed = innerRaw.trim();
      const innerJs = /^return\b/.test(innerTrimmed)
        ? `return ${transpileGoLiteralsAndCalls(innerTrimmed.replace(/^return\s*/, ''), intVars)};`
        : `${transpileGoLiteralsAndCalls(innerTrimmed, intVars)};`;
      jsLines.push(`if (${transpileGoLiteralsAndCalls(condRaw, intVars)}) { ${innerJs} }`);
      continue;
    }

    // `if cond {`
    const ifMatch = trimmed.match(/^if\s+(.+?)\s*\{\s*$/);
    if (ifMatch) {
      jsLines.push(`if (${transpileGoLiteralsAndCalls(ifMatch[1], intVars)}) {`);
      braceDepth += 1;
      continue;
    }

    // `for _, x := range xs {` or `for i, x := range xs {`
    const rangeTwoMatch = trimmed.match(
      /^for\s+([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*:=\s*range\s+(.+?)\s*\{\s*$/,
    );
    if (rangeTwoMatch) {
      const [, kVar, vVar, iterExpr] = rangeTwoMatch;
      const iterJs = transpileGoLiteralsAndCalls(iterExpr, intVars);
      if (kVar === '_') {
        jsLines.push(`for (const ${vVar} of __iter(${iterJs})) {`);
      } else {
        jsLines.push(`for (const [${kVar}, ${vVar}] of __entries(${iterJs})) {`);
      }
      braceDepth += 1;
      continue;
    }

    // `for k := range xs {`
    const rangeOneMatch = trimmed.match(/^for\s+([A-Za-z_]\w*)\s*:=\s*range\s+(.+?)\s*\{\s*$/);
    if (rangeOneMatch) {
      const [, kVar, iterExpr] = rangeOneMatch;
      const iterJs = transpileGoLiteralsAndCalls(iterExpr, intVars);
      jsLines.push(`for (const [${kVar}] of __entries(${iterJs})) {`);
      braceDepth += 1;
      continue;
    }

    // C-style `for i := 0; i < n; i++ {`
    const cForMatch = trimmed.match(/^for\s+([^;]+);([^;]+);([^{]+)\{\s*$/);
    if (cForMatch) {
      const init = cForMatch[1].trim().replace(/^([A-Za-z_]\w*)\s*:=\s*/, 'let $1 = ');
      const cond = transpileGoLiteralsAndCalls(cForMatch[2], intVars);
      const post = transpileGoLiteralsAndCalls(cForMatch[3], intVars);
      jsLines.push(`for (${init}; ${cond}; ${post}) {`);
      braceDepth += 1;
      continue;
    }

    // While-style `for cond {` or `for {`
    const whileMatch = trimmed.match(/^for(?:\s+(.+?))?\s*\{\s*$/);
    if (whileMatch) {
      const guardName = `__goGuard_${loopGuardIdx++}`;
      const condJs = whileMatch[1] ? transpileGoLiteralsAndCalls(whileMatch[1], intVars) : 'true';
      jsLines.push(`let ${guardName} = 0; while (${condJs}) { if (++${guardName} > 5000) throw new Error('Infinite loop detected');`);
      braceDepth += 1;
      continue;
    }

    // `var x type = expr` or `var x = expr`
    const varInitMatch = trimmed.match(/^var\s+([A-Za-z_]\w*)(?:\s+([^=]+))?\s*=\s*(.+)$/);
    if (varInitMatch) {
      const [, name, typeAnn, rhs] = varInitMatch;
      if (typeAnn && /^(?:int|int32|int64)$/.test(typeAnn.trim())) intVars.add(name);
      if (isTopScope) topLevelVars.add(name);
      jsLines.push(`let ${name} = ${transpileGoLiteralsAndCalls(rhs, intVars)};`);
      continue;
    }

    // `var x type` (zero-value declaration)
    const varZeroMatch = trimmed.match(/^var\s+([A-Za-z_]\w*)\s+([A-Za-z0-9_\[\]{}*]+)\s*$/);
    if (varZeroMatch) {
      const [, name, typeAnn] = varZeroMatch;
      if (/^(?:int|int32|int64)$/.test(typeAnn.trim())) intVars.add(name);
      if (isTopScope) topLevelVars.add(name);
      jsLines.push(`let ${name} = ${goZeroValueForType(typeAnn)};`);
      continue;
    }

    // `const x [type] = expr`
    const constMatch = trimmed.match(/^const\s+([A-Za-z_]\w*)(?:\s+[A-Za-z0-9_]+)?\s*=\s*(.+)$/);
    if (constMatch) {
      const [, name, rhs] = constMatch;
      if (/^\d+$/.test(rhs.trim())) intVars.add(name);
      if (isTopScope) topLevelVars.add(name);
      jsLines.push(`const ${name} = ${transpileGoLiteralsAndCalls(rhs, intVars)};`);
      continue;
    }

    // Tuple short var decl: `a, b := expr`
    const tupleDeclMatch = trimmed.match(/^([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*:=\s*(.+)$/);
    if (tupleDeclMatch) {
      const [, v1, v2, rhs] = tupleDeclMatch;
      const cleanV1 = v1 === '_' ? `__discardA_${loopGuardIdx++}` : v1;
      const cleanV2 = v2 === '_' ? `__discardB_${loopGuardIdx++}` : v2;
      if (rhs.includes('strconv.Atoi')) intVars.add(cleanV1);
      if (isTopScope) {
        if (v1 !== '_') topLevelVars.add(v1);
        if (v2 !== '_') topLevelVars.add(v2);
      }
      jsLines.push(`let [${cleanV1}, ${cleanV2}] = ${transpileGoLiteralsAndCalls(rhs, intVars)};`);
      continue;
    }

    // Multi-variable swap/assignment: `left, right = left + 1, right - 1`
    const multiAssignMatch = trimmed.match(/^([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (multiAssignMatch && !trimmed.includes('==')) {
      const [, v1, v2, rhs] = multiAssignMatch;
      const parts = splitTopLevelCommas(rhs);
      if (parts.length === 2) {
        jsLines.push(
          `[${v1}, ${v2}] = [${transpileGoLiteralsAndCalls(parts[0], intVars)}, ${transpileGoLiteralsAndCalls(parts[1], intVars)}];`,
        );
        continue;
      }
    }

    // Short var decl: `x := expr`
    const shortDeclMatch = trimmed.match(/^([A-Za-z_]\w*)\s*:=\s*(.+)$/);
    if (shortDeclMatch) {
      const [, name, rhs] = shortDeclMatch;
      if (/^\d+$/.test(rhs.trim()) || /^len\(/.test(rhs.trim())) intVars.add(name);
      if (isTopScope) topLevelVars.add(name);
      jsLines.push(`let ${name} = ${transpileGoLiteralsAndCalls(rhs, intVars)};`);
      continue;
    }

    // Convert expression / statement
    const transpiled = transpileGoLiteralsAndCalls(trimmed, intVars);
    jsLines.push(transpiled.endsWith('}') || transpiled.endsWith('{') || transpiled.endsWith(';') ? transpiled : `${transpiled};`);

    // Track `x = ...` at top level as variable if inspectable
    const topAssignMatch = trimmed.match(/^([A-Za-z_]\w*)\s*=/);
    if (topAssignMatch && isTopScope && !trimmed.includes('==')) {
      topLevelVars.add(topAssignMatch[1]);
    }
  }

  return { js: jsLines.join('\n'), topLevelVars: Array.from(topLevelVars) };
}

function splitRustParams(rawParams: string): {
  paramNames: string[];
  intParams: string[];
} {
  const parts = splitTopLevelCommas(rawParams);
  const paramNames: string[] = [];
  const intParams: string[] = [];
  for (const part of parts) {
    if (!part) continue;
    const colonIdx = part.indexOf(':');
    const name = (colonIdx >= 0 ? part.slice(0, colonIdx) : part).replace(/^mut\s+/, '').trim();
    const typeAnn = colonIdx >= 0 ? part.slice(colonIdx + 1).trim() : '';
    if (name) {
      paramNames.push(name);
      if (/^(?:i32|i64|usize|u32|u64)$/.test(typeAnn)) intParams.push(name);
    }
  }
  return { paramNames, intParams };
}

function transpileRustExpr(expr: string, intVars: Set<string>): string {
  let out = expr.trim();

  // Handle `r#type` raw identifier -> `.type` or `["type"]`
  out = out.replace(/\.r#([A-Za-z_]\w*)/g, '["$1"]');
  out = out.replace(/\br#([A-Za-z_]\w*)/g, '$1');

  // Remove Rust numeric type suffixes & underscores in numbers (`100.0_f64` -> `100.0`, `1_000` -> `1000`)
  out = out.replace(/\b(\d[\d_]*(?:\.\d[\d_]*)?)(?:_?(?:f64|f32|i32|i64|usize|u32|u64))\b/g, (_m, n: string) =>
    n.replace(/_/g, ''),
  );
  out = out.replace(/\b(\d+(?:_\d+)+)\b/g, (_m, n: string) => n.replace(/_/g, ''));

  // Remove turbofish `.collect::<Vec<_>>()`
  out = out.replace(/::<\s*[^>]+\s*>/g, '');

  // `vec![...]` -> `[...]`
  out = out.replace(/\bvec!\s*\[/g, '[');
  out = out.replace(/\bVec::new\s*\(\s*\)/g, '[]');
  out = out.replace(/\bString::new\s*\(\s*\)/g, '""');
  out = out.replace(/\bString::from\s*\(/g, 'String(');
  out = out.replace(/\bHashMap::new\s*\(\s*\)/g, '__rsMapNew()');
  out = out.replace(/\bHashSet::new\s*\(\s*\)/g, '__rsSetNew()');
  out = out.replace(/\bSome\s*\(/g, '__rsOptSome(');
  out = out.replace(/\bNone\b/g, 'null');

  // `HashMap::from([("tea", 25), ("latte", 50)])`
  out = out.replace(/\bHashMap::from\s*\(\s*\[([\s\S]*?)\]\s*\)/g, (_m, pairs: string) => {
    const entries = splitTopLevelCommas(pairs)
      .map((pair) => {
        const inner = pair.trim().replace(/^\(/, '').replace(/\)$/, '');
        const [k, v] = splitTopLevelCommas(inner);
        return k && v ? `[${k}]: ${v}` : '';
      })
      .filter(Boolean);
    return `__rsMapNew({${entries.join(', ')}})`;
  });

  // `println!(...)` and `format!(...)`
  out = out.replace(/\bprintln!\s*\(/g, '__rsPrintln(');
  out = out.replace(/\bformat!\s*\(/g, '__rsFormat(');

  // `.to_string()`, `.to_owned()`, `.as_str()`, `.as_slice()`, `.clone()`, `.copied()`, `.cloned()`
  out = out.replace(/\.(?:to_string|to_owned|as_str|as_slice|clone|copied|cloned)\s*\(\s*\)/g, '');
  out = out.replace(/\.is_empty\s*\(\s*\)/g, '.length === 0');
  out = out.replace(/\.len\s*\(\s*\)/g, '.length');
  out = out.replace(/\.to_lowercase\s*\(\s*\)/g, '.toLowerCase()');
  out = out.replace(/\.to_uppercase\s*\(\s*\)/g, '.toUpperCase()');
  out = out.replace(/\.replace\s*\(/g, '.replaceAll(');
  out = out.replace(/\.is_ascii_digit\s*\(\s*\)/g, '.match(/^[0-9]$/) !== null');
  out = out.replace(/\.is_ascii_uppercase\s*\(\s*\)/g, '.match(/^[A-Z]$/) !== null');
  out = out.replace(/\.chars\s*\(\s*\)/g, ".split('')");
  out = out.replace(/\.iter\s*\(\s*\)|\.into_iter\s*\(\s*\)|\.enumerate\s*\(\s*\)/g, '');
  out = out.replace(/\.collect\s*\(\s*\)/g, '');
  out = out.replace(/\.take\s*\(\s*([^)]+)\)/g, '.slice(0, $1)');
  out = out.replace(/\.truncate\s*\(\s*([^)]+)\)/g, '.splice($1)');
  out = out.replace(/\.sum\s*\(\s*\)/g, '.reduce((__a, __b) => __a + __b, 0)');
  out = out.replace(/\.any\s*\(\s*/g, '.some(');
  out = out.replace(/\.all\s*\(\s*/g, '.every(');
  out = out.replace(
    /([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)\.parse\s*\(\s*\)\.unwrap_or\s*\(\s*([^)]+)\)/g,
    '__rsMethod.parseNum($1, $2)',
  );
  out = out.replace(
    /([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)\.parse\s*\(\s*\)\.unwrap\s*\(\s*\)/g,
    '__rsMethod.parseNum($1, 0)',
  );
  out = out.replace(/\.unwrap_or\s*\(\s*([^)]+)\)/g, ' ?? ($1)');

  // Rust closure `|x| expr` -> `(x) => expr` and `|&x| expr` / `|a, b| expr`
  out = out.replace(/\|([^|]+)\|/g, (_m, args: string) => {
    const cleanArgs = args
      .split(',')
      .map((a) => a.trim().replace(/^&(?:mut\s+)?/, ''))
      .join(', ');
    return `(${cleanArgs}) =>`;
  });

  // `.sort_by(|a, b| ...)` / `.sort_by((a, b) => ...)`
  out = out.replace(/\.sort_by\s*\(/g, '.sort(');
  out = out.replace(/([A-Za-z0-9_.]+)\.cmp\s*\(\s*&?([A-Za-z0-9_.]+)\s*\)/g, '(($1) - ($2))');
  out = out.replace(
    /([A-Za-z0-9_.]+)\.partial_cmp\s*\(\s*&?([A-Za-z0-9_.]+)\s*\)\.unwrap\s*\(\s*\)/g,
    '(($1) - ($2))',
  );
  out = out.replace(
    /([A-Za-z0-9_.]+)\.cmp\s*\(\s*&?([A-Za-z0-9_.]+)\s*\)\.reverse\s*\(\s*\)/g,
    '(($2) - ($1))',
  );

  // Strip deref `*c` and ref `&c` cleanly where unambiguous (never break `&&`)
  out = out.replace(/(^|[([,=:!\s])&(?!&)(?:mut\s+)?([A-Za-z_"][\w."]*)?/g, '$1$2');
  out = out.replace(/(^|[\s=(,+\-!])\*([A-Za-z_]\w*)\b/g, '$1$2');

  // Rust casts `x as f64` -> `Number(x)`, `x as i32` -> `Math.trunc(Number(x))`
  out = out.replace(/([A-Za-z_]\w*|\([^)]+\)|\d+)\s+as\s+(?:f64|f32)\b/g, 'Number($1)');
  out = out.replace(/([A-Za-z_]\w*|\([^)]+\)|\d+)\s+as\s+(?:i32|i64|usize|u32|u64)\b/g, '__goIntCast($1)');

  // Range expression `a..=b` and `a..b`
  out = out.replace(/(\S+)\.\.=(\S+)/g, '__range($1, $2, true)');
  out = out.replace(/(\S+)\.\.(\S+)/g, '__range($1, $2, false)');

  // Inclusive/exclusive indexing `[..k]` or `.truncate(k)`
  out = out.replace(/([A-Za-z_]\w*)\[0\.\.([^\]]+)\]/g, '$1.slice(0, $2)');
  out = out.replace(/([A-Za-z_]\w*)\[\.\.([^\]]+)\]/g, '$1.slice(0, $2)');

  // Inline `if cond { a } else { b }` expression -> `((cond) ? (a) : (b))`
  out = out.replace(
    /\bif\s+(.+?)\s*\{\s*([^;{}]+?)\s*\}\s*else\s*\{\s*([^;{}]+?)\s*\}/g,
    '(($1) ? ($2) : ($3))',
  );

  // Rust integer division for known int vars/literals
  out = out.replace(/\b([A-Za-z_]\w*|\d+)\s*\/\s*([A-Za-z_]\w*|\d+)\b/g, (full, lhs: string, rhs: string) => {
    const lhsIsInt = /^\d+$/.test(lhs) || intVars.has(lhs);
    const rhsIsInt = /^\d+$/.test(rhs) || intVars.has(rhs);
    if (lhsIsInt && rhsIsInt) {
      return `Math.trunc((${lhs}) / (${rhs}))`;
    }
    return full;
  });

  // Note: Rust `s.as_bytes()[i]` or `chars[i]` vs `s[i]`: ensure `.chars()` or string bracket works cleanly (JS strings support `s[i]`!).
  return out;
}

export function transpileRustToJs(
  code: string,
  inspectVars: string[] = [],
): { js: string; topLevelVars: string[] } {
  const cleaned = stripLineAndBlockComments(code).replace(/\r\n/g, '\n');

  let body = cleaned.replace(/^\s*use\s+[^;]+;\s*$/gm, '');
  body = body.replace(/^\s*#\[[^\]]+\]\s*$/gm, '');
  body = body.replace(/^\s*(?:pub\s+)?struct\s+[A-Za-z_]\w*\s*\{[\s\S]*?\}\s*$/gm, '');

  const rawLines = body.split('\n').filter((l) => l.trim().length > 0);
  const lines: string[] = [];
  for (const rawLine of rawLines) {
    const t = rawLine.trim();
    if (t.startsWith('.') && lines.length > 0) {
      lines[lines.length - 1] = `${lines[lines.length - 1].trimEnd()} ${t}`;
    } else {
      lines.push(rawLine);
    }
  }
  const jsLines: string[] = [];
  const intVars = new Set<string>();
  const topLevelVars = new Set<string>(inspectVars);

  let braceDepth = 0;
  let inMainBody = false;
  let mainDepth = -1;
  const fnDepthStack: number[] = [];
  let loopGuardIdx = 0;

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    // `fn name(params) -> RetType {` or `fn name(params) {`
    const fnMatch = trimmed.match(/^(?:pub\s+)?fn\s+([A-Za-z_]\w*)\s*\(([^)]*)\)(?:\s*->\s*([^{]+))?\s*\{\s*$/);
    if (fnMatch) {
      const [, fnName, rawParams] = fnMatch;
      if (fnName === 'main') {
        inMainBody = true;
        mainDepth = braceDepth;
        braceDepth += 1;
        continue;
      }
      const { paramNames, intParams } = splitRustParams(rawParams);
      intParams.forEach((p) => intVars.add(p));
      jsLines.push(`function ${fnName}(${paramNames.join(', ')}) {`);
      fnDepthStack.push(braceDepth);
      braceDepth += 1;
      continue;
    }

    if (trimmed === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      if (inMainBody && braceDepth === mainDepth) {
        inMainBody = false;
        mainDepth = -1;
        continue;
      }
      if (fnDepthStack.length > 0 && braceDepth === fnDepthStack[fnDepthStack.length - 1]) {
        fnDepthStack.pop();
      }
      jsLines.push('}');
      continue;
    }

    const isTopScope = braceDepth === 0 || (inMainBody && braceDepth === mainDepth + 1);
    const nextLineTrimmed = (lines[i + 1] ?? '').trim();
    const isLastStmtInFn =
      fnDepthStack.length > 0 &&
      braceDepth === fnDepthStack[fnDepthStack.length - 1] + 1 &&
      nextLineTrimmed === '}';

    // `*counts.entry(w).or_insert(0) += 1;`
    const entryIncMatch = trimmed.match(
      /^\*\s*([A-Za-z_]\w*)\.entry\(([^)]+)\)\.or_insert\([^)]+\)\s*\+=\s*([^;]+);?$/,
    );
    if (entryIncMatch) {
      const [, mapName, keyExpr, deltaExpr] = entryIncMatch;
      jsLines.push(
        `__rsMapEntryInc(${mapName}, ${transpileRustExpr(keyExpr, intVars)}, ${transpileRustExpr(deltaExpr, intVars)});`,
      );
      continue;
    }

    // `groups.entry(cat).or_insert(Vec::new()).push(name);` or `or_insert_with(Vec::new)`
    const entryPushMatch = trimmed.match(
      /^([A-Za-z_]\w*)\.entry\(([^)]+)\)\.or_insert(?:_with)?\([^)]*\)\.push\(([^)]+)\);?$/,
    );
    if (entryPushMatch) {
      const [, mapName, keyExpr, itemExpr] = entryPushMatch;
      jsLines.push(
        `__rsMapEntryPush(${mapName}, ${transpileRustExpr(keyExpr, intVars)}, ${transpileRustExpr(itemExpr, intVars)});`,
      );
      continue;
    }

    // `else if cond {` or `} else if cond {`
    const elseIfMatch = trimmed.match(/^(?:\}\s*)?else\s+if\s+(.+?)\s*\{\s*$/);
    if (elseIfMatch) {
      if (trimmed.startsWith('}')) braceDepth = Math.max(0, braceDepth - 1);
      const condJs = transpileRustExpr(elseIfMatch[1], intVars);
      jsLines.push(`${trimmed.startsWith('}') ? '} ' : ''}else if (${condJs}) {`);
      braceDepth += 1;
      continue;
    }

    if (/^(?:\}\s*)?else\s*\{\s*$/.test(trimmed)) {
      if (trimmed.startsWith('}')) braceDepth = Math.max(0, braceDepth - 1);
      jsLines.push(`${trimmed.startsWith('}') ? '} ' : ''}else {`);
      braceDepth += 1;
      continue;
    }

    // Single-line `if cond { stmt }`
    const singleIfMatch = trimmed.match(/^if\s+(.+?)\s*\{\s*([^}]+?)\s*\}\s*$/);
    if (singleIfMatch) {
      const [, condRaw, innerRaw] = singleIfMatch;
      const innerStmt = innerRaw.trim().replace(/;\s*$/, '');
      const innerJs = /^return\b/.test(innerStmt)
        ? `return ${transpileRustExpr(innerStmt.replace(/^return\s*/, ''), intVars)};`
        : `${transpileRustExpr(innerStmt, intVars)};`;
      jsLines.push(`if (${transpileRustExpr(condRaw, intVars)}) { ${innerJs} }`);
      continue;
    }

    // `if cond {`
    const ifMatch = trimmed.match(/^if\s+(.+?)\s*\{\s*$/);
    if (ifMatch) {
      jsLines.push(`if (${transpileRustExpr(ifMatch[1], intVars)}) {`);
      braceDepth += 1;
      continue;
    }

    // `for (k, v) in counts {` or `for (i, &n) in nums.iter().enumerate() {`
    const forTupleMatch = trimmed.match(
      /^for\s+\(\s*(?:&\s*)?(?:mut\s+)?([A-Za-z_]\w*)\s*,\s*(?:&\s*)?(?:mut\s+)?([A-Za-z_]\w*)\s*\)\s+in\s+(.+?)\s*\{\s*$/,
    );
    if (forTupleMatch) {
      const [, kVar, vVar, iterRaw] = forTupleMatch;
      jsLines.push(`for (const [${kVar}, ${vVar}] of __entries(${transpileRustExpr(iterRaw, intVars)})) {`);
      braceDepth += 1;
      continue;
    }

    // `for n in iter {` or `for &n in &vec {`
    const forMatch = trimmed.match(/^for\s+(?:&\s*)?(?:mut\s+)?([A-Za-z_]\w*)\s+in\s+(.+?)\s*\{\s*$/);
    if (forMatch) {
      const [, loopVar, iterRaw] = forMatch;
      const iterJs = transpileRustExpr(iterRaw, intVars);
      jsLines.push(`for (const ${loopVar} of __iter(${iterJs})) {`);
      braceDepth += 1;
      continue;
    }

    // `while cond {`
    const whileMatch = trimmed.match(/^while\s+(.+?)\s*\{\s*$/);
    if (whileMatch) {
      const guardName = `__rsGuard_${loopGuardIdx++}`;
      jsLines.push(
        `let ${guardName} = 0; while (${transpileRustExpr(whileMatch[1], intVars)}) { if (++${guardName} > 5000) throw new Error('Infinite loop detected');`,
      );
      braceDepth += 1;
      continue;
    }

    // `loop {`
    if (/^loop\s*\{\s*$/.test(trimmed)) {
      const guardName = `__rsGuard_${loopGuardIdx++}`;
      jsLines.push(`let ${guardName} = 0; while (true) { if (++${guardName} > 5000) throw new Error('Infinite loop detected');`);
      braceDepth += 1;
      continue;
    }

    // `let [mut] x[: Type] = expr;` (handle multi-line `;` or single line)
    const letMatch = trimmed.match(/^let\s+(?:mut\s+)?([A-Za-z_]\w*)(?:\s*:\s*([^=]+))?\s*=\s*(.+)$/);
    if (letMatch) {
      const [, varName, typeAnn, rhsRaw] = letMatch;
      const rhsNoSemi = rhsRaw.replace(/;\s*$/, '');
      if (typeAnn && /^(?:i32|i64|usize|u32|u64)$/.test(typeAnn.trim())) intVars.add(varName);
      if (/^\d+$/.test(rhsNoSemi.trim())) intVars.add(varName);
      if (isTopScope) topLevelVars.add(varName);
      jsLines.push(`let ${varName} = ${transpileRustExpr(rhsNoSemi, intVars)};`);
      continue;
    }

    // `const X: T = val;`
    const constMatch = trimmed.match(/^const\s+([A-Za-z_]\w*)(?:\s*:\s*[^=]+)?\s*=\s*(.+)$/);
    if (constMatch) {
      const [, varName, rhsRaw] = constMatch;
      const rhsNoSemi = rhsRaw.replace(/;\s*$/, '');
      if (isTopScope) topLevelVars.add(varName);
      jsLines.push(`const ${varName} = ${transpileRustExpr(rhsNoSemi, intVars)};`);
      continue;
    }

    // `return expr;`
    if (/^return\b/.test(trimmed)) {
      const expr = trimmed.replace(/^return\s*/, '').replace(/;\s*$/, '');
      jsLines.push(expr ? `return ${transpileRustExpr(expr, intVars)};` : 'return null;');
      continue;
    }

    // Implicit return on last line of function body if it doesn't end with `;`, `}`, or `{`
    if (
      isLastStmtInFn &&
      !trimmed.endsWith(';') &&
      !trimmed.endsWith('{') &&
      !trimmed.endsWith('}') &&
      !/^(?:break|continue|if|for|while|loop)\b/.test(trimmed)
    ) {
      jsLines.push(`return ${transpileRustExpr(trimmed, intVars)};`);
      continue;
    }

    const exprJs = transpileRustExpr(trimmed.replace(/;\s*$/, ''), intVars);
    jsLines.push(exprJs.endsWith('{') || exprJs.endsWith('}') || exprJs.endsWith(';') ? exprJs : `${exprJs};`);
  }

  return { js: jsLines.join('\n'), topLevelVars: Array.from(topLevelVars) };
}

export function runGoScript(
  code: string,
  inspectVars: string[] = [],
): { logs: string[]; vars: Record<string, unknown>; error?: string } {
  const logs: string[] = [];
  const helpers = installRuntimeHelpers((line) => logs.push(line));
  try {
    const { js, topLevelVars } = transpileGoToJs(code, inspectVars);
    const varsCapture = topLevelVars
      .map((n) => `if (typeof ${n} !== 'undefined') __vars[${JSON.stringify(n)}] = __normalizeOut(${n});`)
      .join('\n');

    const helperNames = Object.keys(helpers);
    const helperVals = helperNames.map((k) => (helpers as Record<string, unknown>)[k]);

    const factory = new Function(
      ...helperNames,
      '__goIntCast',
      `${js}\nconst __vars = {};\n${varsCapture}\nreturn __vars;`,
    );
    const vars = factory(...helperVals, (x: unknown) => Math.trunc(Number(x))) as Record<string, unknown>;
    return { logs, vars };
  } catch (err) {
    return {
      logs,
      vars: {},
      error: err instanceof Error ? err.message : 'Invalid Go syntax',
    };
  }
}

export function runRustScript(
  code: string,
  inspectVars: string[] = [],
): { logs: string[]; vars: Record<string, unknown>; error?: string } {
  const logs: string[] = [];
  const helpers = installRuntimeHelpers((line) => logs.push(line));
  try {
    const { js, topLevelVars } = transpileRustToJs(code, inspectVars);
    const varsCapture = topLevelVars
      .map((n) => `if (typeof ${n} !== 'undefined') __vars[${JSON.stringify(n)}] = __normalizeOut(${n});`)
      .join('\n');

    const helperNames = Object.keys(helpers);
    const helperVals = helperNames.map((k) => (helpers as Record<string, unknown>)[k]);

    const factory = new Function(
      ...helperNames,
      '__goIntCast',
      `${js}\nconst __vars = {};\n${varsCapture}\nreturn __vars;`,
    );
    const vars = factory(...helperVals, (x: unknown) => Math.trunc(Number(x))) as Record<string, unknown>;
    return { logs, vars };
  } catch (err) {
    return {
      logs,
      vars: {},
      error: err instanceof Error ? err.message : 'Invalid Rust syntax',
    };
  }
}

export function compileGoFunction(
  code: string,
  fnNames: string[],
  logSink: (line: string) => void,
): { fn: ((...args: unknown[]) => unknown) | null; error?: string } {
  const helpers = installRuntimeHelpers(logSink);
  try {
    const { js } = transpileGoToJs(code);
    const lookupExpr = fnNames
      .map((n) => `(typeof ${n} === 'function' ? ${n} : null)`)
      .join(' || ');
    const helperNames = Object.keys(helpers);
    const helperVals = helperNames.map((k) => (helpers as Record<string, unknown>)[k]);

    const factory = new Function(
      ...helperNames,
      '__goIntCast',
      `${js}\nreturn ${lookupExpr};`,
    );
    const rawFn = factory(...helperVals, (x: unknown) => Math.trunc(Number(x)));
    if (typeof rawFn !== 'function') {
      return { fn: null, error: `تابع ${fnNames[0]} تعریف نشده است` };
    }
    return {
      fn: (...args: unknown[]) => {
        const wrapped = args.map(helpers.__wrapInput);
        return helpers.__normalizeOut((rawFn as (...xs: unknown[]) => unknown)(...wrapped));
      },
    };
  } catch (err) {
    return {
      fn: null,
      error: err instanceof Error ? err.message : 'Invalid Go syntax',
    };
  }
}

export function compileRustFunction(
  code: string,
  fnNames: string[],
  logSink: (line: string) => void,
): { fn: ((...args: unknown[]) => unknown) | null; error?: string } {
  const helpers = installRuntimeHelpers(logSink);
  try {
    const { js } = transpileRustToJs(code);
    const lookupExpr = fnNames
      .map((n) => `(typeof ${n} === 'function' ? ${n} : null)`)
      .join(' || ');
    const helperNames = Object.keys(helpers);
    const helperVals = helperNames.map((k) => (helpers as Record<string, unknown>)[k]);

    const factory = new Function(
      ...helperNames,
      '__goIntCast',
      `${js}\nreturn ${lookupExpr};`,
    );
    const rawFn = factory(...helperVals, (x: unknown) => Math.trunc(Number(x)));
    if (typeof rawFn !== 'function') {
      return { fn: null, error: `تابع ${fnNames[0]} تعریف نشده است` };
    }
    return {
      fn: (...args: unknown[]) => {
        const wrapped = args.map(helpers.__wrapInput);
        return helpers.__normalizeOut((rawFn as (...xs: unknown[]) => unknown)(...wrapped));
      },
    };
  } catch (err) {
    return {
      fn: null,
      error: err instanceof Error ? err.message : 'Invalid Rust syntax',
    };
  }
}
