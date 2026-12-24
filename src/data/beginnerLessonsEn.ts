import type { BeginnerLanguage } from '../utils/beginnerEvaluator';
import type { LineBreakdownItem, QuizQuestion } from './beginnerLessons';

export interface LessonLangEnOverride {
  taskTitle?: string;
  taskDesc?: string;
  steps?: string[];
  pitfall?: string;
  lineMeanings?: string[];
}

export interface LessonEnOverlay {
  shortTitle: string;
  title: string;
  subtitle: string;
  analogy: string;
  explanation: string;
  keyRules: string[];
  traceSteps: Array<{ step: string; state: string }>;
  quiz: Omit<QuizQuestion, 'correctIndex'>;
  extraQuiz: Omit<QuizQuestion, 'correctIndex'>;
  defaultTask: {
    taskTitle: string;
    taskDesc: string;
    steps: string[];
    pitfall: string;
  };
  byLanguage?: Partial<Record<BeginnerLanguage, LessonLangEnOverride>>;
}

export const BEGINNER_LESSONS_EN: Record<string, LessonEnOverlay> = {
  'z2o-1-output': {
    shortTitle: 'First Print',
    title: 'Your First Line of Code & Printing Output',
    subtitle: 'How do we talk to a computer and see the result on screen?',
    analogy:
      'Writing code is like leaving a short note for a very literal assistant. Whenever you want text or a number shown on screen, use the language’s print command.',
    explanation:
      'Every language has a simple command to display output. Any literal text must be wrapped in quotes ("..."), or the computer thinks it is a variable name! Lines starting with a comment marker (# or //) are notes for humans and are ignored when the code runs.',
    keyRules: [
      'Always wrap text in quotes ("..." or \'...\'); numbers do not need quotes.',
      'Computers execute statements strictly from top to bottom, one line at a time.',
      'Use exact lowercase names (print in Python, console.log in JS/TS, fmt.Println in Go, println! in Rust).',
    ],
    traceSteps: [
      { step: 'Read first statement', state: 'Prepares "Coffee Ready" for output' },
      { step: 'Send to console', state: 'Output: Coffee Ready' },
      { step: 'Run second statement with a number', state: 'Prints 2 without needing quotes' },
    ],
    quiz: {
      question: 'To print the word Salam on screen, which form is correct?',
      options: ['Without quotes: print(Salam)', 'Wrapped in quotes: print("Salam")', 'Just writing Salam'],
      explanation: 'Text must always be inside quotes so the computer knows it is a string, not a variable name.',
    },
    extraQuiz: {
      question: 'What happens if you write print(Salam) without quotes?',
      options: [
        'A NameError / ReferenceError occurs because it looks for a variable named Salam',
        'It prints the word Salam',
        'It automatically adds quotes',
      ],
      explanation: 'Without quotes, the computer assumes Salam is a variable name and errors when it cannot find one.',
    },
    defaultTask: {
      taskTitle: 'Write Two Print Lines',
      taskDesc: 'Print a welcome message containing the word CodeVibe on the first line, and print the number 100 on the second line.',
      steps: [
        'On line 1, print a quoted string that includes CodeVibe.',
        'On line 2, print the number 100 without quotes.',
      ],
      pitfall: 'Forgetting quotes around text triggers a "not defined" error. Use matching double or single quotes.',
    },
    byLanguage: {
      python: {
        steps: [
          'On line 1, use print("...") to print text containing CodeVibe.',
          'On line 2, print the number 100 without quotes using print(100).',
        ],
        lineMeanings: [
          'Comment line (ignored by Python)',
          'Prints whatever is inside parentheses to the console',
          'String literal wrapped in double quotes',
          'Integer number — no quotes needed',
        ],
      },
      javascript: {
        steps: [
          'On line 1, use console.log("...") to print text containing CodeVibe.',
          'On line 2, print the number 100 without quotes using console.log(100).',
        ],
        lineMeanings: [
          'Single-line comment (ignored by JavaScript)',
          'Prints output to the console',
          'String literal wrapped in quotes',
          'Optional statement terminator in JS',
        ],
      },
      typescript: {
        steps: [
          'On line 1, use console.log("...") to print text containing CodeVibe.',
          'On line 2, print the number 100 without quotes using console.log(100).',
        ],
        lineMeanings: [
          'Single-line comment (ignored by TypeScript)',
          'Prints output to the console',
          'String literal wrapped in quotes',
          'Optional statement terminator',
        ],
      },
      go: {
        steps: [
          'On line 1, use fmt.Println("...") with text containing CodeVibe.',
          'On line 2, call fmt.Println(100) without quotes around 100.',
        ],
      },
      rust: {
        steps: [
          'On line 1, use println!("...") with text containing CodeVibe.',
          'On line 2, use println!("{}", 100) to print the number 100.',
        ],
      },
    },
  },
  'z2o-2-types': {
    shortTitle: 'Variables & Types',
    title: 'Variables & Data Types (Int, Float, String & Boolean)',
    subtitle: 'Learn exactly what integers, floats, strings, characters, and booleans are.',
    analogy:
      'A variable is like a labeled storage box. You write age on the label and put the number 22 inside. Every value stored in a box has a Data Type.',
    explanation:
      'Four foundational data types appear in almost every program: integers (int — whole numbers like 20 or -3), floats (decimal numbers with a dot like 18.5), strings (text in quotes like "Ali"; a single letter like "A" is a character), and booleans (true or false). The = sign means "store this value inside the box."',
    keyRules: [
      'A value’s data type controls what operations make sense (math on numbers, concatenation on text).',
      'Python uses capitalized True / False; JavaScript, TypeScript, Go, and Rust use lowercase true / false.',
      'The number 20 (int/number) and the text "20" (string) behave very differently in memory.',
    ],
    traceSteps: [
      { step: 'price = 50', state: 'Type: integer (int / number)' },
      { step: 'title = "Latte"', state: 'Type: string (str / string)' },
      { step: 'is_open = True', state: 'Type: boolean (bool)' },
    ],
    quiz: {
      question: 'Which value below is an integer (int)?',
      options: ['"42" (inside quotes)', '42 (whole number, no quotes)', '42.5 (decimal)'],
      explanation: '42 has no decimal point and no quotes, so it is an integer.',
    },
    extraQuiz: {
      question: 'Which value below is a floating-point number (float)?',
      options: ['"19.5"', '19.5', '19'],
      explanation: '19.5 without quotes and with a decimal dot is a float / decimal number.',
    },
    defaultTask: {
      taskTitle: 'Create 4 Variables with Different Types',
      taskDesc: 'Declare four variables: age (integer), score (float/decimal), name (string), and active (boolean true/false).',
      steps: [
        'Set age to a whole number (for example 20).',
        'Set score to a decimal number using a dot (for example 18.5).',
        'Set name to quoted text and active to a boolean value (without quotes).',
      ],
      pitfall: 'Do not wrap numbers or booleans in quotes — "true" is a string, not a boolean.',
    },
    byLanguage: {
      python: {
        taskDesc: 'Create four variables: age (int), score (float), name (string), and active (True or False).',
        steps: [
          'Set age to a whole number without decimals (e.g., 20).',
          'Set score to a decimal number (e.g., 18.5).',
          'Wrap name in quotes and set active to True or False (capitalized in Python).',
        ],
        pitfall: 'In Python, booleans MUST start with a capital letter: True and False (not true / false).',
        lineMeanings: [
          'Stores integer 22 in variable age',
          'Stores floating-point number 45.5 in price',
          'Stores string "Sara" inside quotes',
          'Python booleans start with a capital letter',
        ],
      },
      javascript: {
        taskDesc: 'Declare four variables: age (integer), score (decimal), name (string), and active (boolean true/false).',
        steps: [
          'Use let or const to declare all four variables.',
          'Use a dot for the decimal score (e.g., 18.5).',
          'Set active to lowercase true or false without quotes (NOT True!).',
        ],
        pitfall: 'In JavaScript, booleans MUST be lowercase: true / false. Writing True causes ReferenceError: True is not defined!',
        lineMeanings: [
          'Declares a variable whose value can change later',
          'Declares a constant variable that cannot be reassigned',
          'JavaScript booleans are always lowercase (true / false)',
          'Assignment operator: stores right-hand value into left-hand variable',
        ],
      },
      typescript: {
        taskDesc: 'Declare four typed variables: age (number), score (decimal number), name (string), and active (boolean).',
        steps: [
          'Use let or const with explicit types (number, string, boolean).',
          'Use a dot for score (e.g., 18.5).',
          'Set active to lowercase true or false without quotes.',
        ],
        pitfall: 'TypeScript booleans are lowercase true / false, and types are written after a colon (: string).',
      },
      go: {
        steps: [
          'Declare age, score, name, and active with := inside main().',
          'Use a dot for float64 score (e.g., 18.5).',
          'Use lowercase true or false for active.',
        ],
        pitfall: 'Go booleans are lowercase true / false and strings require double quotes ("...").',
      },
      rust: {
        steps: [
          'Declare age, score, name, and active with let inside main().',
          'Use a dot for f64 score (e.g., 18.5).',
          'Use lowercase true or false for active.',
        ],
        pitfall: 'Rust booleans are lowercase true / false and every statement ends with a semicolon (;).',
      },
    },
  },
  'z2o-2b-strings': {
    shortTitle: 'String Formatting',
    title: 'Clean String Formatting & Interpolation',
    subtitle: 'How do we embed names and numbers inside sentences effortlessly?',
    analogy:
      'Think of a fill-in-the-blank form: "Hello ___, you are ___ years old." String interpolation automatically drops your variables right into the blanks.',
    explanation:
      'Instead of gluing strings together with + and manually converting numbers to text, modern languages let you inject variables directly inside a template string.',
    keyRules: [
      'In Python, prefix quotes with f (f"...") and put variables inside { }.',
      'In JavaScript and TypeScript, use backticks (`...`) and ${ }.',
      'You can mix text and numbers directly inside formatted strings without manual conversion.',
    ],
    traceSteps: [
      { step: 'name = "Sara", age = 22', state: 'Two variables ready to embed' },
      { step: 'f"Hello {name}, age {age}"', state: 'Placeholders replaced by values' },
      { step: 'Result', state: '"Hello Sara, age 22"' },
    ],
    quiz: {
      question: 'In JavaScript, how do you build "Hello Ali" using modern template interpolation?',
      options: ['Regular quotes "..." with {name}', 'Backticks `...` with ${name}', 'Parentheses (...) with name'],
      explanation: 'JavaScript template literals require backticks (`) and ${...} syntax.',
    },
    extraQuiz: {
      question: 'In Python, what does print(f"{2 + 3} XP") output?',
      options: ['"{2 + 3} XP"', '"5 XP"', 'Syntax error'],
      explanation: 'Expressions inside f-string braces are evaluated first, producing "5 XP".',
    },
    defaultTask: {
      taskTitle: 'Build a Formatted Greeting',
      taskDesc: 'Write greet(name, age) so it returns the exact string "Hello <name>, age <age>".',
      steps: [
        'Use string interpolation to insert name and age into "Hello <name>, age <age>".',
        'Return the formatted string.',
      ],
      pitfall: 'In Python, forgetting the f before the quotes prints {name} literally. In JS/TS, using quotes instead of backticks prints ${name} literally.',
    },
    byLanguage: {
      python: {
        steps: ['Use f"Hello {name}, age {age}".', 'Return that formatted string.'],
        lineMeanings: ['f-string prefix enables {expr} interpolation', 'Injects name value', 'Injects level value'],
      },
      javascript: {
        steps: ['Use `Hello ${name}, age ${age}` with backticks.', 'Return that string.'],
        lineMeanings: ['Backticks start a template literal', 'Injects name value', 'Injects level value'],
      },
      typescript: {
        steps: ['Use `Hello ${name}, age ${age}` with backticks.', 'Return that string.'],
      },
    },
  },
  'z2o-2d-string-methods': {
    shortTitle: 'String Methods',
    title: 'Cleaning Text & Common String Methods',
    subtitle: 'Trim extra spaces and normalize letter casing cleanly.',
    analogy:
      'When a user types "  PyThOn " into a form with stray spaces and mixed case, clean it up before comparing or saving it.',
    explanation:
      'Strings come with built-in methods to trim whitespace around the edges and convert letters to lowercase or uppercase so searches and logins stay consistent.',
    keyRules: [
      'Trimming removes leading and trailing spaces without touching spaces inside words.',
      'Lowercasing makes "Ali@Mail.com" and "ali@mail.com" match reliably.',
      'You can chain methods together: text.trim().toLowerCase() or text.strip().lower().',
    ],
    traceSteps: [
      { step: 'raw = "  PyThOn  "', state: 'Contains extra spaces and mixed case' },
      { step: '.strip() / .trim()', state: '"PyThOn"' },
      { step: '.lower() / .toLowerCase()', state: '"python"' },
    ],
    quiz: {
      question: 'If text = "  CodeVibe  ", what is the result after trimming and lowercasing?',
      options: ['"codevibe"', '"  codevibe  "', '"CODEVIBE"'],
      explanation: 'Trim removes outer spaces and lower converts every letter to lowercase.',
    },
    extraQuiz: {
      question: 'Why do login forms convert emails to lowercase?',
      options: [
        'So "Ali@Mail.com" and "ali@mail.com" are treated as the same address',
        'To shorten the password',
        'To turn the email into a number',
      ],
      explanation: 'Normalizing case avoids duplicate accounts and login mismatches.',
    },
    defaultTask: {
      taskTitle: 'Normalize a Tag (clean_tag / cleanTag)',
      taskDesc: 'Trim spaces from both ends of text and convert every character to lowercase.',
      steps: [
        'Call trim/strip and then lowercase on text.',
        'Return the cleaned string.',
      ],
      pitfall: 'Strings are immutable — calling text.trim() alone without returning or saving the result leaves the original unchanged.',
    },
    byLanguage: {
      python: {
        steps: ['Call .strip() and then .lower() on text.', 'Return the cleaned string.'],
        lineMeanings: ['Removes spaces from start and end', 'Converts all letters to lowercase'],
      },
      javascript: {
        steps: ['Return text.trim().toLowerCase().'],
        lineMeanings: ['Removes outer whitespace', 'Converts all letters to lowercase'],
      },
    },
  },
  'z2o-2c-casting': {
    shortTitle: 'Type Casting',
    title: 'Type Conversion (String ↔ Number)',
    subtitle: 'Why does "10" + "20" produce "1020" instead of 30?',
    analogy:
      'Think of "10" as a sticky note with digits drawn on it, not a real coin. Before doing arithmetic, you must convert the note into an actual number.',
    explanation:
      'Inputs from forms and files often arrive as strings like "15". Adding two strings concatenates them ("15" + "25" = "1525"). Converting them to numbers first yields 40.',
    keyRules: [
      'Convert numeric strings before adding or multiplying (int() in Python, Number() in JS/TS).',
      'String + String joins text together; Number + Number performs arithmetic.',
      'Convert numbers back to strings with str() or String() when needed.',
    ],
    traceSteps: [
      { step: 'a = "15", b = "25"', state: 'Both inputs are strings' },
      { step: 'int(a), int(b)', state: 'Converted to integers 15 and 25' },
      { step: '15 + 25', state: 'Returns 40' },
    ],
    quiz: {
      question: 'What is "5" + "3" in JavaScript and Python?',
      options: ['Number 8', 'String "53"', 'System error'],
      explanation: 'The + operator concatenates strings, so "5" + "3" becomes "53".',
    },
    extraQuiz: {
      question: 'What does Number("10") + 5 evaluate to in JavaScript?',
      options: ['"105"', '15', 'NaN'],
      explanation: 'Number("10") converts the string to 10, then 10 + 5 equals 15.',
    },
    defaultTask: {
      taskTitle: 'Add Two Numeric Strings',
      taskDesc: 'Take two string numbers such as "15" and "25", convert both to integers, and return their sum.',
      steps: [
        'Convert both a and b from strings to integers.',
        'Return their numeric sum.',
      ],
      pitfall: 'Returning a + b without converting returns "1525" instead of 40.',
    },
    byLanguage: {
      python: {
        steps: ['Convert a and b using int(...).', 'Return int(a) + int(b).'],
        lineMeanings: ['String containing digits', 'Converts string into integer'],
      },
      javascript: {
        steps: ['Convert a and b using Number(...) or parseInt(..., 10).', 'Return the sum.'],
        lineMeanings: ['Converts string to number', 'Converts number to string'],
      },
    },
  },
  'z2o-3-operators': {
    shortTitle: 'Math & Strings',
    title: 'Arithmetic & Joining Strings',
    subtitle: 'Use variables for addition, multiplication, modulo (%), and messages.',
    analogy:
      'Operators are the buttons on your calculator — +, -, *, /, and % (remainder after division).',
    explanation:
      'You can combine variables with math operators to compute totals, discounts, and remainders, or join text strings together with +.',
    keyRules: [
      'Standard math precedence applies: * and / run before + and - unless grouped with parentheses.',
      'The modulo operator % gives the remainder after division (10 % 2 === 0 means even).',
      'Store calculated results in descriptive variable names.',
    ],
    traceSteps: [
      { step: 'price = 50, qty = 3', state: 'Unit price and quantity set' },
      { step: 'subtotal = price * qty', state: 'Calculates 150' },
      { step: 'subtotal - 10', state: 'Applies 10 discount → 140' },
    ],
    quiz: {
      question: 'What is 10 % 3 (the remainder when 10 is divided by 3)?',
      options: ['3', '1', '0'],
      explanation: '3 goes into 10 three times (9), leaving a remainder of 1.',
    },
    extraQuiz: {
      question: 'What is 2 + 3 * 4?',
      options: ['20', '14', '24'],
      explanation: 'Multiplication runs before addition: 3 * 4 = 12, then 2 + 12 = 14.',
    },
    defaultTask: {
      taskTitle: 'Calculate the Café Receipt',
      taskDesc: 'Given 3 cups of coffee at 40 each, compute total (price * count), rem (10 % 2), and greeting ("Salam " + name).',
      steps: [
        'Multiply price and count and store it in total.',
        'Store the remainder of 10 % 2 in rem.',
        'Set greeting to "Salam " + name.',
      ],
      pitfall: 'Don’t forget the space after "Salam " so it produces "Salam Ali" instead of "SalamAli".',
    },
    byLanguage: {
      python: { lineMeanings: ['Multiplication operator', 'Modulo (remainder) operator', 'Joins two strings together'] },
      javascript: { lineMeanings: ['Multiplication operator', 'Modulo (remainder) operator', 'Concatenates greeting with name'] },
    },
  },
  'z2o-3c-modulo': {
    shortTitle: 'Division & Modulo',
    title: 'Integer Division (//) & Modulo (%) in Practice',
    subtitle: 'Split minutes into hours and minutes, or detect even and odd numbers.',
    analogy:
      'If you share 13 cookies equally among 4 friends, each gets 3 whole cookies (integer division) and 1 is left over (modulo).',
    explanation:
      'Integer division drops the decimal remainder, while % gives you only the remainder. Together they break total minutes into [hours, minutes] cleanly.',
    keyRules: [
      'The % operator returns the remainder — ideal for even checks (n % 2 == 0) and cycles.',
      'Integer division (// in Python, Math.floor(a / b) in JS/TS) returns only the whole quotient.',
      'Combining both converts minutes into [hours, mins] or seconds into [mins, secs].',
    ],
    traceSteps: [
      { step: 'total_minutes = 135', state: 'Input total minutes' },
      { step: 'hours = 135 // 60', state: 'Whole quotient: 2 hours' },
      { step: 'mins = 135 % 60', state: 'Remainder: 15 minutes → [2, 15]' },
    ],
    quiz: {
      question: 'For 130 minutes, what is [130 // 60, 130 % 60]?',
      options: ['[2, 10]', '[1, 70]', '[2, 20]'],
      explanation: '130 = 2 × 60 + 10, so hours is 2 and minutes is 10.',
    },
    extraQuiz: {
      question: 'What is 17 % 5?',
      options: ['3', '2', '3.4'],
      explanation: '5 × 3 = 15, leaving a remainder of 2.',
    },
    defaultTask: {
      taskTitle: 'Convert Minutes to [Hours, Minutes]',
      taskDesc: 'Write a function that splits total minutes into a 2-element list/array: [hours, mins].',
      steps: [
        'Compute hours using integer division by 60.',
        'Compute mins using total % 60.',
        'Return [hours, mins].',
      ],
      pitfall: 'Regular division (/) in Python or JS returns a decimal like 2.166 — use // or Math.floor().',
    },
  },
  'z2o-3b-compare': {
    shortTitle: 'Comparisons',
    title: 'Comparison Operators & Creating Booleans',
    subtitle: 'The foundation of every decision: asking yes/no questions.',
    analogy:
      'A comparison is like a bouncer checking your ID: "Is age at least 18?" The answer is always simply yes (true) or no (false).',
    explanation:
      'Comparisons (==, ===, !=, !==, >, >=, <, <=) evaluate two values and return a boolean. You can return a comparison directly without an extra if statement.',
    keyRules: [
      '= assigns a value; == or === compares two values for equality.',
      'In JavaScript/TypeScript, prefer strict === and !== so types are checked too.',
      'Every comparison returns a boolean that you can return directly.',
    ],
    traceSteps: [
      { step: 'age = 18', state: 'Input value checked' },
      { step: 'age >= 18', state: '18 >= 18 is yes → true' },
      { step: 'age = 15 -> age >= 18', state: '15 >= 18 is no → false' },
    ],
    quiz: {
      question: 'What does 18 >= 18 evaluate to?',
      options: ['True / true', 'False / false', '18'],
      explanation: '>= means "greater than or equal to", so 18 >= 18 is true.',
    },
    extraQuiz: {
      question: 'Which operator checks that two values are NOT equal?',
      options: ['==', '!= / !==', '>='],
      explanation: '!= (or strict !== in JS/TS) checks inequality.',
    },
    defaultTask: {
      taskTitle: 'Check Legal Age (is_adult / isAdult)',
      taskDesc: 'Return true if age >= 18, otherwise false.',
      steps: ['You can directly return age >= 18!'],
      pitfall: 'Never confuse assignment (=) with comparison (== / ===).',
    },
  },
  'z2o-4-conditions': {
    shortTitle: 'If / Else',
    title: 'Making Decisions with If / Else',
    subtitle: 'How do we teach a computer to choose between two paths?',
    analogy:
      'If it is raining, take an umbrella; otherwise (else), wear sunglasses. Only one branch runs each time.',
    explanation:
      'An if statement runs its block only when the condition is true. Otherwise, the else block executes.',
    keyRules: [
      'In an if / else block, exactly one branch runs — never both.',
      'In Python, indentation (4 spaces) and a trailing colon (:) define the block.',
      'A return inside an if immediately exits the function with that value.',
    ],
    traceSteps: [
      { step: 'Input: score = 75', state: 'Reaches if score >= 50' },
      { step: 'Check: 75 >= 50', state: 'Condition is true → enter if branch' },
      { step: 'Output "PASS"', state: 'else branch is skipped' },
    ],
    quiz: {
      question: 'Which syntax checks whether score equals 100?',
      options: ['if score = 100', 'if score == 100 (or === in JS)', 'if score -> 100'],
      explanation: 'A single = assigns; == or === compares equality.',
    },
    extraQuiz: {
      question: 'If a return runs inside an if branch, does the else branch still execute?',
      options: [
        'No — return immediately ends the function',
        'Yes — execution always continues to the last line',
        'Only in Python',
      ],
      explanation: 'return stops the function immediately and hands back the result.',
    },
    defaultTask: {
      taskTitle: 'Check Pass or Retry',
      taskDesc: 'Given score = 75, print "PASS" if score >= 50, otherwise print "RETRY".',
      steps: [
        'Write an if condition checking score >= 50.',
        'Print "PASS" inside the if branch.',
        'Add an else branch that prints "RETRY".',
      ],
      pitfall: 'Missing indentation/colon in Python or missing parentheses/braces in JS causes syntax errors.',
    },
  },
  'z2o-4b-logic': {
    shortTitle: 'Combined Logic',
    title: 'Multiple Branches (elif / else if) & and / or',
    subtitle: 'Make decisions when there are more than two cases.',
    analogy:
      'Like grading exams: 90+ earns an A, 70+ earns a B, and anything lower earns a C.',
    explanation:
      'Chain conditions from most specific to most general. Combine rules using AND (&& / and) when all conditions must hold, or OR (|| / or) when any one suffices.',
    keyRules: [
      'Chains run top-to-bottom and stop at the first matching condition.',
      'Put tighter bounds (>= 90) before broader bounds (>= 70).',
      'AND (&& / and) requires both true; OR (|| / or) needs at least one true.',
    ],
    traceSteps: [
      { step: 'Input: score = 82', state: '82 >= 90? No → check next branch' },
      { step: 'Check: 82 >= 70', state: 'True! Enters "B" branch' },
      { step: 'Result', state: 'else is skipped → "B"' },
    ],
    quiz: {
      question: 'When is (A and B) / (A && B) true?',
      options: ['Only when both A and B are true', 'When at least one is true', 'When neither is true'],
      explanation: 'AND requires every combined condition to be true.',
    },
    extraQuiz: {
      question: 'What does (False or True) evaluate to?',
      options: ['True', 'False', 'None'],
      explanation: 'OR returns true whenever at least one operand is true.',
    },
    defaultTask: {
      taskTitle: 'Convert Score to Grade A / B / C',
      taskDesc: 'Write grade_label(score): return "A" for >= 90, "B" for >= 70, else "C".',
      steps: [
        'Check >= 90 first and return "A".',
        'Check >= 70 next with elif / else if and return "B".',
        'Finish with else returning "C".',
      ],
      pitfall: 'Checking >= 70 before >= 90 would incorrectly return "B" for a score of 95!',
    },
  },
  'z2o-5-arrays': {
    shortTitle: 'Lists & Arrays',
    title: 'Lists / Arrays & Zero-Based Indexing',
    subtitle: 'Store 10 or 100 items neatly inside a single variable.',
    analogy:
      'Think of a row of numbered lockers starting at 0, not 1. Locker 0 holds the first item.',
    explanation:
      'Lists/arrays keep ordered items in one variable. Access any slot using brackets [index], and check how many items are stored using length / len().',
    keyRules: [
      'Indexing always starts at 0: the first element is list[0].',
      'The last element is at index length - 1.',
      'Use len(list) in Python or list.length in JS/TS to get the item count.',
    ],
    traceSteps: [
      { step: 'drinks = ["Latte", "Tea", "Mocha"]', state: 'Indices are 0, 1, 2' },
      { step: 'drinks[0]', state: '"Latte"' },
      { step: 'len(drinks) / drinks.length', state: '3 items total' },
    ],
    quiz: {
      question: 'In menu = ["Latte", "Tea", "Mocha"], what is menu[1]?',
      options: ['"Latte"', '"Tea"', '"Mocha"'],
      explanation: 'Because indexing starts at 0, index 1 is the second item ("Tea").',
    },
    extraQuiz: {
      question: 'If nums = [10, 20, 30], what is nums[0] + nums[2]?',
      options: ['30', '40', '50'],
      explanation: 'nums[0] is 10 and nums[2] is 30, so 10 + 30 = 40.',
    },
    defaultTask: {
      taskTitle: 'Read First Item & Length',
      taskDesc: 'Given numbers = [10, 20, 30, 40], store the first item in first and the item count in count.',
      steps: [
        'Use numbers[0] to assign first.',
        'Use len(numbers) / numbers.length to assign count.',
      ],
      pitfall: 'Index 1 is the second item, not the first!',
    },
  },
  'z2o-5b-array-ops': {
    shortTitle: 'Ends & Slicing',
    title: 'First Item, Last Item & Slicing',
    subtitle: 'Always grab the last element safely without hardcoding an index.',
    analogy:
      'Instead of remembering how many books are on a shelf, just ask for "the last one on the right."',
    explanation:
      'Lists change size constantly. Use items[-1] in Python or items[items.length - 1] in JS/TS so your code works for any list length.',
    keyRules: [
      'First element is always items[0].',
      'Last element is items[-1] in Python or items[items.length - 1] in JS/TS.',
      'Slices take [start, end) — start is included, end is excluded.',
    ],
    traceSteps: [
      { step: 'items = ["A", "B", "C"]', state: 'Length is 3' },
      { step: 'items[0]', state: '"A"' },
      { step: 'items[-1] / items[length - 1]', state: '"C"' },
    ],
    quiz: {
      question: 'For an array with 5 items, what is the index of the last item?',
      options: ['5', '4', '1'],
      explanation: 'Indices run 0, 1, 2, 3, 4 — so the last item is at index 4.',
    },
    extraQuiz: {
      question: 'What does [10, 20, 30, 40].slice(1, 3) return in JavaScript?',
      options: ['[20, 30]', '[20, 30, 40]', '[10, 20, 30]'],
      explanation: 'slice(1, 3) includes indices 1 and 2, stopping before index 3.',
    },
    defaultTask: {
      taskTitle: 'Return First & Last Elements',
      taskDesc: 'Write first_and_last(items) to return a 2-item list/array: [first, last].',
      steps: ['Build and return [firstItem, lastItem] without modifying the input list.'],
      pitfall: 'In JavaScript, items[-1] returns undefined — always use items[items.length - 1] or items.at(-1).',
    },
  },
  'z2o-6-loops': {
    shortTitle: 'For Loops',
    title: 'Loops — Repeating Automatically Over Lists',
    subtitle: 'Process 10 or 10,000 items without copy-pasting code.',
    analogy:
      'Think of scanning every item in a shopping basket one by one and adding positive prices to your running receipt.',
    explanation:
      'A for loop walks through every item in a collection automatically. Initialize your accumulator (total = 0) before the loop starts!',
    keyRules: [
      'Always initialize total = 0 BEFORE the loop, never inside it.',
      'Combine loops with if inside the body to filter items as you scan.',
      'Use += to add into your running accumulator.',
    ],
    traceSteps: [
      { step: 'total = 0', state: 'Accumulator ready before loop' },
      { step: 'n = 5 (> 0)', state: 'total becomes 5' },
      { step: 'n = -1 (skipped)', state: 'total stays 5' },
    ],
    quiz: {
      question: 'Where should total = 0 be declared when summing a list?',
      options: ['Before the for loop starts', 'Inside the for loop', 'After the loop finishes'],
      explanation: 'If declared inside the loop, total resets to 0 on every iteration.',
    },
    extraQuiz: {
      question: 'What happens if you accidentally put total = 0 inside the loop body?',
      options: [
        'The running sum is erased and reset to 0 on every pass',
        'The program runs faster',
        'Every number gets doubled',
      ],
      explanation: 'Resetting total inside the loop means only the last matching item survives.',
    },
    defaultTask: {
      taskTitle: 'Sum Only Positive Numbers',
      taskDesc: 'Given nums = [-3, 5, 2, -1, 8], use a for loop to add only numbers > 0 into total.',
      steps: [
        'Create a for loop over nums.',
        'Check if n > 0 inside the loop.',
        'Add n to total using total += n.',
      ],
      pitfall: 'Do not reset total = 0 inside the loop body.',
    },
  },
  'z2o-6b-accumulator': {
    shortTitle: 'Counting Loop',
    title: 'The Counter Pattern Inside Loops',
    subtitle: 'Count how many items match a specific condition.',
    analogy:
      'Like a tally clicker at a doorway: every time a matching person walks in, press the clicker once (+1).',
    explanation:
      'Counting increments a counter by 1 (count += 1) instead of adding the item’s value (total += n).',
    keyRules: [
      'count += 1 counts occurrences; total += n sums values.',
      'Start count = 0 before entering the loop.',
      'Return count after the loop ends.',
    ],
    traceSteps: [
      { step: 'count = 0', state: 'Counter starts at zero' },
      { step: 'n = 4 (> 0)', state: 'count becomes 1' },
      { step: 'n = -2', state: 'Skipped → count stays 1' },
    ],
    quiz: {
      question: 'What is the difference between count += 1 and total += n?',
      options: [
        'count tracks how many items matched; total sums their values',
        'They do the exact same thing',
        'count only works on strings',
      ],
      explanation: 'Use +1 for counting matching elements and +n for summing values.',
    },
    extraQuiz: {
      question: 'What should count_positives([0, 0, 0]) return?',
      options: ['3', '0', '1'],
      explanation: '0 is not strictly greater than 0, so the count is 0.',
    },
    defaultTask: {
      taskTitle: 'Count Positive Numbers',
      taskDesc: 'Write count_positives(nums) returning how many elements are strictly greater than 0.',
      steps: [
        'Initialize count = 0.',
        'Loop through nums and increment count += 1 when n > 0.',
        'Return count.',
      ],
      pitfall: 'Use strict > 0 rather than >= 0 so zeros are not counted as positive.',
    },
  },
  'z2o-6c-while': {
    shortTitle: 'While Loops',
    title: 'While Loops — Repeat Until a Condition Ends',
    subtitle: 'Use while when you do not know the exact number of iterations ahead of time.',
    analogy:
      'Keep pouring coffee while the cup is not full yet. Stop the moment the condition becomes false.',
    explanation:
      'A while loop checks its condition before every iteration. Make sure something inside the loop moves it toward stopping — otherwise it runs forever!',
    keyRules: [
      'Every while loop must update the variable used in its condition.',
      'If the condition starts false (e.g., n = -2), the loop body runs 0 times.',
      'Forgetting to decrement n causes an infinite loop.',
    ],
    traceSteps: [
      { step: 'n = 3, out = []', state: 'Initial state' },
      { step: 'Iteration 1', state: 'Append 3, n becomes 2' },
      { step: 'Iteration 2–3', state: 'out = [3, 2, 1], n = 0 → stops' },
    ],
    quiz: {
      question: 'What happens if you forget to decrease n inside while (n > 0)?',
      options: ['It loops forever (infinite loop)', 'It runs only once', 'n becomes 0 automatically'],
      explanation: 'The condition never becomes false, causing an infinite loop.',
    },
    extraQuiz: {
      question: 'What does countdown(-2) return?',
      options: ['[-2, -1]', '[] (empty list)', 'Infinite loop'],
      explanation: '-2 > 0 is immediately false, so the loop body never executes.',
    },
    defaultTask: {
      taskTitle: 'Countdown to 1',
      taskDesc: 'Write countdown(n) using a while loop to build and return a list from n down to 1.',
      steps: [
        'Create an empty list/array.',
        'While n > 0, push/append n and decrement n by 1.',
        'Return the list/array.',
      ],
      pitfall: 'Always include n -= 1 so the loop finishes.',
    },
  },
  'z2o-6d-loop-control': {
    shortTitle: 'Break & Continue',
    title: 'Controlling Loops with break & continue',
    subtitle: 'Skip invalid items or stop the entire loop early.',
    analogy:
      'continue skips one rotten apple and keeps checking the basket; break stops immediately as soon as you hit the stop sign.',
    explanation:
      'continue jumps straight to the next iteration, skipping the rest of the current pass. break exits the loop entirely.',
    keyRules: [
      'break exits the entire loop immediately.',
      'continue skips only the current item and continues to the next iteration.',
      'Checking sentinel stop values (like 0) keeps code clean and fast.',
    ],
    traceSteps: [
      { step: '5', state: 'Added → total = 5' },
      { step: '-1', state: 'continue → skipped' },
      { step: '3, then 0', state: 'total = 8, then break stops loop' },
    ],
    quiz: {
      question: 'On [5, -1, 3, 0, 9], skipping negatives (continue) and stopping at 0 (break), what is the sum?',
      options: ['8', '17', '7'],
      explanation: '5 + 3 = 8; -1 is skipped and 9 is never reached after 0.',
    },
    extraQuiz: {
      question: 'What is the core difference between break and continue?',
      options: [
        'break exits the whole loop; continue skips to the next iteration',
        'continue closes the entire program',
        'There is no difference',
      ],
      explanation: 'break terminates looping; continue only skips the current pass.',
    },
    defaultTask: {
      taskTitle: 'Sum Until Stop (0)',
      taskDesc: 'Sum positive numbers; ignore negatives with continue and stop immediately with break upon seeing 0.',
      steps: [
        'Initialize total = 0 and loop through nums.',
        'If n < 0, continue; if n == 0, break.',
        'Otherwise add n to total and return total after the loop.',
      ],
      pitfall: 'Checking continue/break after total += n would add negative numbers first!',
    },
  },
  'z2o-7-functions': {
    shortTitle: 'Functions & return',
    title: 'Functions — Reusable Logic Machines',
    subtitle: 'What is a function, and how does return differ from print?',
    analogy:
      'A coffee machine takes beans + water (inputs), brews (process), and hands you a cup (return value).',
    explanation:
      'Functions package reusable logic with clear inputs (parameters) and an output handed back via return so other code and automated tests can use it.',
    keyRules: [
      'A function takes parameters, processes them, and returns a result.',
      'print/console.log only displays text for humans; return gives the value back to code.',
      'Give functions clear, verb-based names describing one focused task.',
    ],
    traceSteps: [
      { step: 'Call calc_area(4, 5)', state: 'w = 4 and h = 5 enter the function' },
      { step: 'Compute 4 * 5', state: 'Result: 20' },
      { step: 'return 20', state: 'Hands 20 back to caller' },
    ],
    quiz: {
      question: 'Which command lets a function’s result be reused and tested by other code?',
      options: ['Only print / console.log', 'return the value', 'Just write the variable name'],
      explanation: 'Automated tests and callers read the value returned by return.',
    },
    extraQuiz: {
      question: 'If a function prints a number instead of returning it, what does the caller receive?',
      options: ['None / undefined', 'The printed number', '0'],
      explanation: 'Without return, functions implicitly return None (Python) or undefined (JS/TS).',
    },
    defaultTask: {
      taskTitle: 'Your First Standalone Function',
      taskDesc: 'Write calc_total taking price and count, returning their product (price * count).',
      steps: [
        'Keep the provided function signature.',
        'Return price * count inside the function body.',
      ],
      pitfall: 'Using print/console.log instead of return causes tests to receive None/undefined.',
    },
  },
  'z2o-7b-defaults': {
    shortTitle: 'Default Params',
    title: 'Default Parameters & Cleaner Functions',
    subtitle: 'Build functions that still work gracefully when optional inputs are omitted.',
    analogy:
      'Ordering "a coffee" without specifying size automatically gives you the default medium cup.',
    explanation:
      'Default parameter values remove repetition in the common case while still letting callers override them when needed.',
    keyRules: [
      'Default values let callers omit optional arguments.',
      'Always place parameters with defaults AFTER required parameters.',
      'In TypeScript, rate: number = 10 declares both the type and the default.',
    ],
    traceSteps: [
      { step: 'apply_tax(100)', state: 'Second argument omitted → rate = 10' },
      { step: '100 * (1 + 10 / 100)', state: 'Output: 110' },
      { step: 'apply_tax(100, 20)', state: '20 overrides 10 → 120' },
    ],
    quiz: {
      question: 'Given def add_tax(price, rate=10), what is rate when calling add_tax(100)?',
      options: ['0', '10', 'Error'],
      explanation: 'When the second argument is omitted, rate defaults to 10.',
    },
    extraQuiz: {
      question: 'Which Python function definition causes a SyntaxError?',
      options: ['def f(a=1, b):', 'def f(b, a=1):', 'def f(a=1, b=2):'],
      explanation: 'Required parameters cannot follow parameters that have default values.',
    },
    defaultTask: {
      taskTitle: 'Price with Default Tax',
      taskDesc: 'Write apply_tax(price, rate=10) returning the final price after adding rate% tax.',
      steps: [
        'Keep the default rate of 10 in the function signature.',
        'Return price * (1 + rate / 100).',
      ],
      pitfall: 'Don’t forget to divide rate by 100 — multiplying by (1 + 10) gives 11× the price!',
    },
  },
  'z2o-7c-scope': {
    shortTitle: 'Variable Scope',
    title: 'Variable Scope & Composing Calculations',
    subtitle: 'Understand local variables so functions stay clean and conflict-free.',
    analogy:
      'Sticky notes inside one office stay inside that room — people outside can only see what you explicitly hand through the door (return).',
    explanation:
      'Variables declared inside a function are local to that function. They cannot leak out or collide with similarly named variables elsewhere.',
    keyRules: [
      'Variables created inside a function have local scope and do not exist outside.',
      'Breaking complex work into focused helper functions prevents subtle bugs.',
      'Pure functions rely only on their parameters, making them effortless to test.',
    ],
    traceSteps: [
      { step: 'final_bill(50, 3, 20)', state: 'price=50, qty=3, discount=20 are local' },
      { step: 'sub = 50 * 3', state: 'Local sub becomes 150' },
      { step: '150 * (1 - 20 / 100)', state: 'Returns 120; locals are cleaned up' },
    ],
    quiz: {
      question: 'With price=50, qty=3, discount=20, what is sub * (1 - discount / 100)?',
      options: ['120', '150', '130'],
      explanation: 'sub is 150, minus 20% (30) equals 120.',
    },
    extraQuiz: {
      question: 'If tax = 10 is defined inside calc(), can code outside calc() read tax directly?',
      options: [
        'No — variables inside a function are local to it',
        'Yes — it is accessible everywhere',
        'Only inside loops',
      ],
      explanation: 'Local variables disappear outside the function body.',
    },
    defaultTask: {
      taskTitle: 'Build final_bill(price, qty, discount=0)',
      taskDesc: 'Create a local variable sub = price * qty, then return the final bill after applying discount%.',
      steps: [
        'Store price * qty in local variable sub.',
        'Return sub * (1 - discount / 100).',
      ],
      pitfall: 'Keep sub local inside the function instead of defining a global variable.',
    },
  },
  'z2o-8-project': {
    shortTitle: 'Capstone Project',
    title: 'Mini Project: Café Order Discount Calculator',
    subtitle: 'Combine everything you learned: function + loop + condition!',
    analogy:
      'A real cashier first scans every item to get the full subtotal, and only AFTER scanning everything decides if the order qualifies for a 20% discount.',
    explanation:
      'This capstone unites all 5 beginner chapters: iterate through a list of prices, accumulate the total, then apply a 20% discount if total >= 100.',
    keyRules: [
      'Real projects combine patterns: loop accumulation + conditional branching + return.',
      'Finish summing the entire cart BEFORE checking the >= 100 discount threshold.',
      'An empty cart always returns 0 with no discount.',
    ],
    traceSteps: [
      { step: 'prices = [60, 40]', state: 'Loop sums total = 100' },
      { step: 'Check: total >= 100', state: '100 >= 100 is true → apply 20% off' },
      { step: '100 * 0.8', state: 'Final output: 80' },
    ],
    quiz: {
      question: 'Applying a 20% discount to total equals multiplying total by which number?',
      options: ['total * 0.2', 'total * 0.8', 'total + 20'],
      explanation: 'Subtracting 20% leaves 80% of the price: total * 0.8.',
    },
    extraQuiz: {
      question: 'Why is checking total >= 100 INSIDE the loop a logic bug?',
      options: [
        'The discount belongs on the final subtotal, not intermediate partial sums!',
        'Loops cannot multiply numbers',
        'Loops only run once',
      ],
      explanation: 'Checking inside the loop could trigger multiple discounts on the same order.',
    },
    defaultTask: {
      taskTitle: 'Build checkout_total',
      taskDesc: 'Sum all prices in the list; if the total is >= 100, apply a 20% discount (total * 0.8); otherwise return total.',
      steps: [
        'Initialize total = 0 and loop through prices to add every price.',
        'After the loop, if total >= 100 return total * 0.8.',
        'Otherwise return total.',
      ],
      pitfall: 'Check the discount condition AFTER the loop ends, not inside it.',
    },
  },
};

export function applyLineMeanings(
  original: LineBreakdownItem[],
  meanings?: string[],
): LineBreakdownItem[] {
  if (!meanings || meanings.length === 0) return original;
  return original.map((item, idx) => ({
    token: item.token,
    meaning: meanings[idx] ?? item.meaning,
  }));
}
