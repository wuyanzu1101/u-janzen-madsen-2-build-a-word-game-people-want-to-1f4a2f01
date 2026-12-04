// Blend Lab — input: keyboard and mouse. Keyboard: type A–Z, Backspace,
// Enter to check, H for a hint, Enter/Space to start or play again.
// Mouse: click the on-screen keyboard, the hint button, Start, Play again.
// Click coordinates are converted from the stretched canvas back to the
// 1280×720 logical field the renderer draws in.
import { VIEW_H, VIEW_W } from './config.js';
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './game.js';

export function createInput(game, canvas, renderer) {
  function now() {
    return performance.now();
  }

  function doAction(action) {
    const t = now();
    if (action === 'start' && game.screen === SCREEN_TITLE) game.start(t);
    else if (action === 'again' && game.screen === SCREEN_END) game.restart(t);
    else if (action === 'hint') game.hint(t);
    else if (action === 'back') game.backspace(t);
    else if (action === 'enter') {
      if (game.screen === SCREEN_TITLE) game.start(t);
      else if (game.screen === SCREEN_END) game.restart(t);
      else game.submit(t);
    } else if (action.startsWith('key:')) {
      game.typeLetter(action.slice(4), t);
    }
  }

  function onKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (/^[a-zA-Z]$/.test(key)) {
      game.typeLetter(key, now());
      event.preventDefault();
    } else if (key === 'Backspace') {
      game.backspace(now());
      event.preventDefault();
    } else if (key === 'Enter' || key === ' ') {
      doAction('enter');
      event.preventDefault();
    }
    // No letter shortcut for a hint: H is a letter the blends need
    // (HANGRY, CHUNNEL, HAZMAT...), so the Hint button is the hint.
  }

  function onClick(event) {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * VIEW_W;
    const y = ((event.clientY - rect.top) / rect.height) * VIEW_H;
    const spots = renderer.hotspots;
    for (let i = spots.length - 1; i >= 0; i -= 1) {
      const s = spots[i];
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) {
        doAction(s.action);
        return;
      }
    }
  }

  window.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('click', onClick);

  return { doAction };
}
