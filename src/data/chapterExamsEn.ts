import type { BeginnerLanguage } from '../utils/beginnerEvaluator';

export interface ExamQuestionEn {
  question: string;
  options: string[];
  explanation: string;
}

export interface ChapterExamEnOverlay {
  title: string;
  subtitle: string;
  questions: Record<string, ExamQuestionEn>;
  taskTitle: string;
  taskDesc: string;
  starterCode?: Partial<Record<BeginnerLanguage, string>>;
}

export const CHAPTER_EXAMS_EN: Record<string, ChapterExamEnOverlay> = {
  'beg-ch-1': {
    title: 'Chapter 1 Exam: Variables & Strings',
    subtitle:
      'Before moving on to math operators and type casting, prove you have mastered printing, data types, formatting, and string methods.',
    questions: {
      'beg-ch-1-q1': {
        question: 'If name = "  ali ", what is the result of trimming spaces and converting to uppercase?',
        options: ['"ALI"', '"  ALI "', '"ali"'],
        explanation:
          'strip/trim removes leading and trailing spaces, and upper/toUpperCase converts all letters to uppercase.',
      },
      'beg-ch-1-q2': {
        question: 'Which value is a String and cannot be added mathematically without casting first?',
        options: ['42', '"42"', '42.0'],
        explanation:
          'Anything wrapped in quotes ("...") is a string, even if it looks like a number.',
      },
      'beg-ch-1-q3': {
        question: 'Which statement is true about string methods (.strip / .trim / .lower)?',
        options: [
          'They automatically mutate the original variable in place',
          'They return a new cleaned string without changing the original',
          'They only work on integers',
        ],
        explanation:
          'In Python and JS/TS strings are immutable, so you must return or store the method result.',
      },
    },
    taskTitle: 'Build User Badge (format_badge)',
    taskDesc:
      'Write format_badge(name, level) that trims leading/trailing spaces from name, uppercases it, and joins it with # followed by level.',
    starterCode: {
      python: 'def format_badge(name, level):\n    # Trim spaces, uppercase name, join with # and level\n    return ""',
      javascript: 'function formatBadge(name, level) {\n  // Trim spaces, uppercase name, join with # and level\n  return "";\n}',
    },
  },
  'beg-ch-2': {
    title: 'Chapter 2 Exam: Type Casting, Math & Comparisons',
    subtitle: 'Check your mastery of string-to-number casting, integer division, modulo (%), and comparisons.',
    questions: {
      'beg-ch-2-q1': {
        question: 'If x = "10" and y = 5, why is adding them directly without casting dangerous?',
        options: [
          'The result can become the string "105" or raise a TypeError instead of 15',
          'The + operator does not work on strings',
          'The number 5 becomes zero',
        ],
        explanation:
          'Adding text and a number concatenates strings or throws a TypeError; convert the string to a number first.',
      },
      'beg-ch-2-q2': {
        question: 'What are the integer quotient and remainder of 17 divided by 5, respectively?',
        options: ['3 and 2', '3.4 and 2', '2 and 3'],
        explanation: 'Three times 5 equals 15 (integer quotient 3), leaving a remainder of 2.',
      },
      'beg-ch-2-q3': {
        question: 'What are the results of (8 >= 8) and (4 != 4), respectively?',
        options: ['True and False', 'False and True', 'Both False'],
        explanation: '8 is greater than or equal to 8 (true), and 4 is not unequal to 4 (false).',
      },
    },
    taskTitle: 'Pack Items (calc_packs)',
    taskDesc:
      'Given total items as a string (items_str) and each box capacity (pack_size), return a 2-item list: [full_packs, leftover_items].',
    starterCode: {
      python: 'def calc_packs(items_str, pack_size):\n    # 1. Convert string to integer\n    # 2. Return [full packs, remainder]\n    return [0, 0]',
    },
  },
  'beg-ch-3': {
    title: 'Chapter 3 Exam: Conditionals & Lists',
    subtitle: 'Assess your grasp of if-statements, logical operators (AND/OR), 0-based indexing, and list slicing.',
    questions: {
      'beg-ch-3-q1': {
        question: 'In the array ["A", "B", "C", "D"], what are index 1 and the last element?',
        options: ['"A" and "C"', '"B" and "D"', '"B" and "C"'],
        explanation: 'Indexing always starts at 0, so index 1 is "B" and the last element is "D".',
      },
      'beg-ch-3-q2': {
        question: 'If a condition should pass only when "the user is logged in AND has an active plan", which operator do you use?',
        options: ['OR (||)', 'AND (&&)', 'NOT (!)'],
        explanation: 'AND (&&) is true only when both sides are true at the same time.',
      },
      'beg-ch-3-q3': {
        question: 'Before reading the first and last element of a list, what should you check first?',
        options: [
          'That the list has length at least 1 or 2',
          'That the sum of numbers is non-negative',
          'That the last number is even',
        ],
        explanation: 'Accessing elements on an empty list causes an error or undefined; always guard on length first.',
      },
    },
    taskTitle: 'Check Endpoints (check_endpoints)',
    taskDesc:
      'Given a list of scores and min_score, return true if the list has at least 2 items AND both the first and last scores are >= min_score; otherwise return false.',
    starterCode: {
      python: 'def check_endpoints(scores, min_score):\n    # Ensure len >= 2 and both first & last >= min_score\n    return False',
    },
  },
  'beg-ch-4': {
    title: 'Chapter 4 Exam: Loops & Flow Control',
    subtitle: 'Test your command of iteration, accumulator variables, and clean use of continue and break.',
    questions: {
      'beg-ch-4-q1': {
        question: 'What is the difference between break and continue inside a loop?',
        options: [
          'break exits the entire loop, while continue skips to the next iteration',
          'continue stops the entire loop, while break skips every other item',
          'There is no difference',
        ],
        explanation: 'break exits the loop immediately, whereas continue skips the rest of the current pass.',
      },
      'beg-ch-4-q2': {
        question: 'Why must total = 0 be declared outside the loop when summing a list?',
        options: [
          'To make the code shorter',
          'Because declaring it inside resets it to 0 on every iteration',
          'Because variables cannot be defined inside loops',
        ],
        explanation: 'An accumulator must live outside the loop so it retains the running sum across iterations.',
      },
      'beg-ch-4-q3': {
        question: 'Which mistake in a while loop can cause an infinite loop?',
        options: [
          'Forgetting to update the condition variable inside the loop body',
          'Using print inside the loop',
          'Having fewer than 5 iterations',
        ],
        explanation: 'A while loop runs as long as its condition stays true, so the control variable must move toward termination.',
      },
    },
    taskTitle: 'Sum Until Zero (sum_until_stop)',
    taskDesc:
      'Loop over nums: stop immediately with break when you hit 0; skip negative numbers with continue; sum all positive numbers and return the total.',
  },
  'beg-ch-5': {
    title: 'Beginner Final Exam (Chapter 5): Functions',
    subtitle: 'Pass this final beginner exam to prove your mastery of functions, default parameters, and scope — and unlock the Advanced tier!',
    questions: {
      'beg-ch-5-q1': {
        question: 'What is the key difference between return and print/console.log inside a function?',
        options: [
          'return hands back a real value for further use; print only displays it',
          'print saves the value while return erases it',
          'They do the exact same thing',
        ],
        explanation: 'Functions that only print return None/undefined, so callers cannot compute with their output.',
      },
      'beg-ch-5-q2': {
        question: 'When a parameter has a default value (e.g., fee=5), when is 5 used?',
        options: [
          'Always, even when the second argument is passed',
          'Only when the caller omits the second argument',
          'Only when the list is empty',
        ],
        explanation: 'Default values kick in only when the corresponding argument is not provided.',
      },
      'beg-ch-5-q3': {
        question: 'Where is a local variable defined inside a function accessible?',
        options: [
          'Across every file in the project',
          'Only inside that function’s scope',
          'It persists permanently after the program exits',
        ],
        explanation: 'Local variables live inside their function and cannot be accessed from outside.',
      },
    },
    taskTitle: 'Calculate Bill with Default Fee (calc_bill)',
    taskDesc:
      'Write calc_bill(amounts, fee=5): if amounts is empty or the positive sum is <= 0, return 0; otherwise return the sum of positive amounts plus fee.',
    starterCode: {
      python: 'def calc_bill(amounts, fee=5):\n    # Sum positive amounts + fee (return 0 if empty or non-positive)\n    return 0',
    },
  },
  'adv-ch-1': {
    title: 'Advanced Chapter 1 Exam: Dictionaries & Transforms',
    subtitle: 'Evaluate your mastery of objects/dictionaries, nested data, and Map/Filter/Reduce pipelines.',
    questions: {
      'adv-ch-1-q1': {
        question: 'What is the main advantage of safe lookup with get(key, default) or ?? 0?',
        options: [
          'It speeds up internet requests',
          'It prevents KeyError or NaN when a key is missing',
          'It automatically deletes old keys',
        ],
        explanation: 'A safe default keeps your program running cleanly instead of crashing on absent keys.',
      },
      'adv-ch-1-q2': {
        question: 'If you keep the original array untouched and build a new array of matching items, which principle are you following?',
        options: ['Immutability', 'Infinite Loop', 'Global Scope'],
        explanation: 'Clean functions avoid mutating input arguments and return new data structures instead.',
      },
      'adv-ch-1-q3': {
        question: 'Why should you always pass an explicit initial accumulator (such as 0) to reduce?',
        options: [
          'So an empty array cleanly returns 0 instead of throwing an error',
          'So the first item is counted twice',
          'Purely for visual formatting',
        ],
        explanation: 'Calling reduce on an empty array without an initial value raises a TypeError.',
      },
    },
    taskTitle: 'Total VIP Spend (total_vip_spend)',
    taskDesc:
      'Given a list of orders where each order has tier, price, and qty, return the total spend (price * qty) for orders where tier equals "vip".',
    starterCode: {
      python: 'def total_vip_spend(orders):\n    # Include only orders where tier == "vip"\n    return 0',
    },
  },
  'adv-ch-2': {
    title: 'Advanced Chapter 2 Exam: Sorting, Strings & Matrices',
    subtitle: 'Combine filtering, descending object sorting, and text cleanup to produce a clean report.',
    questions: {
      'adv-ch-2-q1': {
        question: 'In JavaScript and TypeScript, what does calling .sort() without copying the array first do?',
        options: [
          'It mutates the original array in place — prefer copying or calling it after .filter()',
          'It always returns a brand-new array',
          'It only sorts strings',
        ],
        explanation: 'JS .sort() mutates in place, unlike Python’s sorted() which returns a new list.',
      },
      'adv-ch-2-q2': {
        question: 'When checking multiple rules for validation or search, which approach stays most readable?',
        options: [
          'Breaking checks into clear steps and normalizing strings before comparing',
          'Writing 10 nested ifs on one line',
          'Printing the error and ignoring the return value',
        ],
        explanation: 'Clear step-by-step checks make logic much easier to read, test, and maintain.',
      },
      'adv-ch-2-q3': {
        question: 'When traversing a matrix (list of lists), what is the standard order of nested loops?',
        options: [
          'Outer loop over rows, inner loop over cells in each row',
          'A single loop over the first column only',
          'Always print the last row first',
        ],
        explanation: 'Each item of the outer array is a row, and the inner loop visits each cell inside it.',
      },
    },
    taskTitle: 'Top Exam Scorers (high_scorers)',
    taskDesc:
      'Given students (with name and score) and min_score, filter students with score >= min_score, sort descending by score, and return their trimmed names.',
    starterCode: {
      python: 'def high_scorers(students, min_score):\n    # Filter >= min_score, sort desc by score, return trimmed names\n    return []',
    },
  },
  'adv-ch-3': {
    title: 'Advanced Chapter 3 Exam: Sets, Frequency & Grouping',
    subtitle: 'Test your use of hash tables (dict/object/Set) for frequency counting and O(1) lookups.',
    questions: {
      'adv-ch-3-q1': {
        question: 'What is the main advantage of a Set over repeatedly searching an array?',
        options: [
          'Membership lookup in a Set is O(1) — much faster than O(n) in an array',
          'A Set always reverses element order',
          'A Set stores only negative numbers',
        ],
        explanation: 'Sets use hashing so existence checks happen in constant time.',
      },
      'adv-ch-3-q2': {
        question: 'To remove duplicates while preserving original order, which combination works best?',
        options: [
          'Track seen items in a Set and append unseen items to an output list',
          'Simply sort the list',
          'Delete every second element',
        ],
        explanation: 'The Set guarantees fast duplicate checks while the output array keeps first-appearance order.',
      },
      'adv-ch-3-q3': {
        question: 'What data structure drives the Frequency Map pattern for counting words?',
        options: [
          'A dictionary / object mapping each word to its count',
          'Two nested loops per word',
          'A single boolean flag',
        ],
        explanation: 'A frequency map counts every occurrence in a single O(n) pass.',
      },
    },
    taskTitle: 'Most Frequent Tag (most_frequent_tag)',
    taskDesc:
      'Given a list of tag strings, find and return the most frequent tag. Return an empty string "" if the list is empty.',
    starterCode: {
      python: 'def most_frequent_tag(tags):\n    # Count each tag with a dictionary and return the most frequent\n    return ""',
    },
  },
  'adv-ch-4': {
    title: 'Advanced Final Exam (Chapter 4): Engineering Patterns',
    subtitle: 'GODWAP capstone exam — combine Guard Clauses, transaction validation, and a real state engine.',
    questions: {
      'adv-ch-4-q1': {
        question: 'How does the Guard Clause (early exit) pattern help at the top of a function?',
        options: [
          'It rejects invalid or edge cases early so the main logic stays flat and readable',
          'It slows down typing',
          'It hides every error silently',
        ],
        explanation: 'Handling edge cases up front avoids deeply nested if-blocks in the main body.',
      },
      'adv-ch-4-q2': {
        question: 'What time complexity does the Two Pointers pattern usually achieve on a sorted array?',
        options: ['O(n²)', 'O(n)', 'O(2ⁿ)'],
        explanation: 'Two pointers walk inward from both ends to finish in a single linear O(n) pass.',
      },
      'adv-ch-4-q3': {
        question: 'In a Wallet Engine, why must withdrawals exceeding the balance be rejected?',
        options: [
          'To protect the system invariant so the balance never goes negative',
          'Because adding positive numbers is harder',
          'So the balance always doubles',
        ],
        explanation: 'Enforcing invariants like non-negative balances is the heart of reliable backend logic.',
      },
    },
    taskTitle: 'Financial Wallet Engine (process_wallet)',
    taskDesc:
      'Given transactions txs (with type and amount) and optional initial_balance=0: ignore any tx with amount <= 0; add deposits to balance; only subtract withdraws when balance >= amount.',
  },
};
