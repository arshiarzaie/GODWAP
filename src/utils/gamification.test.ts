import assert from 'node:assert/strict';
import test from 'node:test';
import { PLAYGROUND_LEVELS } from '../data/playgroundLevels';
import {
  ACHIEVEMENTS,
  computePlaygroundStars,
  EMPTY_DAILY_ACTIVITY,
  evaluateAchievements,
  getDailyQuests,
  getRankInfo,
  getRecentActivityDays,
  simulatePlaygroundLevel,
  validateBackupPayload,
} from './gamification';

test('getRankInfo computes level boundaries and percentages accurately', () => {
  const start = getRankInfo(0);
  assert.equal(start.current.level, 1);
  assert.equal(start.progressPct, 0);
  assert.equal(start.xpRemaining, 75);

  const mid = getRankInfo(100);
  assert.equal(mid.current.level, 2);
  assert.equal(mid.next?.level, 3);
  assert.equal(mid.xpRemaining, 100);
  assert.equal(mid.progressPct, 20);

  const max = getRankInfo(2500);
  assert.equal(max.current.level, 7);
  assert.equal(max.next, null);
  assert.equal(max.progressPct, 100);
});

test('computePlaygroundStars rewards optimal, near-optimal, and longer solutions', () => {
  assert.equal(computePlaygroundStars(5, 5), 3);
  assert.equal(computePlaygroundStars(4, 5), 3);
  assert.equal(computePlaygroundStars(6, 5), 2);
  assert.equal(computePlaygroundStars(7, 5), 2);
  assert.equal(computePlaygroundStars(8, 5), 1);
});

test('all 24 PLAYGROUND_LEVELS are solvable using their suggestedBlocks', () => {
  assert.equal(PLAYGROUND_LEVELS.length, 24);
  for (const level of PLAYGROUND_LEVELS) {
    assert.ok(level.suggestedBlocks.length <= 20, `${level.id} exceeds 20 block limit`);
    const result = simulatePlaygroundLevel(level, level.suggestedBlocks);
    assert.equal(
      result.success,
      true,
      `Level ${level.id} failed simulation: ${JSON.stringify(result)}`,
    );
  }
});

test('evaluateAchievements unlocks expected badges from progress snapshot', () => {
  const base = evaluateAchievements({
    xp: 0,
    streakDays: 0,
    solvedChallenges: [],
    completedPlayground: [],
    completedMilestones: [],
    playgroundStars: {},
    pomodorosCompleted: 0,
    sandboxRuns: 0,
    totalPlaygroundLevels: 24,
    totalNoAiChallenges: 18,
    beginnerLessonIds: ['b1', 'b2'],
    advancedLessonIds: ['a1'],
  });
  assert.equal(base.length, ACHIEVEMENTS.length);
  assert.equal(base.filter((a) => a.unlocked).length, 0);

  const active = evaluateAchievements({
    xp: 350,
    streakDays: 3,
    solvedChallenges: ['c1', 'c2', 'c3', 'c4', 'c5'],
    completedPlayground: ['r1', 'r2', 'r3'],
    completedMilestones: ['b1:python', 'b2:python', 'a1:python'],
    playgroundStars: { r1: 3, r2: 3, r3: 3, r4: 3, r5: 3 },
    pomodorosCompleted: 1,
    sandboxRuns: 3,
    totalPlaygroundLevels: 24,
    totalNoAiChallenges: 18,
    beginnerLessonIds: ['b1', 'b2'],
    advancedLessonIds: ['a1'],
  });
  const unlockedIds = new Set(active.filter((a) => a.unlocked).map((a) => a.def.id));
  assert.ok(unlockedIds.has('first-spark'));
  assert.ok(unlockedIds.has('no-ai-veteran'));
  assert.ok(unlockedIds.has('star-optimizer'));
  assert.ok(unlockedIds.has('tier-unlocker'));
  assert.ok(unlockedIds.has('polyglot-advanced'));
  assert.ok(unlockedIds.has('sandbox-explorer'));
  assert.ok(unlockedIds.has('cafe-regular'));
  assert.ok(unlockedIds.has('deep-focus'));
  assert.ok(!unlockedIds.has('galaxy-master'));
});

test('getDailyQuests marks completion and claimed states properly', () => {
  const quests0 = getDailyQuests(EMPTY_DAILY_ACTIVITY, []);
  assert.equal(quests0.length, 3);
  assert.ok(quests0.every((q) => !q.completed && !q.claimed));

  const quests1 = getDailyQuests(
    { lessons: 1, challenges: 0, playground: 1, sandboxRuns: 1, pomodoros: 0 },
    ['q-study'],
  );
  const byId = new Map(quests1.map((q) => [q.id, q]));
  assert.equal(byId.get('q-study')?.completed, true);
  assert.equal(byId.get('q-study')?.claimed, true);
  assert.equal(byId.get('q-playground')?.completed, true);
  assert.equal(byId.get('q-playground')?.claimed, false);
  assert.equal(byId.get('q-lab')?.completed, true);
});

test('validateBackupPayload rejects malformed JSON and sanitizes valid payloads', () => {
  assert.equal(validateBackupPayload(null).ok, false);
  assert.equal(validateBackupPayload({ progress: { xp: -10 } }).ok, false);
  assert.equal(validateBackupPayload({ progress: { xp: 100 } }).ok, false);

  const valid = validateBackupPayload({
    version: 1,
    exportedAt: '2026-12-22T00:00:00.000Z',
    progress: {
      xp: 120.7,
      solvedChallenges: ['c1', 'c1'],
      completedPlayground: ['rocket-1'],
      completedMilestones: ['z2o-1-print:python'],
      playgroundStars: { 'rocket-1': 3, invalid: 9 },
      landingVariant: 'classic',
    },
    sandboxDrafts: { python: 'print(1)' },
    vscodeDrafts: { rust: 'fn main() {}' },
    noAiDrafts: { 'ch-two-sum:python': 'def two_sum(a, b): return []' },
    customTracks: [{ id: 'custom-1', label: 'Go Track', milestones: [] }, { invalid: true }],
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.progress.xp, 120);
  assert.deepEqual(valid.data?.progress.solvedChallenges, ['c1']);
  assert.deepEqual(valid.data?.progress.playgroundStars, { 'rocket-1': 3 });
  assert.equal(valid.data?.progress.landingVariant, 'classic');
  assert.equal(valid.data?.sandboxDrafts?.python, 'print(1)');
  assert.equal(valid.data?.vscodeDrafts?.rust, 'fn main() {}');
  assert.equal(valid.data?.noAiDrafts?.['ch-two-sum:python'], 'def two_sum(a, b): return []');
  assert.equal(valid.data?.customTracks?.length, 1);
});

test('getRecentActivityDays generates 14 ordered day cells with accurate intensity levels', () => {
  const days = getRecentActivityDays(
    '2026-12-24',
    ['2026-12-24', '2026-12-22'],
    {
      '2026-12-24': { lessons: 2, challenges: 1, playground: 1, sandboxRuns: 0, pomodoros: 0 },
      '2026-12-23': { lessons: 0, challenges: 2, playground: 0, sandboxRuns: 0, pomodoros: 0 },
    },
    14,
  );
  assert.equal(days.length, 14);
  assert.equal(days[0].dateKey, '2026-12-11');
  assert.equal(days[13].dateKey, '2026-12-24');
  assert.equal(days[13].isToday, true);
  assert.equal(days[13].count, 4);
  assert.equal(days[13].level, 3);
  assert.equal(days[12].count, 2);
  assert.equal(days[12].level, 2);
  assert.equal(days[11].count, 1);
  assert.equal(days[11].level, 1);
  assert.equal(days[0].count, 0);
  assert.equal(days[0].level, 0);
});
