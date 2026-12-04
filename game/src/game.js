// Blend Lab — the game state machine. Screens: title → play → end.
// A round shows two ingredient words and their glosses; the player types
// the blend they make. Two tries per round, a hint costs points, and the
// clock is part of the score: fast correct answers earn a time bonus.
// All times come from the `now` argument, so a screenshot scene can drive
// the game on a fixed virtual clock and get the same frame every time.
import {
  ATTEMPTS_PER_ROUND,
  BASE_FIRST,
  BASE_SECOND,
  EASY_COUNT,
  HARD_COUNT,
  HINT_COST,
  MEDIUM_COUNT,
  NOTE_MS,
  RANKS,
  REVEAL_ANSWER_MS,
  REVEAL_CORRECT_MS,
  STREAK_BONUS,
  TIME_BONUS_MAX,
  TIME_BONUS_SECONDS,
  TOTAL_ROUNDS,
} from './config.js';
import { blendsOfTier } from './words.js';
import { shuffled } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

/** Pick the 10 rounds for one game: 3 easy + 4 medium + 3 hard, shuffled. */
function pickRounds(random) {
  const easy = shuffled(random, blendsOfTier(1)).slice(0, EASY_COUNT);
  const medium = shuffled(random, blendsOfTier(2)).slice(0, MEDIUM_COUNT);
  const hard = shuffled(random, blendsOfTier(3)).slice(0, HARD_COUNT);
  return shuffled(random, easy.concat(medium, hard));
}

export function createGame(random) {
  const game = {
    screen: SCREEN_TITLE,
    random,
    rounds: [],
    roundIndex: 0,
    guess: [],
    revealed: [],
    hintsUsed: 0,
    attemptsLeft: ATTEMPTS_PER_ROUND,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    roundStart: 0,
    revealing: false,
    revealUntil: 0,
    revealKind: '',
    feedback: { kind: 'idle', text: '' },
    shakeUntil: 0,
    lastPoints: 0,
    best: 0,
    rank: '',
    /** True once the end screen has been shown, so the caller can save best. */
    bestDirty: false,

    current() {
      return this.rounds[this.roundIndex];
    },

    reset() {
      this.screen = SCREEN_TITLE;
      this.rounds = [];
      this.roundIndex = 0;
      this.guess = [];
      this.revealed = [];
      this.hintsUsed = 0;
      this.attemptsLeft = ATTEMPTS_PER_ROUND;
      this.score = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.correct = 0;
      this.revealing = false;
      this.revealUntil = 0;
      this.revealKind = '';
      this.feedback = { kind: 'idle', text: '' };
      this.shakeUntil = 0;
      this.lastPoints = 0;
      this.rank = '';
      this.bestDirty = false;
    },

    start(now) {
      this.rounds = pickRounds(this.random);
      this.roundIndex = 0;
      this.score = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.correct = 0;
      this.screen = SCREEN_PLAY;
      this.beginRound(now);
    },

    restart(now) {
      this.start(now);
    },

    beginRound(now) {
      const blend = this.current().blend;
      this.guess = new Array(blend.length).fill(null);
      this.revealed = new Array(blend.length).fill(false);
      this.hintsUsed = 0;
      this.attemptsLeft = ATTEMPTS_PER_ROUND;
      this.roundStart = now;
      this.revealing = false;
      this.revealUntil = 0;
      this.revealKind = '';
      this.feedback = { kind: 'idle', text: '' };
      this.lastPoints = 0;
    },

    /** The next empty slot, or -1 when the guess is full. */
    nextEmpty() {
      for (let i = 0; i < this.guess.length; i += 1) {
        if (this.guess[i] === null) return i;
      }
      return -1;
    },

    typeLetter(ch, now) {
      if (this.screen !== SCREEN_PLAY || this.revealing) return;
      const slot = this.nextEmpty();
      if (slot === -1) return;
      this.guess[slot] = ch.toUpperCase();
      this.feedback = { kind: 'idle', text: '' };
    },

    backspace(now) {
      if (this.screen !== SCREEN_PLAY || this.revealing) return;
      for (let i = this.guess.length - 1; i >= 0; i -= 1) {
        if (this.guess[i] !== null && !this.revealed[i]) {
          this.guess[i] = null;
          return;
        }
      }
    },

    /** Reveal the next hidden letter; each hint costs points off the round. */
    hint(now) {
      if (this.screen !== SCREEN_PLAY || this.revealing) return;
      const slot = this.nextEmpty();
      if (slot === -1) return;
      const blend = this.current().blend;
      this.guess[slot] = blend[slot];
      this.revealed[slot] = true;
      this.hintsUsed += 1;
      this.feedback = { kind: 'note', text: `Hint: −${HINT_COST} points`, until: now + NOTE_MS };
    },

    submit(now) {
      if (this.screen !== SCREEN_PLAY || this.revealing) return;
      if (this.nextEmpty() !== -1) {
        this.feedback = { kind: 'note', text: 'Finish the word first, then press Enter.', until: now + NOTE_MS };
        return;
      }
      const word = this.guess.join('');
      const blend = this.current().blend;
      if (word === blend) {
        const elapsed = Math.max(0, (now - this.roundStart) / 1000);
        const timeBonus = Math.round(TIME_BONUS_MAX * Math.max(0, 1 - elapsed / TIME_BONUS_SECONDS));
        const base = this.attemptsLeft === ATTEMPTS_PER_ROUND ? BASE_FIRST : BASE_SECOND;
        const points = Math.max(10, base + timeBonus + this.streak * STREAK_BONUS - this.hintsUsed * HINT_COST);
        this.score += points;
        this.lastPoints = points;
        this.streak += 1;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        this.correct += 1;
        this.revealing = true;
        this.revealKind = 'correct';
        this.revealUntil = now + REVEAL_CORRECT_MS;
        this.feedback = { kind: 'correct', text: `Correct! +${points} — ${blend} means: ${this.current().gloss}`, until: this.revealUntil };
      } else {
        this.attemptsLeft -= 1;
        this.streak = 0;
        this.shakeUntil = now + 450;
        if (this.attemptsLeft > 0) {
          // First miss is free help: the wrong letters clear and the first
          // letter is revealed, so the retry starts from a clean slate.
          this.guess = new Array(blend.length).fill(null);
          this.revealed = new Array(blend.length).fill(false);
          this.guess[0] = blend[0];
          this.revealed[0] = true;
          this.feedback = { kind: 'wrong', text: `Not quite — the first letter is ${blend[0]}. Try again!`, until: now + NOTE_MS * 2 };
        } else {
          this.revealing = true;
          this.revealKind = 'answer';
          this.revealUntil = now + REVEAL_ANSWER_MS;
          this.feedback = { kind: 'answer', text: `The blend was ${blend} — ${this.current().gloss}`, until: this.revealUntil };
        }
      }
    },

    /** Jump past the reveal pause (screenshot scenes use this). */
    skipReveal(now) {
      if (!this.revealing) return;
      this.advance(now);
    },

    /** Keep the reveal banner on screen (the "correct" screenshot). */
    freezeReveal() {
      this.revealUntil = Number.MAX_SAFE_INTEGER;
      if (this.feedback.until) this.feedback.until = Number.MAX_SAFE_INTEGER;
    },

    advance(now) {
      this.revealing = false;
      this.roundIndex += 1;
      if (this.roundIndex >= TOTAL_ROUNDS) {
        this.screen = SCREEN_END;
        this.rank = rankFor(this.score);
        if (this.score > this.best) {
          this.best = this.score;
          this.bestDirty = true;
        }
      } else {
        this.beginRound(now);
      }
    },

    /** Move the game forward when a reveal pause has run out. */
    update(now) {
      if (this.screen === SCREEN_PLAY && this.revealing && now >= this.revealUntil) {
        this.advance(now);
      }
      if (this.feedback.kind === 'note' && this.feedback.until && now >= this.feedback.until) {
        this.feedback = { kind: 'idle', text: '' };
      }
    },

    /** Seconds spent on the current round, for the on-screen clock. */
    roundSeconds(now) {
      if (this.screen !== SCREEN_PLAY) return 0;
      return Math.max(0, Math.floor((now - this.roundStart) / 1000));
    },

    /** Time bonus still on the table for this round. */
    timeBonusNow(now) {
      if (this.screen !== SCREEN_PLAY) return 0;
      const elapsed = Math.max(0, (now - this.roundStart) / 1000);
      return Math.round(TIME_BONUS_MAX * Math.max(0, 1 - elapsed / TIME_BONUS_SECONDS));
    },
  };
  return game;
}

function rankFor(score) {
  for (let i = 0; i < RANKS.length; i += 1) {
    if (score >= RANKS[i][0]) return RANKS[i][1];
  }
  return RANKS[RANKS.length - 1][1];
}
