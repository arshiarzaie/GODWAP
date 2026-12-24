import type { NoAiMode } from './noAiChallenges';

export interface NoAiModeTextEn {
  title: string;
  subtitle: string;
  targetAudience: string;
}

export interface ChallengeEnMeta {
  title: string;
  desc: string;
  hint: string;
}

export interface GoRustChallengeMeta {
  signatureGo: string;
  signatureRust: string;
  skeletonGo: string;
  skeletonRust: string;
}

export const NO_AI_MODES_EN: Record<NoAiMode, NoAiModeTextEn> = {
  debug: {
    title: 'Bug Hunt & Debug',
    subtitle: 'Fix broken starter code — find and repair subtle logical or edge-case mistakes.',
    targetAudience: 'Best for: Beginners & debugging intuition',
  },
  challenge: {
    title: 'Algorithms & Logic',
    subtitle: '10 classic interview challenges — blank editor, problem statement, and automated tests.',
    targetAudience: 'Best for: Technical interviews & problem solving',
  },
  data: {
    title: 'Data & Automation',
    subtitle: '8 practical data tasks: CSV & log parsing, normalization, and summary analytics.',
    targetAudience: 'Best for: Data, backend & scripting learners',
  },
  project: {
    title: 'Project & System Modules',
    subtitle: '10 real software modules: cart, search ranker, pagination, LRU cache, rate limiter & RBAC.',
    targetAudience: 'Best for: Web & product engineers',
  },
};

export const NO_AI_CHALLENGES_EN: Record<string, ChallengeEnMeta> = {
  // Algorithms (10)
  'ch-sum-positives': {
    title: 'Sum of Positive Numbers',
    desc: 'Given an array of integers, sum only the numbers strictly greater than zero and return the total.',
    hint: 'Start a running total at 0; loop through the list and add each value where n > 0.',
  },
  'ch-second-largest': {
    title: 'Second Largest Unique Number',
    desc: 'Return the second largest unique number from the list. If fewer than 2 unique numbers exist, return null (None in Python).',
    hint: 'Deduplicate with a Set, sort descending, return null/None when length < 2, otherwise return index 1.',
  },
  'ch-reverse-words': {
    title: 'Reverse Words in a Sentence',
    desc: 'Trim leading/trailing and extra spaces between words, then return the words in reverse order separated by a single space.',
    hint: 'Trim the string, return "" if empty, split on whitespace, reverse, and join with a single space.',
  },
  'ch-codevibe-seq': {
    title: 'Sequence of 3 and 5',
    desc: 'Given n, build an array from 1 to n replacing multiples of 3 with "Code", multiples of 5 with "Vibe", multiples of both with "CodeVibe", and others with the number itself.',
    hint: 'Check divisibility by both 3 and 5 (15) first, then 3, then 5, otherwise push the number.',
  },
  'ch-missing-number': {
    title: 'Find the Missing Number',
    desc: 'An array of length n holds unique integers from 0 to n with exactly one number missing. Return the missing number.',
    hint: 'Expected sum of 0..n is n * (n + 1) / 2. Subtract the actual sum of the array.',
  },
  'ch-anagram': {
    title: 'Anagram Checker',
    desc: 'Return true if two strings contain the exact same letters with the same frequency, ignoring spaces and letter casing.',
    hint: 'Lowercase both strings, remove spaces, sort characters, and compare the normalized results.',
  },
  'ch-compress-text': {
    title: 'Run-Length String Compression',
    desc: 'Compress consecutive repeating characters into character + count pairs (return "" for an empty string).',
    hint: 'Track the current run count as you iterate; flush char + count whenever the character changes and at the end.',
  },
  'ch-two-sum': {
    title: 'Two Sum Indices',
    desc: 'Return the ascending indices of two distinct array elements whose values add up to target.',
    hint: 'Keep a hash map of seen numbers to indices. For each number, check whether (target - num) is already stored.',
  },
  'ch-valid-brackets': {
    title: 'Balanced Brackets',
    desc: 'Verify whether a string containing (), {}, and [] opens and closes brackets in a valid nested order.',
    hint: 'Use a stack: push opening brackets, and on a closing bracket check that the top of the stack matches.',
  },
  'ch-binary-search': {
    title: 'Binary Search',
    desc: 'Find the index of target inside a sorted ascending array nums. Return -1 if not found.',
    hint: 'Maintain left and right pointers, compute mid each step, and discard half the search range.',
  },

  // Projects (10)
  'pj-password-strength': {
    title: 'Project 1: Password Strength Validator',
    desc: 'Return true only if the password has at least 8 characters, at least 1 digit, and at least 1 uppercase English letter.',
    hint: 'Check length >= 8 plus at least one digit (0-9) and one uppercase letter (A-Z).',
  },
  'pj-cart-calculator': {
    title: 'Project 2: Shopping Cart Engine',
    desc: 'Given cart items { price, qty } and discountPercent, return the total of (price * qty) after applying the discount.',
    hint: 'Compute subtotal across all items, then multiply by (1 - discountPercent / 100).',
  },
  'pj-slug-generator': {
    title: 'Project 3: SEO URL Slug Generator',
    desc: 'Convert an article title to a clean slug: lowercase, strip non-alphanumeric symbols, replace spaces with single hyphens, with no leading/trailing hyphens.',
    hint: 'Lowercase, replace non-alphanumeric runs with "-", and trim hyphens from both ends.',
  },
  'pj-query-parser': {
    title: 'Project 4: URL Query Parser',
    desc: 'Parse a query string like "?tab=projects&level=2" into a key-value object (return {} for "" or "?").',
    hint: 'Strip a leading "?", return {} if empty, split on "&", then split each pair on "=".',
  },
  'pj-paginator': {
    title: 'Project 5: Pagination Engine',
    desc: 'Given items, 1-based page number, and perPage count, return only the slice belonging to that page.',
    hint: 'Start index is (page - 1) * perPage; return [] if page < 1 or perPage < 1.',
  },
  'pj-rate-limiter': {
    title: 'Project 6: API Rate Limiter',
    desc: 'Given previous request timestamps (seconds), current time now, and limit, return true if requests in the last 60s (t > now - 60) are fewer than limit.',
    hint: 'Count timestamps strictly greater than now - 60 and compare count < limit.',
  },
  'pj-search-ranker': {
    title: 'Project 7: Store Search Ranker',
    desc: 'Filter products { name, price, rating } matching keyword (case-insensitive), sort by rating descending, and return only product names.',
    hint: 'Chain Filter (case-insensitive name match) → Sort (rating desc) → Map (name).',
  },
  'pj-merge-inventory': {
    title: 'Project 8: Inventory Sync Merger',
    desc: 'Given current and incoming inventory objects, return a new object summing counts per item without mutating inputs.',
    hint: 'Clone current first, then loop over incoming keys and add each quantity to the copy.',
  },
  'pj-lru-cache': {
    title: 'Project 9: LRU Cache Simulator',
    desc: 'Given capacity and operations like ["put", key, val] or ["get", key], return outputs for every get (-1 if missing), evicting the least recently used key when full.',
    hint: 'Track recency order in an ordered Map/list: move accessed keys to the end and drop the first key on overflow.',
  },
  'pj-permission-guard': {
    title: 'Project 10: Access Control Guard (RBAC)',
    desc: 'Given roleMap, user role, and requested actions, return true only if role exists and has every requested action.',
    hint: 'Check that role exists in roleMap first, then verify every requested action is included in its permission list.',
  },

  // Debug Labs (8)
  'dbg-even-average': {
    title: 'Bug 1: Average of Even Numbers',
    desc: 'Compute the average of even integers (return 0 if none exist). Fix the parity check and division-by-zero/length bugs.',
    hint: 'Check n % 2 == 0 (not == 1) and divide by the count of even numbers, not the total array length.',
  },
  'dbg-discount-tier': {
    title: 'Bug 2: Tiered Store Discount',
    desc: 'Purchases >= 500 get 20% off, >= 200 get 10% off, below 200 pay full price, negative returns 0. Fix the branch ordering!',
    hint: 'Always check the higher threshold (>= 500) before the lower one (>= 200) in an if/else chain.',
  },
  'dbg-unique-order': {
    title: 'Bug 3: Deduplicate Preserving Order',
    desc: 'Remove duplicates while keeping the first occurrence order intact. Fix the reversed check or sorting side effect.',
    hint: 'Append each item only if it is NOT already in result; do not sort the array.',
  },
  'dbg-safe-divide': {
    title: 'Bug 4: Safe Divide & Round',
    desc: 'Divide a by b rounded to 2 decimals; return null/None when b is 0. Guard against zero division and rounding mistakes.',
    hint: 'Return null/None immediately when b == 0, then round a / b to 2 decimal places.',
  },
  'dbg-word-counter': {
    title: 'Bug 5: Accurate Word Counter',
    desc: 'Count case-insensitive word frequencies ignoring extra spaces and never adding empty "" keys.',
    hint: 'Trim, lowercase, split cleanly (filtering blanks), and increment each word count from 0.',
  },
  'dbg-clamp-range': {
    title: 'Bug 6: Clamp Number to Range',
    desc: 'Restrict val to [minVal, maxVal]. Fix the swapped min/max comparisons.',
    hint: 'Return minVal if val < minVal, maxVal if val > maxVal, otherwise return val.',
  },
  'dbg-immutable-add': {
    title: 'Bug 7: Immutable Tag Adder',
    desc: 'Trim and lowercase newTag; if non-empty and not present, append it to a new copy without mutating tags.',
    hint: 'Copy the input list first, normalize newTag, and guard against empty or duplicate values.',
  },
  'dbg-window-max': {
    title: 'Bug 8: Max Sum of k-Element Window',
    desc: 'Return the max sum of k consecutive numbers (null/None if k <= 0 or k > length). Fix the off-by-one loop and negative-number init.',
    hint: 'Iterate start index up to len - k inclusive and initialize best with the first window sum, not 0.',
  },

  // Data & Automation (8)
  'dt-csv-parser': {
    title: 'Data 1: Parse User CSV',
    desc: 'Parse CSV text with header "name,score" into an array of { name, score } objects (trim name, convert score to number, skip blank lines).',
    hint: 'Split by "\\n", skip index 0, ignore empty rows, and split each row on ",".',
  },
  'dt-sales-summary': {
    title: 'Data 2: Sales Summary by Category',
    desc: 'Given records { category, amount }, return an object mapping each category to its total sales amount.',
    hint: 'Accumulate amount into a dictionary keyed by category, defaulting missing keys to 0.',
  },
  'dt-log-errors': {
    title: 'Data 3: Server Log Level Counter',
    desc: 'Count occurrences of "INFO", "WARN", and "ERROR" in log lines and always return an object with all three keys.',
    hint: 'Initialize { INFO: 0, WARN: 0, ERROR: 0 } and increment matching levels per line.',
  },
  'dt-normalize-phones': {
    title: 'Data 4: Normalize Phone Numbers',
    desc: 'Strip spaces and hyphens, keeping only unique 11-digit numeric phone numbers starting with "09" in original order.',
    hint: 'Remove whitespace and "-", check length === 11, startsWith("09"), all digits, and skip duplicates.',
  },
  'dt-top-performers': {
    title: 'Data 5: Extract Top N Performers',
    desc: 'Sort users { name, xp } by xp descending (ties broken by name ascending) and return the top n names.',
    hint: 'Return [] if n <= 0, sort a copy by xp desc then name asc, and slice the first n names.',
  },
  'dt-moving-average': {
    title: 'Data 6: Moving Average Series',
    desc: 'Return the average (rounded to 2 decimals) of every consecutive window of size w. Return [] for invalid w.',
    hint: 'If w <= 0 or w > length return []; otherwise average each slice [i..i+w] rounded to 2 decimals.',
  },
  'dt-group-month': {
    title: 'Data 7: Monthly Transaction Totals',
    desc: 'Given transactions { date, amount } with "YYYY-MM-DD" dates, sum amounts grouped by "YYYY-MM".',
    hint: 'Slice the first 7 characters of date as the dictionary key and accumulate amount.',
  },
  'dt-above-average': {
    title: 'Data 8: Filter Above Average',
    desc: 'Compute the mean of an array of numbers and return only those strictly greater than the average, preserving order.',
    hint: 'Return [] for an empty list, compute sum / length, and keep items > avg.',
  },
};

export const GO_RUST_CHALLENGE_META: Record<string, GoRustChallengeMeta> = {
  'ch-sum-positives': {
    signatureGo: 'func sumPositives(nums []int) int',
    signatureRust: 'fn sum_positives(nums: Vec<i32>) -> i32',
    skeletonGo: 'func sumPositives(nums []int) int {\n    // Write your solution here\n    return 0\n}',
    skeletonRust: 'fn sum_positives(nums: Vec<i32>) -> i32 {\n    // Write your solution here\n    0\n}',
  },
  'ch-second-largest': {
    signatureGo: 'func secondLargest(nums []int) any',
    signatureRust: 'fn second_largest(nums: Vec<i32>) -> Option<i32>',
    skeletonGo: 'func secondLargest(nums []int) any {\n    // Return nil if fewer than 2 unique values\n    return nil\n}',
    skeletonRust: 'fn second_largest(nums: Vec<i32>) -> Option<i32> {\n    // Return None if fewer than 2 unique values\n    None\n}',
  },
  'ch-reverse-words': {
    signatureGo: 'func reverseWords(sentence string) string',
    signatureRust: 'fn reverse_words(sentence: &str) -> String',
    skeletonGo: 'func reverseWords(sentence string) string {\n    // Trim spaces and reverse word order\n    return ""\n}',
    skeletonRust: 'fn reverse_words(sentence: &str) -> String {\n    // Trim spaces and reverse word order\n    String::new()\n}',
  },
  'ch-codevibe-seq': {
    signatureGo: 'func codeVibeSeq(n int) []any',
    signatureRust: 'fn code_vibe_seq(n: i32) -> Vec<String>',
    skeletonGo: 'func codeVibeSeq(n int) []any {\n    // Loop from 1 to n\n    return []any{}\n}',
    skeletonRust: 'fn code_vibe_seq(n: i32) -> Vec<String> {\n    // Loop from 1 to n\n    vec![]\n}',
  },
  'ch-missing-number': {
    signatureGo: 'func findMissing(nums []int) int',
    signatureRust: 'fn find_missing(nums: Vec<i32>) -> i32',
    skeletonGo: 'func findMissing(nums []int) int {\n    // Expected sum minus actual sum\n    return 0\n}',
    skeletonRust: 'fn find_missing(nums: Vec<i32>) -> i32 {\n    // Expected sum minus actual sum\n    0\n}',
  },
  'ch-anagram': {
    signatureGo: 'func isAnagram(a string, b string) bool',
    signatureRust: 'fn is_anagram(a: &str, b: &str) -> bool',
    skeletonGo: 'func isAnagram(a string, b string) bool {\n    // Normalize and compare characters\n    return false\n}',
    skeletonRust: 'fn is_anagram(a: &str, b: &str) -> bool {\n    // Normalize and compare characters\n    false\n}',
  },
  'ch-compress-text': {
    signatureGo: 'func compressText(text string) string',
    signatureRust: 'fn compress_text(text: &str) -> String',
    skeletonGo: 'func compressText(text string) string {\n    // Run-length encoding\n    return ""\n}',
    skeletonRust: 'fn compress_text(text: &str) -> String {\n    // Run-length encoding\n    String::new()\n}',
  },
  'ch-two-sum': {
    signatureGo: 'func twoSum(nums []int, target int) []int',
    signatureRust: 'fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32>',
    skeletonGo: 'func twoSum(nums []int, target int) []int {\n    // Return [i, j] matching target\n    return []int{}\n}',
    skeletonRust: 'fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {\n    // Return [i, j] matching target\n    vec![]\n}',
  },
  'ch-valid-brackets': {
    signatureGo: 'func isValidBrackets(s string) bool',
    signatureRust: 'fn is_valid_brackets(s: &str) -> bool',
    skeletonGo: 'func isValidBrackets(s string) bool {\n    // Check balanced brackets using a stack\n    return false\n}',
    skeletonRust: 'fn is_valid_brackets(s: &str) -> bool {\n    // Check balanced brackets using a stack\n    false\n}',
  },
  'ch-binary-search': {
    signatureGo: 'func binarySearch(nums []int, target int) int',
    signatureRust: 'fn binary_search(nums: Vec<i32>, target: i32) -> i32',
    skeletonGo: 'func binarySearch(nums []int, target int) int {\n    // Return index or -1\n    return -1\n}',
    skeletonRust: 'fn binary_search(nums: Vec<i32>, target: i32) -> i32 {\n    // Return index or -1\n    -1\n}',
  },
  'pj-password-strength': {
    signatureGo: 'func isStrongPassword(pwd string) bool',
    signatureRust: 'fn is_strong_password(pwd: &str) -> bool',
    skeletonGo: 'func isStrongPassword(pwd string) bool {\n    // len >= 8, has digit, has uppercase\n    return false\n}',
    skeletonRust: 'fn is_strong_password(pwd: &str) -> bool {\n    // len >= 8, has digit, has uppercase\n    false\n}',
  },
  'pj-cart-calculator': {
    signatureGo: 'func calcCartTotal(items []CartItem, discountPercent float64) float64',
    signatureRust: 'fn calc_cart_total(items: Vec<CartItem>, discount_percent: f64) -> f64',
    skeletonGo: 'func calcCartTotal(items []CartItem, discountPercent float64) float64 {\n    // Sum price * qty then apply discount\n    return 0\n}',
    skeletonRust: 'fn calc_cart_total(items: Vec<CartItem>, discount_percent: f64) -> f64 {\n    // Sum price * qty then apply discount\n    0.0\n}',
  },
  'pj-slug-generator': {
    signatureGo: 'func createSlug(title string) string',
    signatureRust: 'fn create_slug(title: &str) -> String',
    skeletonGo: 'func createSlug(title string) string {\n    // Return clean kebab-case slug\n    return ""\n}',
    skeletonRust: 'fn create_slug(title: &str) -> String {\n    // Return clean kebab-case slug\n    String::new()\n}',
  },
  'pj-query-parser': {
    signatureGo: 'func parseQuery(query string) map[string]string',
    signatureRust: 'fn parse_query(query: &str) -> HashMap<String, String>',
    skeletonGo: 'func parseQuery(query string) map[string]string {\n    out := map[string]string{}\n    return out\n}',
    skeletonRust: 'fn parse_query(query: &str) -> HashMap<String, String> {\n    let mut out = HashMap::new();\n    out\n}',
  },
  'pj-paginator': {
    signatureGo: 'func paginate(items []any, page int, perPage int) []any',
    signatureRust: 'fn paginate(items: Vec<String>, page: i32, per_page: i32) -> Vec<String>',
    skeletonGo: 'func paginate(items []any, page int, perPage int) []any {\n    // 1-based page slicing\n    return []any{}\n}',
    skeletonRust: 'fn paginate(items: Vec<String>, page: i32, per_page: i32) -> Vec<String> {\n    // 1-based page slicing\n    vec![]\n}',
  },
  'pj-rate-limiter': {
    signatureGo: 'func allowRequest(timestamps []int, now int, limit int) bool',
    signatureRust: 'fn allow_request(timestamps: Vec<i32>, now: i32, limit: i32) -> bool',
    skeletonGo: 'func allowRequest(timestamps []int, now int, limit int) bool {\n    // Count timestamps > now - 60\n    return false\n}',
    skeletonRust: 'fn allow_request(timestamps: Vec<i32>, now: i32, limit: i32) -> bool {\n    // Count timestamps > now - 60\n    false\n}',
  },
  'pj-search-ranker': {
    signatureGo: 'func searchProducts(products []Product, keyword string) []string',
    signatureRust: 'fn search_products(products: Vec<Product>, keyword: &str) -> Vec<String>',
    skeletonGo: 'func searchProducts(products []Product, keyword string) []string {\n    // Filter, sort by rating desc, return names\n    return []string{}\n}',
    skeletonRust: 'fn search_products(products: Vec<Product>, keyword: &str) -> Vec<String> {\n    // Filter, sort by rating desc, return names\n    vec![]\n}',
  },
  'pj-merge-inventory': {
    signatureGo: 'func mergeInventory(current map[string]int, incoming map[string]int) map[string]int',
    signatureRust: 'fn merge_inventory(current: HashMap<String, i32>, incoming: HashMap<String, i32>) -> HashMap<String, i32>',
    skeletonGo: 'func mergeInventory(current map[string]int, incoming map[string]int) map[string]int {\n    out := map[string]int{}\n    return out\n}',
    skeletonRust: 'fn merge_inventory(current: HashMap<String, i32>, incoming: HashMap<String, i32>) -> HashMap<String, i32> {\n    let mut out = HashMap::new();\n    out\n}',
  },
  'pj-lru-cache': {
    signatureGo: 'func simulateLru(capacity int, ops [][]any) []int',
    signatureRust: 'fn simulate_lru(capacity: usize, ops: Vec<Vec<String>>) -> Vec<i32>',
    skeletonGo: 'func simulateLru(capacity int, ops [][]any) []int {\n    // Track recency order & evict LRU\n    return []int{}\n}',
    skeletonRust: 'fn simulate_lru(capacity: usize, ops: Vec<Vec<String>>) -> Vec<i32> {\n    // Track recency order & evict LRU\n    vec![]\n}',
  },
  'pj-permission-guard': {
    signatureGo: 'func checkPermissions(roleMap map[string][]string, role string, actions []string) bool',
    signatureRust: 'fn check_permissions(role_map: HashMap<String, Vec<String>>, role: &str, actions: Vec<String>) -> bool',
    skeletonGo: 'func checkPermissions(roleMap map[string][]string, role string, actions []string) bool {\n    // Verify role exists and owns every action\n    return false\n}',
    skeletonRust: 'fn check_permissions(role_map: HashMap<String, Vec<String>>, role: &str, actions: Vec<String>) -> bool {\n    // Verify role exists and owns every action\n    false\n}',
  },
  'dbg-even-average': {
    signatureGo: 'func averageEvens(nums []int) float64',
    signatureRust: 'fn average_evens(nums: Vec<i32>) -> f64',
    skeletonGo: 'func averageEvens(nums []int) float64 {\n    // Bug: check parity and divide by even count\n    total := 0\n    count := 0\n    for _, n := range nums {\n        if n % 2 == 1 {\n            total += n\n            count += 1\n        }\n    }\n    return float64(total) / float64(len(nums))\n}',
    skeletonRust: 'fn average_evens(nums: Vec<i32>) -> f64 {\n    // Bug: check parity and divide by even count\n    let mut total = 0;\n    let mut count = 0;\n    for n in nums {\n        if n % 2 == 1 {\n            total += n;\n            count += 1;\n        }\n    }\n    (total as f64) / (nums.len() as f64)\n}',
  },
  'dbg-discount-tier': {
    signatureGo: 'func calcTierDiscount(amount float64) float64',
    signatureRust: 'fn calc_tier_discount(amount: f64) -> f64',
    skeletonGo: 'func calcTierDiscount(amount float64) float64 {\n    // Bug: fix branch order & negative input\n    if amount >= 200 {\n        return amount * 0.9\n    } else if amount >= 500 {\n        return amount * 0.8\n    }\n    return amount\n}',
    skeletonRust: 'fn calc_tier_discount(amount: f64) -> f64 {\n    // Bug: fix branch order & negative input\n    if amount >= 200.0 {\n        return amount * 0.9;\n    } else if amount >= 500.0 {\n        return amount * 0.8;\n    }\n    amount\n}',
  },
  'dbg-unique-order': {
    signatureGo: 'func uniqueOrdered(items []any) []any',
    signatureRust: 'fn unique_ordered(items: Vec<String>) -> Vec<String>',
    skeletonGo: 'func uniqueOrdered(items []any) []any {\n    // Return unique items preserving first appearance\n    return []any{}\n}',
    skeletonRust: 'fn unique_ordered(items: Vec<String>) -> Vec<String> {\n    // Return unique items preserving first appearance\n    vec![]\n}',
  },
  'dbg-safe-divide': {
    signatureGo: 'func safeDivide(a float64, b float64) any',
    signatureRust: 'fn safe_divide(a: f64, b: f64) -> Option<f64>',
    skeletonGo: 'func safeDivide(a float64, b float64) any {\n    // Bug: guard b == 0 and round to 2 decimals\n    return a / b\n}',
    skeletonRust: 'fn safe_divide(a: f64, b: f64) -> Option<f64> {\n    // Bug: guard b == 0.0 and round to 2 decimals\n    Some(a / b)\n}',
  },
  'dbg-word-counter': {
    signatureGo: 'func countWords(sentence string) map[string]int',
    signatureRust: 'fn count_words(sentence: &str) -> HashMap<String, i32>',
    skeletonGo: 'func countWords(sentence string) map[string]int {\n    counts := map[string]int{}\n    return counts\n}',
    skeletonRust: 'fn count_words(sentence: &str) -> HashMap<String, i32> {\n    let mut counts = HashMap::new();\n    counts\n}',
  },
  'dbg-clamp-range': {
    signatureGo: 'func clampValue(val float64, minVal float64, maxVal float64) float64',
    signatureRust: 'fn clamp_value(val: f64, min_val: f64, max_val: f64) -> f64',
    skeletonGo: 'func clampValue(val float64, minVal float64, maxVal float64) float64 {\n    // Bug: minVal and maxVal comparisons are swapped\n    if val > minVal {\n        return minVal\n    }\n    if val < maxVal {\n        return maxVal\n    }\n    return val\n}',
    skeletonRust: 'fn clamp_value(val: f64, min_val: f64, max_val: f64) -> f64 {\n    // Bug: min_val and max_val comparisons are swapped\n    if val > min_val {\n        return min_val;\n    }\n    if val < max_val {\n        return max_val;\n    }\n    val\n}',
  },
  'dbg-immutable-add': {
    signatureGo: 'func addTagSafe(tags []string, newTag string) []string',
    signatureRust: 'fn add_tag_safe(tags: Vec<String>, new_tag: &str) -> Vec<String>',
    skeletonGo: 'func addTagSafe(tags []string, newTag string) []string {\n    // Trim, lowercase, copy slice, skip empty/duplicates\n    return []string{}\n}',
    skeletonRust: 'fn add_tag_safe(tags: Vec<String>, new_tag: &str) -> Vec<String> {\n    // Trim, lowercase, clone vec, skip empty/duplicates\n    vec![]\n}',
  },
  'dbg-window-max': {
    signatureGo: 'func maxWindowSum(nums []int, k int) any',
    signatureRust: 'fn max_window_sum(nums: Vec<i32>, k: usize) -> Option<i32>',
    skeletonGo: 'func maxWindowSum(nums []int, k int) any {\n    // Bug: handle invalid k, negatives & last window\n    return nil\n}',
    skeletonRust: 'fn max_window_sum(nums: Vec<i32>, k: usize) -> Option<i32> {\n    // Bug: handle invalid k, negatives & last window\n    None\n}',
  },
  'dt-csv-parser': {
    signatureGo: 'func parseCsvUsers(csv string) []map[string]any',
    signatureRust: 'fn parse_csv_users(csv: &str) -> Vec<HashMap<String, String>>',
    skeletonGo: 'func parseCsvUsers(csv string) []map[string]any {\n    // Skip header and blank rows\n    return []map[string]any{}\n}',
    skeletonRust: 'fn parse_csv_users(csv: &str) -> Vec<HashMap<String, String>> {\n    // Skip header and blank rows\n    vec![]\n}',
  },
  'dt-sales-summary': {
    signatureGo: 'func salesByCategory(records []Record) map[string]float64',
    signatureRust: 'fn sales_by_category(records: Vec<Record>) -> HashMap<String, f64>',
    skeletonGo: 'func salesByCategory(records []Record) map[string]float64 {\n    out := map[string]float64{}\n    return out\n}',
    skeletonRust: 'fn sales_by_category(records: Vec<Record>) -> HashMap<String, f64> {\n    let mut out = HashMap::new();\n    out\n}',
  },
  'dt-log-errors': {
    signatureGo: 'func countLogLevels(lines []string) map[string]int',
    signatureRust: 'fn count_log_levels(lines: Vec<String>) -> HashMap<String, i32>',
    skeletonGo: 'func countLogLevels(lines []string) map[string]int {\n    return map[string]int{"INFO": 0, "WARN": 0, "ERROR": 0}\n}',
    skeletonRust: 'fn count_log_levels(lines: Vec<String>) -> HashMap<String, i32> {\n    let mut out = HashMap::new();\n    out\n}',
  },
  'dt-normalize-phones': {
    signatureGo: 'func normalizePhones(rawList []string) []string',
    signatureRust: 'fn normalize_phones(raw_list: Vec<String>) -> Vec<String>',
    skeletonGo: 'func normalizePhones(rawList []string) []string {\n    // Keep unique 11-digit phones starting with 09\n    return []string{}\n}',
    skeletonRust: 'fn normalize_phones(raw_list: Vec<String>) -> Vec<String> {\n    // Keep unique 11-digit phones starting with 09\n    vec![]\n}',
  },
  'dt-top-performers': {
    signatureGo: 'func topPerformers(users []User, n int) []string',
    signatureRust: 'fn top_performers(users: Vec<User>, n: usize) -> Vec<String>',
    skeletonGo: 'func topPerformers(users []User, n int) []string {\n    // Sort by xp desc, name asc, take first n\n    return []string{}\n}',
    skeletonRust: 'fn top_performers(users: Vec<User>, n: usize) -> Vec<String> {\n    // Sort by xp desc, name asc, take first n\n    vec![]\n}',
  },
  'dt-moving-average': {
    signatureGo: 'func movingAverage(values []float64, w int) []float64',
    signatureRust: 'fn moving_average(values: Vec<f64>, w: usize) -> Vec<f64>',
    skeletonGo: 'func movingAverage(values []float64, w int) []float64 {\n    // Average each window of length w\n    return []float64{}\n}',
    skeletonRust: 'fn moving_average(values: Vec<f64>, w: usize) -> Vec<f64> {\n    // Average each window of length w\n    vec![]\n}',
  },
  'dt-group-month': {
    signatureGo: 'func sumByMonth(txs []Tx) map[string]float64',
    signatureRust: 'fn sum_by_month(txs: Vec<Tx>) -> HashMap<String, f64>',
    skeletonGo: 'func sumByMonth(txs []Tx) map[string]float64 {\n    out := map[string]float64{}\n    return out\n}',
    skeletonRust: 'fn sum_by_month(txs: Vec<Tx>) -> HashMap<String, f64> {\n    let mut out = HashMap::new();\n    out\n}',
  },
  'dt-above-average': {
    signatureGo: 'func filterAboveAverage(nums []float64) []float64',
    signatureRust: 'fn filter_above_average(nums: Vec<f64>) -> Vec<f64>',
    skeletonGo: 'func filterAboveAverage(nums []float64) []float64 {\n    // Keep values strictly greater than average\n    return []float64{}\n}',
    skeletonRust: 'fn filter_above_average(nums: Vec<f64>) -> Vec<f64> {\n    // Keep values strictly greater than average\n    vec![]\n}',
  },
};
