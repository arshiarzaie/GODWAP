import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  PLAYGROUND_LEVELS,
  PLAYGROUND_SECTORS,
  type BlockCommand,
} from '../data/playgroundLevels';
import {
  PLAYGROUND_BLOCK_LABELS_EN,
  PLAYGROUND_LEVELS_EN,
  PLAYGROUND_SECTORS_EN,
} from '../data/playgroundLevelsEn';
import { COMPASS_TRACKS_EN } from '../data/compassTracksEn';
import { ZERO_TO_ONE_LESSONS } from '../data/beginnerLessons';
import { BEGINNER_LESSONS_EN, type LessonEnOverlay } from '../data/beginnerLessonsEn';
import { ADVANCED_LESSONS } from '../data/advancedLessons';
import { ADVANCED_LESSONS_EN } from '../data/advancedLessonsEn';
import { CHAPTER_EXAMS } from '../data/chapterExams';
import { CHAPTER_EXAMS_EN } from '../data/chapterExamsEn';
import { BEGINNER_CHAPTERS, ADVANCED_CHAPTERS } from '../utils/progression';
import { CHAPTERS_EN } from '../utils/progressionEn';
import { translateErrorForLocale, translateErrorToPersian } from '../utils/beginnerEvaluator';

const PERSIAN_RE = /[آ-ی]/;

test('playgroundLevelsEn covers every sector, level, and block command without Persian leaks', () => {
  const cmds: BlockCommand[] = [
    'RIGHT',
    'LEFT',
    'UP',
    'DOWN',
    'COLLECT',
    'IF_FUEL_COLLECT',
    'STEP_IF_CLEAR',
  ];
  for (const cmd of cmds) {
    const label = PLAYGROUND_BLOCK_LABELS_EN[cmd];
    assert.ok(label && label.trim().length > 0, `Missing EN label for block ${cmd}`);
    assert.ok(!PERSIAN_RE.test(label), `Unexpected Persian text in EN block label ${cmd}`);
  }

  for (const sec of PLAYGROUND_SECTORS) {
    const secEn = PLAYGROUND_SECTORS_EN[sec.id];
    assert.ok(secEn?.title && secEn?.subtitle, `Missing EN text for sector ${sec.id}`);
    assert.ok(!PERSIAN_RE.test(secEn.title + secEn.subtitle), `Persian leak in sector ${sec.id}`);
  }

  assert.equal(PLAYGROUND_LEVELS.length, 24);
  for (const lv of PLAYGROUND_LEVELS) {
    const lvEn = PLAYGROUND_LEVELS_EN[lv.id];
    assert.ok(lvEn?.title && lvEn?.subtitle && lvEn?.hint, `Missing EN text for level ${lv.id}`);
    assert.ok(
      !PERSIAN_RE.test(lvEn.title + lvEn.subtitle + lvEn.hint),
      `Persian leak in EN level ${lv.id}`,
    );
  }
});

test('compassTracksEn covers all 6 built-in tracks and all 36 milestones without Persian leaks', () => {
  const contentSrc = fs.readFileSync(path.resolve('src/data/content.ts'), 'utf8');
  const tracksSection = contentSrc.slice(contentSrc.indexOf('export const COMPASS_TRACKS'));
  const trackIds = [...tracksSection.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]);
  const milestoneIds = [...tracksSection.matchAll(/\{\s*id:\s*'([^']+)',\s*week:/g)].map((m) => m[1]);

  assert.equal(trackIds.length, 6);
  assert.equal(milestoneIds.length, 36);

  const coveredMilestones = new Set<string>();
  for (const trackId of trackIds) {
    const trEn = COMPASS_TRACKS_EN[trackId];
    assert.ok(trEn?.tagline, `Missing EN tagline for track ${trackId}`);
    assert.ok(!PERSIAN_RE.test(trEn.tagline), `Persian leak in EN tagline for ${trackId}`);
    for (const [mId, mEn] of Object.entries(trEn.milestones)) {
      coveredMilestones.add(mId);
      assert.ok(mEn?.title && mEn?.miniProject, `Missing EN text for milestone ${mId}`);
      assert.ok(
        !PERSIAN_RE.test(mEn.title + mEn.miniProject),
        `Persian leak in EN milestone ${mId}`,
      );
    }
  }
  for (const mId of milestoneIds) {
    assert.ok(coveredMilestones.has(mId), `Missing EN translation for milestone ${mId}`);
  }
});

test('progressionEn covers all 9 academy chapters without Persian leaks', () => {
  const allChapters = [...BEGINNER_CHAPTERS, ...ADVANCED_CHAPTERS];
  assert.equal(allChapters.length, 9);
  for (const ch of allChapters) {
    const chEn = CHAPTERS_EN[ch.id];
    assert.ok(
      chEn?.title && chEn?.shortTitle && chEn?.subtitle,
      `Missing EN text for chapter ${ch.id}`,
    );
    assert.ok(
      !PERSIAN_RE.test(chEn.title + chEn.shortTitle + chEn.subtitle),
      `Persian leak in EN chapter ${ch.id}`,
    );
  }
});

test('translateErrorForLocale returns clean English guidance when locale is en', () => {
  const samples: Array<[string, 'javascript' | 'python' | 'go' | 'rust']> = [
    ['Infinite loop detected', 'javascript'],
    ['ReferenceError: hello is not defined', 'javascript'],
    ['NameError: name foo is not defined', 'python'],
    ['Unexpected token }', 'go'],
    ['Unexpected end of input', 'rust'],
  ];
  for (const [err, lang] of samples) {
    const msg = translateErrorForLocale(err, lang, 'en');
    assert.ok(msg.length > 0);
    assert.ok(!PERSIAN_RE.test(msg), `Unexpected Persian text in EN error tip for ${lang}: ${msg}`);
  }

  const jsBoolTip = translateErrorForLocale('ReferenceError: True is not defined', 'javascript', 'en');
  assert.match(jsBoolTip, /lowercase/i);
  assert.match(jsBoolTip, /true/);

  const pyBoolTip = translateErrorForLocale('NameError: true is not defined', 'python', 'en');
  assert.match(pyBoolTip, /capitalized/i);
  assert.match(pyBoolTip, /True/);
});

function assertNoPersianInLessonOverlay(id: string, ov: LessonEnOverlay) {
  const strings: string[] = [
    ov.shortTitle,
    ov.title,
    ov.subtitle,
    ov.analogy,
    ov.explanation,
    ...ov.keyRules,
    ...ov.traceSteps.flatMap((t) => [t.step, t.state]),
    ov.quiz.question,
    ...ov.quiz.options,
    ov.quiz.explanation,
    ov.extraQuiz.question,
    ...ov.extraQuiz.options,
    ov.extraQuiz.explanation,
    ov.defaultTask.taskTitle,
    ov.defaultTask.taskDesc,
    ...ov.defaultTask.steps,
    ov.defaultTask.pitfall,
  ];
  if (ov.byLanguage) {
    for (const langOv of Object.values(ov.byLanguage)) {
      if (!langOv) continue;
      if (langOv.taskTitle) strings.push(langOv.taskTitle);
      if (langOv.taskDesc) strings.push(langOv.taskDesc);
      if (langOv.pitfall) strings.push(langOv.pitfall);
      if (langOv.steps) strings.push(...langOv.steps);
      if (langOv.lineMeanings) strings.push(...langOv.lineMeanings);
    }
  }
  for (const s of strings) {
    assert.ok(!PERSIAN_RE.test(s), `Persian leak in EN lesson ${id}: "${s.slice(0, 60)}"`);
  }
}

test('beginnerLessonsEn and advancedLessonsEn cover all 36 lessons with zero Persian leaks and aligned quiz options', () => {
  assert.equal(ZERO_TO_ONE_LESSONS.length, 20);
  assert.equal(ADVANCED_LESSONS.length, 16);

  for (const lesson of ZERO_TO_ONE_LESSONS) {
    const ov = BEGINNER_LESSONS_EN[lesson.id];
    assert.ok(ov, `Missing BEGINNER_LESSONS_EN entry for ${lesson.id}`);
    assertNoPersianInLessonOverlay(lesson.id, ov);
    const srcQuizzes = lesson.quizzes && lesson.quizzes.length > 0 ? lesson.quizzes : [lesson.quiz];
    assert.equal(ov.quiz.options.length, srcQuizzes[0].options.length, `Quiz 1 option count mismatch on ${lesson.id}`);
    if (srcQuizzes[1]) {
      assert.equal(ov.extraQuiz.options.length, srcQuizzes[1].options.length, `Quiz 2 option count mismatch on ${lesson.id}`);
    }
  }

  for (const lesson of ADVANCED_LESSONS) {
    const ov = ADVANCED_LESSONS_EN[lesson.id];
    assert.ok(ov, `Missing ADVANCED_LESSONS_EN entry for ${lesson.id}`);
    assertNoPersianInLessonOverlay(lesson.id, ov);
    const srcQuizzes = lesson.quizzes && lesson.quizzes.length > 0 ? lesson.quizzes : [lesson.quiz];
    assert.equal(ov.quiz.options.length, srcQuizzes[0].options.length, `Quiz 1 option count mismatch on ${lesson.id}`);
    if (srcQuizzes[1]) {
      assert.equal(ov.extraQuiz.options.length, srcQuizzes[1].options.length, `Quiz 2 option count mismatch on ${lesson.id}`);
    }
  }
});

test('all 36 lessons have no double-numbered traceSteps and no Persian in code/hint fields', () => {
  const langs = ['python', 'javascript', 'typescript', 'go', 'rust'] as const;
  for (const [lessons, enMap] of [
    [ZERO_TO_ONE_LESSONS, BEGINNER_LESSONS_EN],
    [ADVANCED_LESSONS, ADVANCED_LESSONS_EN],
  ] as const) {
    for (const lesson of lessons) {
      const ov = enMap[lesson.id];
      for (const tr of ov.traceSteps) {
        assert.ok(!/^\d+[\.\)]\s/.test(tr.step), `Double-numbered EN traceStep in ${lesson.id}: "${tr.step}"`);
      }
      for (const lang of langs) {
        const lc = lesson.byLanguage[lang];
        for (const field of ['codeSnippet', 'snippetOutput', 'exampleHint', 'hint', 'referenceSolution'] as const) {
          assert.ok(
            !PERSIAN_RE.test(lc[field] ?? ''),
            `Persian leak in code field ${lesson.id}:${lang}.${field}`,
          );
        }
      }
    }
  }
});

test('chapterExamsEn covers all 9 chapter exams with zero Persian leaks and aligned question options', () => {
  const allChapters = [...BEGINNER_CHAPTERS, ...ADVANCED_CHAPTERS];
  assert.equal(allChapters.length, 9);
  for (const ch of allChapters) {
    const ex = CHAPTER_EXAMS[ch.id];
    const en = CHAPTER_EXAMS_EN[ch.id];
    assert.ok(ex, `Missing CHAPTER_EXAMS entry for ${ch.id}`);
    assert.ok(en, `Missing CHAPTER_EXAMS_EN entry for ${ch.id}`);
    assert.ok(!PERSIAN_RE.test(en.title + en.subtitle + en.taskTitle + en.taskDesc), `Persian leak in EN exam ${ch.id}`);
    for (const q of ex.questions) {
      const qEn = en.questions[q.id];
      assert.ok(qEn, `Missing EN exam question ${q.id}`);
      assert.equal(qEn.options.length, q.options.length, `Option count mismatch on exam question ${q.id}`);
      assert.ok(
        !PERSIAN_RE.test(qEn.question + qEn.explanation + qEn.options.join(' ')),
        `Persian leak in EN exam question ${q.id}`,
      );
    }
    if (en.starterCode) {
      for (const [lang, code] of Object.entries(en.starterCode)) {
        assert.ok(!PERSIAN_RE.test(code ?? ''), `Persian leak in EN exam starterCode ${ch.id}:${lang}`);
      }
    }
  }
});

test('translateErrorToPersian gives explicit boolean-casing guidance for True/False typos', () => {
  const jsTip = translateErrorToPersian('ReferenceError: True is not defined', 'javascript');
  assert.match(jsTip, /حروف کوچک/);
  assert.match(jsTip, /true/);

  const pyTip = translateErrorToPersian('NameError: true is not defined', 'python');
  assert.match(pyTip, /بزرگ/);
  assert.match(pyTip, /True/);
});
