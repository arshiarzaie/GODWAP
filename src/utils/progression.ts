import type { PlaygroundLevel } from '../data/playgroundLevels';
import type { BeginnerLanguage } from './beginnerEvaluator';

export type CurriculumTier = 'beginner' | 'advanced';

export interface ChapterDefinition {
  id: string;
  tier: CurriculumTier;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  lessonIds: string[];
  examXp: number;
}

export const BEGINNER_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'beg-ch-1',
    tier: 'beginner',
    order: 1,
    title: 'فصل ۱: شروع، متغیرها و رشته‌ها',
    shortTitle: 'فصل ۱: مبانی متن',
    subtitle: 'چاپ خروجی، انواع داده، قالب‌بندی و متدهای رشته',
    lessonIds: ['z2o-1-output', 'z2o-2-types', 'z2o-2b-strings', 'z2o-2d-string-methods'],
    examXp: 50,
  },
  {
    id: 'beg-ch-2',
    tier: 'beginner',
    order: 2,
    title: 'فصل ۲: تبدیل نوع، ریاضی و مقایسه',
    shortTitle: 'فصل ۲: عملگرها',
    subtitle: 'تبدیل نوع داده، عملگرهای عددی، باقی‌مانده و مقایسه',
    lessonIds: ['z2o-2c-casting', 'z2o-3-operators', 'z2o-3c-modulo', 'z2o-3b-compare'],
    examXp: 50,
  },
  {
    id: 'beg-ch-3',
    tier: 'beginner',
    order: 3,
    title: 'فصل ۳: شرط‌ها و لیست‌ها',
    shortTitle: 'فصل ۳: شرط و لیست',
    subtitle: 'ساختار شرطی، منطق ترکیبی، آرایه‌ها و برش لیست',
    lessonIds: ['z2o-4-conditions', 'z2o-4b-logic', 'z2o-5-arrays', 'z2o-5b-array-ops'],
    examXp: 55,
  },
  {
    id: 'beg-ch-4',
    tier: 'beginner',
    order: 4,
    title: 'فصل ۴: حلقه‌ها و کنترل جریان',
    shortTitle: 'فصل ۴: حلقه‌ها',
    subtitle: 'حلقه for، شمارشگرها، حلقه while و break/continue',
    lessonIds: ['z2o-6-loops', 'z2o-6b-accumulator', 'z2o-6c-while', 'z2o-6d-loop-control'],
    examXp: 60,
  },
  {
    id: 'beg-ch-5',
    tier: 'beginner',
    order: 5,
    title: 'فصل ۵: توابع، اسکوپ و پروژه نهایی',
    shortTitle: 'فصل ۵: توابع و پروژه',
    subtitle: 'تعریف تابع، پارامتر پیش‌فرض، محدوده متغیرها و سبد خرید',
    lessonIds: ['z2o-7-functions', 'z2o-7b-defaults', 'z2o-7c-scope', 'z2o-8-project'],
    examXp: 75,
  },
];

export const ADVANCED_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'adv-ch-1',
    tier: 'advanced',
    order: 1,
    title: 'فصل ۱ پیشرفته: دیکشنری و تبدیل داده',
    shortTitle: 'فصل ۱: داده و Reduce',
    subtitle: 'اشیا و دیکشنری تودرتو، Map/Filter و جمع‌زننده Reduce',
    lessonIds: ['adv-1-dict', 'adv-1b-nested', 'adv-2-transform', 'adv-2b-reduce'],
    examXp: 70,
  },
  {
    id: 'adv-ch-2',
    tier: 'advanced',
    order: 2,
    title: 'فصل ۲ پیشرفته: مرتب‌سازی، اعتبارسنجی و ماتریس',
    shortTitle: 'فصل ۲: الگوریتم پایه',
    subtitle: 'مرتب‌سازی چندکلیدی، تحلیل رشته، قوانین اعتبارسنجی و جدول دوبعدی',
    lessonIds: ['adv-2c-sorting', 'adv-3-strings', 'adv-3b-validation', 'adv-3c-matrix'],
    examXp: 75,
  },
  {
    id: 'adv-ch-3',
    tier: 'advanced',
    order: 3,
    title: 'فصل ۳ پیشرفته: مجموعه، شمارش فراوانی و گروه‌بندی',
    shortTitle: 'فصل ۳: Set و گروه‌بندی',
    subtitle: 'حذف تکرار با حفظ ترتیب، جدول فراوانی و GroupBy',
    lessonIds: ['adv-4-sets-sort', 'adv-4b-dedupe', 'adv-5-frequency', 'adv-5b-groupby'],
    examXp: 80,
  },
  {
    id: 'adv-ch-4',
    tier: 'advanced',
    order: 4,
    title: 'فصل ۴ پیشرفته: الگوهای مهندسی و موتور واقعی',
    shortTitle: 'فصل ۴: پروژه نهایی',
    subtitle: 'نگهبان خطا، اشاره‌گر دوتایی، پردازشگر رویداد و موتور سبد خرید',
    lessonIds: ['adv-5c-guard', 'adv-5d-two-pointer', 'adv-6-capstone', 'adv-6b-mini-engine'],
    examXp: 100,
  },
];

export function examMilestoneId(chapterId: string, lang: BeginnerLanguage): string {
  return `exam:${chapterId}:${lang}`;
}

export function isChapterExamPassed(
  chapterId: string,
  lang: BeginnerLanguage,
  completedMilestones: string[],
): boolean {
  return completedMilestones.includes(examMilestoneId(chapterId, lang));
}

export function isChapterLessonsCompleted(
  chapter: ChapterDefinition,
  lang: BeginnerLanguage,
  completedMilestones: string[],
): boolean {
  return chapter.lessonIds.every((id) => completedMilestones.includes(`${id}:${lang}`));
}

export function isChapterExamUnlocked(
  chapter: ChapterDefinition,
  lang: BeginnerLanguage,
  completedMilestones: string[],
): boolean {
  return isChapterLessonsCompleted(chapter, lang, completedMilestones);
}

export function isChapterUnlocked(
  chapterIdx: number,
  chapters: ChapterDefinition[],
  lang: BeginnerLanguage,
  completedMilestones: string[],
  tierUnlocked = true,
): boolean {
  if (!tierUnlocked) return false;
  if (chapterIdx <= 0) return true;
  const chapter = chapters[chapterIdx];
  const prevChapter = chapters[chapterIdx - 1];
  if (!chapter || !prevChapter) return false;
  if (
    chapter.lessonIds.some((id) => completedMilestones.includes(`${id}:${lang}`)) ||
    isChapterExamPassed(chapter.id, lang, completedMilestones)
  ) {
    return true;
  }
  return (
    isChapterLessonsCompleted(prevChapter, lang, completedMilestones) &&
    isChapterExamPassed(prevChapter.id, lang, completedMilestones)
  );
}

export function isLessonUnlockedInChapter(
  lessonIndexInChapter: number,
  chapterIdx: number,
  chapters: ChapterDefinition[],
  lang: BeginnerLanguage,
  completedMilestones: string[],
  tierUnlocked = true,
): boolean {
  if (!isChapterUnlocked(chapterIdx, chapters, lang, completedMilestones, tierUnlocked)) {
    return false;
  }
  const chapter = chapters[chapterIdx];
  if (!chapter) return false;
  const lessonId = chapter.lessonIds[lessonIndexInChapter];
  if (!lessonId) return false;
  if (lessonIndexInChapter === 0) return true;
  if (completedMilestones.includes(`${lessonId}:${lang}`)) return true;
  const prevLessonId = chapter.lessonIds[lessonIndexInChapter - 1];
  return completedMilestones.includes(`${prevLessonId}:${lang}`);
}

export function isAdvancedTierUnlockedForLang(
  lang: BeginnerLanguage,
  completedMilestones: string[],
): boolean {
  const lastBeginnerChapter = BEGINNER_CHAPTERS[BEGINNER_CHAPTERS.length - 1];
  const allLessonsDone = BEGINNER_CHAPTERS.every((ch) =>
    isChapterLessonsCompleted(ch, lang, completedMilestones),
  );
  return allLessonsDone && isChapterExamPassed(lastBeginnerChapter.id, lang, completedMilestones);
}

export function isPlaygroundLevelUnlocked(
  levelIdx: number,
  levels: PlaygroundLevel[],
  completedIds: string[],
): boolean {
  if (levelIdx <= 0) return true;
  const level = levels[levelIdx];
  const prev = levels[levelIdx - 1];
  if (!level || !prev) return false;
  return completedIds.includes(level.id) || completedIds.includes(prev.id);
}

export function isPlaygroundSectorUnlocked(
  sectorId: 1 | 2 | 3 | 4,
  levels: PlaygroundLevel[],
  completedIds: string[],
): boolean {
  const firstIdx = levels.findIndex((lv) => lv.sector === sectorId);
  if (firstIdx < 0) return false;
  return isPlaygroundLevelUnlocked(firstIdx, levels, completedIds);
}

export function getFirstPlayablePlaygroundIndex(
  levels: PlaygroundLevel[],
  completedIds: string[],
): number {
  const frontierIdx = levels.findIndex(
    (lv, idx) =>
      isPlaygroundLevelUnlocked(idx, levels, completedIds) && !completedIds.includes(lv.id),
  );
  if (frontierIdx >= 0) return frontierIdx;
  return Math.max(0, levels.length - 1);
}

export function isRoadmapMilestoneUnlocked(
  milestoneIdx: number,
  milestoneIds: string[],
  completedMilestones: string[],
): boolean {
  if (milestoneIdx <= 0) return true;
  const curId = milestoneIds[milestoneIdx];
  const prevId = milestoneIds[milestoneIdx - 1];
  if (!curId || !prevId) return false;
  return completedMilestones.includes(curId) || completedMilestones.includes(prevId);
}
