# Coding: rules that always hold

## Legal
- Never write the name of the famous falling-block brand or its invented words. The word "classic" is not used either. No other company's characters, logos, songs, fonts or sounds.
- Every drawing and tune is our own. Heroes, princesses, pirates and monuments are generic or in the public domain.

## Players
- Children first: big pictures, few words, one question per screen (the last card asks the game and the blocks together), nothing scary, nothing to buy.
- No personal data, nothing loaded from other sites.
- English is always first in the language list. Every visible word exists in every language.

## Look
- The style in [AESTHETICS.md](../game/AESTHETICS.md) is approved by the owner. New things follow it; the style changes only if he asks.
- Score and name have no colour behind them. Yellow behind words only means "something just happened".

## Code
- Plain JavaScript, no framework, no runtime dependency. One page is built from `src/files.mjs`.
- `core`, `skills`, `mechanics` and `balance` never touch the page, the clock or `Math.random`.
- Files stay under 420 lines. A file starts with one sentence saying what it is for.
- Do not add an option, setting or word that nobody asked for.
- Fix the cause, not the test. Never weaken a check to get a green result.

## Folders, templates, numbers
- One subject, one folder: characters, themes, skills, mechanics, languages, platforms, screens.
- Add a new element only by copying the nearest neighbour of its folder (a country theme copies `src/themes/40-greece`). Never a new branch in an `if`.
- What each kind of file must contain: [src/README.md](../../src/README.md).
- Every number that changes how the game feels is in `src/balance/balance.json` and nowhere else; its `README.md` explains each key. The sticker album is a module of its own and keeps its settings in `src/modules/album/album.json`.
- A part beside the game is a module ([modules](../../src/modules/README.md)): the game does not name it, its settings are in its own JSON, it reads what the game has so a new theme or character is in it by itself, and it documents itself. An effect (confetti, balloons) is the app's, in `src/effects/`, never the module's. Names in code match the keys, and a removed key leaves the code too.
