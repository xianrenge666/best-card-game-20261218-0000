# CHOMPSWAP

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/xianrenge666/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/xianrenge666/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Your best block is his next bite.** Face Baron Brine in a two-card duel where the fish you hide behind ends up in your opponent's hand.

![Finn at seven life, weighing a nine-point attack against a clean block that hands the Baron a fifteen-point bite](screenshots/01-duel.jpg)

## Run it

Use Node.js 22.18+ and desktop Chrome. From the repository root:

```sh
node serve.mjs
```

Open **http://127.0.0.1:8080/**. Any local static server rooted at `game/` works. The game runs offline with no install or build step. The fish, fighters and reef are drawn in Canvas; Web Audio synthesizes the sounds.

## Play

Baron commits his pair face up. Pick your **Bite** first, then your **Bait**. Both players hit simultaneously for Bite minus opposing Bait, down to a minimum of zero.

| Combination | Effect |
| --- | --- |
| Same suit on your two cards | +4 Bite |
| Equal ranks (twins) | +3 Bite **and** +3 Bait |
| Bait matches the incoming Bite's suit (lure) | +3 Bait, stacks with twins |

Discard both Bites, **swap Baits**, keep the other three cards and draw the fish shown. A traded fish is hot: +2 if used as a Bite next round only. Each MAX BITE forecast shows the best attack the recipient could make **with that fish**, taking their reserves and incoming draw into account. The Baron chooses his next pair independently.

At zero life or after round ten, higher life wins. A double knockout compares life including overkill; equal totals draw. Finn starts at 22 life, the Baron at 20 (Reef) or 26 (Hard).

| Input | Action |
| --- | --- |
| D, then Enter | Toggle difficulty, then deal. Optionally type a deal number (1–99999) before Enter. |
| 1–5, click or drag | Choose a card. With a full pair, another card replaces Bait. Click a chosen card to remove it. |
| S / Z | Flip roles / take back the last slot |
| Enter | Commit the clash |
| H / M | Rules / sound |
| R / Enter / Esc after a match | Replay the same deal / shuffle / title |

## Try the cover position

On the title screen press **D**, type **682**, then Enter. Play `31 41 43 13 34`, pressing Enter after each pair and waiting for the next deal. Select `35`. You have 7 life to his 11.

* Clash as shown: deal 9 and take 5. The Baron gets the Volt 4. Both fighters have 2 life. Play `43` to win with 1 life.
* Replay and flip that sixth pair to `53`: deal 4 and take nothing. The Baron gets the Volt 9, pairs it with his Volt 6 and comes back for 15. All 20 replies lose.

For a different read, try Hard **57**. Play `14 34 41` followed by `34` or `43`. Both routes give you the same five cards and a 13–17 score. Against his hot Volt 5, `24` stacks twins and lure for a clean block. Against his hot Star 2, `42` puts your hot fish on attack and avoids his lure.

## Reproduce the checks

```sh
node --test test/duel.test.mjs
node test/league.mjs 1000
node test/league.mjs 1000 --hard
node test/routes.mjs 1000
```

Wins in deals 1–1000, replaying the same seeds for every deterministic policy. Draws count as zero wins.

| Policy | Reef | Hard |
| --- | ---: | ---: |
| Two highest ranks, high card attacks | 22 | 1 |
| Maximize Bite power | 214 | 14 |
| Minimize incoming damage first | 322 | 99 |
| Maximize outgoing damage first | 393 | 45 |
| Maximize this round's damage difference | 551 | 155 |
| Weigh damage, cards spent and next-round threats | 908 | 496 |

These measure policies, not human win rates. `routes.mjs` separately searches with retries and verifies winning sequences. `turns.mjs` and `forks.mjs` find changes of plan worth replaying. `chrome.mjs` drives a local Chrome over a debugging pipe; set `CHROME` to its executable and `TEST_DIR` for temporary captures. The four files in `screenshots/` are unedited browser captures.

## Entry

`main.ts` copies `game/` and `screenshots/`, then creates `dossier.json` using the unmodified make.fun Kit library. Set `MAKEFUN_OUTPUT_DIR` to an empty directory outside the source tree for a local run of `node main.ts`. MIT license, including the make.fun copyright notice for `vendor/makefun-game.ts`.

Built for [make.fun's card game bounty](https://make.fun/bounty/best-card-game-20261218-0000).
