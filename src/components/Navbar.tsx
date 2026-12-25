import { useEffect, useRef, useState } from 'react';
import {
  Award,
  CloudRain,
  Flame,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Search,
  Terminal,
  Timer,
  Volume2,
  Zap,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import { lofiAudio } from '../utils/lofiAudio';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  xp: number;
  streakDays: number;
  rankTitle: string;
  unlockedBadgesCount: number;
  isLofiPlaying: boolean;
  onToggleLofi: () => void;
  onCompletePomodoro: () => void;
  onOpenProfile: () => void;
  onOpenSandbox: () => void;
  onOpenCommandPalette?: () => void;
  onGoHome: () => void;
}

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function Navbar({
  xp,
  streakDays,
  rankTitle,
  unlockedBadgesCount,
  isLofiPlaying,
  onToggleLofi,
  onCompletePomodoro,
  onOpenProfile,
  onOpenSandbox,
  onOpenCommandPalette,
  onGoHome,
}: NavbarProps) {
  const { locale, setLocale } = useLocale();
  const t = TRANSLATIONS[locale];
  const [studioOpen, setStudioOpen] = useState(false);
  const studioRef = useRef<HTMLDivElement | null>(null);
  const baseTitleRef = useRef('GODWAP — The Power of Independent Creation');
  const [pomoPhase, setPomoPhase] = useState<'focus' | 'break'>('focus');
  const [pomoRunning, setPomoRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [volume, setVolume] = useState(() => lofiAudio.getVolume());
  const [rainOn, setRainOn] = useState(() => lofiAudio.getRainEnabled());

  useEffect(() => {
    if (!pomoRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          lofiAudio.playChime();
          if (pomoPhase === 'focus') {
            onCompletePomodoro();
            setPomoPhase('break');
            return BREAK_SECONDS;
          }
          setPomoPhase('focus');
          setPomoRunning(false);
          return FOCUS_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [pomoRunning, pomoPhase, onCompletePomodoro]);

  useEffect(() => {
    if (!studioOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (studioRef.current && !studioRef.current.contains(e.target as Node)) {
        setStudioOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStudioOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [studioOpen]);

  useEffect(() => {
    if (pomoRunning) {
      const icon = pomoPhase === 'focus' ? '●' : '○';
      document.title = `${icon} ${formatTimer(secondsLeft)} · GODWAP`;
    } else {
      document.title = baseTitleRef.current;
    }
    return () => {
      if (!pomoRunning) document.title = baseTitleRef.current;
    };
  }, [pomoRunning, pomoPhase, secondsLeft]);

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    lofiAudio.setVolume(val);
  };

  const handleToggleRain = () => {
    const next = !rainOn;
    setRainOn(next);
    lofiAudio.setRainEnabled(next);
  };

  const handleSwitchPhase = (phase: 'focus' | 'break') => {
    setPomoRunning(false);
    setPomoPhase(phase);
    setSecondsLeft(phase === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-surface/80 border-b border-outline">
      <nav
        className="max-w-7xl mx-auto px-3 sm:px-page-margin h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3 relative"
        aria-label={t.nav.mainNavLabel}
      >
        {/* Start Side: Logo "GODWAP" */}
        <button
          type="button"
          onClick={onGoHome}
          title={rankTitle}
          className="flex items-center gap-2 sm:gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md shrink-0 cursor-pointer"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/Neon_Cyber_G_Terminal_Icon_1d8f9c31.png`}
            alt={t.nav.logoAlt}
            width={44}
            height={44}
            className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 object-contain transition-transform duration-150 ease-out group-hover:scale-105"
          />
          <div className="hidden sm:flex flex-col items-start text-left" dir="ltr">
            <span className="font-display text-[17px] leading-[20px] font-extrabold tracking-wide text-on-surface whitespace-nowrap">
              GODWAP
            </span>
            <span className="font-body text-[10px] leading-[14px] text-on-surface-variant whitespace-nowrap">
              The Power of Independent Creation
            </span>
          </div>
        </button>

        {/* End Side: Language Toggle + PWA + Sandbox + Pomodoro + Lo-Fi + Streak + Profile/XP */}
        <div className="flex items-center gap-1 sm:gap-2 min-w-0">
          {/* Compact FA | EN Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.switchLangAria}
            dir="ltr"
            className="inline-flex items-center rounded-full bg-surface-container-low/90 border border-outline p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLocale('fa')}
              aria-pressed={locale === 'fa'}
              className={`px-1.5 sm:px-2 py-1 rounded-full font-code text-[10px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                locale === 'fa'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              FA
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-1.5 sm:px-2 py-1 rounded-full font-code text-[10px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                locale === 'en'
                  ? 'bg-violet-neon text-on-tertiary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          <PWAInstallButton />

          {/* Sandbox Scratchpad Button */}
          <button
            type="button"
            onClick={onOpenSandbox}
            aria-label={t.nav.sandboxLabel}
            title={t.nav.sandboxLabel}
            className="inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 min-h-[34px] sm:min-h-0 py-1.5 rounded-full bg-surface-container-low/90 border border-outline hover:border-primary/50 text-on-surface text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Terminal className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">{t.nav.sandbox}</span>
          </button>

          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label={locale === 'en' ? 'Quick command palette (Ctrl+K)' : 'دسترسی سریع (Ctrl+K)'}
              title={locale === 'en' ? 'Quick jump (Ctrl+K)' : 'دسترسی سریع (Ctrl+K)'}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-surface-container-low/90 border border-outline hover:border-primary/50 text-on-surface-variant hover:text-on-surface text-xs transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <kbd dir="ltr" className="hidden xl:inline font-code text-[10px]">Ctrl+K</kbd>
            </button>
          )}

          {/* Pomodoro + Sound Mixer Button */}
          <div ref={studioRef} className="relative">
            <button
              type="button"
              onClick={() => setStudioOpen((v) => !v)}
              aria-expanded={studioOpen}
              aria-label={t.nav.pomoAria}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 min-h-[34px] sm:min-h-0 py-1.5 rounded-full border text-[11px] sm:text-xs font-code font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                pomoRunning
                  ? 'bg-primary-container/70 border-primary/50 text-on-primary-container'
                  : 'bg-surface-container-low/90 border-outline hover:border-primary/40 text-on-surface'
              }`}
              dir="ltr"
            >
              <Timer className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{formatTimer(secondsLeft)}</span>
            </button>

            {studioOpen && (
              <div className="fixed sm:absolute inset-x-3 sm:inset-x-auto sm:end-0 top-[62px] sm:top-12 w-auto sm:w-72 max-h-[calc(100dvh-76px)] overflow-y-auto rounded-[20px] bg-surface-container-low border border-outline shadow-2xl p-4 flex flex-col gap-4 z-50">
                {/* Pomodoro Section */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-on-surface">
                      {t.nav.pomoTitle}
                    </span>
                    <span className="font-code text-[11px] text-primary" dir="ltr">
                      +15 XP / 25m
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1 p-1 rounded-[10px] bg-surface border border-outline">
                    <button
                      type="button"
                      onClick={() => handleSwitchPhase('focus')}
                      className={`py-1 rounded-[8px] text-xs font-medium cursor-pointer ${
                        pomoPhase === 'focus'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {t.nav.focusTab}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchPhase('break')}
                      className={`py-1 rounded-[8px] text-xs font-medium cursor-pointer ${
                        pomoPhase === 'break'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {t.nav.breakTab}
                    </button>
                  </div>

                  <div className="flex items-center justify-between bg-surface border border-outline rounded-[12px] px-3 py-2">
                    <span className="font-code text-lg font-bold text-on-surface tabular-nums" dir="ltr">
                      {formatTimer(secondsLeft)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPomoRunning((r) => !r)}
                        className="p-1.5 rounded-[8px] bg-primary text-on-primary hover:brightness-110 cursor-pointer"
                        aria-label={pomoRunning ? t.nav.pauseTimer : t.nav.startTimer}
                      >
                        {pomoRunning ? (
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchPhase(pomoPhase)}
                        className="p-1.5 rounded-[8px] bg-surface-container border border-outline text-on-surface-variant hover:text-on-surface cursor-pointer"
                        aria-label={t.nav.resetTimer}
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cozy Sound Mixer */}
                <div className="pt-3 border-t border-outline flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs font-semibold text-on-surface inline-flex items-center gap-1.5">
                      <Volume2 className="w-3.5 h-3.5 text-violet-neon" aria-hidden="true" />
                      <span>{t.nav.mixerTitle}</span>
                    </span>
                    <span className="font-code text-[11px] text-on-surface-variant tabular-nums" dir="ltr">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    aria-label={t.nav.volumeAria}
                    className="w-full accent-violet-neon cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={handleToggleRain}
                    className={`w-full px-3 py-2 rounded-[10px] border text-xs font-medium inline-flex items-center justify-between transition-colors cursor-pointer ${
                      rainOn
                        ? 'bg-tertiary-container/60 border-violet-neon/50 text-on-tertiary-container'
                        : 'bg-surface border-outline text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CloudRain className="w-3.5 h-3.5 text-violet-neon" aria-hidden="true" />
                      <span>{t.nav.rainLabel}</span>
                    </span>
                    <span>{rainOn ? t.common.on : t.common.off}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            id="lofi-toggle"
            type="button"
            onClick={onToggleLofi}
            aria-pressed={isLofiPlaying}
            aria-label={t.nav.lofiAria}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 min-h-[34px] sm:min-h-0 py-1.5 rounded-full bg-surface-container-low/90 border border-outline hover:border-violet-neon/50 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon cursor-pointer shrink-0"
          >
            <Headphones className="w-4 h-4 text-violet-neon shrink-0" aria-hidden="true" />
            <span className="font-code text-xs font-medium text-on-surface whitespace-nowrap hidden sm:inline" dir="ltr">
              Lo-Fi
            </span>
            <span
              className={`inline-flex items-end gap-0.5 h-3 px-0.5 ${isLofiPlaying ? '' : 'eq-paused'}`}
              aria-hidden="true"
            >
              <span className="eq-bar eq-bar-1 w-0.5 h-full rounded-full bg-primary" />
              <span className="eq-bar eq-bar-2 w-0.5 h-full rounded-full bg-violet-neon" />
              <span className="eq-bar eq-bar-3 w-0.5 h-full rounded-full bg-secondary" />
            </span>
          </button>

          {streakDays > 0 && (
            <div
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-surface-container-low/90 border border-outline text-secondary font-code text-xs font-medium tabular-nums whitespace-nowrap shrink-0"
              title={t.nav.streakTitle}
            >
              <Flame className="w-3.5 h-3.5 text-secondary fill-secondary shrink-0" aria-hidden="true" />
              <span dir="ltr">{streakDays}d</span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={t.nav.profileAria(xp)}
            title={t.nav.profileTitle}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 min-h-[34px] sm:min-h-0 py-1.5 rounded-full bg-surface-container-low/90 border border-outline hover:border-secondary/60 text-secondary font-code text-[11px] sm:text-xs font-medium tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-secondary fill-secondary shrink-0" aria-hidden="true" />
            <span dir="ltr" className="whitespace-nowrap">
              {xp} XP
            </span>
            {unlockedBadgesCount > 0 && (
              <span className="hidden sm:inline-flex items-center gap-0.5 ps-1 ms-0.5 border-s border-outline text-[10px] text-on-surface-variant">
                <Award className="w-3 h-3 text-secondary" aria-hidden="true" />
                <span dir="ltr">{unlockedBadgesCount}</span>
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
