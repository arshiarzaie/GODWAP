import test from 'node:test';
import assert from 'node:assert/strict';
import { BEGINNER_LANGUAGES } from './beginnerLessons';
import { CHAPTER_EXAMS } from './chapterExams';
import { ADVANCED_CHAPTERS, BEGINNER_CHAPTERS } from '../utils/progression';

test('Every chapter in Beginner and Advanced curricula has a complete chapter exam', () => {
  const allChapters = [...BEGINNER_CHAPTERS, ...ADVANCED_CHAPTERS];
  assert.equal(allChapters.length, 9);

  for (const ch of allChapters) {
    const exam = CHAPTER_EXAMS[ch.id];
    assert.ok(exam, `Missing chapter exam for ${ch.id}`);
    assert.equal(exam.chapterId, ch.id);
    assert.equal(exam.questions.length, 3, `Exam ${ch.id} should have 3 questions`);

    for (const q of exam.questions) {
      assert.ok(q.options.length >= 3, `Question ${q.id} should have >=3 options`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `Question ${q.id} correctIndex out of range`,
      );
      assert.ok(q.reviewTopic.trim().length > 0, `Question ${q.id} missing reviewTopic`);
      assert.ok(q.explanation.trim().length > 0, `Question ${q.id} missing explanation`);
    }
  }
});

test('Every chapter exam passes with referenceSolution and rejects unmodified starterCode across all 5 languages', () => {
  const allChapters = [...BEGINNER_CHAPTERS, ...ADVANCED_CHAPTERS];
  assert.equal(BEGINNER_LANGUAGES.length, 5);

  for (const ch of allChapters) {
    const exam = CHAPTER_EXAMS[ch.id];
    for (const lang of BEGINNER_LANGUAGES) {
      const task = exam.byLanguage[lang.id];
      assert.ok(task, `Exam ${ch.id} missing task for ${lang.id}`);
      const passRes = task.evaluate(task.referenceSolution);
      assert.equal(
        passRes.allPassed,
        true,
        `Exam ${ch.id} (${lang.id}) referenceSolution failed: ${passRes.stdout} | ${JSON.stringify(passRes.tests)}`,
      );

      const starterRes = task.evaluate(task.starterCode);
      assert.equal(
        starterRes.allPassed,
        false,
        `Exam ${ch.id} (${lang.id}) starterCode unexpectedly passed!`,
      );
    }
  }
});
