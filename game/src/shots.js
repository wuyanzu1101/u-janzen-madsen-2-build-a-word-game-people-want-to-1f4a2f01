// Screenshot scenes behind ?shot=cover|play|correct|end. Each one plays
// the real rules forward on a fixed virtual clock — real typing, real
// submitting, real scoring — so every frame is what a short game really
// looks like and the same seed always gives the same frame. No scene is
// painted: every pixel is the game drawing its own state.
import { TOTAL_ROUNDS } from './config.js';

// Virtual clock, in milliseconds. The game takes `now` as an argument,
// so the scenes advance it by hand instead of waiting for real time.
const clock = { now: 0 };
function tick(ms) {
  clock.now += ms;
  return clock.now;
}

/** Type a whole word, one letter per 120 ms, then press Enter. */
function typeWord(game, word) {
  for (const ch of word) {
    game.typeLetter(ch, tick(120));
  }
  game.submit(tick(200));
}

/** Answer the current round correctly. */
function answerRound(game) {
  typeWord(game, game.current().blend);
}

/** Get the current round wrong twice, so the answer is revealed. */
function failRound(game) {
  const len = game.current().blend.length;
  typeWord(game, 'X'.repeat(len));
  // First miss reveals the first letter; type the rest wrong again.
  const blend = game.current().blend;
  for (let i = 1; i < len; i += 1) game.typeLetter('X', tick(120));
  game.submit(tick(200));
}

/**
 * Set `game` to the named scene and return the screen to draw.
 * cover: the title screen with the how-to-play panel.
 * play: round 2 in progress, three letters typed.
 * correct: the moment a correct answer lands — points and the blend's meaning.
 * end: the lab report after all 10 rounds.
 */
export function stageShot(name, game) {
  clock.now = 0;
  game.reset();
  if (name !== 'play' && name !== 'correct' && name !== 'end') {
    return; // cover (or anything unknown): the title screen.
  }
  game.start(tick(500));
  if (name === 'play') {
    answerRound(game);
    game.skipReveal(tick(300));
    const blend = game.current().blend;
    for (let i = 0; i < 3; i += 1) game.typeLetter(blend[i], tick(150));
    return;
  }
  if (name === 'correct') {
    answerRound(game);
    game.freezeReveal();
    return;
  }
  // end: rounds 1–8 right, round 9 wrong twice, round 10 right.
  for (let i = 0; i < TOTAL_ROUNDS; i += 1) {
    if (i === 8) failRound(game);
    else answerRound(game);
    game.skipReveal(tick(300));
  }
}
