export interface ChapterEnText {
  title: string;
  shortTitle: string;
  subtitle: string;
}

export const CHAPTERS_EN: Record<string, ChapterEnText> = {
  'beg-ch-1': {
    title: 'Chapter 1: Getting Started, Variables & Strings',
    shortTitle: 'Ch 1: Text Basics',
    subtitle: 'Printing output, data types, formatting, and string methods',
  },
  'beg-ch-2': {
    title: 'Chapter 2: Type Casting, Math & Comparisons',
    shortTitle: 'Ch 2: Operators',
    subtitle: 'Type conversions, arithmetic operators, modulo, and comparisons',
  },
  'beg-ch-3': {
    title: 'Chapter 3: Conditions & Lists',
    shortTitle: 'Ch 3: If & Lists',
    subtitle: 'Conditionals, combined logic, arrays, and slicing',
  },
  'beg-ch-4': {
    title: 'Chapter 4: Loops & Flow Control',
    shortTitle: 'Ch 4: Loops',
    subtitle: 'for loops, accumulators, while loops, and break/continue',
  },
  'beg-ch-5': {
    title: 'Chapter 5: Functions, Scope & Capstone',
    shortTitle: 'Ch 5: Functions',
    subtitle: 'Defining functions, default parameters, scope, and shopping cart',
  },
  'adv-ch-1': {
    title: 'Adv Chapter 1: Dictionaries & Data Transforms',
    shortTitle: 'Ch 1: Data & Reduce',
    subtitle: 'Nested objects/dicts, map/filter, and reduce accumulators',
  },
  'adv-ch-2': {
    title: 'Adv Chapter 2: Sorting, Validation & Matrices',
    shortTitle: 'Ch 2: Core Algos',
    subtitle: 'Multi-key sorting, string parsing, validators, and 2D grids',
  },
  'adv-ch-3': {
    title: 'Adv Chapter 3: Sets, Frequencies & Grouping',
    shortTitle: 'Ch 3: Sets & GroupBy',
    subtitle: 'Order-preserving dedupe, frequency tables, and GroupBy',
  },
  'adv-ch-4': {
    title: 'Adv Chapter 4: Engineering Patterns & Engine',
    shortTitle: 'Ch 4: Final Project',
    subtitle: 'Guard clauses, two pointers, event processor, and cart engine',
  },
};
