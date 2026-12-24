import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  Code2,
  Fuel,
  Gauge,
  Lock,
  Play,
  Repeat,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import {
  PLAYGROUND_LEVELS,
  PLAYGROUND_SECTORS,
  type BlockCommand,
  type PlaygroundBlock,
} from '../data/content';
import {
  PLAYGROUND_BLOCK_LABELS_EN,
  PLAYGROUND_LEVELS_EN,
  PLAYGROUND_SECTORS_EN,
} from '../data/playgroundLevelsEn';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import { computePlaygroundStars } from '../utils/gamification';
import {
  getFirstPlayablePlaygroundIndex,
  isPlaygroundLevelUnlocked,
  isPlaygroundSectorUnlocked,
} from '../utils/progression';

interface PlaygroundZoneProps {
  completedIds: string[];
  starsMap: Record<string, number>;
  onCompleteLevel: (id: string, xp: number, stars: 1 | 2 | 3) => void;
  onCrash?: () => void;
  onBack: () => void;
}

const MAX_QUEUE_BLOCKS = 20;
const MAX_REPEAT = 7;

type SpeedOption = 'slow' | 'normal' | 'fast';
const SPEED_DELAY_MS: Record<SpeedOption, number> = {
  slow: 360,
  normal: 220,
  fast: 110,
};

const CMD_META: Record<
  BlockCommand,
  { label: string; pyCall: string; jsCall: string; Icon: typeof ArrowRight; badgeClass: string; repeatable: boolean }
> = {
  RIGHT: {
    label: 'راست',
    pyCall: 'robot.move_right()',
    jsCall: 'robot.moveRight();',
    Icon: ArrowRight,
    badgeClass: 'text-secondary',
    repeatable: true,
  },
  LEFT: {
    label: 'چپ',
    pyCall: 'robot.move_left()',
    jsCall: 'robot.moveLeft();',
    Icon: ArrowLeft,
    badgeClass: 'text-secondary',
    repeatable: true,
  },
  UP: {
    label: 'بالا',
    pyCall: 'robot.move_up()',
    jsCall: 'robot.moveUp();',
    Icon: ArrowUp,
    badgeClass: 'text-primary',
    repeatable: true,
  },
  DOWN: {
    label: 'پایین',
    pyCall: 'robot.move_down()',
    jsCall: 'robot.moveDown();',
    Icon: ArrowDown,
    badgeClass: 'text-primary',
    repeatable: true,
  },
  COLLECT: {
    label: 'برداشت سوخت',
    pyCall: 'robot.collect_fuel()',
    jsCall: 'robot.collectFuel();',
    Icon: Fuel,
    badgeClass: 'text-violet-neon',
    repeatable: false,
  },
  IF_FUEL_COLLECT: {
    label: 'اگر سوخت بود بردار',
    pyCall: 'if here.has_fuel(): robot.collect_fuel()',
    jsCall: 'if (here.hasFuel()) robot.collectFuel();',
    Icon: Sparkles,
    badgeClass: 'text-violet-neon',
    repeatable: false,
  },
  STEP_IF_CLEAR: {
    label: 'اگر جلو باز بود راست',
    pyCall: 'if front_is_clear(): robot.move_right()',
    jsCall: 'if (frontIsClear()) robot.moveRight();',
    Icon: ShieldCheck,
    badgeClass: 'text-primary',
    repeatable: true,
  },
};

function coordKey(c: [number, number]): string {
  return `${c[0]},${c[1]}`;
}

function StarRow({ count, size = 'sm', locale = 'fa' }: { count: number; size?: 'xs' | 'sm'; locale?: 'fa' | 'en' }) {
  const cls = size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5';
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={locale === 'en' ? `${count} out of 3 stars` : `${count} از ۳ ستاره`}
    >
      {[1, 2, 3].map((n) => (
        <Star
          key={n}
          className={`${cls} ${
            n <= count ? 'text-secondary fill-secondary' : 'text-outline-variant/60'
          }`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function PlaygroundZone({
  completedIds,
  starsMap,
  onCompleteLevel,
  onCrash,
  onBack,
}: PlaygroundZoneProps) {
  const { locale, isRtl } = useLocale();
  const t = TRANSLATIONS[locale].playground;
  const tc = TRANSLATIONS[locale].common;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const FwdArrow = isRtl ? ArrowLeft : ArrowRight;
  const getCmdLabel = (cmd: BlockCommand): string =>
    locale === 'en' ? PLAYGROUND_BLOCK_LABELS_EN[cmd] : CMD_META[cmd].label;
  const getSectorText = (sec: (typeof PLAYGROUND_SECTORS)[number]) =>
    locale === 'en' ? PLAYGROUND_SECTORS_EN[sec.id] : { title: sec.title, subtitle: sec.subtitle };
  const getLevelText = (lv: (typeof PLAYGROUND_LEVELS)[number]) =>
    locale === 'en' && PLAYGROUND_LEVELS_EN[lv.id]
      ? PLAYGROUND_LEVELS_EN[lv.id]
      : { title: lv.title, subtitle: lv.subtitle, hint: lv.hint };
  const [levelIdx, setLevelIdx] = useState(() =>
    getFirstPlayablePlaygroundIndex(PLAYGROUND_LEVELS, completedIds),
  );
  const [activeSector, setActiveSector] = useState<1 | 2 | 3 | 4>(() => {
    const startIdx = getFirstPlayablePlaygroundIndex(PLAYGROUND_LEVELS, completedIds);
    return PLAYGROUND_LEVELS[startIdx]?.sector ?? 1;
  });
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [speed, setSpeed] = useState<SpeedOption>('normal');
  const level = PLAYGROUND_LEVELS[levelIdx] ?? PLAYGROUND_LEVELS[0];
  const frontierIdx = useMemo(
    () => getFirstPlayablePlaygroundIndex(PLAYGROUND_LEVELS, completedIds),
    [completedIds],
  );
  const optimalBlocks = level.suggestedBlocks.length;
  const totalEarnedStars = useMemo(
    () => PLAYGROUND_LEVELS.reduce((sum, lv) => sum + (starsMap[lv.id] ?? 0), 0),
    [starsMap],
  );
  const maxTotalStars = PLAYGROUND_LEVELS.length * 3;

  const sectorLevels = useMemo(
    () =>
      PLAYGROUND_LEVELS.map((lv, idx) => ({ lv, idx })).filter(
        ({ lv }) => lv.sector === activeSector,
      ),
    [activeSector],
  );

  const [queue, setQueue] = useState<PlaygroundBlock[]>(level.suggestedBlocks.slice(0, 2));
  const [robotPos, setRobotPos] = useState<[number, number]>(level.start);
  const [trail, setTrail] = useState<string[]>([coordKey(level.start)]);
  const [collected, setCollected] = useState<string[]>([]);
  const [stepsExecuted, setStepsExecuted] = useState(0);
  const [activeBlockIdx, setActiveBlockIdx] = useState<number | null>(null);
  const [codeLang, setCodeLang] = useState<'py' | 'js'>('py');
  const [isRunning, setIsRunning] = useState(false);
  type PlaygroundStatusState =
    | { kind: 'initial' | 'ready' | 'hint' | 'running' | 'needOneBlock' | 'crash' | 'oob' | 'unfinished'; tone: 'idle' | 'success' | 'error' }
    | { kind: 'win'; stars: 1 | 2 | 3; xp: number; tone: 'success' }
    | { kind: 'missingFuel'; count: number; tone: 'error' };

  const [statusState, setStatusState] = useState<PlaygroundStatusState>({
    kind: 'initial',
    tone: 'idle',
  });

  const statusMessage = useMemo(() => {
    let text = t.initialTip;
    switch (statusState.kind) {
      case 'ready':
        text = t.readyMsg;
        break;
      case 'hint':
        text = t.hintLoaded;
        break;
      case 'running':
        text = t.runningMsg;
        break;
      case 'needOneBlock':
        text = t.needOneBlock;
        break;
      case 'crash':
        text = t.crashMsg;
        break;
      case 'oob':
        text = locale === 'en' ? 'Out of bounds! Adjust your path.' : 'خارج از محدوده فضا شدی! مسیر را اصلاح کن.';
        break;
      case 'unfinished':
        text = locale === 'en' ? 'Program finished before reaching the launch pad.' : 'برنامه تمام شد اما موشک به سکوی پرتاب نرسید.';
        break;
      case 'win':
        text = t.winMsg(statusState.stars, statusState.xp);
        break;
      case 'missingFuel':
        text = t.missingFuel(statusState.count);
        break;
      default:
        text = t.initialTip;
    }
    return { text, tone: statusState.tone };
  }, [statusState, locale, t]);

  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => stopTimer(), []);

  const resetSimulation = (keepQueue = true, targetLevel = level) => {
    stopTimer();
    setIsRunning(false);
    setActiveBlockIdx(null);
    setRobotPos(targetLevel.start);
    setTrail([coordKey(targetLevel.start)]);
    setCollected([]);
    setStepsExecuted(0);
    if (!keepQueue) {
      setQueue([]);
    }
    setStatusState({
      kind: 'ready',
      tone: 'idle',
    });
  };

  const handleSelectSector = (sectorId: 1 | 2 | 3 | 4) => {
    if (isRunning) return;
    if (!isPlaygroundSectorUnlocked(sectorId, PLAYGROUND_LEVELS, completedIds)) {
      const firstInSector = PLAYGROUND_LEVELS.findIndex((lv) => lv.sector === sectorId);
      const prevLevel = firstInSector > 0 ? PLAYGROUND_LEVELS[firstInSector - 1] : null;
      const sectorObj = PLAYGROUND_SECTORS.find((s) => s.id === sectorId);
      const sectorTitle = sectorObj
        ? getSectorText(sectorObj).title
        : locale === 'en'
        ? `Sector ${sectorId}`
        : `فصل ${sectorId}`;
      setLockedNotice(
        prevLevel
          ? t.lockedSector(sectorTitle, getLevelText(prevLevel).title)
          : t.lockedLevel(sectorTitle),
      );
      return;
    }
    setLockedNotice(null);
    setActiveSector(sectorId);
    const sectorLevelsList = PLAYGROUND_LEVELS.map((lv, idx) => ({ lv, idx })).filter(
      ({ lv }) => lv.sector === sectorId,
    );
    const preferred =
      sectorLevelsList.find(
        ({ lv, idx }) =>
          isPlaygroundLevelUnlocked(idx, PLAYGROUND_LEVELS, completedIds) &&
          !completedIds.includes(lv.id),
      ) ?? sectorLevelsList[0];
    if (preferred) {
      setLevelIdx(preferred.idx);
      setQueue([]);
      resetSimulation(true, preferred.lv);
    }
  };

  const handleSelectLevel = (idx: number, bypassLock = false) => {
    if (isRunning) return;
    const nextLevel = PLAYGROUND_LEVELS[idx];
    if (!nextLevel) return;
    if (!bypassLock && !isPlaygroundLevelUnlocked(idx, PLAYGROUND_LEVELS, completedIds)) {
      const prevLevel = idx > 0 ? PLAYGROUND_LEVELS[idx - 1] : null;
      setLockedNotice(
        t.lockedLevel(getLevelText(nextLevel).title, prevLevel ? getLevelText(prevLevel).title : undefined),
      );
      return;
    }
    setLockedNotice(null);
    setLevelIdx(idx);
    setActiveSector(nextLevel.sector);
    setQueue([]);
    resetSimulation(true, nextLevel);
  };

  const addBlock = (cmd: BlockCommand) => {
    if (isRunning || queue.length >= MAX_QUEUE_BLOCKS) return;
    setQueue((prev) => [...prev, { cmd, repeat: 1 }]);
  };

  const cycleRepeat = (idx: number) => {
    if (isRunning) return;
    setQueue((prev) =>
      prev.map((item, i) => {
        if (i !== idx || !CMD_META[item.cmd].repeatable) return item;
        const cur = item.repeat ?? 1;
        return { ...item, repeat: cur >= MAX_REPEAT ? 1 : cur + 1 };
      }),
    );
  };

  const removeBlock = (idx: number) => {
    if (isRunning) return;
    setQueue((prev) => prev.filter((_, i) => i !== idx));
  };

  const applyHint = () => {
    if (isRunning) return;
    resetSimulation(true);
    setQueue(level.suggestedBlocks.map((b) => ({ ...b })));
    setStatusState({
      kind: 'hint',
      tone: 'idle',
    });
  };

  const generatedCodeLines = useMemo(() => {
    return queue.map((block, idx) => {
      const meta = CMD_META[block.cmd];
      const count = block.repeat ?? 1;
      if (codeLang === 'py') {
        if (count > 1) {
          return {
            idx,
            text: `for _ in range(${count}):\n    ${meta.pyCall}`,
          };
        }
        return { idx, text: meta.pyCall };
      }
      if (count > 1) {
        return {
          idx,
          text: `for (let i = 0; i < ${count}; i++) {\n  ${meta.jsCall}\n}`,
        };
      }
      return { idx, text: meta.jsCall };
    });
  }, [queue, codeLang]);

  const runQueue = () => {
    if (isRunning) return;
    if (queue.length === 0) {
      setStatusState({ kind: 'needOneBlock', tone: 'error' });
      onCrash?.();
      return;
    }

    stopTimer();
    setIsRunning(true);
    setRobotPos(level.start);
    setTrail([coordKey(level.start)]);
    setCollected([]);
    setStepsExecuted(0);
    setActiveBlockIdx(null);
    setStatusState({ kind: 'running', tone: 'idle' });

    const obstaclesSet = new Set(level.obstacles.map(coordKey));
    const fuelsSet = new Set(level.fuels.map(coordKey));
    const usedBlockCount = queue.length;
    const stepDelay = SPEED_DELAY_MS[speed];

    const expanded: Array<{ blockIdx: number; cmd: BlockCommand }> = [];
    queue.forEach((item, blockIdx) => {
      const count = Math.max(1, Math.min(MAX_REPEAT, item.repeat ?? 1));
      for (let r = 0; r < count; r += 1) {
        expanded.push({ blockIdx, cmd: item.cmd });
      }
    });

    let cur: [number, number] = [...level.start];
    const grabbed = new Set<string>();
    const visited = new Set<string>([coordKey(level.start)]);

    const step = (i: number) => {
      if (i >= expanded.length) {
        setActiveBlockIdx(null);
        setIsRunning(false);
        const reachedGoal = cur[0] === level.goal[0] && cur[1] === level.goal[1];
        const allFuel = grabbed.size === level.fuels.length;

        if (reachedGoal && allFuel) {
          const stars = computePlaygroundStars(usedBlockCount, optimalBlocks);
          onCompleteLevel(level.id, level.xp, stars);
          setStatusState({
            kind: 'win',
            stars,
            xp: level.xp,
            tone: 'success',
          });
        } else if (reachedGoal && !allFuel) {
          onCrash?.();
          setStatusState({
            kind: 'missingFuel',
            count: level.fuels.length - grabbed.size,
            tone: 'error',
          });
        } else {
          onCrash?.();
          setStatusState({
            kind: 'unfinished',
            tone: 'error',
          });
        }
        return;
      }

      const { blockIdx, cmd } = expanded[i];
      setActiveBlockIdx(blockIdx);
      setStepsExecuted(i + 1);

      if (cmd === 'COLLECT' || cmd === 'IF_FUEL_COLLECT') {
        const key = coordKey(cur);
        if (fuelsSet.has(key) && !grabbed.has(key)) {
          grabbed.add(key);
          setCollected(Array.from(grabbed));
        }
      } else if (cmd === 'STEP_IF_CLEAR') {
        const next: [number, number] = [cur[0] + 1, cur[1]];
        const inBounds =
          next[0] >= 0 && next[1] >= 0 && next[0] < level.gridSize && next[1] < level.gridSize;
        if (inBounds && !obstaclesSet.has(coordKey(next))) {
          cur = next;
          visited.add(coordKey(cur));
          setTrail(Array.from(visited));
          setRobotPos(cur);
        }
      } else {
        let next: [number, number] = [...cur];
        if (cmd === 'RIGHT') next = [cur[0] + 1, cur[1]];
        if (cmd === 'LEFT') next = [cur[0] - 1, cur[1]];
        if (cmd === 'UP') next = [cur[0], cur[1] - 1];
        if (cmd === 'DOWN') next = [cur[0], cur[1] + 1];

        if (
          next[0] < 0 ||
          next[1] < 0 ||
          next[0] >= level.gridSize ||
          next[1] >= level.gridSize
        ) {
          setIsRunning(false);
          onCrash?.();
          setStatusState({
            kind: 'oob',
            tone: 'error',
          });
          return;
        }
        if (obstaclesSet.has(coordKey(next))) {
          setIsRunning(false);
          onCrash?.();
          setStatusState({ kind: 'crash', tone: 'error' });
          return;
        }
        cur = next;
        visited.add(coordKey(cur));
        setTrail(Array.from(visited));
        setRobotPos(cur);
      }

      timerRef.current = window.setTimeout(() => step(i + 1), stepDelay);
    };

    timerRef.current = window.setTimeout(() => step(0), Math.min(140, stepDelay));
  };

  const gridColsClass =
    level.gridSize === 8
      ? 'grid-cols-8'
      : level.gridSize === 7
      ? 'grid-cols-7'
      : level.gridSize === 6
      ? 'grid-cols-6'
      : 'grid-cols-5';

  const hasNextLevel = levelIdx < PLAYGROUND_LEVELS.length - 1;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-page-margin py-4 sm:py-8 lg:py-10 flex flex-col gap-4 sm:gap-6">
      {/* Header Strip */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4 border-b border-outline pb-4 sm:pb-6">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-secondary font-body text-sm font-semibold transition-colors duration-150 cursor-pointer"
            >
              <BackArrow className="w-4 h-4" aria-hidden="true" />
              <span>{tc.backToHome}</span>
            </button>
            <span className="text-outline-variant" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/80 border border-secondary/40 text-on-secondary-container font-label text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
              <span>{t.badge(PLAYGROUND_LEVELS.length)}</span>
            </span>
          </div>

          <h1 className="font-display text-[20px] leading-[29px] sm:text-[26px] md:text-[36px] md:leading-[48px] font-bold text-on-surface text-balance">
            {locale === 'en' ? 'Playground — Visual Rocket Logic Lab' : 'زمین بازی — مسیر موشک و کدنویسی بصری'}
          </h1>
          <p className="font-body text-[13.5px] sm:text-[15px] leading-[22px] sm:leading-[25px] text-on-surface-variant">
            {t.subtitle(MAX_REPEAT)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
          <div className="px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-[14px] sm:rounded-[16px] bg-surface-container-low/90 border border-outline flex items-center gap-2">
            <Star className="w-4 h-4 text-secondary fill-secondary shrink-0" aria-hidden="true" />
            <span className="font-body text-xs text-on-surface-variant">{t.starsLabel}</span>
            <span className="font-code text-xs font-medium text-on-surface tabular-nums inline-block" dir="ltr">
              {`${totalEarnedStars}/${maxTotalStars}`}
            </span>
          </div>
          <div className="px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-[14px] sm:rounded-[16px] bg-surface-container-low/90 border border-outline flex items-center gap-2">
            <Award className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span className="font-body text-xs text-on-surface-variant">{locale === 'en' ? 'Completed:' : 'مراحل تکمیل‌شده:'}</span>
            <span className="font-code text-xs font-medium text-on-surface tabular-nums inline-block" dir="ltr">
              {`${completedIds.length}/${PLAYGROUND_LEVELS.length}`}
            </span>
          </div>
        </div>
      </section>

      {/* 4-Sector Chapter Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5" role="group" aria-label={t.chaptersAria}>
        {PLAYGROUND_SECTORS.map((sec) => {
          const items = PLAYGROUND_LEVELS.filter((lv) => lv.sector === sec.id);
          const doneCount = items.filter((lv) => completedIds.includes(lv.id)).length;
          const isSelected = activeSector === sec.id;
          const sectorUnlocked = isPlaygroundSectorUnlocked(sec.id, PLAYGROUND_LEVELS, completedIds);
          const secText = getSectorText(sec);
          return (
            <button
              key={sec.id}
              type="button"
              disabled={isRunning}
              onClick={() => handleSelectSector(sec.id)}
              className={`rounded-[14px] sm:rounded-[16px] border px-2.5 py-2 sm:px-3.5 sm:py-3 text-start transition-all cursor-pointer flex items-center justify-between gap-1.5 sm:gap-2 disabled:opacity-60 min-w-0 ${
                isSelected
                  ? 'bg-secondary-container/65 border-secondary text-on-surface shadow-sm'
                  : sectorUnlocked
                  ? 'bg-surface-container-low/85 border-outline text-on-surface-variant hover:border-secondary/45 hover:text-on-surface'
                  : 'bg-surface-container-low/45 border-outline/70 text-on-surface-variant/65 hover:border-secondary/35'
              }`}
            >
              <div className="flex flex-col min-w-0">
                <span className="font-display text-[11.5px] sm:text-xs font-bold truncate flex items-center gap-1.5">
                  {!sectorUnlocked && <Lock className="w-3 h-3 text-secondary shrink-0" aria-hidden="true" />}
                  <span className="truncate">{secText.title}</span>
                </span>
                <span className="hidden sm:block font-body text-[11px] opacity-80 truncate">{secText.subtitle}</span>
              </div>
              <span
                dir="ltr"
                className={`font-code text-[11px] sm:text-xs font-semibold tabular-nums shrink-0 ${
                  doneCount === items.length
                    ? 'text-primary'
                    : sectorUnlocked
                    ? 'text-secondary'
                    : 'text-on-surface-variant/60'
                }`}
              >
                {sectorUnlocked ? `${doneCount}/${items.length}` : tc.locked}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sector Level Selector Tabs (6 levels per chapter — horizontal swipe strip on mobile) */}
      <div
        className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 no-scrollbar sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:overflow-visible sm:pb-0"
        role="tablist"
        aria-label={t.levelsAria}
      >
        {sectorLevels.map(({ lv, idx }) => {
          const active = idx === levelIdx;
          const done = completedIds.includes(lv.id);
          const unlocked = isPlaygroundLevelUnlocked(idx, PLAYGROUND_LEVELS, completedIds);
          const stars = starsMap[lv.id] ?? 0;
          return (
            <button
              key={lv.id}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={isRunning}
              onClick={() => handleSelectLevel(idx)}
              className={`w-[42vw] min-w-[138px] max-w-[168px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none px-3 py-2 rounded-[12px] border text-xs font-medium flex flex-col items-start gap-1 transition-colors cursor-pointer disabled:opacity-60 ${
                active
                  ? 'bg-secondary-container/60 border-secondary/50 text-on-surface'
                  : unlocked
                  ? 'bg-surface-container-low border-outline text-on-surface-variant hover:text-on-surface'
                  : 'bg-surface-container-low/45 border-outline/60 text-on-surface-variant/60 hover:border-secondary/35'
              }`}
            >
              <div className="w-full flex items-center justify-between gap-1">
                <span className="font-code text-[10px] text-secondary tabular-nums" dir="ltr">
                  +{lv.xp} XP
                </span>
                {done ? (
                  <StarRow count={stars} size="xs" locale={locale} />
                ) : !unlocked ? (
                  <Lock className="w-3 h-3 text-on-surface-variant/75" aria-label={tc.locked} />
                ) : (
                  <span className="font-code text-[10px] opacity-60 tabular-nums" dir="ltr">
                    {lv.gridSize}×{lv.gridSize}
                  </span>
                )}
              </div>
              <span className="truncate w-full text-start flex items-center gap-1">
                {done && <CheckCircle2 className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />}
                {!done && !unlocked && <Lock className="w-3 h-3 text-on-surface-variant/70 shrink-0" aria-hidden="true" />}
                <span className="truncate">{getLevelText(lv).title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Inline Lock Notice Banner */}
      {lockedNotice && (
        <div
          role="status"
          className="rounded-[14px] bg-secondary-container/20 border border-secondary/45 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-xs leading-relaxed text-on-surface">{lockedNotice}</p>
          </div>
          <button
            type="button"
            onClick={() => handleSelectLevel(frontierIdx, true)}
            className="px-3.5 py-1.5 rounded-[10px] bg-secondary text-on-secondary font-label text-xs font-semibold hover:brightness-110 shrink-0 cursor-pointer"
          >
            {t.goToCurrent}
          </button>
        </div>
      )}

      {/* Main Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Visual Grid Stage (6 cols) */}
        <section className="lg:col-span-6 min-w-0 rounded-[20px] sm:rounded-[24px] bg-surface-container-low/90 border border-outline p-3 sm:p-6 card-glow-amber flex flex-col gap-3 sm:gap-5">
          <div className="flex items-center justify-between gap-2 sm:gap-3 flex-wrap">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-title text-base sm:text-lg font-bold text-on-surface">{getLevelText(level).title}</h2>
                <span
                  dir="ltr"
                  className="px-2 py-0.5 rounded-full bg-secondary-container/60 border border-secondary/35 font-code text-[10.5px] sm:text-[11px] text-secondary"
                >
                  {level.conceptBadge}
                </span>
              </div>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-0.5 sm:mt-1">{getLevelText(level).subtitle}</p>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1">
              <span className="font-code text-xs text-secondary tabular-nums inline-block" dir="ltr">
                {`${locale === 'en' ? 'Fuel' : 'سوخت'}: ${collected.length} / ${level.fuels.length}`}
              </span>
              <span className="font-body text-[11px] text-on-surface-variant">
                {t.targetOptimal(optimalBlocks, stepsExecuted)}
              </span>
            </div>
          </div>

          {/* 5x5, 6x6, 7x7 or 8x8 Space Grid */}
          <div
            className={`w-full max-w-[248px] sm:max-w-md mx-auto grid ${gridColsClass} gap-1 sm:gap-1.5 p-1.5 sm:p-3 rounded-[14px] sm:rounded-[16px] bg-surface border border-outline`}
            dir="ltr"
          >
            {Array.from({ length: level.gridSize * level.gridSize }).map((_, idx) => {
              const x = idx % level.gridSize;
              const y = Math.floor(idx / level.gridSize);
              const key = `${x},${y}`;
              const isRobot = robotPos[0] === x && robotPos[1] === y;
              const isGoal = level.goal[0] === x && level.goal[1] === y;
              const isObstacle = level.obstacles.some((o) => coordKey(o) === key);
              const hasFuel =
                level.fuels.some((f) => coordKey(f) === key) && !collected.includes(key);
              const isTrail = !isRobot && !isObstacle && trail.includes(key);

              return (
                <div
                  key={key}
                  className={`aspect-square rounded-[7px] sm:rounded-[10px] border flex items-center justify-center relative transition-colors duration-200 ${
                    isObstacle
                      ? 'bg-error/15 border-error/40'
                      : isGoal
                      ? 'bg-primary-container/50 border-primary/50'
                      : isRobot
                      ? 'bg-secondary-container/70 border-secondary'
                      : isTrail
                      ? 'bg-secondary/10 border-secondary/30'
                      : 'bg-surface-container-low/70 border-outline'
                  }`}
                >
                  {isObstacle && (
                    <span
                      className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-error/60 border border-error"
                      title={locale === 'en' ? 'Asteroid' : 'شهاب‌سنگ'}
                    />
                  )}
                  {isGoal && !isRobot && (
                    <span className="font-code text-[8px] sm:text-[10px] font-semibold text-primary">PAD</span>
                  )}
                  {hasFuel && !isRobot && (
                    <Fuel className="w-3 h-3 sm:w-4 sm:h-4 text-violet-neon" aria-label={t.fuelAria} />
                  )}
                  {isTrail && !isGoal && !hasFuel && (
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/55" aria-hidden="true" />
                  )}
                  {isRobot && (
                    <Rocket
                      className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-secondary transition-transform duration-200"
                      aria-label={t.rocketAria}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div
            className={`rounded-[12px] border px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm font-body flex flex-wrap items-center justify-between gap-2.5 ${
              statusMessage.tone === 'success'
                ? 'bg-primary-container/40 border-primary/40 text-on-primary-container'
                : statusMessage.tone === 'error'
                ? 'bg-error/10 border-error/40 text-error'
                : 'bg-surface border-outline text-on-surface-variant'
            }`}
          >
            <span>{statusMessage.text}</span>
            {statusMessage.tone === 'success' && hasNextLevel && (
              <button
                type="button"
                onClick={() => handleSelectLevel(levelIdx + 1, true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-[10px] bg-primary text-on-primary text-xs font-semibold hover:brightness-110 cursor-pointer shrink-0"
              >
                <span>{t.nextLevel}</span>
                <FwdArrow className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        {/* Block Builder + Live Equivalent Code Deck (6 cols) */}
        <section className="lg:col-span-6 min-w-0 rounded-[20px] sm:rounded-[24px] bg-surface-container-low/90 border border-outline p-3.5 sm:p-5 flex flex-col gap-3.5 sm:gap-5">
          {/* Palette (1) */}
          <div className="order-1 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-title text-sm sm:text-base font-bold text-on-surface">{t.paletteTitle}</h3>
              <button
                type="button"
                onClick={applyHint}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-[8px] text-xs font-medium text-secondary hover:underline cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.loadHint}</span>
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
              {(['RIGHT', 'LEFT', 'UP', 'DOWN', 'COLLECT', 'IF_FUEL_COLLECT', 'STEP_IF_CLEAR'] as BlockCommand[]).map((cmd) => {
                const { Icon, badgeClass } = CMD_META[cmd];
                const colSpanClass =
                  cmd === 'COLLECT' || cmd === 'IF_FUEL_COLLECT'
                    ? 'col-span-2'
                    : cmd === 'STEP_IF_CLEAR'
                    ? 'col-span-4 sm:col-span-4'
                    : 'col-span-1';
                return (
                  <button
                    key={cmd}
                    type="button"
                    disabled={isRunning}
                    onClick={() => addBlock(cmd)}
                    className={`px-1.5 sm:px-2.5 py-2 sm:py-2 min-h-[44px] sm:min-h-[40px] rounded-[12px] bg-surface border border-outline hover:border-secondary/50 active:scale-95 text-on-surface text-[11px] sm:text-xs font-medium inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer disabled:opacity-50 ${colSpanClass}`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${badgeClass} shrink-0`} aria-hidden="true" />
                    <span className="truncate max-w-full">{getCmdLabel(cmd)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Program Queue with Loop Multipliers (2) */}
          <div className="order-2 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-body text-xs sm:text-sm font-semibold text-on-surface">
                {locale === 'en' ? 'Program Queue (click ×1 to repeat)' : 'صف دستورات (روی ×1 کلیک کن تا تکرار شود)'}
              </span>
              <span className="font-code text-xs text-on-surface-variant tabular-nums" dir="ltr">
                {queue.length} / {MAX_QUEUE_BLOCKS}
              </span>
            </div>

            <div className="min-h-24 sm:min-h-28 max-h-44 sm:max-h-48 overflow-y-auto rounded-[16px] bg-surface border border-outline p-2.5 sm:p-3 flex flex-wrap gap-2 content-start">
              {queue.length === 0 ? (
                <p className="text-xs text-on-surface-variant w-full text-center py-5 sm:py-6">
                  {t.emptyBlocks}
                </p>
              ) : (
                queue.map((block, idx) => {
                  const meta = CMD_META[block.cmd];
                  const Icon = meta.Icon;
                  const repeat = block.repeat ?? 1;
                  const isCurrent = activeBlockIdx === idx;
                  return (
                    <div
                      key={`${block.cmd}-${idx}`}
                      className={`inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-1.5 min-h-[36px] text-xs font-medium transition-colors ${
                        isCurrent
                          ? 'bg-secondary text-on-secondary border-secondary'
                          : 'bg-surface-container-low border-outline text-on-surface'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isRunning}
                        onClick={() => removeBlock(idx)}
                        title={locale === 'en' ? 'Click to remove' : 'برای حذف کلیک کن'}
                        className="inline-flex items-center gap-1.5 cursor-pointer hover:text-error min-h-[24px]"
                      >
                        <span className="font-code text-[10px] opacity-70 tabular-nums">{idx + 1}</span>
                        <Icon
                          className={`w-3.5 h-3.5 ${isCurrent ? 'text-on-secondary' : meta.badgeClass}`}
                          aria-hidden="true"
                        />
                        <span>{getCmdLabel(block.cmd)}</span>
                      </button>

                      {meta.repeatable && (
                        <button
                          type="button"
                          disabled={isRunning}
                          onClick={() => cycleRepeat(idx)}
                          title={locale === 'en' ? `Repeat up to ×${MAX_REPEAT}` : `تنظیم تعداد تکرار تا ×${MAX_REPEAT}`}
                          dir="ltr"
                          className={`ms-1 inline-flex items-center gap-0.5 px-2 py-1 min-h-[28px] rounded-[7px] font-code text-[11px] font-bold cursor-pointer ${
                            repeat > 1
                              ? 'bg-violet-neon/25 text-violet-neon border border-violet-neon/40'
                              : 'bg-surface border border-outline text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <Repeat className="w-2.5 h-2.5" aria-hidden="true" />
                          <span>×{repeat}</span>
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Live Equivalent Code Bridge (order-4 on mobile so Controls sit directly under Queue; order-3 on desktop) */}
          <div className="order-4 lg:order-3 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface">
                <Code2 className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>{locale === 'en' ? 'Live Equivalent Code' : 'کد معادل زنده'}</span>
              </div>
              <div className="inline-flex rounded-[8px] bg-surface border border-outline p-0.5" dir="ltr">
                <button
                  type="button"
                  onClick={() => setCodeLang('py')}
                  className={`px-2 py-0.5 rounded-[6px] font-code text-[11px] cursor-pointer ${
                    codeLang === 'py' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant'
                  }`}
                >
                  Python
                </button>
                <button
                  type="button"
                  onClick={() => setCodeLang('js')}
                  className={`px-2 py-0.5 rounded-[6px] font-code text-[11px] cursor-pointer ${
                    codeLang === 'js' ? 'bg-secondary-container text-on-secondary-container' : 'text-on-surface-variant'
                  }`}
                >
                  JS
                </button>
              </div>
            </div>

            <div
              dir="ltr"
              className="rounded-[14px] bg-surface border border-outline p-3 font-code text-xs leading-relaxed max-h-36 sm:max-h-40 overflow-y-auto flex flex-col gap-1"
            >
              {generatedCodeLines.length === 0 ? (
                <span className="text-on-surface-variant/70">{t.liveCodePlaceholder}</span>
              ) : (
                generatedCodeLines.map((line) => (
                  <pre
                    key={line.idx}
                    className={`m-0 px-2 py-0.5 rounded whitespace-pre-wrap transition-colors ${
                      activeBlockIdx === line.idx
                        ? 'bg-secondary/20 text-secondary border-l-2 border-secondary'
                        : 'text-on-surface'
                    }`}
                  >
                    {line.text}
                  </pre>
                ))
              )}
            </div>
          </div>

          {/* Controls + Speed Toggle (order-3 on mobile right below Queue; order-4 on desktop) */}
          <div className="order-3 lg:order-4 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => resetSimulation(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-[12px] bg-surface-container border border-outline hover:border-outline-variant text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resetBtn}</span>
              </button>
              <button
                type="button"
                disabled={isRunning || queue.length === 0}
                onClick={() => resetSimulation(false)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-[12px] bg-surface-container border border-outline hover:border-error/50 text-xs font-medium text-on-surface-variant hover:text-error cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.clearBtn}</span>
              </button>

              <div className="inline-flex flex-wrap items-center gap-1 rounded-[10px] bg-surface border border-outline p-1" role="group" aria-label={t.speedAria}>
                <Gauge className="w-3.5 h-3.5 text-on-surface-variant mx-1" aria-hidden="true" />
                {([
                  { id: 'slow', label: locale === 'en' ? 'Slow' : 'آرام' },
                  { id: 'normal', label: locale === 'en' ? 'Normal' : 'عادی' },
                  { id: 'fast', label: locale === 'en' ? 'Fast' : 'سریع' },
                ] as const).map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    disabled={isRunning}
                    onClick={() => setSpeed(sp.id)}
                    className={`px-2 py-1 rounded-[7px] text-[11px] font-medium cursor-pointer ${
                      speed === sp.id
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={isRunning}
              onClick={runQueue}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-[12px] bg-secondary text-on-secondary font-label text-sm font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer disabled:opacity-60"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{t.runBtn}</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
