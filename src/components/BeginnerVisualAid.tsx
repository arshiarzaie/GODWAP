import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react';
import type { VisualAidType } from '../data/beginnerLessons';
import { useLocale } from '../i18n/LocaleContext';
import type { BeginnerLanguage } from '../utils/beginnerEvaluator';

interface BeginnerVisualAidProps {
  type: VisualAidType;
  language: BeginnerLanguage;
}

const ARRAY_ITEMS = ['"Latte"', '"Tea"', '"Mocha"', '"Water"'];
const LOOP_NUMS = [-3, 5, 2, -1, 8];
const UNSORTED_SCORES = [45, 92, 68, 85];

export function BeginnerVisualAid({ type, language }: BeginnerVisualAidProps) {
  const { locale, isRtl } = useLocale();
  const isEn = locale === 'en';
  const [selectedTypeIdx, setSelectedTypeIdx] = useState(0);
  const [modNum, setModNum] = useState(7);
  const [scoreVal, setScoreVal] = useState(65);
  const [selectedSlot, setSelectedSlot] = useState(0);
  const [loopStep, setLoopStep] = useState(0);
  const [fnInput, setFnInput] = useState(5);
  const [strTrim, setStrTrim] = useState(true);
  const [strLower, setStrLower] = useState(true);
  const [strDash, setStrDash] = useState(false);
  const [dictKeyIdx, setDictKeyIdx] = useState(0);
  const [sortOrder, setSortOrder] = useState<'raw' | 'asc' | 'desc'>('raw');

  if (type === 'types') {
    const items = [
      {
        name: isEn ? 'Integer (int)' : 'عدد صحیح (int)',
        value: '22',
        desc: isEn
          ? 'Whole number without decimals or quotes; used for ages, counts, and scores.'
          : 'عدد کامل بدون اعشار و بدون گیومه؛ برای سن، تعداد و امتیاز.',
        color: 'text-amber-warm border-amber-warm/40 bg-amber-warm/10',
      },
      {
        name: isEn ? 'Float (float)' : 'عدد اعشاری (float)',
        value: '18.5',
        desc: isEn
          ? 'Decimal number using a dot; used for prices, GPAs, and percentages.'
          : 'عدد دارای ممیز (با نقطه انگلیسی)؛ برای قیمت، معدل و درصد.',
        color: 'text-secondary border-secondary/40 bg-secondary-container/30',
      },
      {
        name: isEn ? 'String (str / string)' : 'رشته (str / string)',
        value: '"Sara"',
        desc: isEn
          ? 'Text wrapped in quotes; a single letter like "A" is a character.'
          : 'متن داخل گیومه؛ اگر فقط یک حرف باشد (مثل "A") کاراکتر نامیده می‌شود.',
        color: 'text-primary border-primary/40 bg-primary-container/30',
      },
      {
        name: isEn ? 'Boolean (bool)' : 'بولین (bool)',
        value: language === 'python' ? 'True / False' : 'true / false',
        desc: isEn
          ? 'Only two states — true or false — the heart of conditional logic.'
          : 'فقط دو حالت درست یا نادرست — قلب تصمیم‌گیری شرط‌ها.',
        color: 'text-violet-neon border-violet-neon/40 bg-tertiary-container/35',
      },
    ];
    const active = items[selectedTypeIdx] ?? items[0];

    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <span className="font-body text-xs font-semibold text-on-surface">
          {isEn
            ? 'Interactive Data Type Explorer (click any box):'
            : 'کاوشگر تعاملی انواع داده (روی هر جعبه کلیک کن):'}
        </span>
        <div className="grid grid-cols-2 gap-2">
          {items.map((it, idx) => (
            <button
              key={it.name}
              type="button"
              onClick={() => setSelectedTypeIdx(idx)}
              className={`p-2.5 rounded-[12px] border text-start transition-all cursor-pointer flex flex-col gap-1 ${
                idx === selectedTypeIdx
                  ? it.color
                  : 'bg-surface-container-low border-outline hover:border-outline-variant text-on-surface-variant'
              }`}
            >
              <span className="font-body text-[11px] font-semibold">{it.name}</span>
              <code dir="ltr" className="font-code text-xs font-bold text-on-surface">
                {it.value}
              </code>
            </button>
          ))}
        </div>
        <p className="font-body text-xs leading-relaxed text-on-surface-variant bg-surface-container-low rounded-[10px] px-3 py-2 border border-outline">
          {active.desc}
        </p>
      </div>
    );
  }

  if (type === 'operators') {
    const rem = modNum % 2;
    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-xs font-semibold text-on-surface">
            {isEn ? 'Modulo Lab (%) — Even or Odd:' : 'آزمایشگاه باقی‌مانده (%) — زوج یا فرد:'}
          </span>
          <code dir="ltr" className="font-code text-xs font-bold text-secondary">
            {modNum} % 2 = {rem}
          </code>
        </div>
        <input
          type="range"
          min={1}
          max={20}
          value={modNum}
          onChange={(e) => setModNum(Number(e.target.value))}
          aria-label={isEn ? 'Select a number to compute remainder' : 'انتخاب عدد برای محاسبه باقی‌مانده'}
          className="w-full accent-secondary cursor-pointer"
        />
        <div className="flex items-center justify-between text-xs font-body bg-surface-container-low rounded-[10px] px-3 py-2 border border-outline">
          <span className="text-on-surface-variant">
            {isEn ? (
              <>
                Remainder of {modNum} divided by 2 is <strong className="text-on-surface">{rem}</strong>
              </>
            ) : (
              <>
                باقی‌مانده تقسیم {modNum} بر 2 برابر <strong className="text-on-surface">{rem}</strong> است
              </>
            )}
          </span>
          <span className={`font-semibold ${rem === 0 ? 'text-primary' : 'text-secondary'}`}>
            {rem === 0 ? (isEn ? 'Even' : 'عدد زوج') : (isEn ? 'Odd' : 'عدد فرد')}
          </span>
        </div>
      </div>
    );
  }

  if (type === 'condition') {
    const passed = scoreVal >= 50;
    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-xs font-semibold text-on-surface">
            {isEn ? 'Condition Simulator if (score >= 50):' : 'شبیه‌ساز شرط if (score >= 50):'}
          </span>
          <code dir="ltr" className="font-code text-xs text-violet-neon">
            score = {scoreVal}
          </code>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={scoreVal}
          onChange={(e) => setScoreVal(Number(e.target.value))}
          aria-label={isEn ? 'Adjust score to test condition' : 'تغییر مقدار امتیاز برای تست شرط'}
          className="w-full accent-violet-neon cursor-pointer"
        />
        <div
          className={`rounded-[12px] border px-3 py-2.5 flex items-center justify-between text-xs font-body ${
            passed
              ? 'bg-primary-container/30 border-primary/45 text-primary'
              : 'bg-secondary-container/25 border-secondary/40 text-secondary'
          }`}
        >
          <span>
            {isEn
              ? `Chosen branch: ${passed ? 'if branch runs' : 'else branch runs'}`
              : `مسیر انتخاب‌شده: ${passed ? 'شاخه if اجرا می‌شود' : 'شاخه else اجرا می‌شود'}`}
          </span>
          <code dir="ltr" className="font-code font-bold">
            {passed ? '"PASS"' : '"RETRY"'}
          </code>
        </div>
      </div>
    );
  }

  if (type === 'array') {
    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <span className="font-body text-xs font-semibold text-on-surface">
          {isEn
            ? 'Array Slot Map (zero-indexed — click any cell):'
            : 'نقشه قفسه‌های آرایه (شمارش از صفر — روی هر خانه کلیک کن):'}
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" dir="ltr">
          {ARRAY_ITEMS.map((item, idx) => (
            <button
              key={item}
              type="button"
              onClick={() => setSelectedSlot(idx)}
              className={`rounded-[10px] border p-2 flex flex-col items-center gap-1 transition-all cursor-pointer ${
                idx === selectedSlot
                  ? 'bg-tertiary-container/45 border-violet-neon text-on-surface'
                  : 'bg-surface-container-low border-outline text-on-surface-variant hover:border-outline-variant'
              }`}
            >
              <span className="font-code text-[10px] text-violet-neon">index {idx}</span>
              <span className="font-code text-xs font-medium">{item}</span>
            </button>
          ))}
        </div>
        <div className="rounded-[10px] bg-surface-container-low border border-outline px-3 py-2 flex items-center justify-between text-xs">
          <code dir="ltr" className="font-code text-on-surface">
            drinks[{selectedSlot}]
          </code>
          <span className="font-code text-primary font-bold" dir="ltr">
            → {ARRAY_ITEMS[selectedSlot]}
          </span>
        </div>
      </div>
    );
  }

  if (type === 'loop') {
    const runningTotal = LOOP_NUMS.slice(0, loopStep)
      .filter((n) => n > 0)
      .reduce((a, b) => a + b, 0);
    const currentVal = loopStep > 0 ? LOOP_NUMS[loopStep - 1] : null;
    const isFinished = loopStep >= LOOP_NUMS.length;

    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-xs font-semibold text-on-surface">
            {isEn
              ? 'Step-by-Step Loop Trace (sum positives):'
              : 'ردیابی قدم‌به‌قدم حلقه (جمع اعداد مثبت):'}
          </span>
          <span className="font-code text-xs text-primary tabular-nums" dir="ltr">
            total = {runningTotal}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5" dir="ltr">
          {LOOP_NUMS.map((num, idx) => {
            const isCurrent = idx === loopStep - 1;
            const visited = idx < loopStep;
            return (
              <div
                key={idx}
                className={`rounded-[10px] border py-2 text-center font-code text-xs font-semibold transition-all ${
                  isCurrent
                    ? num > 0
                      ? 'bg-primary-container/50 border-primary text-primary scale-105'
                      : 'bg-error/15 border-error/50 text-error scale-105'
                    : visited
                    ? 'bg-surface-container border-outline text-on-surface-variant'
                    : 'bg-surface-container-low border-outline/60 text-on-surface-variant/60'
                }`}
              >
                {num}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="font-body text-[11px] text-on-surface-variant">
            {currentVal === null
              ? isEn
                ? 'Click "Next Step" to advance the loop.'
                : 'روی «قدم بعدی» بزن تا حلقه حرکت کند.'
              : currentVal > 0
              ? isEn
                ? `${currentVal} is positive → added to total.`
                : `عدد ${currentVal} مثبت است → به total اضافه شد.`
              : isEn
              ? `${currentVal} is negative → skipped.`
              : `عدد ${currentVal} منفی است → رد شد.`}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setLoopStep(0)}
              aria-label={isEn ? 'Reset loop trace' : 'بازنشانی ردیاب حلقه'}
              className="p-1.5 rounded-[8px] bg-surface-container border border-outline text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={isFinished}
              onClick={() => setLoopStep((s) => Math.min(LOOP_NUMS.length, s + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] bg-primary text-on-primary text-[11px] font-semibold cursor-pointer disabled:opacity-40"
            >
              <Play className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>
                {isFinished ? (isEn ? 'Done' : 'تمام شد') : (isEn ? 'Next Step' : 'قدم بعدی')}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'strings') {
    const rawText = '  Code Vibe  ';
    let out = rawText;
    if (strTrim) out = out.trim();
    if (strLower) out = out.toLowerCase();
    if (strDash) out = out.replaceAll(' ', '-');

    const toggleLabel = (
      py: string,
      js: string,
      goLabel: string,
      rustLabel: string,
    ) => {
      if (language === 'python') return py;
      if (language === 'go') return goLabel;
      if (language === 'rust') return rustLabel;
      return js;
    };

    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <span className="font-body text-xs font-semibold text-on-surface">
          {isEn
            ? 'String Pipeline (toggle stages on/off):'
            : 'خط لوله پردازش رشته (مراحل را روشن و خاموش کن):'}
        </span>
        <div className="flex flex-wrap gap-2" dir="ltr">
          <button
            type="button"
            onClick={() => setStrTrim((v) => !v)}
            className={`px-2.5 py-1 rounded-[8px] border font-code text-xs cursor-pointer transition-colors ${
              strTrim
                ? 'bg-primary-container/35 border-primary text-primary'
                : 'bg-surface-container-low border-outline text-on-surface-variant'
            }`}
          >
            {toggleLabel('.strip()', '.trim()', 'strings.TrimSpace', '.trim()')}
          </button>
          <button
            type="button"
            onClick={() => setStrLower((v) => !v)}
            className={`px-2.5 py-1 rounded-[8px] border font-code text-xs cursor-pointer transition-colors ${
              strLower
                ? 'bg-secondary-container/35 border-secondary text-secondary'
                : 'bg-surface-container-low border-outline text-on-surface-variant'
            }`}
          >
            {toggleLabel('.lower()', '.toLowerCase()', 'strings.ToLower', '.to_lowercase()')}
          </button>
          <button
            type="button"
            onClick={() => setStrDash((v) => !v)}
            className={`px-2.5 py-1 rounded-[8px] border font-code text-xs cursor-pointer transition-colors ${
              strDash
                ? 'bg-tertiary-container/45 border-violet-neon text-violet-neon'
                : 'bg-surface-container-low border-outline text-on-surface-variant'
            }`}
          >
            {toggleLabel('.replace(" ", "-")', '.replaceAll(" ", "-")', 'ReplaceAll(..., "-")', '.replace(" ", "-")')}
          </button>
        </div>
        <div className="rounded-[10px] bg-surface-container-low border border-outline px-3 py-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-body text-on-surface-variant">
            {isEn ? 'Live output:' : 'خروجی زنده:'}
          </span>
          <code dir="ltr" className="font-code font-bold text-primary">
            {JSON.stringify(out)}
          </code>
        </div>
      </div>
    );
  }

  if (type === 'dict') {
    const dictEntries = [
      { key: '"coffee"', value: '5' },
      { key: '"latte"', value: '8' },
      { key: '"cake"', value: '3' },
      { key: '"matcha"', value: isEn ? 'missing (0)' : 'غایب (0)' },
    ];
    const activeEntry = dictEntries[dictKeyIdx] ?? dictEntries[0];
    const isMissing = dictKeyIdx === dictEntries.length - 1;
    const accessCode =
      language === 'python'
        ? `stock.get(${activeEntry.key}, 0)`
        : language === 'go'
        ? `val, ok := stock[${activeEntry.key}]`
        : language === 'rust'
        ? `stock.get(${activeEntry.key}).unwrap_or(0)`
        : `stock[${activeEntry.key}] ?? 0`;

    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <span className="font-body text-xs font-semibold text-on-surface">
          {isEn
            ? 'Fast Key Lookup in Dict / Object (click any key):'
            : 'جستجوی سریع با کلید در دیکشنری / آبجکت (روی کلید کلیک کن):'}
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" dir="ltr">
          {dictEntries.map((entry, idx) => (
            <button
              key={entry.key}
              type="button"
              onClick={() => setDictKeyIdx(idx)}
              className={`rounded-[10px] border p-2 flex flex-col items-center gap-0.5 cursor-pointer transition-all ${
                idx === dictKeyIdx
                  ? 'bg-tertiary-container/45 border-violet-neon text-on-surface'
                  : 'bg-surface-container-low border-outline text-on-surface-variant hover:border-outline-variant'
              }`}
            >
              <span className="font-code text-[11px] font-semibold">{entry.key}</span>
              <span className="font-code text-[10px] opacity-80">→ {entry.value}</span>
            </button>
          ))}
        </div>
        <div className="rounded-[10px] bg-surface-container-low border border-outline px-3 py-2 flex items-center justify-between text-xs gap-2">
          <code dir="ltr" className="font-code text-on-surface">
            {accessCode}
          </code>
          <span
            dir="ltr"
            className={`font-code font-bold ${isMissing ? 'text-secondary' : 'text-primary'}`}
          >
            → {isMissing ? (isEn ? '0 (safe default)' : '0 (پیش‌فرض امن)') : activeEntry.value}
          </span>
        </div>
      </div>
    );
  }

  if (type === 'sorting') {
    const displayed =
      sortOrder === 'raw'
        ? UNSORTED_SCORES
        : sortOrder === 'asc'
        ? [...UNSORTED_SCORES].sort((a, b) => a - b)
        : [...UNSORTED_SCORES].sort((a, b) => b - a);

    return (
      <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-xs font-semibold text-on-surface">
            {isEn ? 'Sorting Comparator:' : 'مقایسه‌گر مرتب‌سازی (Sorting):'}
          </span>
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'raw', label: isEn ? 'Original' : 'اصلی' },
                { id: 'asc', label: isEn ? 'Asc ↑' : 'صعودی ↑' },
                { id: 'desc', label: isEn ? 'Desc ↓' : 'نزولی ↓' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setSortOrder(btn.id)}
                className={`px-2.5 py-1 rounded-[8px] border text-[11px] font-body cursor-pointer transition-colors ${
                  sortOrder === btn.id
                    ? 'bg-primary-container/35 border-primary text-primary font-semibold'
                    : 'bg-surface-container-low border-outline text-on-surface-variant'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2" dir="ltr">
          {displayed.map((val, idx) => (
            <div
              key={`${sortOrder}-${idx}-${val}`}
              className={`rounded-[10px] border py-2 text-center font-code text-xs font-bold transition-all ${
                sortOrder === 'desc' && idx === 0
                  ? 'bg-primary-container/40 border-primary text-primary'
                  : 'bg-surface-container-low border-outline text-on-surface'
              }`}
            >
              {val}
            </div>
          ))}
        </div>
        <p className="font-body text-[11px] text-on-surface-variant">
          {sortOrder === 'raw'
            ? isEn
              ? 'Original array remains untouched (Immutability).'
              : 'آرایه اولیه تغییر نکرده است (Immutability).'
            : sortOrder === 'asc'
            ? isEn
              ? 'Ordered from smallest (45) to largest (92).'
              : 'از کوچک‌ترین (45) به بزرگ‌ترین (92) چیده شد.'
            : isEn
            ? 'Ordered from largest (92) to smallest (45) to surface top scores.'
            : 'از بزرگ‌ترین (92) به کوچک‌ترین (45) برای استخراج نفرات برتر.'}
        </p>
      </div>
    );
  }

  const FlowChevron = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div className="rounded-[16px] bg-surface border border-outline p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-body text-xs font-semibold text-on-surface">
          {isEn
            ? 'Function Machine: Input → Process → Output (return)'
            : 'دستگاه تابع: ورودی → پردازش → خروجی (return)'}
        </span>
        <div className="flex items-center gap-1.5" dir="ltr">
          {[2, 5, 10].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setFnInput(v)}
              className={`px-2 py-0.5 rounded-md border font-code text-xs cursor-pointer ${
                fnInput === v
                  ? 'bg-tertiary-container border-violet-neon text-on-tertiary-container'
                  : 'bg-surface-container-low border-outline text-on-surface-variant'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 items-center gap-2 text-center" dir="ltr">
        <div className="rounded-[12px] bg-secondary-container/25 border border-secondary/40 p-2 sm:p-2.5 min-w-0">
          <div className="font-body text-[10px] text-secondary mb-0.5">
            {isEn ? 'Input' : 'ورودی'}
          </div>
          <code className="font-code text-xs sm:text-sm font-bold text-on-surface">x = {fnInput}</code>
        </div>

        <div className="flex flex-col items-center justify-center gap-1 min-w-0">
          <div className="rounded-[12px] bg-tertiary-container/35 border border-violet-neon/45 px-2 py-2 w-full min-w-0">
            <div className="font-body text-[10px] text-violet-neon mb-0.5">
              {isEn ? 'Process' : 'پردازش'}
            </div>
            <code className="font-code text-xs font-bold text-on-surface">x * 2</code>
          </div>
        </div>

        <div className="rounded-[12px] bg-primary-container/30 border border-primary/45 p-2 sm:p-2.5 min-w-0">
          <div className="font-body text-[10px] text-primary mb-0.5">return</div>
          <code className="font-code text-xs sm:text-sm font-bold text-primary">{fnInput * 2}</code>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] font-body text-on-surface-variant">
        <FlowChevron className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
        <span>
          {isEn ? (
            <>
              Pass a different value and a fresh output is computed and{' '}
              <code dir="ltr" className="font-code text-primary">return</code>ed.
            </>
          ) : (
            <>
              هر بار مقدار دیگری داخل تابع بفرستی، خروجی تازه محاسبه و{' '}
              <code dir="ltr" className="font-code text-primary">return</code> می‌شود.
            </>
          )}
        </span>
        <ArrowLeft className="w-3 h-3 text-on-surface-variant hidden" aria-hidden="true" />
      </div>
    </div>
  );
}
