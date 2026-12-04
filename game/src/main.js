// Blend Lab — boot and the one loop: input is read as it happens, the
// game advances on its own clock (a reveal pause ends the round), and the
// renderer paints what is there. The game moves between three screens:
// title, play and end.
//
// ?seed=N fixes the round order. ?shot=cover|play|correct|end (with
// &seed=N) stages that scene instead of running the loop, paints it twice
// and sets window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createGame, SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './game.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const game = createGame(createRandom(seed));
const renderer = createRenderer(canvas);
createInput(game, canvas, renderer);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

game.best = readBest();

// Testing hook: the live game state, readable from the console or a
// headless play-test (window.__blendLab.score, .screen, .current().blend).
window.__blendLab = game;

function runShot(name) {
  stageShot(name, game);
  let painted = 0;
  function paint() {
    // The staged frame is frozen: draw it at a fixed time so bubbles and
    // the clock do not move between the two paints.
    renderer.draw(game, 1000);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

if (shot) {
  runShot(shot);
} else {
  let lastScreen = game.screen;
  let lastFeedback = '';
  function frame() {
    const now = performance.now();
    game.update(now);
    if (game.bestDirty) {
      saveBest(game.best);
      game.bestDirty = false;
    }
    renderer.draw(game, now);
    // The status line screen readers announce.
    const feedback = game.feedback.text;
    if (game.screen !== lastScreen || feedback !== lastFeedback) {
      lastScreen = game.screen;
      lastFeedback = feedback;
      if (game.screen === SCREEN_TITLE) status.textContent = 'Blend Lab. Two words go in, one new word comes out. Press Enter to start brewing.';
      else if (game.screen === SCREEN_END) status.textContent = `Game over. Score ${game.score}, ${game.rank}. Press Enter to play again.`;
      else if (feedback) status.textContent = feedback;
      else status.textContent = `Round ${game.roundIndex + 1} of 10. ${game.current().a} plus ${game.current().b}. Type the blend.`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
