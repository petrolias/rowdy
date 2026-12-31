# Coding: rules that always hold

## Legal
- Never write the name of the famous falling-block brand or its invented words. The word "classic" is not used either. No other company's characters, logos, songs, fonts or sounds.
- Every drawing and tune is our own. Heroes, princesses, pirates and monuments are generic or in the public domain.

## Players
- Children first: big pictures, few words, one question per screen, nothing scary, nothing to buy.
- Pictures before words, wherever it can be done: a function is a picture button that does one clear thing. A word is added only when the picture cannot say it (a screen reader still gets a name).
- No personal data, nothing loaded from other sites.
- English is always first in the language list. Every visible word exists in every language.

## Look
- The style in [AESTHETICS.md](../game/AESTHETICS.md) is approved by the owner. New things follow it; the style changes only if he asks.
- Score and name have no colour behind them. Yellow behind words only means "something just happened".

## One component for one thing
- One thing (a skill, a place, a character, a game, a card, a button) is one component: its drawing **and** its frame are written once and reused by every screen, so a change in one place applies everywhere.
- A thing shown big here and small there is one component with named variants, written in the same place.
- Before drawing or styling something, search for it. Never copy its markup or its styles into a second file.
- What is shared already, and where:

| Part | Where |
|---|---|
| frame of a card, button or window (line, corners, shadow): small, big, window | `src/styles/01-frames.css`; a new one joins a variant there |
| page dots, back and next arrows | `src/ui/cards/parts.js` |
| title of a sheet, its X | `sheetTitle`, `closeX` in `src/ui/base/sheet.js` |
| a neighbour: portrait, whole body | `RowdyCast.portrait`, `RowdyCast.whole` |
| a place, a skill's icon, a block cell | `RowdyScenes.picture`, `RowdyArt.skill`, `RowdyGfx.piece` |
| the dark outline colour | `RowdyInk` in scripts, `var(--bottle)` in styles (`--ink` changes with the place) |

## Code
- Plain JavaScript, no framework, no runtime dependency. One page is built from `src/files.mjs`.
- `core`, `skills`, `mechanics` and `balance` never touch the page, the clock or `Math.random`.
- Files stay under 420 lines. A file starts with one sentence saying what it is for.
- Do not add an option, setting or word that nobody asked for.
- Fix the cause, not the test. Never weaken a check to get a green result.

- Which screen is up, paused and the question asked are written only by `src/ui/base/state.js`; call its helpers.
- A new screen file gets its line in the `page` list of `src/files.mjs`. It uses no name of a file that loads after it, and nothing is added to `tools/backward.json`.
- A new global name gets a line in `tools/globals.d.ts`.
- The screens reach the drawings only through `RowdyArt`.

## Folders, templates, numbers
- One subject, one folder: characters, themes, skills, mechanics, languages, platforms, screens.
- Add a new element only by copying the nearest neighbour of its folder (a country theme copies `src/themes/40-greece`). Never a new branch in an `if`.
- What each kind of file must contain: [src/README.md](../../src/README.md).
- Every number that changes how the game feels is in `src/balance/balance.json` and nowhere else; its `README.md` explains each key. The sticker album is a module of its own and keeps its settings in `src/modules/album/album.json`.
- A part beside the game is a module ([modules](../../src/modules/README.md)): the game does not name it, its settings are in its own JSON, it reads what the game has so a new theme or character is in it by itself, and it documents itself. An effect (confetti, balloons) is the app's, in `src/effects/`, never the module's. Names in code match the keys, and a removed key leaves the code too.
