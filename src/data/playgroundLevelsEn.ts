import type { BlockCommand } from './playgroundLevels';

export const PLAYGROUND_BLOCK_LABELS_EN: Record<BlockCommand, string> = {
  RIGHT: 'Right',
  LEFT: 'Left',
  UP: 'Up',
  DOWN: 'Down',
  COLLECT: 'Collect Fuel',
  IF_FUEL_COLLECT: 'If Fuel, Collect',
  STEP_IF_CLEAR: 'Step Right If Clear',
};

export const PLAYGROUND_SECTORS_EN: Record<1 | 2 | 3 | 4, { title: string; subtitle: string }> = {
  1: { title: 'Sector 1: Basics & Sequence', subtitle: 'Levels 1 to 6' },
  2: { title: 'Sector 2: Loops & Smarts', subtitle: 'Levels 7 to 12' },
  3: { title: 'Sector 3: Asteroid Belt', subtitle: 'Levels 13 to 18' },
  4: { title: 'Sector 4: Galactic Orbit (8×8)', subtitle: 'Levels 19 to 24' },
};

export const PLAYGROUND_LEVELS_EN: Record<string, { title: string; subtitle: string; hint: string }> = {
  'rocket-1': {
    title: '1. Straight Refuel',
    subtitle: 'Fly the rocket right, grab every fuel pod, and reach the launch pad.',
    hint: 'Right → Collect → Right ×2 → Collect → Right',
  },
  'rocket-2': {
    title: '2. Asteroid Detour',
    subtitle: 'Do not cross the blocked lane; go up, collect fuel, and drop back down.',
    hint: 'Keep your queue short using ×2 repeats on Up and Down.',
  },
  'rocket-3': {
    title: '3. Triple Fuel Mission',
    subtitle: 'Pick up all three fuel pods before landing on the launch pad.',
    hint: 'From column 0: Up ×2, Right ×2, Up ×2, Right ×2.',
  },
  'rocket-4': {
    title: '4. Loop Highway',
    subtitle: 'Long route ahead! Use ×3 or ×4 repeats so your queue stays compact.',
    hint: 'Right ×4 → Collect → Right → Up ×4 → Collect → Up',
  },
  'rocket-5': {
    title: '5. Conditional Fuel Pickup',
    subtitle: 'Use "If Fuel, Collect" to safely check cells for fuel as you move.',
    hint: 'Step across the row combining movement repeats with conditional pickups.',
  },
  'rocket-6': {
    title: '6. Smart Obstacle Run',
    subtitle: 'Weave across the 6×6 asteroid field with as few blocks as possible.',
    hint: 'Right ×3 (Collect) → Down ×3 (Collect) → Right ×2 (Collect) → Down ×2.',
  },
  'rocket-7': {
    title: '7. Asteroid Spiral',
    subtitle: 'Design the tightest spiral across the 6×6 grid using repeat loops.',
    hint: 'Right ×5 → fuel, Up ×3 → fuel, Left ×3 → fuel, then head to [0,0].',
  },
  'rocket-8': {
    title: '8. Four-Way Passage',
    subtitle: 'Four fuel pods await inside this dense asteroid maze.',
    hint: 'Clear the upper path first, drop down column 3, then fly right along row 5.',
  },
  'rocket-9': {
    title: '9. Zigzag Sweep',
    subtitle: 'Collect all four fuel pods using a back-and-forth sweeping pattern.',
    hint: 'Sweep top row → fuel → step down 2 → fuel → sweep back → step down 3 → fuel.',
  },
  'rocket-10': {
    title: '10. Conditional Bridge',
    subtitle: 'Thread through narrow column 4 and gather all four pods conditionally.',
    hint: 'Clear row 1, drop down column 4, grab [1,4], and return to the pad.',
  },
  'rocket-11': {
    title: '11. Safe Corridor',
    subtitle: 'Dense rocks block straight paths — only the staircase corridor is open.',
    hint: 'Right ×2 → fuel → Up ×3 → fuel → Right ×3 → fuel → Up ×2.',
  },
  'rocket-12': {
    title: '12. Twin Pillars (7×7)',
    subtitle: 'Welcome to 7×7! Pass between two tall asteroid walls and grab 4 pods.',
    hint: 'Climb column 1, cross over wall 1, descend the middle gap, climb column 5.',
  },
  'rocket-13': {
    title: '13. Asteroid Fortress',
    subtitle: 'Circle the fortress, collect corner fuel, and enter via the secret gate.',
    hint: 'Trace the outer 7×7 perimeter; the gate into the core opens at [0,2]!',
  },
  'rocket-14': {
    title: '14. Dual Orbit',
    subtitle: 'Navigate between two asteroid belts using the fewest blocks possible.',
    hint: 'Left to [0,6] → Up to [0,3] → Right across to [6,3] → Up to [6,0] → Left to pad.',
  },
  'rocket-15': {
    title: '15. 7×7 Stairway',
    subtitle: 'Step between floating rocks collecting all 4 fuel pods along the way.',
    hint: 'Right ×2 → fuel → Down ×3 → fuel → Right ×3 → fuel → Down ×3 → fuel → Right ×1.',
  },
  'rocket-16': {
    title: '16. Nebula Scanner',
    subtitle: 'Follow the reverse S-curve and collect fuel conditionally.',
    hint: 'Up ×4 → check → Right ×3 → check → Down ×2 → check → Right ×3 → check → Up ×4.',
  },
  'rocket-17': {
    title: '17. Twin Gate',
    subtitle: 'Only a narrow middle bridge connects two horizontal asteroid walls.',
    hint: 'Left ×3 → fuel → Down ×3 → fuel → Right ×6 → fuel → Down ×3 → fuel → Left ×3.',
  },
  'rocket-18': {
    title: '18. Central Citadel (Sector 3 Boss)',
    subtitle: 'Stone walls shield the pad; circle the edge and enter via the east gate.',
    hint: 'Left ×6 → Up ×6 → Right ×6 → Down ×3 → slip through [5,3] left 3 steps to core!',
  },
  'rocket-19': {
    title: '19. Enter the 8×8 Galaxy',
    subtitle: 'The full 8×8 map is open! Use ×7 repeats to span the galaxy.',
    hint: 'Right ×7 → fuel → Up ×3 → fuel → Left ×7 → fuel → Up ×4 → fuel → Right ×7.',
  },
  'rocket-20': {
    title: '20. Star Harvester',
    subtitle: 'Sweep vertical columns to scoop every fuel pod at the ends.',
    hint: 'Drop down column 3, shift right 2 at the bottom, climb column 5, descend column 7.',
  },
  'rocket-21': {
    title: '21. Smart 8×8 Corridor',
    subtitle: 'Combine maneuvers and conditional pickups across scattered obstacles.',
    hint: 'Right ×2 → Down ×2 → Right ×3 → Up ×2 → Up ×2 → Right ×2 → Down ×2.',
  },
  'rocket-22': {
    title: '22. Asteroid Vault',
    subtitle: '5 fuel pods hide both along the outer rim and inside the core vault.',
    hint: 'Finish the outer 8×8 loop, return to [0,0], and enter the core via [2,1]!',
  },
  'rocket-23': {
    title: '23. Nebula Gates',
    subtitle: '5 fuel stations sit along a staircase between four stone walls.',
    hint: 'Pass through the gaps at column 2 (row 5), column 4 (row 3), and column 6 (row 1)!',
  },
  'rocket-24': {
    title: '24. Final Orbit (Grand Finale)',
    subtitle: 'The ultimate 8×8 mission — optimize every repeat and reach the galactic core!',
    hint: 'Combine outer edge ×7 sweeps with clean vertical transitions to collect every pod.',
  },
};
