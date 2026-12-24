import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateBeginnerFunction,
  evaluateScriptStdout,
  evaluateScriptVariables,
  stripTypeScriptTypes,
  translateErrorToPersian,
} from './beginnerEvaluator';

test('Python stdout evaluation captures print output cleanly', () => {
  const res = evaluateScriptStdout('print("Salam CodeVibe")', 'python', [
    {
      label: 'چاپ پیام',
      validate: (logs) => ({
        passed: logs.some((l) => l.includes('Salam')),
        detail: logs.join(' | '),
      }),
    },
  ]);
  assert.equal(res.allPassed, true);
  assert.deepEqual(res.logs, ['Salam CodeVibe']);
});

test('JavaScript stdout evaluation captures console.log output', () => {
  const res = evaluateScriptStdout('console.log("Salam CodeVibe");', 'javascript', [
    {
      label: 'چاپ پیام',
      validate: (logs) => ({
        passed: logs.some((l) => l.includes('Salam')),
        detail: logs.join(' | '),
      }),
    },
  ]);
  assert.equal(res.allPassed, true);
});

test('TypeScript variable stripping handles typed declarations', () => {
  const stripped = stripTypeScriptTypes('let age: number = 22;\nconst city: string = "Tehran";\nconst ok: boolean = true;');
  assert.equal(stripped.includes(': number'), false);
  const res = evaluateScriptVariables(
    'let age: number = 22;\nconst city: string = "Tehran";',
    'typescript',
    [
      {
        name: 'age',
        label: 'سن عدد صحیح است',
        validate: (v, exists) => ({ passed: exists && Number.isInteger(v), detail: String(v) }),
      },
      {
        name: 'city',
        label: 'شهر رشته است',
        validate: (v, exists) => ({ passed: exists && typeof v === 'string', detail: String(v) }),
      },
    ],
  );
  assert.equal(res.allPassed, true);
});

test('Python variable evaluation supports int, float, str, bool', () => {
  const code = `
age = 20
price = 45.5
name = "Ali"
is_open = True
`;
  const res = evaluateScriptVariables(code, 'python', [
    { name: 'age', label: 'age', validate: (v) => ({ passed: v === 20, detail: String(v) }) },
    { name: 'price', label: 'price', validate: (v) => ({ passed: v === 45.5, detail: String(v) }) },
    { name: 'name', label: 'name', validate: (v) => ({ passed: v === 'Ali', detail: String(v) }) },
    { name: 'is_open', label: 'is_open', validate: (v) => ({ passed: v === true, detail: String(v) }) },
  ]);
  assert.equal(res.allPassed, true);
});

test('Python loop script runs and prints all items', () => {
  const code = `
total = 0
for i in range(1, 5):
    total += i
print(total)
`;
  const res = evaluateScriptStdout(code, 'python', [
    {
      label: 'جمع ۱ تا ۴',
      validate: (logs) => ({ passed: logs.includes('10'), detail: logs.join(',') }),
    },
  ]);
  assert.equal(res.allPassed, true);
});

test('Function evaluation works in Python, JavaScript, and TypeScript', () => {
  const pyRes = evaluateBeginnerFunction(
    `def calc_discount(price, is_vip):\n    if is_vip:\n        return price * 0.8\n    return price`,
    'python',
    ['calc_discount'],
    [
      { label: 'VIP', input: [100, true], expected: 80, multiArg: true },
      { label: 'Normal', input: [100, false], expected: 100, multiArg: true },
    ],
  );
  assert.equal(pyRes.allPassed, true);

  const tsRes = evaluateBeginnerFunction(
    `function calcDiscount(price: number, isVip: boolean): number {\n  if (isVip) return price * 0.8;\n  return price;\n}`,
    'typescript',
    ['calcDiscount'],
    [
      { label: 'VIP', input: [100, true], expected: 80, multiArg: true },
      { label: 'Normal', input: [100, false], expected: 100, multiArg: true },
    ],
  );
  assert.equal(tsRes.allPassed, true);
});

import { runGoScript, runRustScript } from './goRustRunner';
import { runJsScript, runPythonScript } from './beginnerEvaluator';

test('translateErrorToPersian gives beginner-friendly Persian guidance', () => {
  const tip = translateErrorToPersian('ReferenceError: hello is not defined', 'javascript');
  assert.match(tip, /hello/);
  assert.match(tip, /گیومه/);
});

test('Go runner supports if/else-if comma-ok map lookup chains without duplicate declarations', () => {
  const code = `
package main
import "fmt"

func isValid(s string) bool {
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
}

func main() {
    a := isValid("({[]})")
    b := isValid("([)]")
    fmt.Println(a, b)
}
`;
  const res = runGoScript(code, ['a', 'b']);
  assert.equal(res.error, undefined);
  assert.equal(res.vars.a, true);
  assert.equal(res.vars.b, false);
  assert.deepEqual(res.logs, ['true false']);
});

test('Rust runner supports tuple .iter().enumerate() destructuring and &key map indexing', () => {
  const code = `
use std::collections::HashMap;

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
}

fn main() {
    let ans = two_sum(vec![2, 7, 11, 15], 9);
    println!("{:?}", ans);
}
`;
  const res = runRustScript(code, ['ans']);
  assert.equal(res.error, undefined);
  assert.deepEqual(res.vars.ans, [0, 1]);
  assert.deepEqual(res.logs, ['[0,1]']);
});

test('All 5 language runners execute typical Sandbox/VS Code scripts cleanly', () => {
  const py = runPythonScript('orders = [45, 70, 35, 90]\ntotal = sum(orders)\nprint("Total:", total)');
  assert.equal(py.error, undefined);
  assert.deepEqual(py.logs, ['Total: 240']);

  const js = runJsScript('const orders = [45, 70, 35, 90];\nconsole.log("Total:", orders.reduce((a, b) => a + b, 0));', 'javascript');
  assert.equal(js.error, undefined);
  assert.deepEqual(js.logs, ['Total: 240']);

  const ts = runJsScript('const orders: number[] = [45, 70, 35, 90];\nconst total: number = orders.reduce((a, b) => a + b, 0);\nconsole.log("Total:", total);', 'typescript');
  assert.equal(ts.error, undefined);
  assert.deepEqual(ts.logs, ['Total: 240']);

  const go = runGoScript('package main\nimport "fmt"\nfunc main() {\n  orders := []int{45, 70, 35, 90}\n  total := 0\n  for _, n := range orders {\n    total += n\n  }\n  fmt.Println("Total:", total)\n}');
  assert.equal(go.error, undefined);
  assert.deepEqual(go.logs, ['Total: 240']);

  const rs = runRustScript('fn main() {\n  let orders = vec![45, 70, 35, 90];\n  let mut total = 0;\n  for n in &orders {\n    total += n;\n  }\n  println!("Total: {}", total);\n}');
  assert.equal(rs.error, undefined);
  assert.deepEqual(rs.logs, ['Total: 240']);
});

