// Blend Lab — the renderer. Everything is drawn on one 1280×720 canvas
// (the browser scales it to the window). Each draw rebuilds `hotspots`,
// the clickable regions the input layer reads: buttons and the on-screen
// keyboard, so the game plays with mouse as well as keyboard.
import { COLORS, TOTAL_ROUNDS, VIEW_H, VIEW_W } from './config.js';
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './game.js';

const FONT = 'Trebuchet MS, Verdana, sans-serif';

const KEY_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['BACK', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'ENTER'],
];
const KEY_W = 64;
const KEY_H = 52;
const KEY_GAP = 8;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, weight = 'normal', align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function wrapText(ctx, str, maxWidth, size, weight = 'normal') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  const words = str.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const renderer = {
    hotspots: [],

    draw(game, now) {
      this.hotspots = [];
      ctx.clearRect(0, 0, VIEW_W, VIEW_H);
      this.drawBackground(now);
      if (game.screen === SCREEN_TITLE) this.drawTitle(game);
      else if (game.screen === SCREEN_PLAY) this.drawPlay(game, now);
      else if (game.screen === SCREEN_END) this.drawEnd(game);
    },

    drawBackground(now) {
      const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      grad.addColorStop(0, COLORS.bg);
      grad.addColorStop(1, COLORS.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      // Rising bubbles, slow and subtle.
      ctx.fillStyle = 'rgba(45, 212, 191, 0.10)';
      for (let i = 0; i < 14; i += 1) {
        const x = ((i * 173) % 1280) + 40;
        const speed = 12 + (i % 5) * 4;
        const y = VIEW_H - ((now / 1000 * speed + i * 97) % (VIEW_H + 80)) + 40;
        const r = 4 + (i % 4) * 3;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    },

    drawHeader(game) {
      text(ctx, 'BLEND LAB', 60, 32, 26, COLORS.cream, 'bold', 'left');
      // Round dots: done = teal, current = amber, coming = outline.
      const total = TOTAL_ROUNDS * 16 + 9 * 8;
      let x = (VIEW_W - total) / 2;
      for (let i = 0; i < TOTAL_ROUNDS; i += 1) {
        ctx.beginPath();
        ctx.arc(x + 8, 32, 8, 0, Math.PI * 2);
        if (i < game.roundIndex) {
          ctx.fillStyle = COLORS.teal;
          ctx.fill();
        } else if (i === game.roundIndex) {
          ctx.fillStyle = COLORS.amber;
          ctx.fill();
        } else {
          ctx.strokeStyle = COLORS.panelLine;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        x += 24;
      }
      text(ctx, `SCORE ${game.score}`, VIEW_W - 60, 26, 24, COLORS.cream, 'bold', 'right');
      if (game.streak > 1) {
        text(ctx, `STREAK ×${game.streak}`, VIEW_W - 60, 52, 16, COLORS.amber, 'bold', 'right');
      }
    },

    drawFlask(x, y, w, h, color, dark, label, word, gloss) {
      ctx.fillStyle = COLORS.panel;
      roundRect(ctx, x, y, w, h, 18);
      ctx.fill();
      ctx.fillStyle = color;
      roundRect(ctx, x, y, w, 10, 5);
      ctx.fill();
      text(ctx, label, x + w / 2, y + 32, 15, COLORS.muted, 'bold');
      text(ctx, word, x + w / 2, y + 78, 40, COLORS.cream, 'bold');
      const lines = wrapText(ctx, gloss, w - 48, 19);
      lines.forEach((line, i) => text(ctx, line, x + w / 2, y + 118 + i * 24, 19, COLORS.muted));
      // A little flask icon in the corner.
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x + 34, y + h - 30, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 34, y + h - 42);
      ctx.lineTo(x + 34, y + h - 52);
      ctx.stroke();
    },

    drawTitle(game) {
      text(ctx, 'BLEND LAB', VIEW_W / 2, 128, 92, COLORS.cream, 'bold');
      text(ctx, 'Two words go in. One brand-new word comes out.', VIEW_W / 2, 196, 26, COLORS.teal, 'bold');

      const px = 240;
      const py = 238;
      const pw = VIEW_W - px * 2;
      const ph = 268;
      ctx.fillStyle = COLORS.panel;
      roundRect(ctx, px, py, pw, ph, 18);
      ctx.fill();
      ctx.strokeStyle = COLORS.panelLine;
      ctx.lineWidth = 2;
      roundRect(ctx, px, py, pw, ph, 18);
      ctx.stroke();
      text(ctx, 'HOW TO PLAY', VIEW_W / 2, py + 30, 22, COLORS.amber, 'bold');
      const rules = [
        '1.  Two ingredient words appear — read what each one means.',
        '2.  Type the word they blend into. Example: SMOKE + FOG = SMOG.',
        '3.  10 rounds. Fast answers score more. Two tries per round.',
      ];
      rules.forEach((rule, i) => text(ctx, rule, VIEW_W / 2, py + 66 + i * 32, 21, COLORS.cream));
      text(ctx, 'Type letters · Enter to check · Backspace to fix · Hint button (−25 pts)', VIEW_W / 2, py + 168, 18, COLORS.muted);
      text(ctx, 'A miss reveals the first letter · Mouse or keyboard — both work.', VIEW_W / 2, py + 194, 18, COLORS.muted);
      const twist = 'The twist: you don’t recall words — you brew new ones. Every answer is a real portmanteau.';
      wrapText(ctx, twist, pw - 80, 20, 'bold').forEach((line, i) =>
        text(ctx, line, VIEW_W / 2, py + 226 + i * 24, 20, COLORS.teal, 'bold'));

      const bx = VIEW_W / 2 - 150;
      const by = 540;
      ctx.fillStyle = COLORS.teal;
      roundRect(ctx, bx, by, 300, 64, 14);
      ctx.fill();
      text(ctx, '▶  START BREWING', VIEW_W / 2, by + 33, 26, '#0f2a28', 'bold');
      this.hotspots.push({ x: bx, y: by, w: 300, h: 64, action: 'start' });

      if (game.best > 0) {
        text(ctx, `Best score: ${game.best}`, VIEW_W / 2, 644, 20, COLORS.muted);
      }
    },

    drawPlay(game, now) {
      this.drawHeader(game);
      const round = game.current();
      if (!round) return;

      // Round + clock row.
      text(ctx, `ROUND ${game.roundIndex + 1} / ${TOTAL_ROUNDS}   ·   ⏱ ${game.roundSeconds(now)}s   ·   time bonus +${game.timeBonusNow(now)}`, 60, 86, 18, COLORS.muted, 'normal', 'left');
      const hbX = 1080;
      ctx.fillStyle = COLORS.panel;
      roundRect(ctx, hbX, 68, 140, 36, 10);
      ctx.fill();
      ctx.strokeStyle = COLORS.amber;
      ctx.lineWidth = 2;
      roundRect(ctx, hbX, 68, 140, 36, 10);
      ctx.stroke();
      text(ctx, 'HINT  (−25)', hbX + 70, 87, 18, COLORS.amber, 'bold');
      this.hotspots.push({ x: hbX, y: 68, w: 140, h: 36, action: 'hint' });

      // The two ingredient flasks.
      this.drawFlask(60, 116, 520, 150, COLORS.teal, COLORS.tealDark, 'INGREDIENT 1', round.a, round.ag);
      text(ctx, '+', VIEW_W / 2, 191, 52, COLORS.cream, 'bold');
      this.drawFlask(700, 116, 520, 150, COLORS.amber, COLORS.amberDark, 'INGREDIENT 2', round.b, round.bg);

      // The blend tiles.
      text(ctx, 'T H E   B L E N D', VIEW_W / 2, 296, 18, COLORS.muted, 'bold');
      const n = round.blend.length;
      const tileW = 54;
      const gap = 8;
      const total = n * tileW + (n - 1) * gap;
      let x = (VIEW_W - total) / 2;
      const y = 312;
      let shake = 0;
      if (now < game.shakeUntil) shake = Math.sin(now / 25) * 7;
      const showAnswer = game.revealing && game.revealKind === 'answer';
      const showCorrect = game.revealing && game.revealKind === 'correct';
      for (let i = 0; i < n; i += 1) {
        const letter = showAnswer || showCorrect ? round.blend[i] : game.guess[i];
        ctx.fillStyle = showCorrect ? '#14532d' : showAnswer ? '#450a0a' : COLORS.tile;
        roundRect(ctx, x + shake, y, tileW, 64, 10);
        ctx.fill();
        ctx.strokeStyle = showCorrect ? COLORS.green : showAnswer ? COLORS.red : game.revealed[i] ? COLORS.teal : COLORS.tileLine;
        ctx.lineWidth = 2;
        roundRect(ctx, x + shake, y, tileW, 64, 10);
        ctx.stroke();
        if (letter) {
          text(ctx, letter, x + shake + tileW / 2, y + 33, 36, showCorrect ? COLORS.green : showAnswer ? COLORS.red : game.revealed[i] ? COLORS.teal : COLORS.cream, 'bold');
        } else {
          text(ctx, '_', x + shake + tileW / 2, y + 36, 30, COLORS.muted);
        }
        x += tileW + gap;
      }

      // Feedback banner.
      if (game.feedback.kind !== 'idle' && game.feedback.text) {
        const bg = game.feedback.kind === 'correct' ? '#14532d'
          : game.feedback.kind === 'wrong' ? '#450a0a'
          : game.feedback.kind === 'answer' ? '#451a03' : COLORS.panel;
        const fg = game.feedback.kind === 'correct' ? COLORS.green
          : game.feedback.kind === 'wrong' ? COLORS.red
          : game.feedback.kind === 'answer' ? COLORS.amber : COLORS.muted;
        ctx.fillStyle = bg;
        roundRect(ctx, 60, 398, VIEW_W - 120, 50, 12);
        ctx.fill();
        text(ctx, game.feedback.text, VIEW_W / 2, 424, 21, fg, 'bold');
      }

      // On-screen keyboard.
      let ky = 470;
      for (const row of KEY_ROWS) {
        const widths = row.map((key) => (key === 'ENTER' ? 96 : KEY_W));
        const rowW = widths.reduce((a, b) => a + b, 0) + (row.length - 1) * KEY_GAP;
        let kx = (VIEW_W - rowW) / 2;
        row.forEach((key, i) => {
          const w = widths[i];
          ctx.fillStyle = COLORS.key;
          roundRect(ctx, kx, ky, w, KEY_H, 10);
          ctx.fill();
          ctx.strokeStyle = COLORS.keyLine;
          ctx.lineWidth = 1.5;
          roundRect(ctx, kx, ky, w, KEY_H, 10);
          ctx.stroke();
          const label = key === 'BACK' ? '⌫' : key === 'ENTER' ? 'ENTER' : key;
          text(ctx, label, kx + w / 2, ky + 27, key === 'ENTER' ? 17 : 24, COLORS.cream, 'bold');
          const action = key === 'BACK' ? 'back' : key === 'ENTER' ? 'enter' : `key:${key}`;
          this.hotspots.push({ x: kx, y: ky, w, h: KEY_H, action });
          kx += w + KEY_GAP;
        });
        ky += KEY_H + KEY_GAP;
      }
      text(ctx, 'Type the letters · Enter to check · Hint button reveals a letter', VIEW_W / 2, 668, 16, COLORS.muted);
    },

    drawEnd(game) {
      text(ctx, 'LAB REPORT', VIEW_W / 2, 110, 64, COLORS.cream, 'bold');
      text(ctx, game.rank, VIEW_W / 2, 178, 38, COLORS.teal, 'bold');
      if (game.bestDirty) {
        text(ctx, '★ NEW BEST SCORE ★', VIEW_W / 2, 224, 24, COLORS.amber, 'bold');
      }
      text(ctx, `SCORE  ${game.score}`, VIEW_W / 2, 306, 84, COLORS.cream, 'bold');
      text(ctx, `Correct: ${game.correct} / ${TOTAL_ROUNDS}    ·    Best streak: ${game.bestStreak}`, VIEW_W / 2, 392, 24, COLORS.muted);
      text(ctx, `Best score: ${game.best}`, VIEW_W / 2, 428, 24, COLORS.muted);
      const bx = VIEW_W / 2 - 150;
      const by = 480;
      ctx.fillStyle = COLORS.teal;
      roundRect(ctx, bx, by, 300, 64, 14);
      ctx.fill();
      text(ctx, '↻  PLAY AGAIN', VIEW_W / 2, by + 33, 26, '#0f2a28', 'bold');
      this.hotspots.push({ x: bx, y: by, w: 300, h: 64, action: 'again' });
      text(ctx, 'Every blend in this game is a real word. SMOKE + FOG = SMOG.', VIEW_W / 2, 600, 19, COLORS.muted);
    },
  };
  return renderer;
}
