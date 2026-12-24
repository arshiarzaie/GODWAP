import assert from 'node:assert/strict';
import test from 'node:test';
import { CHALLENGE_EXTRAS } from './challengeExtras';
import { NO_AI_CHALLENGES, NO_AI_MODES, runCustomChallengeInput } from './noAiChallenges';

test('NO_AI_MODES covers all 4 tracks with targetAudience metadata and exact counts', () => {
  assert.equal(NO_AI_MODES.length, 4);
  for (const mode of NO_AI_MODES) {
    assert.ok(mode.targetAudience.trim().length > 0, `Missing targetAudience for ${mode.id}`);
  }

  const byMode = NO_AI_CHALLENGES.reduce<Record<string, number>>((acc, ch) => {
    acc[ch.mode] = (acc[ch.mode] ?? 0) + 1;
    return acc;
  }, {});

  assert.equal(NO_AI_CHALLENGES.length, 36);
  assert.equal(byMode.debug, 8);
  assert.equal(byMode.challenge, 10);
  assert.equal(byMode.data, 8);
  assert.equal(byMode.project, 10);
});

test('Every No-AI challenge has complete metadata, fails on skeleton/buggy starter, and passes in JS and Python', () => {
  for (const ch of NO_AI_CHALLENGES) {
    const extra = CHALLENGE_EXTRAS[ch.id];
    assert.ok(extra, `Missing CHALLENGE_EXTRAS for ${ch.id}`);
    assert.ok(extra.edgeCases.length >= 2, `${ch.id} should document at least 2 edge cases`);
    assert.ok(extra.complexity.length > 0, `${ch.id} missing Big-O complexity`);
    assert.ok(extra.analogousPattern.codePy && extra.analogousPattern.codeJs, `${ch.id} missing analogousPattern`);
    assert.ok(ch.testPreviews.length >= 3, `${ch.id} missing testPreviews`);

    // Skeleton (or buggy starter in debug track) must not pass automated tests
    const pySkelResult = ch.evaluate(extra.skeletonPy, 'python');
    assert.equal(pySkelResult.allPassed, false, `${ch.id} Python skeleton/buggy code unexpectedly passed!`);
    const jsSkelResult = ch.evaluate(extra.skeletonJs, 'javascript');
    assert.equal(jsSkelResult.allPassed, false, `${ch.id} JS skeleton/buggy code unexpectedly passed!`);

    // Reference solutions must pass 100% of test cases in both Python & JavaScript
    const jsRes = ch.evaluate(extra.referenceSolution, 'javascript');
    assert.equal(
      jsRes.allPassed,
      true,
      `${ch.id} JS referenceSolution failed: ${jsRes.stdout} | ${JSON.stringify(jsRes.tests)}`,
    );

    const pyRes = ch.evaluate(extra.referenceSolutionPy, 'python');
    assert.equal(
      pyRes.allPassed,
      true,
      `${ch.id} Python referenceSolutionPy failed: ${pyRes.stdout} | ${JSON.stringify(pyRes.tests)}`,
    );
  }
});

test('runCustomChallengeInput executes custom JSON inputs cleanly across Challenge, Data, and System tracks', () => {
  const sumCh = NO_AI_CHALLENGES.find((c) => c.id === 'ch-sum-positives')!;
  const extraSum = CHALLENGE_EXTRAS[sumCh.id];
  const customPy = runCustomChallengeInput(sumCh, extraSum.referenceSolutionPy, '[10, -4, 5]', 'python');
  assert.equal(customPy.ok, true);
  assert.equal(customPy.outputSummary, '15');

  const twoSumCh = NO_AI_CHALLENGES.find((c) => c.id === 'ch-two-sum')!;
  const extraTwoSum = CHALLENGE_EXTRAS[twoSumCh.id];
  const customJs = runCustomChallengeInput(twoSumCh, extraTwoSum.referenceSolution, '[[1, 4, 6], 7]', 'javascript');
  assert.equal(customJs.ok, true);
  assert.equal(customJs.outputSummary, '[0,2]');

  const topPerf = NO_AI_CHALLENGES.find((c) => c.id === 'dt-top-performers')!;
  const extraTopPerf = CHALLENGE_EXTRAS[topPerf.id];
  const customDataPy = runCustomChallengeInput(
    topPerf,
    extraTopPerf.referenceSolutionPy,
    '[[{"name":"Ali","xp":80},{"name":"Sara","xp":95},{"name":"Reza","xp":90}], 2]',
    'python',
  );
  assert.equal(customDataPy.ok, true);
  assert.equal(customDataPy.outputSummary, '["Sara","Reza"]');

  const lruCh = NO_AI_CHALLENGES.find((c) => c.id === 'pj-lru-cache')!;
  const extraLru = CHALLENGE_EXTRAS[lruCh.id];
  const customLruJs = runCustomChallengeInput(
    lruCh,
    extraLru.referenceSolution,
    '[2, [["put","x",1],["put","y",2],["get","x"],["put","z",3],["get","y"],["get","z"]]]',
    'javascript',
  );
  assert.equal(customLruJs.ok, true);
  assert.equal(customLruJs.outputSummary, '[1,-1,3]');

  const invalidJson = runCustomChallengeInput(sumCh, extraSum.referenceSolutionPy, '{bad json', 'python');
  assert.equal(invalidJson.ok, false);
  assert.ok(invalidJson.friendlyTip);
});

test('Every No-AI mode and challenge has English metadata and dedicated Go/Rust signatures and skeletons', async () => {
  const { GO_RUST_CHALLENGE_META, NO_AI_CHALLENGES_EN, NO_AI_MODES_EN } = await import('./noAiChallengesEn');

  for (const mode of NO_AI_MODES) {
    const enMode = NO_AI_MODES_EN[mode.id];
    assert.ok(enMode?.title && enMode?.subtitle && enMode?.targetAudience, `Missing EN mode text for ${mode.id}`);
  }

  for (const ch of NO_AI_CHALLENGES) {
    const en = NO_AI_CHALLENGES_EN[ch.id];
    assert.ok(en, `Missing English metadata for ${ch.id}`);
    assert.ok(en.title.length > 0 && en.desc.length > 0 && en.hint.length > 0, `Incomplete EN metadata for ${ch.id}`);

    const gr = GO_RUST_CHALLENGE_META[ch.id];
    assert.ok(gr, `Missing Go/Rust metadata for ${ch.id}`);
    assert.ok(gr.signatureGo.startsWith('func '), `${ch.id} invalid Go signature`);
    assert.ok(gr.signatureRust.startsWith('fn '), `${ch.id} invalid Rust signature`);

    const goRes = ch.evaluate(gr.skeletonGo, 'go');
    assert.equal(goRes.allPassed, false, `${ch.id} Go skeleton unexpectedly passed!`);
    const rsRes = ch.evaluate(gr.skeletonRust, 'rust');
    assert.equal(rsRes.allPassed, false, `${ch.id} Rust skeleton unexpectedly passed!`);
  }

  // Verify real Go & Rust solutions evaluate cleanly through challenge runners
  const twoSum = NO_AI_CHALLENGES.find((c) => c.id === 'ch-two-sum')!;
  const rsTwoSum = twoSum.evaluate(
    `use std::collections::HashMap;
fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
    let mut seen = HashMap::new();
    for (i, &n) in nums.iter().enumerate() {
        let need = target - n;
        if seen.contains_key(&need) {
            return vec![seen[&need], i as i32];
        }
        seen.insert(n, i as i32);
    }
    vec![]
}`,
    'rust',
  );
  assert.equal(rsTwoSum.allPassed, true, `Rust two_sum failed: ${rsTwoSum.stdout}`);

  const brackets = NO_AI_CHALLENGES.find((c) => c.id === 'ch-valid-brackets')!;
  const goBrackets = brackets.evaluate(
    `func isValidBrackets(s string) bool {
    pairs := map[string]string{")": "(", "]": "[", "}": "{"}
    open := map[string]bool{"(": true, "[": true, "{": true}
    stack := []string{}
    for _, ch := range s {
        if open[ch] {
            stack = append(stack, ch)
        } else if expected, ok := pairs[ch]; ok {
            if len(stack) == 0 || stack[len(stack)-1] != expected {
                return false
            }
            stack = stack[:len(stack)-1]
        }
    }
    return len(stack) == 0
}`,
    'go',
  );
  assert.equal(goBrackets.allPassed, true, `Go isValidBrackets failed: ${goBrackets.stdout}`);
});

