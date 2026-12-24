import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Code2,
  Coffee,
  Crown,
  Download,
  Flame,
  Lock,
  Rocket,
  RotateCcw,
  Shield,
  Sparkles,
  Star,
  Terminal,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  type AchievementDef,
  type ActivityDayCell,
  type BackupPayload,
  type EvaluatedAchievement,
  type RankInfo,
  validateBackupPayload,
} from '../utils/gamification';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  xp: number;
  streakDays: number;
  rankInfo: RankInfo;
  achievements: EvaluatedAchievement[];
  stats: {
    solvedChallenges: number;
    totalChallenges: number;
    completedPlayground: number;
    totalPlayground: number;
    totalStars: number;
    maxStars: number;
    completedLessons: number;
    pomodorosCompleted: number;
    sandboxRuns: number;
  };
  recentDays?: ActivityDayCell[];
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onExportBackup: () => void;
  onImportBackup: (payload: BackupPayload) => void;
  onResetAll: () => void;
}

function BadgeIcon({ iconKey, className }: { iconKey: AchievementDef['iconKey']; className: string }) {
  switch (iconKey) {
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={className} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={className} aria-hidden="true" />;
  }
}

const BADGE_TONE_ACTIVE: Record<AchievementDef['tone'], string> = {
  emerald: 'bg-primary-container/40 border-primary/50 text-primary',
  amber: 'bg-secondary-container/40 border-secondary/50 text-secondary',
  violet: 'bg-tertiary-container/40 border-violet-neon/50 text-violet-neon',
};

export function ProfileModal({
  open,
  onClose,
  xp,
  streakDays,
  rankInfo,
  achievements,
  stats,
  recentDays = [],
  sfxEnabled,
  onToggleSfx,
  onExportBackup,
  onImportBackup,
  onResetAll,
}: ProfileModalProps) {
  const { locale } = useLocale();
  const t = TRANSLATIONS[locale].profile;
  const tc = TRANSLATIONS[locale].common;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pendingImport, setPendingImport] = useState<BackupPayload | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; tone: 'success' | 'error' } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const activeDaysCount = recentDays.filter((d) => d.count > 0).length;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFeedback(null);
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const res = validateBackupPayload(parsed, locale);
        if (!res.ok || !res.data) {
          setPendingImport(null);
          setFeedback({ text: res.error ?? t.invalidBackup, tone: 'error' });
          return;
        }
        setPendingImport(res.data);
      } catch {
        setPendingImport(null);
        setFeedback({ text: t.invalidJson, tone: 'error' });
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (!pendingImport) return;
    onImportBackup(pendingImport);
    setPendingImport(null);
    setFeedback({ text: t.importSuccess, tone: 'success' });
  };

  const handleExportClick = () => {
    onExportBackup();
    setFeedback({ text: t.exportSuccess, tone: 'success' });
  };

  const handleConfirmReset = () => {
    onResetAll();
    setConfirmReset(false);
    setPendingImport(null);
    setFeedback({ text: t.resetSuccess, tone: 'success' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-[24px] bg-surface-container-low border border-outline shadow-2xl flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-surface-container-low/95 backdrop-blur-md border-b border-outline px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] bg-secondary-container/70 border border-secondary/50 flex items-center justify-center text-secondary shrink-0">
              <Crown className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="profile-modal-title" className="font-display text-base sm:text-lg font-bold text-on-surface truncate">
                {t.title}
              </h2>
              <p className="font-body text-xs text-on-surface-variant truncate">
                {t.levelLine(rankInfo.current.level, rankInfo.current.title)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="w-10 h-10 flex items-center justify-center rounded-[10px] bg-surface border border-outline text-on-surface-variant hover:text-on-surface cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-3.5 sm:p-5 flex flex-col gap-4">
          {/* Rank Progress Card */}
          <section className="rounded-[20px] bg-surface border border-outline p-4 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-secondary fill-secondary" aria-hidden="true" />
                <span className="font-code text-xl font-bold text-on-surface tabular-nums" dir="ltr">
                  {xp} XP
                </span>
                <span className="font-body text-xs text-on-surface-variant">
                  {rankInfo.next
                    ? t.xpRemaining(rankInfo.xpRemaining, rankInfo.next.title)
                    : t.maxRank}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/50 border border-secondary/40 text-secondary font-code text-xs tabular-nums">
                <Flame className="w-3.5 h-3.5 fill-secondary" aria-hidden="true" />
                <span dir="ltr">{streakDays}d</span>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
              <div
                className="h-full bg-gradient-to-l from-primary via-violet-neon to-secondary transition-all duration-300"
                style={{ width: `${rankInfo.progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-[12px] bg-surface-container-low border border-outline px-3 py-2.5">
                <span className="block font-body text-[11px] text-on-surface-variant">{t.statNoAi}</span>
                <span className="font-code text-sm font-bold text-primary tabular-nums" dir="ltr">
                  {stats.solvedChallenges} / {stats.totalChallenges}
                </span>
              </div>
              <div className="rounded-[12px] bg-surface-container-low border border-outline px-3 py-2.5">
                <span className="block font-body text-[11px] text-on-surface-variant">{t.statPlayground}</span>
                <span className="font-code text-sm font-bold text-secondary tabular-nums" dir="ltr">
                  {stats.completedPlayground} / {stats.totalPlayground}
                </span>
              </div>
              <div className="rounded-[12px] bg-surface-container-low border border-outline px-3 py-2.5">
                <span className="block font-body text-[11px] text-on-surface-variant">{t.statStars}</span>
                <span className="font-code text-sm font-bold text-secondary tabular-nums inline-flex items-center gap-1" dir="ltr">
                  <Star className="w-3.5 h-3.5 fill-secondary text-secondary" aria-hidden="true" />
                  {stats.totalStars} / {stats.maxStars}
                </span>
              </div>
              <div className="rounded-[12px] bg-surface-container-low border border-outline px-3 py-2.5">
                <span className="block font-body text-[11px] text-on-surface-variant">{t.statLessons}</span>
                <span className="font-code text-sm font-bold text-violet-neon tabular-nums" dir="ltr">
                  {stats.completedLessons}
                </span>
              </div>
            </div>

            {recentDays.length > 0 && (
              <div className="pt-3 border-t border-outline/70 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-body font-medium text-on-surface-variant">
                    {locale === 'en' ? 'Last 14 days activity' : 'فعالیت ۱۴ روز اخیر'}
                  </span>
                  <span className="font-code text-primary tabular-nums" dir="ltr">
                    {activeDaysCount}/{recentDays.length}d
                  </span>
                </div>
                <div
                  className="grid grid-cols-7 sm:grid-cols-14 gap-1.5"
                  dir="ltr"
                  role="img"
                  aria-label={
                    locale === 'en'
                      ? `${activeDaysCount} active days in the last ${recentDays.length} days`
                      : `${activeDaysCount} روز فعال در ${recentDays.length} روز اخیر`
                  }
                >
                  {recentDays.map((cell) => {
                    const cls =
                      cell.level === 3
                        ? 'bg-primary border-primary'
                        : cell.level === 2
                        ? 'bg-primary/65 border-primary/70'
                        : cell.level === 1
                        ? 'bg-primary/30 border-primary/45'
                        : 'bg-surface-container-low border-outline';
                    return (
                      <div
                        key={cell.dateKey}
                        title={`${cell.dateKey}: ${cell.count}`}
                        className={`h-6 rounded-[6px] border transition-colors ${cls} ${
                          cell.isToday ? 'ring-1 ring-secondary ring-offset-1 ring-offset-surface' : ''
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* Achievements Grid */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-title text-base font-bold text-on-surface inline-flex items-center gap-2">
                <Award className="w-4 h-4 text-secondary" aria-hidden="true" />
                <span>{t.badgesTitle}</span>
              </h3>
              <span className="font-code text-xs text-on-surface-variant tabular-nums" dir="ltr">
                {unlockedCount} / {achievements.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {achievements.map(({ def, unlocked }) => (
                <div
                  key={def.id}
                  className={`rounded-[16px] border p-3.5 flex items-start gap-3 transition-colors ${
                    unlocked
                      ? 'bg-surface border-outline-variant'
                      : 'bg-surface/50 border-outline opacity-65'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-[12px] border flex items-center justify-center shrink-0 ${
                      unlocked
                        ? BADGE_TONE_ACTIVE[def.tone]
                        : 'bg-surface-container-low border-outline text-on-surface-variant'
                    }`}
                  >
                    {unlocked ? (
                      <BadgeIcon iconKey={def.iconKey} className="w-5 h-5" />
                    ) : (
                      <Lock className="w-4 h-4" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-title text-xs font-bold text-on-surface truncate">
                        {def.title}
                      </span>
                      {unlocked && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="font-body text-[11px] leading-relaxed text-on-surface-variant mt-1">
                      {def.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Settings & Offline JSON Backup */}
          <section className="rounded-[20px] bg-surface border border-outline p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-title text-sm font-bold text-on-surface">
                  {t.settingsTitle}
                </h3>
                <p className="font-body text-xs text-on-surface-variant mt-0.5">
                  {t.settingsDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={onToggleSfx}
                aria-pressed={sfxEnabled}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] border text-xs font-medium cursor-pointer transition-colors ${
                  sfxEnabled
                    ? 'bg-primary-container/50 border-primary/40 text-on-primary-container'
                    : 'bg-surface-container-low border-outline text-on-surface-variant'
                }`}
              >
                {sfxEnabled ? (
                  <Volume2 className="w-4 h-4 text-primary" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{t.sfxLabel(sfxEnabled)}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-outline">
              <button
                type="button"
                onClick={handleExportClick}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-[12px] bg-primary text-on-primary text-xs font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.exportBtn}</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-[12px] bg-surface-container-low border border-outline hover:border-secondary/50 text-xs font-medium text-on-surface cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                <span>{t.importBtn}</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 sm:py-2 rounded-[12px] border border-outline hover:border-error/50 text-xs font-medium text-on-surface-variant hover:text-error cursor-pointer sm:ms-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.resetBtn}</span>
                </button>
              ) : (
                <div className="inline-flex flex-wrap items-center gap-2 sm:ms-auto bg-error/10 border border-error/40 rounded-[12px] px-3 py-1.5">
                  <span className="text-[11px] text-error font-medium">{t.confirmQuestion}</span>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="px-2.5 py-1 rounded bg-error text-on-error text-[11px] font-bold cursor-pointer"
                  >
                    {t.confirmYes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface text-[11px] cursor-pointer"
                  >
                    {tc.cancel}
                  </button>
                </div>
              )}
            </div>

            {/* Inline Import Confirmation */}
            {pendingImport && (
              <div className="rounded-[12px] bg-secondary-container/30 border border-secondary/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-on-surface">
                  {t.importPreview(
                    pendingImport.progress.xp,
                    pendingImport.progress.solvedChallenges.length,
                    pendingImport.progress.completedPlayground.length,
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmImport}
                    className="px-3 py-1.5 rounded-[8px] bg-secondary text-on-secondary text-xs font-bold cursor-pointer"
                  >
                    {t.applyImport}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingImport(null)}
                    className="px-3 py-1.5 rounded-[8px] bg-surface border border-outline text-xs text-on-surface cursor-pointer"
                  >
                    {tc.cancel}
                  </button>
                </div>
              </div>
            )}

            {feedback && (
              <div
                className={`rounded-[12px] border px-3.5 py-2.5 text-xs flex items-center gap-2 ${
                  feedback.tone === 'success'
                    ? 'bg-primary-container/40 border-primary/40 text-on-primary-container'
                    : 'bg-error/10 border-error/40 text-error'
                }`}
              >
                {feedback.tone === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
