// Blend Lab — constants: field size, rounds, scoring, colours, ranks.
// One game is 10 rounds: 3 easy + 4 medium + 3 hard blends, shuffled.
export const VIEW_W = 1280;
export const VIEW_H = 720;

export const TOTAL_ROUNDS = 10;
export const EASY_COUNT = 3;
export const MEDIUM_COUNT = 4;
export const HARD_COUNT = 3;
export const ATTEMPTS_PER_ROUND = 2;

export const BASE_FIRST = 100;
export const BASE_SECOND = 50;
export const TIME_BONUS_MAX = 50;
export const TIME_BONUS_SECONDS = 20;
export const STREAK_BONUS = 10;
export const HINT_COST = 25;

export const REVEAL_CORRECT_MS = 1600;
export const REVEAL_ANSWER_MS = 2400;
export const NOTE_MS = 1200;

export const BEST_KEY = 'blend-lab-best';

export const COLORS = {
  bg: '#191936',
  bg2: '#12122a',
  panel: '#23234d',
  panelLine: '#3a3a6e',
  cream: '#f5f1e8',
  muted: '#a5a3c7',
  teal: '#2dd4bf',
  tealDark: '#0d9488',
  amber: '#fbbf24',
  amberDark: '#d97706',
  green: '#4ade80',
  greenDark: '#16a34a',
  red: '#f87171',
  redDark: '#dc2626',
  tile: '#2e2e5c',
  tileLine: '#4a4a8a',
  key: '#2e2e5c',
  keyLine: '#4a4a8a',
};

// Best score first: [minimum score, title].
export const RANKS = [
  [900, 'Legend of the Lab'],
  [600, 'Blend Master'],
  [300, 'Word Brewer'],
  [0, 'Apprentice Brewer'],
];
