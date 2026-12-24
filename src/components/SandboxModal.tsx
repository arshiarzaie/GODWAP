import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  type BeginnerLanguage,
  runJsScript,
  runPythonScript,
  translateErrorForLocale,
} from '../utils/beginnerEvaluator';
import { runGoScript, runRustScript } from '../utils/goRustRunner';
import { CodeEditor } from './CodeEditor';

export const SANDBOX_DRAFTS_KEY = 'codevibe_sandbox_drafts_v1';

interface SandboxModalProps {
  open: boolean;
  onClose: () => void;
  onRunExecuted: () => void;
  onError?: () => void;
}

const LANG_META: Record<BeginnerLanguage, { label: string; ext: string; badge: string }> = {
  python: { label: 'Python', ext: 'sandbox.py', badge: 'text-primary' },
  javascript: { label: 'JavaScript', ext: 'sandbox.js', badge: 'text-secondary' },
  typescript: { label: 'TypeScript', ext: 'sandbox.ts', badge: 'text-violet-neon' },
  go: { label: 'Go', ext: 'sandbox.go', badge: 'text-cyan-400' },
  rust: { label: 'Rust', ext: 'sandbox.rs', badge: 'text-orange-400' },
};

type TemplateKey = 'cafe' | 'loop' | 'func' | 'orderModel' | 'typedFunc';

const STARTER_TEMPLATES: Record<BeginnerLanguage, Array<{ key: TemplateKey; code: string }>> = {
  python: [
    {
      key: 'cafe',
      code: `# Welcome to GODWAP Sandbox (Python)\norders = [45, 70, 35, 90]\ntotal = sum(orders)\nprint("Orders:", len(orders))\nprint("Total:", total, "T")\n`,
    },
    {
      key: 'loop',
      code: `for n in range(1, 7):\n    if n % 2 == 0:\n        print(n, "is even")\n    else:\n        print(n, "is odd")\n`,
    },
    {
      key: 'func',
      code: `def greet(name):\n    return "Salam " + name + "!"\n\nprint(greet("GODWAP"))\nprint(greet("Developer"))\n`,
    },
  ],
  javascript: [
    {
      key: 'cafe',
      code: `// Welcome to GODWAP Sandbox (JavaScript)\nconst orders = [45, 70, 35, 90];\nconst total = orders.reduce((acc, n) => acc + n, 0);\nconsole.log("Orders:", orders.length);\nconsole.log("Total:", total, "T");\n`,
    },
    {
      key: 'loop',
      code: `for (let n = 1; n <= 6; n++) {\n  console.log(n, n % 2 === 0 ? "even" : "odd");\n}\n`,
    },
    {
      key: 'func',
      code: `function greet(name) {\n  return \`Salam \${name}!\`;\n}\n\nconsole.log(greet("GODWAP"));\n`,
    },
  ],
  typescript: [
    {
      key: 'orderModel',
      code: `// Welcome to GODWAP Sandbox (TypeScript)\nconst prices: number[] = [45, 70, 35];\nfunction calcTotal(items: number[], discount: number): number {\n  const raw = items.reduce((a, b) => a + b, 0);\n  return raw - discount;\n}\n\nconsole.log("Final:", calcTotal(prices, 20));\n`,
    },
    {
      key: 'typedFunc',
      code: `function isStrong(pwd: string): boolean {\n  return pwd.length >= 8;\n}\n\nconsole.log("abc:", isStrong("abc"));\nconsole.log("GODWAP2026:", isStrong("GODWAP2026"));\n`,
    },
  ],
  go: [
    {
      key: 'cafe',
      code: `package main\nimport "fmt"\n\nfunc main() {\n    orders := []int{45, 70, 35, 90}\n    total := 0\n    for _, n := range orders {\n        total += n\n    }\n    fmt.Println("Orders:", len(orders))\n    fmt.Println("Total:", total, "T")\n}\n`,
    },
    {
      key: 'func',
      code: `package main\nimport "fmt"\n\nfunc greet(name string) string {\n    return "Salam " + name + "!"\n}\n\nfunc main() {\n    fmt.Println(greet("GODWAP"))\n}\n`,
    },
  ],
  rust: [
    {
      key: 'cafe',
      code: `fn main() {\n    let orders = vec![45, 70, 35, 90];\n    let mut total = 0;\n    for n in &orders {\n        total += n;\n    }\n    println!("Orders: {}", orders.len());\n    println!("Total: {} T", total);\n}\n`,
    },
    {
      key: 'loop',
      code: `fn main() {\n    for n in 1..=6 {\n        if n % 2 == 0 {\n            println!("{} is even", n);\n        } else {\n            println!("{} is odd", n);\n        }\n    }\n}\n`,
    },
  ],
};

function loadDrafts(): Record<BeginnerLanguage, string> {
  const defaults: Record<BeginnerLanguage, string> = {
    python: STARTER_TEMPLATES.python[0].code,
    javascript: STARTER_TEMPLATES.javascript[0].code,
    typescript: STARTER_TEMPLATES.typescript[0].code,
    go: STARTER_TEMPLATES.go[0].code,
    rust: STARTER_TEMPLATES.rust[0].code,
  };
  try {
    const raw = window.localStorage.getItem(SANDBOX_DRAFTS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<Record<BeginnerLanguage, string>>;
    return {
      python: typeof parsed.python === 'string' ? parsed.python : defaults.python,
      javascript: typeof parsed.javascript === 'string' ? parsed.javascript : defaults.javascript,
      typescript: typeof parsed.typescript === 'string' ? parsed.typescript : defaults.typescript,
      go: typeof parsed.go === 'string' ? parsed.go : defaults.go,
      rust: typeof parsed.rust === 'string' ? parsed.rust : defaults.rust,
    };
  } catch {
    return defaults;
  }
}

export function SandboxModal({ open, onClose, onRunExecuted, onError }: SandboxModalProps) {
  const { locale, dir, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].sandbox;
  const textAlignClass = isRtl ? 'text-right' : 'text-left';
  const [lang, setLang] = useState<BeginnerLanguage>('python');
  const [drafts, setDrafts] = useState<Record<BeginnerLanguage, string>>(loadDrafts);
  const [output, setOutput] = useState<{
    logs: string[];
    error?: string;
    tip?: string;
    vars: Array<[string, string]>;
    executed: boolean;
  }>({
    logs: [],
    vars: [],
    executed: false,
  });

  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SANDBOX_DRAFTS_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore quota errors
    }
  }, [drafts]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const currentCode = drafts[lang];
  const meta = LANG_META[lang];

  const handleChangeCode = (next: string) => {
    setDrafts((prev) => ({ ...prev, [lang]: next }));
  };

  const handleSwitchLang = (next: BeginnerLanguage) => {
    setLang(next);
    setOutput({ logs: [], vars: [], executed: false });
  };

  const handleRun = () => {
    const trimmed = currentCode.trim();
    if (!trimmed) {
      setOutput({
        logs: [],
        error: t.emptyCodeError,
        vars: [],
        executed: true,
      });
      onError?.();
      return;
    }

    const res =
      lang === 'python'
        ? runPythonScript(currentCode)
        : lang === 'go'
        ? runGoScript(currentCode)
        : lang === 'rust'
        ? runRustScript(currentCode)
        : runJsScript(currentCode, lang);

    const varsList = Object.entries(res.vars)
      .slice(0, 8)
      .map(([k, v]): [string, string] => {
        try {
          return [k, JSON.stringify(v) ?? String(v)];
        } catch {
          return [k, String(v)];
        }
      });

    if (res.error) {
      setOutput({
        logs: res.logs,
        error: res.error,
        tip: translateErrorForLocale(res.error, lang, locale),
        vars: varsList,
        executed: true,
      });
      onError?.();
      return;
    }

    setOutput({
      logs: res.logs,
      vars: varsList,
      executed: true,
    });
    onRunExecuted();
  };

  const handleLoadTemplate = (code: string) => {
    handleChangeCode(code);
    setOutput({ logs: [], vars: [], executed: false });
  };

  const handleClear = () => {
    handleChangeCode('');
    setOutput({ logs: [], vars: [], executed: false });
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copiedTimerRef.current = null;
      }, 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownloadFile = () => {
    const blob = new Blob([currentCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = meta.ext;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sandbox-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-5 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[94dvh] overflow-hidden rounded-[24px] bg-surface-container-low border border-outline shadow-2xl flex flex-col">
        {/* Top Bar */}
        <div className="bg-surface-container border-b border-outline px-3.5 sm:px-6 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 rounded-[12px] bg-primary-container/70 border border-primary/40 flex items-center justify-center text-primary shrink-0">
              <Terminal className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="sandbox-modal-title" className="font-display text-sm sm:text-base font-bold text-on-surface truncate">
                {t.title}
              </h2>
              <p className="font-body text-[11px] text-on-surface-variant truncate">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-w-full min-w-0">
            <div className="flex overflow-x-auto flex-nowrap sm:inline-flex max-w-full no-scrollbar rounded-[10px] bg-surface border border-outline p-0.5 min-w-0" dir="ltr">
              {(['python', 'javascript', 'typescript', 'go', 'rust'] as BeginnerLanguage[]).map((key) => {
                const active = lang === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSwitchLang(key)}
                    className={`px-2.5 min-h-[34px] py-1 rounded-[8px] font-code text-[11px] sm:text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-surface-container-high text-on-surface'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {LANG_META[key].label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeAria}
              className="w-9 h-9 sm:w-auto sm:h-auto sm:p-2 flex items-center justify-center rounded-[10px] bg-surface border border-outline text-on-surface-variant hover:text-on-surface cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          {/* Editor Column */}
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex overflow-x-auto no-scrollbar items-center gap-1.5 max-w-full">
                <span className="font-body text-xs text-on-surface-variant inline-flex items-center gap-1 shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  {t.samples}
                </span>
                {STARTER_TEMPLATES[lang].map((tpl) => (
                  <button
                    key={tpl.key}
                    type="button"
                    onClick={() => handleLoadTemplate(tpl.code)}
                    className="px-2.5 py-1.5 min-h-[34px] rounded-[8px] bg-surface border border-outline hover:border-primary/50 text-[11px] font-medium text-on-surface-variant hover:text-on-surface cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t.templateNames[tpl.key]}
                  </button>
                ))}
              </div>

              <span className={`font-code text-xs ${meta.badge}`} dir="ltr">
                {meta.ext}
              </span>
            </div>

            <CodeEditor
              value={currentCode}
              onChange={handleChangeCode}
              onRun={handleRun}
              commentPrefix={lang === 'python' ? '#' : '//'}
              placeholder={`${lang === 'python' ? '#' : '//'} Write ${meta.label} code here...`}
              ariaLabel={t.editorAria(meta.label)}
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleLoadTemplate(STARTER_TEMPLATES[lang][0].code)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-[10px] bg-surface border border-outline hover:border-outline-variant text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.resetSample}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label={locale === 'en' ? `Copy ${meta.ext}` : `کپی کد ${meta.ext}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-[10px] bg-surface border border-outline hover:border-primary/50 text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{locale === 'en' ? (copied ? 'Copied!' : 'Copy') : (copied ? 'کپی شد!' : 'کپی')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadFile}
                  aria-label={locale === 'en' ? `Download ${meta.ext}` : `دانلود ${meta.ext}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-[10px] bg-surface border border-outline hover:border-secondary/50 text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  <span>{locale === 'en' ? 'Download' : 'دانلود'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-[10px] bg-surface border border-outline hover:border-error/40 text-xs font-medium text-on-surface-variant hover:text-error cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.clear}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleRun}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[12px] bg-primary text-on-primary font-label text-sm font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span dir="ltr">Run Code</span>
              </button>
            </div>
          </div>

          {/* Output Console Column */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-3">
            <div className="rounded-[16px] bg-surface border border-outline overflow-hidden flex flex-col min-h-[260px]">
              <div
                className="bg-surface-container px-4 py-2 border-b border-outline flex items-center justify-between"
                dir="ltr"
              >
                <span className="font-code text-xs text-on-surface-variant">CONSOLE OUTPUT</span>
                <span className="font-code text-[11px] text-primary">
                  {output.executed ? (output.error ? 'ERROR' : 'OK') : 'READY'}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col gap-3 font-code text-xs" dir="ltr">
                {!output.executed ? (
                  <p className={`text-on-surface-variant/80 font-body text-xs ${textAlignClass}`} dir={dir}>
                    {t.consoleReady}
                  </p>
                ) : output.logs.length > 0 ? (
                  <pre className="m-0 whitespace-pre-wrap text-primary leading-relaxed">
                    {output.logs.join('\n')}
                  </pre>
                ) : !output.error ? (
                  <p className={`text-on-surface-variant/80 font-body text-xs ${textAlignClass}`} dir={dir}>
                    {t.consoleNoOutput}
                  </p>
                ) : null}

                {output.error && (
                  <div className="rounded-[12px] bg-error/10 border border-error/40 p-3 flex flex-col gap-1.5 text-error">
                    <div className="inline-flex items-center gap-1.5 font-code text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="break-all">{output.error}</span>
                    </div>
                    {output.tip && (
                      <p dir={dir} className={`font-body text-xs text-on-surface leading-relaxed ${textAlignClass}`}>
                        {output.tip}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Live Variable Inspector */}
            {output.executed && output.vars.length > 0 && (
              <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-2">
                <span className="font-body text-xs font-semibold text-on-surface">
                  {t.varsTitle}
                </span>
                <div className="flex flex-col gap-1.5" dir="ltr">
                  {output.vars.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[8px] bg-surface-container-low border border-outline font-code text-[11px] min-w-0"
                    >
                      <span className="text-violet-neon font-medium shrink-0">{k}</span>
                      <span className="text-on-surface-variant truncate min-w-0">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
