# Checks: how we know it works

## How to work (no plugin needed)
- Write or update a test that shows the problem before you fix it. Find the cause before you change code; do not guess.
- Run `npm ci` once. While building, run `npm test` (guard and rule tests; it prints only failures). Then the commands below for what you changed.
- Look at a picture of every screen you changed, on a phone size and a desktop size.
- The tester did not write the code being tested.
- Say a task is done only after the checks have run and passed.

## Commands
- always: `npm test` (guard; the game follows `docs/game/RULES.md`; same presses, same game; `plug.test.mjs`: things are added and removed through folders on a copy of the game, and `ui-plug.mjs` looks at it in the browser). It runs the fuzz files with `FUZZ=5`: short rounds, all cases kept.
- before a pull request, once: `npm run test:fuzz` (the two fuzz files at full length; CI runs them full too)
- after balance: `node tools/balance.mjs` (round length, fair seats, computer levels)
- `test/replay.test.mjs` replays recorded matches. Only when the owner changes numbers or rules: `node test/replay/record.mjs`. Never to make a refactor pass.
- after screens: `node build.mjs`, then `node test/run-ui.mjs`
- after a theme: `node test/theme-shot.mjs <id> out.png`, and look at it
- after a change to the layout or the touch buttons: `node test/ui-layout.mjs` (no browser needed). It solves every screen arrangement for 1 to 4 players, keys and touch, on phone and desktop sizes, and fails if a button leaves the screen, overlaps another, or is smaller than 40 px high or wide (the pad at least 80 px wide). It also counts buttons under 44 px high, which should be 0.

## Keeping the screen tests fast
Never gain time by dropping a check.

- **Do not wait when you can jump.** Set up the state with a flag or the test hook; do not play your way there.
- **Do not sleep when you can wait for a thing.** Use `waitFor` or `waitForFunction`, not `waitForTimeout`.
- **A wait for CSS animations** uses `finishAnimations(page)` from `test/ui-lib.mjs`: it ends them now. Playwright's fake clock does not move CSS animations, so a picture taken after it shows a screen halfway.
- **`qa-realtime` stays in real time**: real timing is what it checks.
- **Screen sizes that do not depend on each other** run side by side, each in its own browser context.
- The game gets no speed setting for tests.

| Flag | Set it | What it does |
|---|---|---|
| `__ROWDY_TEST__` | before load (`open()` in `test/ui-lib.mjs` does) | adds the test hook `__rowdy`; skips the skill cards |
| `__ROWDY_HOWTO__` | before load | keeps the cards that explain the game and the skills |
| `__ROWDY_SKITS__` | before load | keeps the funny scenes, which tests otherwise leave out |
| `?demoAlbumEmpty=true`, `?demoAlbumHalf=true`, `?demoAlbumFull=true` | in the address | a made-up album; nothing is saved |

The test hook: `__rowdy.start(settings)` opens a match, `manual(true)` stops the game's own clock, `tick(n)` moves it `n` steps (60 are one second), `load(match)` puts a changed match back.

## Phone rules
- Phone sizes the checks use: 390x780 and 390x700 (portrait), 844x390 and 667x320 (landscape), and 1280x720 for desktop.
- A touch button is at least 40 px high and wide, and 44 px high is the goal. A screen that works on desktop with keys must also work with touch on each size above.
- Phone checks run in the browser suite on each pull request, as part of the Screens job in `check.yml`. They do not run for documents only (`.md` and `docs/`), and a small change may run only some of them (above).
- A real phone is not replaced by these checks: sound, two people touching at once and the feel of the game are checked by hand (see [deploy.md](../agents/deploy.md)).

Browser tests need `playwright` with Chromium (`npm i --no-save playwright && npx playwright install chromium`). On GitHub they run on the pull request only, not again on `main`, in four parts on four machines (`node test/run-ui.mjs 1/4` to `4/4`).

`tools/screens-needed.mjs` picks what runs. Translations (not English) run `ui-lang`, `ui-screens` and `ui-skills`; `server/` runs `ui-friends`; a change of screen tests runs those; documents and rules run none; anything else runs all. `UI_ONLY="ui-lang.mjs" node test/run-ui.mjs` runs only the named ones.

## What the guard checks
Bad examples for the newer ones: `test/guard.test.mjs`.
- words: no other company's names
- layers: rules never touch the page or chance, drawings never the match; every file loads, under 420 lines
- no ids: core, drawing, graphics, screens, computer and friends write no id of a block, mechanic, mode or skill
- the root README.md names every folder of `src/`
- folders: each element is in the folder of its kind, named after its id; a theme folder holds `theme.js`, `music.js`, `words.json`, a character folder `character.js`, `move.css` (which moves only that character)
- complete: themes and characters have their keys and an allowed `group`, draw, and read well
- drawings: every theme and character drawing is well-formed SVG (no attribute twice, every tag closed)
- privacy: nothing talks to another site
- names: nobody uses a name that nothing defines (`tools/names.mjs`, TypeScript reads the plain files; a new global gets a line in `tools/globals.d.ts`)
- state: only `ui/base/state.js` writes which screen is up, paused and the question asked
- order: a screen file uses no name of a file that loads after it, except the pairs in `tools/backward.json`. Every circle of files needs such a pair. The list only gets shorter: never add to it to get green, and take a pair out when it is gone
- `balance.json`: every key and no other, a description per game type, a README line per key
- `blocks.json`: the five keys per block and no other, a square grid with one face cell, fewer than 20 blocks
- languages: every visible name is translated; no Greek letters outside `src/lang/`; the `words.json` files say every line in every language
- skills, modes, mechanics: the files of their folder and the keys of `rules.js` and `look.js`
- links: every Markdown link leads to a file
- a pull request branch is named as [WORKFLOW.md](../WORKFLOW.md) says
- `CHANGELOG.md` has the version of `package.json`

## Before a pull request
- [ ] `npm test`, `npm run test:fuzz`, build and browser tests pass, run once at the end. The output was read, not assumed.
- [ ] Bricks deals only the seven simple shapes.
- [ ] Each game starts from the cards, runs, ends and names the winner.
- [ ] Each skill can be won, chosen by a tap, used, and seen by the rival.
- [ ] A full window or an empty clock puts that player out. Bombed rows are not sent.
- [ ] Music plays after the first tap, stops with Music off, with Sound off, in pause and on Home.
- [ ] Theme can be recognised behind the game on 390x780, 844x390 and 1280x720.
- [ ] No text is cut in German, Greek and Arabic.
- [ ] Nothing moves with "reduce motion" on.
- [ ] No errors in the console.

Say what was not checked. "Should work" is not a result.
