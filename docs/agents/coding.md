# Coding: rules that always hold

## Legal
- Never write the name of the famous falling-block brand or its invented words. The word "classic" is not used either. No other company's characters, logos, songs, fonts or sounds.
- Every drawing and tune is our own. Heroes, princesses, pirates and monuments are generic or in the public domain.

### A new character, mascot or pet
It must pass all of these. If you doubt one, do not add it: ask the owner.
- **Nobody else's:** its name, look (shape with colours and clothes), joke and words do not remind of a character or a mark from a film, series, book, game, toy or brand. "Like X, but different" is not allowed, and an image or style of X is never copied or traced.
- **No twin in the game:** no other friend, mascot or pet has its name, its animal or thing, or its joke. Search `src/characters/` and `src/themes/` first.
- **The name is searched:** search the web for it before you add it, then add it to [INVENTORY](../tech/INVENTORY.md#names) with the date and what was found. A web search is not a trademark check: say so.

## Players
- Children first: big pictures, few words, one question per screen, nothing scary, nothing to buy.
- Pictures before words, wherever it can be done: a function is a picture button that does one clear thing. A word is added only when the picture cannot say it (a screen reader still gets a name).
- A code that a player sees or types is made of **faces of characters, never numbers or letters** (Link Play, the secret codes): three faces in Link Play and four in the secret codes, the same one may repeat. It is shown and tapped with `src/ui/base/face-code.js`; a new code feature uses it.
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
| a code of faces: shown and tapped | `codeRow`, `codePad` in `src/ui/base/face-code.js` |
| title of a sheet, its X | `sheetTitle`, `closeX` in `src/ui/base/sheet.js` |
| a neighbour: portrait, whole body | `RowdyCast.portrait`, `RowdyCast.whole` |
| a place, a skill's icon, a block cell | `RowdyScenes.picture`, `RowdyArt.skill`, `RowdyGfx.piece` |
| the dark outline colour | `RowdyInk` in scripts, `var(--bottle)` in styles (`--ink` changes with the place) |

## Code
- Plain JavaScript, no framework, no runtime dependency. One page is built from `src/files.mjs`.
- `core`, `skills`, `mechanics` and `balance` never touch the page, the clock or `Math.random`.
- Files stay under 420 lines. A file starts with one sentence saying what it is for.
- Do not add a feature, option or word that nobody asked for. What a feature does have (numbers, sizes, order, lists, times, on or off) goes in JSON, not in code (below).
- Fix the cause, not the test. Never weaken a check to get a green result.

- Which screen is up, paused and the question asked are written only by `src/ui/base/state.js`; call its helpers.
- A new screen file gets its line in the `page` list of `src/files.mjs`. It uses no name of a file that loads after it, and nothing is added to `tools/backward.json`.
- A new global name gets a line in `tools/globals.d.ts`.
- The screens reach the drawings only through `RowdyArt`.

## Settings in JSON
- The owner wants to change the app by editing JSON. When you build or change something, what he may want to tune is in a JSON file beside that part, with a README line for every key ([the files there are](../tech/ARCHITECTURE.md#settings-in-json)). The code reads it and writes none of those values itself.
- A value written in code that he asks to change moves to JSON in the same change.

## Modular: many features at once, no conflicts
Several branches are built side by side. Build so that two of them rarely touch the same lines.
- A new feature lives in its own folder, with its own code, `words.json`, settings JSON, styles and test file. Shared code learns of it by as little as one line, or finds it by itself.
- In a file that many branches change (`src/files.mjs`, `tools/globals.d.ts`, `balance.json` and its README, `src/lang/`, `RULES.md`, `FEATURES.md`), change only your own lines, beside their neighbours. Never reorder, reformat or rename the rest on the way.
- Before you start, look at the open pull requests. If one changes the same files, tell the owner and say which should merge first.
- Take `main` into your branch often, and again before the pull request.
- A shared file that keeps giving conflicts is split by subject: that is a structural change, so ask first.

## Folders, templates, numbers
- One subject, one folder: characters, themes, skills, mechanics, languages, platforms, screens.
- Add a new element only by copying the nearest neighbour of its folder (a country theme copies `src/themes/40-greece`). Never a new branch in an `if`.
- What each kind of file must contain: [src/README.md](../../src/README.md).
- Every number that changes how the game feels is in `src/balance/balance.json` and nowhere else; its `README.md` explains each key. The sticker album is a module of its own and keeps its settings in `src/modules/album/album.json`.
- A part beside the game is a module ([modules](../../src/modules/README.md)): the game does not name it, its settings are in its own JSON, it reads what the game has so a new theme or character is in it by itself, and it documents itself. An effect (confetti, balloons) is the app's, in `src/effects/`, never the module's. Names in code match the keys, and a removed key leaves the code too.
