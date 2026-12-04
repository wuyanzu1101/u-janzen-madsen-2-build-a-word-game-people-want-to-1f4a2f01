# Blend Lab

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wuyanzu1101/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wuyanzu1101/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Blend Lab** — two words go in, one brand-new word comes out. A small, complete word game that runs in a desktop browser with no install and no network.

## The twist

You don't recall words — you **brew** new ones. Each round shows two ingredient words and what each means; you type the word they blend into. Every answer is a real portmanteau:

- SMOKE + FOG = **SMOG**
- BREAKFAST + LUNCH = **BRUNCH**
- GLAMOUR + CAMPING = **GLAMPING**
- TURKEY + DUCK + CHICKEN… well, that one is for the sequel. (TANGERINE + POMELO = **TANGELO** is in the game.)

## How to play

1. Two ingredient words appear — read what each one means.
2. Type the word they blend into (keyboard, or click the on-screen keys), then press **Enter**.
3. 10 rounds: 3 easy, 4 medium, 3 hard. Fast answers score more, streaks pay extra. Two tries per round — a miss reveals the first letter. The **Hint** button reveals a letter for −25 points.
4. Finish all 10 rounds for your lab report: score, best streak, and a rank from Apprentice Brewer to Legend of the Lab.

## Play it

Serve `game/` and open it, for example:

```sh
node serve.ts
# open http://localhost:8080
```

`?seed=N` fixes the round order; `?shot=cover|play|correct|end&seed=1` stages the four screenshots.

## Files

- `game/` — the game: `index.html` plus ES modules under `game/src/` (config, words, game state, renderer, input, screenshots). No libraries, no network requests.
- `screenshots/` — four real renders of the game (title, mid-round, a correct answer, the end report).
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` (Node 22, standard library only).
- `serve.ts` — a tiny static server for local play.
- `vendor/makefun-game.ts` — the vendored make.fun dossier library.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
