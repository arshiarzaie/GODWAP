export interface CompassMilestoneEn {
  title: string;
  miniProject: string;
}

export interface CompassTrackEn {
  tagline: string;
  milestones: Record<string, CompassMilestoneEn>;
}

export const COMPASS_TRACKS_EN: Record<string, CompassTrackEn> = {
  typescript: {
    tagline: 'Go from messy JavaScript to safe, scalable TypeScript in 6 weeks',
    milestones: {
      'ts-1': { title: 'Core Types & Type Narrowing', miniProject: 'Café order form validator' },
      'ts-2': { title: 'Interfaces & Type Aliases', miniProject: 'Interactive menu data model' },
      'ts-3': { title: 'Practical Generics', miniProject: 'Type-safe order queue' },
      'ts-4': { title: 'Essential Utility Types', miniProject: 'Profile patch updater' },
      'ts-5': { title: 'Async & API Typing', miniProject: 'Typed API fetch client' },
      'ts-6': { title: 'Real Project Architecture', miniProject: 'Local-first notes app' },
    },
  },
  python: {
    tagline: 'The vital 20% of Python that solves 80% of real-world problems',
    milestones: {
      'py-1': { title: 'Core Data Structures', miniProject: 'Receipt expense analyzer' },
      'py-2': { title: 'List & Dict Comprehensions', miniProject: 'Score filter & sorter' },
      'py-3': { title: 'Clean Modular Functions', miniProject: 'CLI unit converter' },
      'py-4': { title: 'Files & JSON Persistence', miniProject: 'Daily habit logger' },
      'py-5': { title: 'Error Handling & Testing', miniProject: '5 unit tests for calculator' },
      'py-6': { title: 'Real Automation Script', miniProject: 'Daily weather report bot' },
    },
  },
  react: {
    tagline: 'Component-driven thinking and clean state without extra bloat',
    milestones: {
      're-1': { title: 'JSX & Component Composition', miniProject: 'Learning path cards' },
      're-2': { title: 'State & User Events', miniProject: 'Filterable task list' },
      're-3': { title: 'Effects & Lifecycle', miniProject: 'Café Pomodoro timer' },
      're-4': { title: 'Forms & Validation', miniProject: 'Roadmap builder form' },
      're-5': { title: 'Custom Hooks & Reuse', miniProject: 'useLocalStorage progress hook' },
      're-6': { title: 'Performance & UI Architecture', miniProject: 'Complete learning dashboard' },
    },
  },
  sql: {
    tagline: 'Master analytical queries and relational database design',
    milestones: {
      'sq-1': { title: 'SELECT, Filtering & Sorting', miniProject: 'Top-selling drinks report' },
      'sq-2': { title: 'Aggregation & Grouping', miniProject: 'Weekly café sales summary' },
      'sq-3': { title: 'JOINs & Table Relations', miniProject: 'Users & orders join query' },
      'sq-4': { title: 'Subqueries & CTEs', miniProject: 'Monthly VIP customers query' },
      'sq-5': { title: 'Window Functions', miniProject: 'User XP leaderboard' },
      'sq-6': { title: 'Indexing & Optimization', miniProject: 'Tune yearly report query' },
    },
  },
  go: {
    tagline: 'Build fast, concurrent backend services without complexity',
    milestones: {
      'go-1': { title: 'Core Syntax & Slices', miniProject: 'Simple log analyzer' },
      'go-2': { title: 'Interfaces & Error Handling', miniProject: 'Server config validator' },
      'go-3': { title: 'Goroutines & Channels', miniProject: 'Concurrent worker pool' },
      'go-4': { title: 'Web Servers with net/http', miniProject: 'Task manager REST API' },
      'go-5': { title: 'Testing & Benchmarks', miniProject: 'Full API test suite' },
      'go-6': { title: 'Single-Binary Release & Deploy', miniProject: 'Production microservice' },
    },
  },
  rust: {
    tagline: 'C++-class speed with full memory safety in 6 weeks',
    milestones: {
      'rs-1': { title: 'Ownership & Borrowing', miniProject: 'Memory-safe string processor' },
      'rs-2': { title: 'Enums & Pattern Matching', miniProject: 'CLI command parser' },
      'rs-3': { title: 'Structs, Traits & Generics', miniProject: 'Generic shopping cart' },
      'rs-4': { title: 'Collections & Iterators', miniProject: 'High-speed word counter' },
      'rs-5': { title: 'Async with Tokio & Serde', miniProject: 'Concurrent web client' },
      'rs-6': { title: 'Testing, Cargo & Crates', miniProject: 'Complete CLI utility' },
    },
  },
};
