import test from 'node:test';
import assert from 'node:assert/strict';
import { PLAYGROUND_LEVELS } from '../data/playgroundLevels';
import { ZERO_TO_ONE_LESSONS } from '../data/beginnerLessons';
import { ADVANCED_LESSONS } from '../data/advancedLessons';
import {
  ADVANCED_CHAPTERS,
  BEGINNER_CHAPTERS,
  examMilestoneId,
  getFirstPlayablePlaygroundIndex,
  isAdvancedTierUnlockedForLang,
  isChapterExamUnlocked,
  isChapterUnlocked,
  isLessonUnlockedInChapter,
  isPlaygroundLevelUnlocked,
  isPlaygroundSectorUnlocked,
  isRoadmapMilestoneUnlocked,
} from './progression';

test('Playground sequential level and sector locks', () => {
  assert.equal(isPlaygroundLevelUnlocked(0, PLAYGROUND_LEVELS, []), true);
  assert.equal(isPlaygroundLevelUnlocked(1, PLAYGROUND_LEVELS, []), false);
  assert.equal(isPlaygroundSectorUnlocked(1, PLAYGROUND_LEVELS, []), true);
  assert.equal(isPlaygroundSectorUnlocked(2, PLAYGROUND_LEVELS, []), false);
  assert.equal(getFirstPlayablePlaygroundIndex(PLAYGROUND_LEVELS, []), 0);

  // Completing Stage 1 unlocks Stage 2 only
  const afterOne = [PLAYGROUND_LEVELS[0].id];
  assert.equal(isPlaygroundLevelUnlocked(1, PLAYGROUND_LEVELS, afterOne), true);
  assert.equal(isPlaygroundLevelUnlocked(2, PLAYGROUND_LEVELS, afterOne), false);
  assert.equal(getFirstPlayablePlaygroundIndex(PLAYGROUND_LEVELS, afterOne), 1);

  // Completing Sector 1 (first 6 stages) unlocks Sector 2 (index 6)
  const sectorOneIds = PLAYGROUND_LEVELS.slice(0, 6).map((lv) => lv.id);
  assert.equal(isPlaygroundSectorUnlocked(2, PLAYGROUND_LEVELS, sectorOneIds), true);
  assert.equal(isPlaygroundSectorUnlocked(3, PLAYGROUND_LEVELS, sectorOneIds), false);
  assert.equal(getFirstPlayablePlaygroundIndex(PLAYGROUND_LEVELS, sectorOneIds), 6);

  // Completing all stages clamps frontier to last stage
  const allIds = PLAYGROUND_LEVELS.map((lv) => lv.id);
  assert.equal(
    getFirstPlayablePlaygroundIndex(PLAYGROUND_LEVELS, allIds),
    PLAYGROUND_LEVELS.length - 1,
  );
});

test('Roadmap milestones unlock sequentially', () => {
  const weeks = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'];
  assert.equal(isRoadmapMilestoneUnlocked(0, weeks, []), true);
  assert.equal(isRoadmapMilestoneUnlocked(1, weeks, []), false);
  assert.equal(isRoadmapMilestoneUnlocked(1, weeks, ['w1']), true);
  assert.equal(isRoadmapMilestoneUnlocked(2, weeks, ['w1']), false);
});

test('Chapters partition all 20 Beginner and 16 Advanced lessons cleanly', () => {
  const begChapterIds = BEGINNER_CHAPTERS.flatMap((ch) => ch.lessonIds);
  const advChapterIds = ADVANCED_CHAPTERS.flatMap((ch) => ch.lessonIds);

  assert.equal(begChapterIds.length, ZERO_TO_ONE_LESSONS.length);
  assert.equal(advChapterIds.length, ADVANCED_LESSONS.length);
  assert.deepEqual(
    begChapterIds,
    ZERO_TO_ONE_LESSONS.map((l) => l.id),
  );
  assert.deepEqual(
    advChapterIds,
    ADVANCED_LESSONS.map((l) => l.id),
  );
});

test('Alchemist lessons, chapter exams, and Advanced tier enforce sequential locks per language', () => {
  const lang = 'python';
  const ch1 = BEGINNER_CHAPTERS[0];

  // Initially only Chapter 1 Lesson 1 is unlocked
  assert.equal(isChapterUnlocked(0, BEGINNER_CHAPTERS, lang, []), true);
  assert.equal(isChapterUnlocked(1, BEGINNER_CHAPTERS, lang, []), false);
  assert.equal(isLessonUnlockedInChapter(0, 0, BEGINNER_CHAPTERS, lang, []), true);
  assert.equal(isLessonUnlockedInChapter(1, 0, BEGINNER_CHAPTERS, lang, []), false);
  assert.equal(isChapterExamUnlocked(ch1, lang, []), false);

  // Completing Lesson 1 unlocks Lesson 2 only
  const afterLesson1 = [`${ch1.lessonIds[0]}:${lang}`];
  assert.equal(isLessonUnlockedInChapter(1, 0, BEGINNER_CHAPTERS, lang, afterLesson1), true);
  assert.equal(isLessonUnlockedInChapter(2, 0, BEGINNER_CHAPTERS, lang, afterLesson1), false);

  // Completing all 4 lessons of Ch 1 unlocks Ch 1 Exam, while Ch 2 stays locked until exam passes
  const afterCh1Lessons = ch1.lessonIds.map((id) => `${id}:${lang}`);
  assert.equal(isChapterExamUnlocked(ch1, lang, afterCh1Lessons), true);
  assert.equal(isChapterUnlocked(1, BEGINNER_CHAPTERS, lang, afterCh1Lessons), false);

  // Passing Ch 1 Exam unlocks Ch 2 Lesson 1 for Python, not for JavaScript
  const afterCh1Exam = [...afterCh1Lessons, examMilestoneId(ch1.id, lang)];
  assert.equal(isChapterUnlocked(1, BEGINNER_CHAPTERS, lang, afterCh1Exam), true);
  assert.equal(isLessonUnlockedInChapter(0, 1, BEGINNER_CHAPTERS, lang, afterCh1Exam), true);
  assert.equal(isLessonUnlockedInChapter(1, 1, BEGINNER_CHAPTERS, lang, afterCh1Exam), false);
  assert.equal(isChapterUnlocked(1, BEGINNER_CHAPTERS, 'javascript', afterCh1Exam), false);

  // Completing all 20 Beginner lessons WITHOUT beg-ch-5 exam keeps Advanced tier locked
  const allBegLessons = ZERO_TO_ONE_LESSONS.map((ls) => `${ls.id}:${lang}`);
  const firstFourExams = BEGINNER_CHAPTERS.slice(0, 4).map((ch) =>
    examMilestoneId(ch.id, lang),
  );
  const beforeFinalBegExam = [...allBegLessons, ...firstFourExams];
  assert.equal(isAdvancedTierUnlockedForLang(lang, beforeFinalBegExam), false);

  // Passing beg-ch-5 exam unlocks Advanced tier
  const withFinalBegExam = [
    ...beforeFinalBegExam,
    examMilestoneId(BEGINNER_CHAPTERS[4].id, lang),
  ];
  assert.equal(isAdvancedTierUnlockedForLang(lang, withFinalBegExam), true);
  assert.equal(
    isChapterUnlocked(0, ADVANCED_CHAPTERS, lang, withFinalBegExam, true),
    true,
  );
});
