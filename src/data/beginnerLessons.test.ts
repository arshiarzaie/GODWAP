import test from 'node:test';
import assert from 'node:assert/strict';
import { BEGINNER_LANGUAGES, ZERO_TO_ONE_LESSONS } from './beginnerLessons';
import { ADVANCED_LESSONS } from './advancedLessons';

test('Every zero-to-one lesson passes with its referenceSolution in Python, JavaScript, TypeScript, Go, and Rust', () => {
  assert.equal(BEGINNER_LANGUAGES.length, 5);
  for (const lesson of ZERO_TO_ONE_LESSONS) {
    for (const lang of BEGINNER_LANGUAGES) {
      const content = lesson.byLanguage[lang.id];
      assert.ok(content, `Lesson ${lesson.id} missing content for ${lang.id}`);
      const result = content.evaluate(content.referenceSolution);
      assert.equal(
        result.allPassed,
        true,
        `Lesson ${lesson.id} (${lang.id}) referenceSolution failed: ${result.stdout} | ${JSON.stringify(result.tests)}`,
      );
    }
  }
});

test('Every advanced lesson passes with its referenceSolution in Python, JavaScript, TypeScript, Go, and Rust', () => {
  assert.equal(BEGINNER_LANGUAGES.length, 5);
  for (const lesson of ADVANCED_LESSONS) {
    for (const lang of BEGINNER_LANGUAGES) {
      const content = lesson.byLanguage[lang.id];
      assert.ok(content, `Advanced lesson ${lesson.id} missing content for ${lang.id}`);
      const result = content.evaluate(content.referenceSolution);
      assert.equal(
        result.allPassed,
        true,
        `Advanced lesson ${lesson.id} (${lang.id}) referenceSolution failed: ${result.stdout} | ${JSON.stringify(result.tests)}`,
      );
    }
  }
});

test('Curriculum totals 20 beginner and 16 advanced lessons with complete depth enrichment', () => {
  assert.equal(ZERO_TO_ONE_LESSONS.length, 20);
  assert.equal(ADVANCED_LESSONS.length, 16);

  for (const lesson of [...ZERO_TO_ONE_LESSONS, ...ADVANCED_LESSONS]) {
    assert.ok(lesson.keyRules && lesson.keyRules.length >= 3, `${lesson.id} missing keyRules`);
    assert.ok(lesson.traceSteps && lesson.traceSteps.length >= 2, `${lesson.id} missing traceSteps`);

    const quizList = lesson.quizzes && lesson.quizzes.length > 0 ? lesson.quizzes : [lesson.quiz];
    assert.ok(quizList.length >= 2, `${lesson.id} should have >=2 quizzes`);

    for (const [idx, q] of quizList.entries()) {
      assert.ok(q.options.length >= 2, `${lesson.id} quiz ${idx} should have >=2 options`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `${lesson.id} quiz ${idx} correctIndex out of range`,
      );
    }
  }
});

