# Coding: rules that always hold

## Legal
- Never write the name of the famous falling-block brand or its invented words. The word "classic" is not used either. No other company's characters, logos, songs, fonts or sounds.
- Every drawing and tune is our own. Heroes, princesses, pirates and monuments are generic or in the public domain.

## Players
- Children first: big pictures, few words, one question per screen, nothing scary, nothing to buy.
- No personal data, nothing loaded from other sites.
- English is always first in the language list. Every visible word exists in every language.

## Look
- The style in [AESTHETICS.md](../game/AESTHETICS.md) is approved by the owner. New things follow it; the style changes only if he asks.
- Score and name have no colour behind them. Yellow behind words only means "something just happened".

## Code
- Plain JavaScript, no framework, no runtime dependency. One page is built from `src/files.mjs`.
- `core`, `skills`, `modes` and `balance` never touch the page, the clock or `Math.random`.
- Files stay under 420 lines. A file starts with one sentence saying what it is for.
- Do not add an option, setting or word that nobody asked for.
- Fix the cause, not the test. Never weaken a check to get a green result.

## Folders and templates
- One subject, one folder. Keep the folder structure for each kind of element: characters, themes, skills, modes, languages, platforms, screens.
- Add a new element only by copying the template of its folder: the nearest neighbour (a country theme copies `src/themes/40-greece`). Never a new branch in an `if`.
- What each kind of file must contain: [src/README.md](../../src/README.md). `node tools/guard.mjs` checks names, files and required keys.

## Game mechanics and numbers
- The game mechanics are described in one JSON file, `src/balance/balance.json`. The build puts it into the page. `tools/guard.mjs` checks its keys (`tools/settings-shape.mjs`).
- Every number that changes how the game feels is in that file and nowhere else.
- Each game type in the JSON has a short `description`.
- Every key in the JSON has a line in the `README.md` next to it.
- Names in code match the JSON keys.
- A key removed from the JSON is removed from the code too.
