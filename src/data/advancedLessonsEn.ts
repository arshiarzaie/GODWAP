import type { LessonEnOverlay } from './beginnerLessonsEn';

export const ADVANCED_LESSONS_EN: Record<string, LessonEnOverlay> = {
  'adv-1-dict': {
    shortTitle: 'Dict & Object',
    title: 'Key-Value Structures (Dictionary / Object)',
    subtitle: 'How do we model real data like user profiles or store inventory?',
    analogy:
      'Think of a dictionary like a labeled coat check: instead of counting down a numbered row, you ask directly for ticket "tea" and get its value instantly.',
    explanation:
      'Dictionaries (Python), objects (JS/TS), maps (Go), and HashMaps (Rust) store key-value pairs for instant lookup. Always provide a safe default when a key might be missing.',
    keyRules: [
      'Look up values by key name (prices["tea"]), not numeric index.',
      'Use safe fallback access (dict.get(k, 0) in Python, obj[k] ?? 0 in JS/TS).',
      'In JavaScript, prefer ?? (nullish coalescing) over || so a real 0 value is preserved!',
    ],
    traceSteps: [
      { step: 'inventory = {"coffee": 5, "tea": 0}', state: 'Key-value map created' },
      { step: 'get_stock(inventory, "tea")', state: 'Found 0 → returns 0' },
      { step: 'get_stock(inventory, "cake")', state: 'Missing → safe default 0' },
    ],
    quiz: {
      question: 'Given prices = { "tea": 25 }, how do you look up the price of "tea"?',
      options: ['prices[0]', 'prices["tea"]', 'prices(tea)'],
      explanation: 'Bracket notation with the key string retrieves the stored value.',
    },
    extraQuiz: {
      question: 'In JS, if inventory[item] is 0, what does inventory[item] || 10 return?',
      options: ['10 (bug! || treats 0 as falsy)', '0', 'undefined'],
      explanation: 'Use ?? instead of || so valid 0 values are not overwritten.',
    },
    defaultTask: {
      taskTitle: 'Safely Read Inventory Stock',
      taskDesc: 'Write get_stock(inventory, item) returning the stock count for item, or 0 if it is missing.',
      steps: [
        'Use safe key lookup with a default value of 0.',
        'Return the resulting count.',
      ],
      pitfall: 'In JS, avoid inventory[item] || 0 when values could be negative or falsy — prefer ?? 0.',
    },
  },
  'adv-1b-nested': {
    shortTitle: 'Nested Data',
    title: 'Searching Nested Data (List of Objects)',
    subtitle: 'The exact shape returned by real APIs and databases.',
    analogy:
      'Think of a contact list where every card holds both a name and an age. You flip through the cards until you find the matching name.',
    explanation:
      'Most API responses are arrays of objects. Loop over the list, compare each item’s key against your target, return early on a match, and return None/null if nothing matched.',
    keyRules: [
      'Return immediately once you find the matching record.',
      'Return None / null after the loop finishes if no record matched.',
      'Always handle empty input lists gracefully.',
    ],
    traceSteps: [
      { step: 'users = [{"name": "Ali", "age": 22}]', state: 'List of user objects' },
      { step: 'Compare u["name"] == "Ali"', state: 'Match found → return 22' },
      { step: 'No match after loop', state: 'Return None / null' },
    ],
    quiz: {
      question: 'When no user matches the target name, what is the cleanest return value?',
      options: ['0', 'None (Python) / null (JS)', 'String "error"'],
      explanation: 'None / null clearly signals absence without confusing it with a real age like 0.',
    },
    extraQuiz: {
      question: 'What does JavaScript’s array.find(...) return when no item matches?',
      options: ['undefined', '[]', '-1'],
      explanation: 'Array.prototype.find returns undefined when no element satisfies the predicate.',
    },
    defaultTask: {
      taskTitle: 'Find User Age by Name',
      taskDesc: 'Write find_user_age(users, target_name) returning the matching user’s age, or None/null if not found.',
      steps: [
        'Loop through every user in users.',
        'If the user’s name matches target_name, return their age.',
        'After the loop, return None / null.',
      ],
      pitfall: 'Do not put return None inside the loop body — wait until every user has been checked!',
    },
  },
  'adv-2-transform': {
    shortTitle: 'Filter & Map',
    title: 'Filtering & Transforming Lists',
    subtitle: 'Replace verbose nested loops with crisp, expressive pipelines.',
    analogy:
      'First pull only the ripe apples from a crate (filter), then slice each one in half (map).',
    explanation:
      'filter keeps elements matching a rule; map transforms each kept element into a new value. Combining them keeps data transformations short and bug-free.',
    keyRules: [
      'filter can shrink the list length; map always keeps the same length as its input.',
      'Do not mutate the original input list while transforming it.',
      'Python uses list comprehensions ([x*2 for x in nums if x > 0]); JS uses .filter().map().',
    ],
    traceSteps: [
      { step: 'nums = [-2, 3, 0, 5]', state: 'Raw input' },
      { step: 'Filter n > 0', state: '[3, 5]' },
      { step: 'Map n * 2', state: '[6, 10]' },
    ],
    quiz: {
      question: 'What is the core difference between filter and map?',
      options: [
        'filter can reduce length; map transforms every element',
        'Both only sort the list',
        'map only works on strings',
      ],
      explanation: 'filter selects elements; map produces one transformed value per element.',
    },
    extraQuiz: {
      question: 'When filtering [1, 2, 3] by n > 1, what is the output length?',
      options: ['2 (<= input length)', 'Always 3', '1'],
      explanation: 'Only 2 and 3 match, giving length 2.',
    },
    defaultTask: {
      taskTitle: 'Filter & Double Positive Numbers',
      taskDesc: 'Write double_positives(nums) keeping only numbers > 0 and multiplying each by 2.',
      steps: [
        'Filter numbers strictly greater than 0.',
        'Multiply each kept number by 2 and return the new list.',
      ],
      pitfall: 'Order matters: filter out negatives before transforming (or skip them cleanly).',
    },
  },
  'adv-2b-reduce': {
    shortTitle: 'Reduce & Sum',
    title: 'Conditional Aggregation (Reduce / Sum)',
    subtitle: 'Compute financial reports such as total paid orders.',
    analogy:
      'Think of flipping through receipts, ignoring cancelled ones, and adding every paid amount onto a single calculator total.',
    explanation:
      'reduce folds a list down into a single summary value (like a sum). Always pass an explicit initial value (0) so empty lists return 0 safely.',
    keyRules: [
      'Always provide an initial accumulator (0) to handle empty arrays safely.',
      'Combine filtering with summing to aggregate only active/valid records.',
      'An empty list should always return 0.',
    ],
    traceSteps: [
      { step: 'acc = 0', state: 'Initial accumulator' },
      { step: '{amount: 50, active: true}', state: 'acc becomes 50' },
      { step: '{amount: 99, active: false}', state: 'Skipped → returns 50' },
    ],
    quiz: {
      question: 'What role does 0 play in orders.reduce((s, o) => s + o.total, 0)?',
      options: ['Initial accumulator (so [] returns 0)', 'Minimum allowed price', 'Array index'],
      explanation: 'The second argument sets the starting sum and prevents errors on empty arrays.',
    },
    extraQuiz: {
      question: 'What does [].reduce((s, x) => s + x, 0) return?',
      options: ['0', 'TypeError', 'null'],
      explanation: 'Because 0 is provided as the initial value, an empty array returns 0 cleanly.',
    },
    defaultTask: {
      taskTitle: 'Sum Active Orders',
      taskDesc: 'Write sum_active_totals(orders) returning the sum of amount for all orders where active is true.',
      steps: [
        'Filter to orders where active is true.',
        'Sum their amount values starting from 0 and return the total.',
      ],
      pitfall: 'Without initial value 0, reducing an empty array throws an error in JS.',
    },
  },
  'adv-2c-sorting': {
    shortTitle: 'Custom Sorting',
    title: 'Descending Sort & Extracting Top-K',
    subtitle: 'Build score leaderboards without mutating the original array.',
    analogy:
      'Photocopy a sheet of scores before re-ordering it from highest to lowest so the original record stays untouched.',
    explanation:
      'Sorting methods in JavaScript mutate the array in place and default to string order ("10" before "2"!). Always copy first ([...scores]) and pass a numeric comparator ((a, b) => b - a).',
    keyRules: [
      'Always copy before sorting in JS ([...scores].sort(...)) to avoid mutating caller data.',
      'Pass a numeric comparator (a, b) => b - a for descending numbers.',
      'Slice the first k items after sorting to get Top-K.',
    ],
    traceSteps: [
      { step: 'scores = [45, 92, 68, 85], k = 2', state: 'Raw input' },
      { step: 'Copy & sort descending', state: '[92, 85, 68, 45]' },
      { step: 'Slice first 2', state: '[92, 85]' },
    ],
    quiz: {
      question: 'Why write [...scores].sort(...) instead of scores.sort(...) in JavaScript?',
      options: [
        '.sort() mutates the original array; [...scores] creates a safe copy',
        'Without spread syntax, functions cannot run',
        'It automatically removes zeros',
      ],
      explanation: 'Copying prevents unexpected side effects on the caller’s array.',
    },
    extraQuiz: {
      question: 'What does [10, 2, 30].sort() return in JavaScript with NO comparator?',
      options: ['[10, 2, 30] (lexicographic string sort!)', '[2, 10, 30]', '[30, 10, 2]'],
      explanation: 'Default JS sort converts items to strings, so "10" comes before "2"!',
    },
    defaultTask: {
      taskTitle: 'Extract Top-K Scores',
      taskDesc: 'Return the k highest scores in descending order without modifying the input list.',
      steps: [
        'Sort a copy of scores in descending numeric order.',
        'Return the first k elements.',
      ],
      pitfall: 'In JS, never forget the numeric comparator (a, b) => b - a!',
    },
  },
  'adv-3-strings': {
    shortTitle: 'String Pipeline',
    title: 'Text Cleaning & Transformation Pipeline',
    subtitle: 'Normalize user input for search bars and SEO-friendly URL slugs.',
    analogy:
      'Think of a car wash conveyor: first trim the outer dirt (spaces), lowercase everything, then swap inner spaces for dashes.',
    explanation:
      'Chaining simple string steps turns messy titles like "  Hello World  " into clean slugs like "hello-world".',
    keyRules: [
      'Trim leading/trailing whitespace before replacing inner spaces.',
      'Lowercase everything for consistent URLs and search matching.',
      'Chain immutable string methods in clear order: trim → lower → replace.',
    ],
    traceSteps: [
      { step: '"  Hello World  "', state: 'Raw input' },
      { step: 'trim() + lower()', state: '"hello world"' },
      { step: 'replace(" ", "-")', state: '"hello-world"' },
    ],
    quiz: {
      question: 'What is "  Hello World  " after trimming and lowercasing?',
      options: ['"hello world"', '"helloworld"', '"  hello world  "'],
      explanation: 'Trim removes outer spaces only, keeping the space between words.',
    },
    extraQuiz: {
      question: 'What is the difference between "a   b".split() and "a   b".split(" ") in Python?',
      options: [
        'split() collapses multiple spaces; split(" ") leaves empty strings between them',
        'They are identical',
        'split() only reads the last line',
      ],
      explanation: 'Calling split() with no argument safely handles repeated whitespace.',
    },
    defaultTask: {
      taskTitle: 'Build a URL Slug (make_slug / makeSlug)',
      taskDesc: 'Trim outer spaces from title, lowercase all letters, and replace inner spaces with "-".',
      steps: [
        'Trim outer whitespace, lowercase, and replace spaces with "-".',
        'Return the resulting slug.',
      ],
      pitfall: 'Do not forget to trim outer spaces first or you will get "-hello-world-".',
    },
  },
  'adv-3b-validation': {
    shortTitle: 'Password Check',
    title: 'Password Validation (Multi-Rule Logic)',
    subtitle: 'Combine length, digit, and uppercase checks like real signup forms.',
    analogy:
      'Like a security checklist with 3 checkboxes: long enough? has a digit? has an uppercase letter? Every box must be ticked.',
    explanation:
      'Store each validation rule in its own readable boolean variable, then combine them with AND so the logic stays crystal clear.',
    keyRules: [
      'Separate rules into named booleans (hasMinLen, hasDigit, hasUpper).',
      'Return true only when all required rules pass.',
      'Test edge cases like all-digits ("12345678") or short passwords ("Ab1").',
    ],
    traceSteps: [
      { step: 'pwd = "Code1234"', state: 'Length = 8 (✓)' },
      { step: 'Check digit & uppercase', state: 'Has "1" (✓) and "C" (✓)' },
      { step: 'Combine with AND', state: 'Returns true' },
    ],
    quiz: {
      question: 'Why store each password rule in its own boolean variable?',
      options: [
        'Code becomes easier to read, test, and debug',
        'The app downloads faster',
        'Python requires it',
      ],
      explanation: 'Named booleans make multi-condition logic self-documenting.',
    },
    extraQuiz: {
      question: 'What should is_valid_password("12345678") return?',
      options: ['False / false (missing uppercase letter)', 'True / true', 'Error'],
      explanation: 'It meets length and digit rules, but fails the uppercase rule.',
    },
    defaultTask: {
      taskTitle: 'Implement is_valid_password(pwd)',
      taskDesc: 'Return true only if pwd has at least 8 characters, at least 1 digit, and at least 1 uppercase letter.',
      steps: [
        'Check length >= 8.',
        'Check for at least one digit and one uppercase letter.',
        'Return the AND combination of all three.',
      ],
      pitfall: 'Checking only length would falsely accept "12345678".',
    },
  },
  'adv-3c-matrix': {
    shortTitle: '2D Matrices',
    title: 'Traversing 2D Arrays (Grids / Matrices)',
    subtitle: 'Work with tables, game boards, and row-column datasets.',
    analogy:
      'Think of reading a spreadsheet row by row, adding every cell you visit into one grand total.',
    explanation:
      'A matrix is a list of lists. Use an outer loop for rows and an inner loop for each cell inside that row.',
    keyRules: [
      'grid[row][col] accesses a cell by row first, then column.',
      'An outer loop over rows and inner loop over values visits every cell once.',
      'Initialize total = 0 outside both loops.',
    ],
    traceSteps: [
      { step: 'grid = [[10, 20], [30, 40]]', state: '2 rows × 2 cols' },
      { step: 'Row 0', state: '10 + 20 → total = 30' },
      { step: 'Row 1', state: '30 + 40 → total = 100' },
    ],
    quiz: {
      question: 'For a 3-row by 4-column grid, how many times does the inner loop body run?',
      options: ['12 times (3 × 4)', '7 times (3 + 4)', '3 times'],
      explanation: 'Each of the 3 rows visits all 4 columns: 3 × 4 = 12.',
    },
    extraQuiz: {
      question: 'In grid = [[10, 20], [30, 40]], what is grid[1][0]?',
      options: ['20', '30', '40'],
      explanation: 'Row index 1 is [30, 40], and column index 0 is 30.',
    },
    defaultTask: {
      taskTitle: 'Sum Every Cell in sum_matrix(grid)',
      taskDesc: 'Take a 2D array of numbers and return the sum of all cells.',
      steps: [
        'Initialize total = 0.',
        'Use nested loops over each row and value to add to total, then return total.',
      ],
      pitfall: 'Do not reset total inside the outer row loop.',
    },
  },
  'adv-4-sets-sort': {
    shortTitle: 'Sets & Sort',
    title: 'Deduplicating & Descending Sort',
    subtitle: 'Find distinct rankings and the second-largest unique number fast.',
    analogy:
      'Think of putting raffle tickets into a set box that automatically discards duplicate numbers before you pick the runner-up.',
    explanation:
      'Converting a list to a Set removes duplicates immediately. Sorting the unique values descending gives the second largest at index 1 (if at least 2 unique numbers exist).',
    keyRules: [
      'A Set stores only distinct elements with fast lookup.',
      'Check if unique length < 2 before reading index 1.',
      'If all numbers are identical (e.g., [7, 7, 7]), return None / null.',
    ],
    traceSteps: [
      { step: 'nums = [5, 5, 3, 1]', state: 'Input with duplicates' },
      { step: 'Unique & sort desc', state: '[5, 3, 1]' },
      { step: 'unique[1]', state: 'Returns 3' },
    ],
    quiz: {
      question: 'How many elements are in Set([5, 5, 3, 1])?',
      options: ['4', '3 (5, 3, 1)', '1'],
      explanation: 'Sets automatically remove duplicate values.',
    },
    extraQuiz: {
      question: 'Why must [7, 7, 7] return None / null?',
      options: [
        'There is only one unique value (7), so no second distinct value exists',
        'Because the numbers are odd',
        'Because the array is unsorted',
      ],
      explanation: 'Deduplicating leaves [7], which has length < 2.',
    },
    defaultTask: {
      taskTitle: 'Find the Second Largest Unique Number',
      taskDesc: 'Write second_largest(nums) removing duplicates, sorting descending, and returning the runner-up (or None/null).',
      steps: [
        'Deduplicate with Set and sort descending.',
        'If fewer than 2 unique values exist, return None / null.',
        'Otherwise return unique[1].',
      ],
      pitfall: 'Forgetting to deduplicate would return 5 as the "second largest" of [5, 5, 3]!',
    },
  },
  'adv-4b-dedupe': {
    shortTitle: 'Ordered Dedupe',
    title: 'Remove Duplicates While Preserving Order',
    subtitle: 'Drop repeats without scrambling the original sequence.',
    analogy:
      'Keep a clipboard (seen Set) at the entrance: if a guest already signed in, skip them; otherwise write their name on the final list.',
    explanation:
      'Pairing a seen Set (O(1) lookup) with a result array removes duplicates in linear time while preserving first-appearance order.',
    keyRules: [
      'Checking membership in a Set is far faster than scanning a list.',
      'Only append an item to result if it is not yet in seen.',
      'Add each new item to both seen and result.',
    ],
    traceSteps: [
      { step: 'items = ["b", "a", "b", "c"]', state: 'seen = {}, result = []' },
      { step: '"b", "a"', state: 'Added → result = ["b", "a"]' },
      { step: '"b" (skip), "c"', state: 'result = ["b", "a", "c"]' },
    ],
    quiz: {
      question: 'Why use a Set instead of a list to track seen items?',
      options: [
        'Set membership checks are much faster (O(1))',
        'Lists cannot compare items',
        'Sets automatically sort descending',
      ],
      explanation: 'Hash-based Sets check existence in constant time regardless of size.',
    },
    extraQuiz: {
      question: 'What advantage does seen + result have over just calling set(items)?',
      options: [
        'It strictly preserves the original order of first appearances',
        'It removes negative numbers too',
        'It uses zero memory',
      ],
      explanation: 'Plain sets are unordered; pairing with a result list keeps exact insertion order.',
    },
    defaultTask: {
      taskTitle: 'Implement unique_ordered(items)',
      taskDesc: 'Remove duplicate elements from items while keeping the order of first appearance.',
      steps: [
        'Initialize an empty seen Set and result list.',
        'For each item, if not in seen, add to both seen and result.',
      ],
      pitfall: 'Checking if item is already in result instead of seen slows large inputs to O(n²).',
    },
  },
  'adv-5-frequency': {
    shortTitle: 'Frequency Map',
    title: 'Counting Occurrences with a Dict / Object',
    subtitle: 'One of the most frequent patterns in interviews and real apps.',
    analogy:
      'Keep a tally sheet with one row per word: each time you see a word, bump its counter up by 1 (starting from 0).',
    explanation:
      'Build a frequency dictionary where keys are items and values are counts. Always default missing keys to 0 before adding 1.',
    keyRules: [
      'Always default unseen keys to 0 before incrementing (+1).',
      'Without a default, Python throws KeyError and JS produces NaN (undefined + 1).',
      'Return the completed frequency map after the loop.',
    ],
    traceSteps: [
      { step: 'items = ["go", "py", "go"]', state: 'counts = {}' },
      { step: '"go", "py"', state: '{"go": 1, "py": 1}' },
      { step: '"go"', state: '{"go": 2, "py": 1}' },
    ],
    quiz: {
      question: 'When an item is seen for the first time, what should its prior count default to before adding 1?',
      options: ['1', '0', '-1'],
      explanation: 'Defaulting to 0 and adding 1 sets the initial count to 1 cleanly.',
    },
    extraQuiz: {
      question: 'What happens if you compute counts[k] + 1 without defaulting missing keys to 0?',
      options: [
        'KeyError (Python) or NaN (JS: undefined + 1)',
        'Automatically becomes 1',
        'Becomes 0',
      ],
      explanation: 'Reading a missing key fails or yields undefined.',
    },
    defaultTask: {
      taskTitle: 'Count Word Frequencies',
      taskDesc: 'Write count_words(items) returning a dictionary/object mapping each word to how many times it appears.',
      steps: [
        'Initialize an empty counts map.',
        'Loop through items and set counts[w] = (counts[w] ?? 0) + 1.',
        'Return counts.',
      ],
      pitfall: 'Always guard missing keys with .get(w, 0) or ?? 0.',
    },
  },
  'adv-5b-groupby': {
    shortTitle: 'Group By',
    title: 'Grouping Items by Key (Group By)',
    subtitle: 'Essential for menus, filters, and analytics dashboards.',
    analogy:
      'Sort mail into labeled cubbies by category — if a category cubby doesn’t exist yet, create an empty one first.',
    explanation:
      'Group By maps each category key to a list of items belonging to that category.',
    keyRules: [
      'Initialize groups[key] = [] the first time you see a key.',
      'Push/append each item into its category array.',
      'An empty input array returns an empty object {}.',
    ],
    traceSteps: [
      { step: '{"cat": "drink", "name": "Tea"}', state: 'Create "drink": [] → push "Tea"' },
      { step: '{"cat": "food", "name": "Cake"}', state: 'Create "food": [] → push "Cake"' },
      { step: '{"cat": "drink", "name": "Latte"}', state: 'Append to existing "drink" list' },
    ],
    quiz: {
      question: 'What happens if you append to groups[cat] before initializing an empty list?',
      options: [
        'It crashes with KeyError / TypeError on the first item of each group',
        'A list is created automatically',
        'The order reverses',
      ],
      explanation: 'You must create the bucket array before pushing into it.',
    },
    extraQuiz: {
      question: 'What should Group By return when given an empty array []?',
      options: ['{} (empty dict/object)', 'null', 'Error'],
      explanation: 'No groups were created, so return {}.',
    },
    defaultTask: {
      taskTitle: 'Group Products by Category',
      taskDesc: 'Write group_by_cat(items) returning a map from each cat to an array of item names in that category.',
      steps: [
        'Initialize groups = {} and loop through items.',
        'If cat is not yet in groups, initialize it to [].',
        'Append item.name to groups[cat].',
      ],
      pitfall: 'Don’t overwrite groups[cat] = [name] — append to preserve earlier items!',
    },
  },
  'adv-5c-guard': {
    shortTitle: 'Guard Clauses',
    title: 'Guard Clauses & Safe Division by Zero',
    subtitle: 'Prevent crashes up front on invalid or edge-case inputs.',
    analogy:
      'Check if the door is unlocked before walking through — handle edge cases immediately at the top of the function.',
    explanation:
      'Guard clauses handle boundary conditions (like divisor === 0) on the very first line, keeping the main logic flat and readable.',
    keyRules: [
      'Handle invalid inputs (e.g., b == 0) immediately at the top of the function.',
      'Guard clauses eliminate deeply nested if/else pyramids.',
      'JS returns Infinity on 10 / 0; Python raises ZeroDivisionError.',
    ],
    traceSteps: [
      { step: 'safe_divide(10, 0)', state: 'Guard b == 0 triggers → returns 0' },
      { step: 'safe_divide(10, 2)', state: 'Guard skipped → returns 5' },
    ],
    quiz: {
      question: 'Without a guard clause, what does JavaScript return for 10 / 0?',
      options: ['Infinity (while Python raises ZeroDivisionError)', '0', '10'],
      explanation: 'Neither behavior is usually what business logic expects — guard against 0 explicitly.',
    },
    extraQuiz: {
      question: 'What is the main benefit of a guard clause at the start of a function?',
      options: [
        'Prevents edge-case errors and keeps code flat without nested ifs',
        'Forces using a while loop',
        'Eliminates return statements',
      ],
      explanation: 'Early returns keep the happy path clean and unindented.',
    },
    defaultTask: {
      taskTitle: 'Write safe_divide(a, b)',
      taskDesc: 'Return 0 when b == 0; otherwise return a / b.',
      steps: [
        'Add a guard clause on line 1: if b == 0 return 0.',
        'Otherwise return a / b.',
      ],
      pitfall: 'Check b == 0 (the divisor), not a == 0!',
    },
  },
  'adv-5d-two-pointer': {
    shortTitle: 'Two Pointers',
    title: 'Two Pointers Pattern — Palindrome Check',
    subtitle: 'Check symmetry from both ends using constant O(1) memory.',
    analogy:
      'Place one finger on the first letter and one on the last letter, then walk both fingers toward the center comparing letters as you go.',
    explanation:
      'Instead of allocating a reversed copy of a string, advance left inward and right inward. Return false the instant the two characters differ.',
    keyRules: [
      'Initialize left = 0 and right = length - 1.',
      'Stop immediately and return false if characters do not match.',
      'Uses only O(1) extra memory compared to creating a reversed copy.',
    ],
    traceSteps: [
      { step: 'clean = "level"', state: 'left = 0 ("l"), right = 4 ("l") ✓' },
      { step: 'Move inward', state: 'left = 1 ("e"), right = 3 ("e") ✓' },
      { step: 'left == right', state: 'Loop ends → returns true' },
    ],
    quiz: {
      question: 'When can the two-pointer loop return false immediately?',
      options: [
        'The moment clean[left] !== clean[right]',
        'Only after the entire loop finishes',
        'When left === 0',
      ],
      explanation: 'One mismatch already proves the string is not a palindrome.',
    },
    extraQuiz: {
      question: 'How much extra space does two-pointer checking need compared to reversing?',
      options: ['Constant O(1) without copying the full string', 'O(n²)', 'More than reversing'],
      explanation: 'Only two integer indices are needed.',
    },
    defaultTask: {
      taskTitle: 'Check Palindrome with Two Pointers',
      taskDesc: 'Write is_palindrome(text) ignoring case and outer spaces.',
      steps: [
        'Normalize text with trim and lowercase.',
        'Set left = 0 and right = clean.length - 1.',
        'While left < right, return false on mismatch; return true after the loop.',
      ],
      pitfall: 'Remember to both increment left++ AND decrement right-- inside the loop!',
    },
  },
  'adv-6-capstone': {
    shortTitle: 'Cart Capstone',
    title: 'Advanced Capstone: Shopping Cart Engine',
    subtitle: 'Combine objects, arrays, loops, and percentage discounts in one module.',
    analogy:
      'Like a checkout scanner multiplying each item’s unit price by its quantity, then applying a coupon percentage to the subtotal.',
    explanation:
      'Aggregate price * qty across every cart item, then multiply by (1 - discountPercent / 100) to get the final total.',
    keyRules: [
      'Always sum the entire cart subtotal before applying the discount percentage.',
      'Multiplying by (1 - discount / 100) applies the discount cleanly.',
      'An empty cart always returns 0.',
    ],
    traceSteps: [
      { step: 'subtotal = 200, discount = 15', state: 'Cart items summed' },
      { step: '200 * (1 - 15 / 100)', state: '200 * 0.85' },
      { step: 'Final total', state: '170' },
    ],
    quiz: {
      question: 'If subtotal is 200 and discount is 15%, what is the final total?',
      options: ['170', '185', '30'],
      explanation: '15% of 200 is 30, so 200 - 30 = 170.',
    },
    extraQuiz: {
      question: 'What does 200 * (1 - 25 / 100) evaluate to?',
      options: ['150', '175', '50'],
      explanation: '1 - 0.25 = 0.75, and 200 × 0.75 = 150.',
    },
    defaultTask: {
      taskTitle: 'Implement cart_total(items, discount_percent)',
      taskDesc: 'Sum (price * qty) across all items, then apply discount_percent.',
      steps: [
        'Compute subtotal by summing price * qty across items.',
        'Return subtotal * (1 - discount_percent / 100).',
      ],
      pitfall: 'Don’t forget to multiply price by qty — not just price alone!',
    },
  },
  'adv-6b-mini-engine': {
    shortTitle: 'Ranking Engine',
    title: 'Project: Product Filter & Ranking Engine',
    subtitle: 'Combine filter, descending sort by rating, and clean output mapping.',
    analogy:
      'Think of an e-commerce store showing only 4★+ items, sorted highest-rated first, displaying just their names.',
    explanation:
      'The optimal pipeline is always Filter → Sort → Map: shrink the dataset first so sorting does less work, then extract the fields you need.',
    keyRules: [
      'Pipeline order matters: Filter → Sort → Map.',
      'Return an empty array [] if no products meet minRating.',
      'Never mutate the original products array.',
    ],
    traceSteps: [
      { step: 'Filter rating >= 4', state: 'Drops low-rated items first' },
      { step: 'Sort descending by rating', state: 'Top-rated products appear first' },
      { step: 'Map to p.name', state: 'Clean array of names returned' },
    ],
    quiz: {
      question: 'If no product has rating >= minRating, what should the engine return?',
      options: ['[] (empty list)', 'null', 'Error'],
      explanation: 'Returning an empty list lets callers iterate without null checks.',
    },
    extraQuiz: {
      question: 'What is the cleanest pipeline order to show top-rated product names?',
      options: [
        'Filter first → Sort → Map to names',
        'Sort → Filter → Delete all',
        'Order does not matter',
      ],
      explanation: 'Filtering first minimizes the number of items that need to be sorted.',
    },
    defaultTask: {
      taskTitle: 'Implement rank_products(products, min_rating)',
      taskDesc: 'Keep products with rating >= min_rating, sort them descending by rating, and return a list of their names.',
      steps: [
        'Filter products where rating >= min_rating.',
        'Sort the filtered list descending by rating.',
        'Map each product to its name and return the list.',
      ],
      pitfall: 'Avoid sorting before filtering or mutating the caller’s products list.',
    },
  },
};
