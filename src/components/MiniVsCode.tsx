import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  Download,
  Files,
  Maximize2,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
  Variable,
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

export const VSCODE_DRAFTS_KEY = 'codevibe_vscode_drafts_v1';

type PanelTab = 'terminal' | 'problems' | 'variables';

interface LanguageFileSpec {
  lang: BeginnerLanguage;
  filename: string;
  shortTag: string;
  modeLabel: string;
  accentText: string;
  activeTabBorder: string;
  commentPrefix: string;
  starterCode: string;
}

const VSCODE_FILES: LanguageFileSpec[] = [
  {
    lang: 'python',
    filename: 'main.py',
    shortTag: 'PY',
    modeLabel: 'Python',
    accentText: 'text-primary',
    activeTabBorder: 'border-t-primary',
    commentPrefix: '#',
    starterCode: `def arcade_score(scores):
    evens = [s for s in scores if s % 2 == 0]
    return sum(evens) + 15

xp = arcade_score([12, 7, 24, 9, 18])
print("Total Vibe XP:", xp)`,
  },
  {
    lang: 'javascript',
    filename: 'app.js',
    shortTag: 'JS',
    modeLabel: 'JavaScript',
    accentText: 'text-secondary',
    activeTabBorder: 'border-t-secondary',
    commentPrefix: '//',
    starterCode: `const scores = [12, 7, 24, 9, 18];
const evens = scores.filter((s) => s % 2 === 0);
const xp = evens.reduce((a, b) => a + b, 0) + 15;

console.log("Even count:", evens.length);
console.log("Total Vibe XP:", xp);`,
  },
  {
    lang: 'typescript',
    filename: 'index.ts',
    shortTag: 'TS',
    modeLabel: 'TypeScript',
    accentText: 'text-violet-neon',
    activeTabBorder: 'border-t-violet-neon',
    commentPrefix: '//',
    starterCode: `function calcXp(scores: number[]): number {
    const bonus = 15;
    return scores.filter((n) => n % 2 === 0)
        .reduce((acc, n) => acc + n, 0) + bonus;
}

const xp: number = calcXp([12, 7, 24, 9, 18]);
console.log("Total Vibe XP:", xp);`,
  },
  {
    lang: 'go',
    filename: 'main.go',
    shortTag: 'GO',
    modeLabel: 'Go',
    accentText: 'text-cyan-400',
    activeTabBorder: 'border-t-cyan-400',
    commentPrefix: '//',
    starterCode: `package main
import "fmt"

func main() {
    scores := []int{12, 7, 24, 9, 18}
    sum := 15
    for _, s := range scores {
        if s%2 == 0 {
            sum += s
        }
    }
    fmt.Println("Total Vibe XP:", sum)
}`,
  },
  {
    lang: 'rust',
    filename: 'main.rs',
    shortTag: 'RS',
    modeLabel: 'Rust',
    accentText: 'text-orange-400',
    activeTabBorder: 'border-t-orange-400',
    commentPrefix: '//',
    starterCode: `fn main() {
    let scores = vec![12, 7, 24, 9, 18];
    let mut sum = 15;
    for s in &scores {
        if s % 2 == 0 {
            sum += s;
        }
    }
    println!("Total Vibe XP: {}", sum);
}`,
  },
];

const FILE_BY_LANG = Object.fromEntries(
  VSCODE_FILES.map((file) => [file.lang, file]),
) as Record<BeginnerLanguage, LanguageFileSpec>;

function getDefaultDrafts(): Record<BeginnerLanguage, string> {
  return {
    python: FILE_BY_LANG.python.starterCode,
    javascript: FILE_BY_LANG.javascript.starterCode,
    typescript: FILE_BY_LANG.typescript.starterCode,
    go: FILE_BY_LANG.go.starterCode,
    rust: FILE_BY_LANG.rust.starterCode,
  };
}

function loadDrafts(): Record<BeginnerLanguage, string> {
  const defaults = getDefaultDrafts();
  try {
    const raw = window.localStorage.getItem(VSCODE_DRAFTS_KEY);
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

function executeInLanguage(lang: BeginnerLanguage, code: string) {
  if (lang === 'python') return runPythonScript(code);
  if (lang === 'go') return runGoScript(code);
  if (lang === 'rust') return runRustScript(code);
  return runJsScript(code, lang);
}

interface MiniVsCodeProps {
  compact?: boolean;
  onRunSuccess?: () => boolean | void;
  onOpenSandbox?: () => void;
}

interface RunState {
  executed: boolean;
  logs: string[];
  error?: string;
  isEmptyError?: boolean;
  tip?: string;
  vars: Array<[string, string]>;
  xpAwarded: boolean;
}

const INITIAL_RUN_STATE: RunState = {
  executed: false,
  logs: [],
  vars: [],
  xpAwarded: false,
};

export function MiniVsCode({ compact = false, onRunSuccess, onOpenSandbox }: MiniVsCodeProps) {
  const { locale, dir, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].vscode;
  const textAlignClass = isRtl ? 'text-right' : 'text-left';
  const [activeLang, setActiveLang] = useState<BeginnerLanguage>('python');
  const [drafts, setDrafts] = useState<Record<BeginnerLanguage, string>>(loadDrafts);
  const [explorerOpen, setExplorerOpen] = useState(() =>
    !compact && (typeof window === 'undefined' ? true : window.innerWidth >= 640),
  );
  const [panelTab, setPanelTab] = useState<PanelTab>('terminal');
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [runState, setRunState] = useState<RunState>(INITIAL_RUN_STATE);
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
      window.localStorage.setItem(VSCODE_DRAFTS_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore storage quota errors
    }
  }, [drafts]);

  useEffect(() => {
    setRunState((prev) => {
      if (!prev.error) return prev;
      if (prev.isEmptyError) {
        return { ...prev, error: t.emptyCodeError, tip: t.emptyCodeTip };
      }
      return { ...prev, tip: translateErrorForLocale(prev.error, activeLang, locale) };
    });
  }, [locale, activeLang, t.emptyCodeError, t.emptyCodeTip]);

  const activeFile = FILE_BY_LANG[activeLang];
  const currentCode = drafts[activeLang];

  const handleSelectLang = (lang: BeginnerLanguage) => {
    setActiveLang(lang);
    setCursor({ line: 1, col: 1 });
    setRunState(INITIAL_RUN_STATE);
    setPanelTab('terminal');
    if (compact || (typeof window !== 'undefined' && window.innerWidth < 640)) {
      setExplorerOpen(false);
    }
  };

  const handleChangeCode = (next: string) => {
    setDrafts((prev) => ({ ...prev, [activeLang]: next }));
  };

  const handleResetFile = () => {
    setDrafts((prev) => ({ ...prev, [activeLang]: activeFile.starterCode }));
    setRunState(INITIAL_RUN_STATE);
    setPanelTab('terminal');
  };

  const handleClearOutput = () => {
    setRunState(INITIAL_RUN_STATE);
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
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handleDownloadFile = () => {
    const blob = new Blob([currentCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeFile.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleRun = () => {
    const trimmed = currentCode.trim();
    if (!trimmed) {
      setRunState({
        executed: true,
        logs: [],
        error: t.emptyCodeError,
        isEmptyError: true,
        tip: t.emptyCodeTip,
        vars: [],
        xpAwarded: false,
      });
      setPanelTab('problems');
      return;
    }

    const res = executeInLanguage(activeLang, currentCode);
    const vars = Object.entries(res.vars)
      .slice(0, 8)
      .map(([k, v]): [string, string] => {
        try {
          return [k, JSON.stringify(v) ?? String(v)];
        } catch {
          return [k, String(v)];
        }
      });

    if (res.error) {
      setRunState({
        executed: true,
        logs: res.logs,
        error: res.error,
        isEmptyError: false,
        tip: translateErrorForLocale(res.error, activeLang, locale),
        vars,
        xpAwarded: false,
      });
      setPanelTab('problems');
      return;
    }

    const awarded = Boolean(onRunSuccess?.());
    setRunState({
      executed: true,
      logs: res.logs,
      vars,
      xpAwarded: awarded,
    });
    setPanelTab('terminal');
  };

  return (
    <div
      className={`h-full rounded-[24px] bg-[#0f131b] border border-outline/90 overflow-hidden flex flex-col bento-card-motion card-glow-slate card-enter ${
        compact ? 'card-enter-delay-1' : 'shadow-2xl'
      }`}
    >
      {/* Top Window Chrome */}
      <div
        className="h-10 bg-[#141925] border-b border-outline/75 px-2.5 sm:px-3 flex items-center justify-between gap-1.5 sm:gap-2 shrink-0"
        dir="ltr"
      >
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-error/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-secondary/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-primary/80" />
          </div>
          <span className="font-code text-[11px] font-medium text-on-surface-variant truncate pl-0.5 sm:pl-1">
            {t.title}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleCopyCode}
            aria-label={locale === 'en' ? `Copy ${activeFile.filename}` : `کپی کد ${activeFile.filename}`}
            title={locale === 'en' ? (copied ? 'Copied!' : 'Copy code') : (copied ? 'کپی شد!' : 'کپی کد')}
            className="p-1.5 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-high/70 transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadFile}
            aria-label={locale === 'en' ? `Download ${activeFile.filename}` : `دانلود فایل ${activeFile.filename}`}
            title={locale === 'en' ? `Download ${activeFile.filename}` : `دانلود ${activeFile.filename}`}
            className="p-1.5 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleResetFile}
            aria-label={t.resetFile(activeFile.filename)}
            title={t.resetFile(activeFile.filename)}
            className="p-1.5 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {onOpenSandbox && (
            <button
              type="button"
              onClick={onOpenSandbox}
              aria-label={t.openSandbox}
              title={t.openSandbox}
              className="p-1.5 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={handleRun}
            aria-label={t.runAria(activeFile.modeLabel)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary text-on-primary font-code text-xs font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
            <span>Run</span>
          </button>
        </div>
      </div>

      {/* Main Workbench Area */}
      <div className="relative flex flex-1 min-h-0" dir="ltr">
        {/* Activity Bar */}
        <div
          className="w-10 shrink-0 bg-[#0b0e14] border-r border-outline/70 flex flex-col items-center py-2 z-30"
          aria-label={t.activityBarAria}
        >
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              onClick={() => setExplorerOpen((prev) => !prev)}
              aria-label={t.toggleFiles}
              aria-pressed={explorerOpen}
              title="Explorer"
              className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                explorerOpen
                  ? 'text-on-surface bg-surface-container/80'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Files className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPanelTab('terminal')}
              aria-label={t.toggleTerminal}
              aria-pressed={panelTab === 'terminal'}
              title="Terminal"
              className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                panelTab === 'terminal'
                  ? 'text-primary bg-surface-container/80'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPanelTab('variables')}
              aria-label={t.toggleVars}
              aria-pressed={panelTab === 'variables'}
              title="Variables"
              className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                panelTab === 'variables'
                  ? 'text-violet-neon bg-surface-container/80'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Variable className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Collapsible Explorer Sidebar */}
        {explorerOpen && (
          <aside
            className={`${
              compact
                ? 'absolute inset-y-0 left-10 z-20 w-44 shadow-2xl'
                : 'absolute inset-y-0 left-10 z-20 w-44 shadow-2xl sm:static sm:shadow-none sm:shrink-0'
            } bg-[#121722] border-r border-outline/70 flex flex-col select-none`}
            aria-label={t.explorerAria}
          >
            <div className="px-3 py-2 font-code text-[10px] tracking-wider text-on-surface-variant border-b border-outline/50">
              EXPLORER
            </div>
            <div className="px-2 py-1.5 flex items-center gap-1 font-code text-[11px] font-medium text-on-surface">
              <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant shrink-0" aria-hidden="true" />
              <span className="truncate">godwap-play</span>
            </div>
            <div className="flex flex-col py-0.5">
              {VSCODE_FILES.map((file) => {
                const active = file.lang === activeLang;
                return (
                  <button
                    key={file.lang}
                    type="button"
                    onClick={() => handleSelectLang(file.lang)}
                    className={`w-full pl-5 pr-2 py-1.5 flex items-center gap-2 text-left font-code text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-surface-container-high/80 text-on-surface'
                        : 'text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface'
                    }`}
                  >
                    <span className={`text-[9px] font-bold w-4 shrink-0 ${file.accentText}`}>
                      {file.shortTag}
                    </span>
                    <span className="truncate">{file.filename}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Editor + Integrated Terminal Stack */}
        <div className="flex-1 min-w-0 flex flex-col bg-[#0f131b]">
          {/* Open File Tabs (All 5 languages accessible in 1 click) */}
          <div
            role="tablist"
            aria-label={t.tabsAria}
            className="h-9 bg-[#121722] border-b border-outline/70 flex items-stretch overflow-x-auto shrink-0"
          >
            {VSCODE_FILES.map((file) => {
              const active = file.lang === activeLang;
              return (
                <button
                  key={file.lang}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectLang(file.lang)}
                  className={`px-2.5 h-full inline-flex items-center gap-1.5 border-r border-outline/50 border-t-2 font-code text-[11px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? `bg-[#0f131b] text-on-surface ${file.activeTabBorder}`
                      : 'bg-transparent border-t-transparent text-on-surface-variant hover:bg-surface-container/40 hover:text-on-surface'
                  }`}
                >
                  <span className={`text-[9px] font-bold ${file.accentText}`}>{file.shortTag}</span>
                  <span>{file.filename}</span>
                </button>
              );
            })}
          </div>

          {/* Breadcrumb Bar */}
          <div className="h-6 px-3 bg-[#0f131b] border-b border-outline/40 flex items-center justify-between gap-2 font-code text-[10px] text-on-surface-variant/80 shrink-0">
            <span className="truncate">
              godwap-play <span className="opacity-50">›</span>{' '}
              <span className={activeFile.accentText}>{activeFile.filename}</span>
            </span>
            <span className="hidden sm:inline shrink-0">Ctrl+Enter</span>
          </div>

          {/* Code Editor Surface */}
          <div className="flex-1 min-h-0 flex flex-col">
            <CodeEditor
              value={currentCode}
              onChange={handleChangeCode}
              onRun={handleRun}
              embedded
              compact={compact}
              minRows={compact ? 10 : 11}
              maxHeightClass={compact ? 'max-h-[250px]' : 'max-h-[320px]'}
              commentPrefix={activeFile.commentPrefix}
              onCursorChange={setCursor}
              placeholder={`${activeFile.commentPrefix} Write ${activeFile.modeLabel} code here...`}
              ariaLabel={t.editorAria(activeFile.modeLabel)}
            />
          </div>

          {/* Integrated Bottom Terminal / Problems / Variables Panel */}
          <div className="border-t border-outline/75 bg-[#0b0e14] flex flex-col shrink-0">
            <div className="h-7 px-2.5 border-b border-outline/50 flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 overflow-x-auto no-scrollbar">
                <button
                  type="button"
                  onClick={() => setPanelTab('terminal')}
                  className={`h-7 inline-flex items-center font-code text-[10px] font-medium border-b transition-colors cursor-pointer whitespace-nowrap ${
                    panelTab === 'terminal'
                      ? 'border-primary text-on-surface'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  TERMINAL
                </button>
                <button
                  type="button"
                  onClick={() => setPanelTab('problems')}
                  className={`h-7 inline-flex items-center gap-1 font-code text-[10px] font-medium border-b transition-colors cursor-pointer whitespace-nowrap ${
                    panelTab === 'problems'
                      ? 'border-error text-on-surface'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>PROBLEMS</span>
                  {runState.error && (
                    <span className="text-error tabular-nums">1</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPanelTab('variables')}
                  className={`h-7 inline-flex items-center gap-1 font-code text-[10px] font-medium border-b transition-colors cursor-pointer whitespace-nowrap ${
                    panelTab === 'variables'
                      ? 'border-violet-neon text-on-surface'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>VARS</span>
                  {runState.executed && runState.vars.length > 0 && (
                    <span className="text-violet-neon tabular-nums">{runState.vars.length}</span>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleClearOutput}
                aria-label={t.clearOutput}
                title={t.clearOutput}
                className="p-1 rounded text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <Trash2 className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-[78px] max-h-[112px] overflow-y-auto px-3 py-2 font-code text-[11px] leading-relaxed">
              {panelTab === 'terminal' && (
                <>
                  {!runState.executed ? (
                    <p className={`text-on-surface-variant/75 font-body text-xs ${textAlignClass}`} dir={dir}>
                      {t.terminalReady}
                    </p>
                  ) : runState.error ? (
                    <p className="text-error break-words">
                      <span className="opacity-70">$ run {activeFile.filename}</span>
                      {'\n'}
                      {runState.error}
                    </p>
                  ) : runState.logs.length > 0 ? (
                    <pre className="m-0 whitespace-pre-wrap text-primary">
                      <span className="text-on-surface-variant/70">
                        {`$ run ${activeFile.filename}\n`}
                      </span>
                      {runState.logs.join('\n')}
                      {runState.xpAwarded ? (
                        <span className="text-secondary">{'\n+25 XP'}</span>
                      ) : null}
                    </pre>
                  ) : (
                    <p className={`text-on-surface-variant font-body text-xs ${textAlignClass}`} dir={dir}>
                      {t.terminalNoOutput}
                    </p>
                  )}
                </>
              )}

              {panelTab === 'problems' && (
                <>
                  {!runState.error ? (
                    <p className={`text-on-surface-variant/75 font-body text-xs ${textAlignClass}`} dir={dir}>
                      {t.problemsEmpty}
                    </p>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      <div
                        dir={runState.isEmptyError ? dir : 'ltr'}
                        className="flex items-start gap-1.5 text-error"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span className={`break-words ${runState.isEmptyError ? `font-body text-xs ${textAlignClass}` : ''}`}>
                          {runState.error}
                        </span>
                      </div>
                      {runState.tip && (
                        <p dir={dir} className={`font-body text-xs text-on-surface ${textAlignClass} leading-relaxed`}>
                          {runState.tip}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}

              {panelTab === 'variables' && (
                <>
                  {!runState.executed || runState.vars.length === 0 ? (
                    <p className={`text-on-surface-variant/75 font-body text-xs ${textAlignClass}`} dir={dir}>
                      {t.varsEmpty}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {runState.vars.map(([k, v]) => (
                        <div
                          key={k}
                          className="flex items-center justify-between gap-2 px-2 py-1 rounded bg-[#141925] border border-outline/50 text-[10px]"
                        >
                          <span className="text-violet-neon font-medium truncate">{k}</span>
                          <span className="text-on-surface-variant truncate tabular-nums">{v}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* VS Code Bottom Status Bar */}
      <div
        className="h-6 px-3 bg-[#172033] border-t border-outline/60 flex items-center justify-between gap-2 font-code text-[10px] text-on-surface-variant select-none shrink-0 tabular-nums"
        dir="ltr"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`truncate ${
              runState.executed
                ? runState.error
                  ? 'text-error'
                  : 'text-primary'
                : 'text-on-surface-variant'
            }`}
          >
            {runState.executed
              ? runState.error
                ? t.oneError
                : runState.xpAwarded
                ? t.doneXp
                : t.done
              : t.ready}
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span>
            Ln {cursor.line}, Col {cursor.col}
          </span>
          <span className="hidden sm:inline">Spaces: 4</span>
          <span className="hidden sm:inline">UTF-8</span>
          <span className={`font-medium ${activeFile.accentText}`}>{activeFile.modeLabel}</span>
        </div>
      </div>
    </div>
  );
}
