import { useMemo, useRef, type KeyboardEvent, type SyntheticEvent } from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  onRun: () => void;
  placeholder?: string;
  ariaLabel?: string;
  embedded?: boolean;
  compact?: boolean;
  minRows?: number;
  maxHeightClass?: string;
  commentPrefix?: string;
  onCursorChange?: (pos: { line: number; col: number }) => void;
}

interface CodeToken {
  text: string;
  className: string;
}

const KEYWORDS = new Set([
  'function',
  'const',
  'let',
  'var',
  'return',
  'if',
  'else',
  'elif',
  'for',
  'while',
  'of',
  'in',
  'break',
  'continue',
  'def',
  'and',
  'or',
  'not',
  'pass',
  'true',
  'false',
  'null',
  'undefined',
  'True',
  'False',
  'None',
  'new',
  'typeof',
  // TypeScript
  'interface',
  'type',
  'enum',
  'as',
  'readonly',
  'export',
  'import',
  'from',
  // Go
  'package',
  'func',
  'range',
  'map',
  'struct',
  'switch',
  'case',
  'default',
  'go',
  'defer',
  'chan',
  'select',
  'nil',
  // Rust
  'fn',
  'mut',
  'pub',
  'impl',
  'match',
  'loop',
  'use',
  'where',
  'mod',
  'Some',
  'Ok',
  'Err',
]);

const BUILTINS = new Set([
  'Math',
  'Map',
  'Set',
  'Object',
  'Array',
  'String',
  'Number',
  'Boolean',
  'JSON',
  'console',
  'len',
  'sum',
  'range',
  'print',
  'sorted',
  'enumerate',
  'any',
  'all',
  'min',
  'max',
  'abs',
  'int',
  'float',
  'str',
  'list',
  'set',
  'dict',
  // Go / Rust / TS types & standard helpers
  'fmt',
  'Println',
  'Printf',
  'Sprintf',
  'strings',
  'append',
  'make',
  'cap',
  'println',
  'vec',
  'format',
  'Vec',
  'Option',
  'Result',
  'number',
  'string',
  'boolean',
  'void',
  'any',
  'float64',
  'float32',
  'int64',
  'int32',
  'bool',
  'i32',
  'i64',
  'u32',
  'usize',
  'f64',
  'f32',
]);

const CLOSE_PAIRS: Record<string, string> = {
  '(': ')',
  '{': '}',
  '[': ']',
  '"': '"',
  "'": "'",
  '`': '`',
};

interface QuickSymbol {
  label: string;
  insert: string;
  cursorOffset?: number;
}

const MOBILE_QUICK_SYMBOLS: QuickSymbol[] = [
  { label: 'Tab', insert: '    ' },
  { label: '()', insert: '()', cursorOffset: 1 },
  { label: '{}', insert: '{}', cursorOffset: 1 },
  { label: '[]', insert: '[]', cursorOffset: 1 },
  { label: ':', insert: ':' },
  { label: '""', insert: '""', cursorOffset: 1 },
  { label: "''", insert: "''", cursorOffset: 1 },
  { label: '=', insert: ' = ' },
  { label: '=>', insert: ' => ' },
  { label: '+', insert: ' + ' },
  { label: '-', insert: ' - ' },
  { label: '<', insert: '<' },
  { label: '>', insert: '>' },
  { label: ';', insert: ';' },
  { label: '_', insert: '_' },
];

function tokenizeLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  const regex = /(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*!?|[()[\]{}.,:;+\-*/%=<>!&|]+|\s+)/gm;
  let match: RegExpExecArray | null;
  let lastIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      tokens.push({ text: line.slice(lastIdx, match.index), className: 'text-on-surface' });
    }
    const text = match[0];
    const baseWord = text.endsWith('!') ? text.slice(0, -1) : text;
    let className = 'text-on-surface';
    if (text.startsWith('//') || text.startsWith('#')) {
      className = 'text-on-surface-variant/75 italic';
    } else if (text.startsWith('"') || text.startsWith("'") || text.startsWith('`')) {
      className = 'text-secondary';
    } else if (/^\d/.test(text)) {
      className = 'text-amber-warm';
    } else if (KEYWORDS.has(baseWord)) {
      className = 'text-violet-neon font-medium';
    } else if (BUILTINS.has(baseWord)) {
      className = 'text-primary';
    } else if (/^[()[\]{}.,:;+\-*/%=<>!&|]+$/.test(text)) {
      className = 'text-on-surface-variant';
    }
    tokens.push({ text, className });
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < line.length) {
    tokens.push({ text: line.slice(lastIdx), className: 'text-on-surface' });
  }
  return tokens;
}

function computeCursorPos(text: string, selectionStart: number): { line: number; col: number } {
  const before = text.slice(0, Math.max(0, selectionStart));
  const split = before.split('\n');
  return {
    line: split.length,
    col: (split[split.length - 1]?.length ?? 0) + 1,
  };
}

export function CodeEditor({
  value,
  onChange,
  onRun,
  placeholder,
  ariaLabel = 'Code editor',
  embedded = false,
  compact = false,
  minRows = 9,
  maxHeightClass,
  commentPrefix = '//',
  onCursorChange,
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lines = useMemo(() => (value ? value.split('\n') : ['']), [value]);
  const rowCount = Math.max(minRows, lines.length);

  const tokenizedLines = useMemo(() => lines.map((line) => tokenizeLine(line)), [lines]);

  const reportCursor = (e: SyntheticEvent<HTMLTextAreaElement>) => {
    if (!onCursorChange) return;
    onCursorChange(computeCursorPos(e.currentTarget.value, e.currentTarget.selectionStart));
  };

  const insertSnippet = (item: QuickSymbol) => {
    const el = textareaRef.current;
    const start = el ? el.selectionStart : value.length;
    const end = el ? el.selectionEnd : value.length;
    const selectedText = value.slice(start, end);

    let inserted = item.insert;
    let nextCursor = start + (item.cursorOffset ?? inserted.length);

    if (selectedText && item.cursorOffset !== undefined && item.insert.length === 2) {
      inserted = `${item.insert[0]}${selectedText}${item.insert[1]}`;
      nextCursor = start + inserted.length;
    }

    const next = `${value.slice(0, start)}${inserted}${value.slice(end)}`;
    onChange(next);

    window.requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.focus();
      textareaRef.current.selectionStart = nextCursor;
      textareaRef.current.selectionEnd = nextCursor;
      onCursorChange?.(computeCursorPos(next, nextCursor));
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;

    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
      e.preventDefault();
      const lineStart = value.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
      const lineEndIdx = value.indexOf('\n', end);
      const lineEnd = lineEndIdx === -1 ? value.length : lineEndIdx;
      const selectedBlock = value.slice(lineStart, lineEnd);
      const blockLines = selectedBlock.split('\n');
      const token = `${commentPrefix} `;
      const allCommented = blockLines.every((ln) => {
        const trimmed = ln.trimStart();
        return trimmed === '' || trimmed.startsWith(commentPrefix);
      });
      const updated = blockLines
        .map((ln) => {
          if (!ln.trim()) return ln;
          if (allCommented) {
            const re = new RegExp(`^(\\s*)${commentPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s?`);
            return ln.replace(re, '$1');
          }
          return `${token}${ln}`;
        })
        .join('\n');
      const next = `${value.slice(0, lineStart)}${updated}${value.slice(lineEnd)}`;
      onChange(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = lineStart;
        target.selectionEnd = lineStart + updated.length;
        onCursorChange?.(computeCursorPos(next, lineStart));
      });
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const next = `${value.slice(0, start)}    ${value.slice(end)}`;
      onChange(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
        onCursorChange?.(computeCursorPos(next, start + 4));
      });
      return;
    }

    if (e.key === 'Enter') {
      const before = value.slice(0, start);
      const currentLine = before.split('\n').pop() ?? '';
      const baseIndent = currentLine.match(/^(\s*)/)?.[1] ?? '';
      const needsExtra = currentLine.trimEnd().endsWith('{') || currentLine.trimEnd().endsWith(':');
      const indent = needsExtra ? `${baseIndent}    ` : baseIndent;
      if (indent) {
        e.preventDefault();
        const next = `${before}\n${indent}${value.slice(end)}`;
        onChange(next);
        const cursor = start + 1 + indent.length;
        window.requestAnimationFrame(() => {
          target.selectionStart = cursor;
          target.selectionEnd = cursor;
          onCursorChange?.(computeCursorPos(next, cursor));
        });
      }
      return;
    }

    // Skip over matching closing bracket or quote instead of duplicating it
    if (
      start === end &&
      (e.key === ')' || e.key === '}' || e.key === ']' || e.key === '"' || e.key === "'" || e.key === '`') &&
      value[start] === e.key
    ) {
      e.preventDefault();
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 1;
        target.selectionEnd = start + 1;
        onCursorChange?.(computeCursorPos(value, start + 1));
      });
      return;
    }

    const closing = CLOSE_PAIRS[e.key];
    if (closing && start === end) {
      e.preventDefault();
      const next = `${value.slice(0, start)}${e.key}${closing}${value.slice(end)}`;
      onChange(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 1;
        target.selectionEnd = start + 1;
        onCursorChange?.(computeCursorPos(next, start + 1));
      });
    }
  };

  const textSizeClass = compact
    ? 'text-xs leading-[1.35rem]'
    : 'text-[13px] sm:text-sm leading-[1.45rem] sm:leading-6';
  const rowMinHClass = compact ? 'min-h-[1.35rem]' : 'min-h-[1.45rem] sm:min-h-6';
  const padClass = compact ? 'py-2.5 px-2.5 sm:px-3' : 'py-3 px-2.5 sm:py-4 sm:px-4';
  const gutterPadClass = compact
    ? 'py-2.5 px-2 sm:px-2.5 text-[11px] leading-[1.35rem]'
    : 'py-3 px-2 sm:py-4 sm:px-3 text-[11px] sm:text-xs leading-[1.45rem] sm:leading-6';

  const scrollHeightConstraint = maxHeightClass
    ? maxHeightClass
    : compact
    ? ''
    : 'max-h-[42dvh] sm:max-h-none';

  const wrapperClass = embedded
    ? `bg-transparent overflow-y-auto overflow-x-hidden ${maxHeightClass ?? ''}`
    : `rounded-[16px] bg-surface border border-outline overflow-hidden flex flex-col`;

  const scrollerClass = embedded
    ? 'flex items-stretch min-h-full'
    : `flex items-stretch min-h-full overflow-y-auto ${scrollHeightConstraint}`;

  const symbolStrip = (
    <div
      className="md:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar px-2.5 py-2 bg-surface-container-low/95 border-t border-outline/70 shrink-0"
      dir="ltr"
      role="toolbar"
      aria-label="Quick code symbols"
    >
      {MOBILE_QUICK_SYMBOLS.map((sym) => (
        <button
          key={sym.label}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => insertSnippet(sym)}
          className="px-2.5 min-w-[34px] min-h-[32px] rounded-[8px] bg-surface border border-outline hover:border-primary/60 active:bg-primary-container/40 font-code text-xs font-semibold text-on-surface shrink-0 cursor-pointer transition-colors"
        >
          {sym.label}
        </button>
      ))}
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => insertSnippet({ label: commentPrefix, insert: `${commentPrefix} ` })}
        className="px-2.5 min-w-[34px] min-h-[32px] rounded-[8px] bg-surface border border-outline hover:border-primary/60 active:bg-primary-container/40 font-code text-xs font-semibold text-on-surface-variant shrink-0 cursor-pointer transition-colors"
      >
        {commentPrefix}
      </button>
    </div>
  );

  return (
    <div className={wrapperClass} dir="ltr">
      <div className={scrollerClass}>
        {/* Line Numbers Gutter */}
        <div
          className={`${gutterPadClass} bg-surface-container/40 border-r border-outline/60 text-right select-none font-code text-outline-variant tabular-nums shrink-0`}
          aria-hidden="true"
        >
          {Array.from({ length: rowCount }).map((_, i) => (
            <div key={i}>{String(i + 1).padStart(2, '0')}</div>
          ))}
        </div>

        {/* Layered Syntax Highlight Overlay + Editable Textarea */}
        <div className="relative flex-1 grid min-w-0 overflow-x-auto">
          <pre
            aria-hidden="true"
            className={`col-start-1 row-start-1 m-0 ${padClass} font-code ${textSizeClass} whitespace-pre pointer-events-none select-none overflow-hidden`}
          >
            {tokenizedLines.map((toks, idx) => (
              <div key={idx} className={rowMinHClass}>
                {toks.length === 0
                  ? ' '
                  : toks.map((t, ti) => (
                      <span key={ti} className={t.className}>
                        {t.text}
                      </span>
                    ))}
              </div>
            ))}
          </pre>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              reportCursor(e);
            }}
            onClick={reportCursor}
            onKeyUp={reportCursor}
            onKeyDown={handleKeyDown}
            rows={rowCount}
            placeholder={placeholder}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            aria-label={ariaLabel}
            className={`col-start-1 row-start-1 w-full h-full ${padClass} bg-transparent border-0 focus:outline-none focus:ring-0 font-code ${textSizeClass} text-transparent caret-primary placeholder:text-outline-variant/80 resize-none whitespace-pre overflow-x-auto`}
          />
        </div>
      </div>
      {!embedded && symbolStrip}
    </div>
  );
}
