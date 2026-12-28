# Checks: how we know it works

## Commands
| When | Command | Proves |
|---|---|---|
| all the time | `node tools/guard.mjs` | house rules: words, layers, complete themes, contrast, translations, version |
| after rules or balance | `node --test test/*.test.mjs` | the game follows `docs/game/RULES.md`, same presses give the same game |
| after balance | `node tools/balance.mjs` | length of rounds, fairness of seats, strength of computer levels |
| after screens | `node build.mjs` then `node test/run-ui.mjs` | every browser test |
| after a theme | `node test/theme-shot.mjs <id> out.png` | look at it |

Browser tests need `playwright` with Chromium (`npm i --no-save playwright && npx playwright install chromium`).

## Before a pull request
- [ ] Guard, rule tests, build and browser tests pass. The output was read, not assumed.
- [ ] Bricks deals only the seven simple shapes.
- [ ] Each game starts from the cards, runs, ends and names the winner.
- [ ] Each skill can be won, chosen by a tap, used, and seen by the rival.
- [ ] A full window or an empty clock puts that player out. Bombed rows are not sent.
- [ ] Music plays after the first tap, stops with Music off, with Sound off, in pause and on Home.
- [ ] Theme can be recognised behind the game on 390x780, 844x390 and 1280x720.
- [ ] No text is cut in German, Greek and Arabic.
- [ ] Nothing moves with "reduce motion" on.
- [ ] No errors in the console.

## By hand before a release
A real iPhone and Android phone (sound, two people touching at once), a real controller, one child who has never seen it: can they start a game without help?

Say what was not checked. "Should work" is not a result.
