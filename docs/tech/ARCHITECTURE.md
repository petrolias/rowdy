# Architecture

One static HTML page. No accounts, no framework, nothing loaded from elsewhere. The one server part is a tiny relay for playing with friends (below). That keeps it fast on old phones, free to host, and easy to hand to game portals.

## The parts

```mermaid
flowchart TD
  subgraph Rules["Rules: pure, repeatable, no page"]
    balance[balance.json<br/>all numbers] --> core[core<br/>board, pieces, one tick]
    blocks[blocks.json<br/>shape and look of every block] --> core
    skills[skills and modes<br/>one folder each] --> core
    mechanics[mechanics<br/>a file or folder each] --> core
    computer[computer<br/>the machine player] --> core
  end
  subgraph Content["Content: files that all look alike"]
    themes[themes<br/>one folder each:<br/>theme.js, music.js]
    characters[characters<br/>one folder each:<br/>character.js, move.css]
    lang[lang<br/>one file each]
  end
  subgraph Machine["Machines that use the content"]
    graphics[graphics<br/>the block cells]
    drawing[drawing<br/>boards, icons, pictures]
    sound[core/sound, core/music]
    input[core/input<br/>keys, touch, controllers]
  end
  ui[ui<br/>screens, layout, the clock] --> core
  ui --> drawing & sound & input
  ui --> themes & characters & lang
  drawing --> themes & characters & graphics
  graphics --> blocks
  files[files.mjs<br/>load order] --> build[build.mjs] --> page[build/index.html]
```

Arrows mean "uses". The rules never use anything to the right of them; `tools/guard.mjs` checks it.

`platforms/<name>.js` says what one place of publishing allows: see `PLATFORMS.md`.

`offline/sw.js` is the one file that is not joined into the page: the build writes it beside `index.html` when the target says `offline`. It keeps a copy of the page on the device. With a network the newest page always wins, so devices stay on the same version for Link Play; the copy is used when there is no network or it does not answer in a few seconds. It is the only file that may `fetch`, and only that page.

`offline/update.js` is in the page as a script of its own, before the game: the Android app gets new versions with it ([PLATFORMS](PLATFORMS.md#the-app-updates-itself-issue-383)). It is the only file besides `friends/link.js` that names the game's site. Targets with `offline` get it, and `version.txt` beside the page.

`modules/` holds the parts beside the game, like the sticker album. The screens tell them what happens and name none of them ([modules](../../src/modules/README.md)).

## One tick
```mermaid
sequenceDiagram
  participant I as input
  participant U as ui loop (60 per second)
  participant E as engine
  participant S as screen, sound
  I->>U: keys, touches, sticks
  U->>E: step(match, inputs)
  E-->>U: events (cleared, skill used, somebody out ...)
  U->>S: draw the match, react to events
```
The match is plain JSON, so it can be saved after a reload, replayed in a test, and one day sent over a network.

## How a match is put together
The core knows no game by name. When the engine is built it reads `balance.json`: each game type names its mechanics, and `core/mechanics.js` calls their hooks in that order (start, lock, clear, tick, rise, out, end; see [src/mechanics](../../src/mechanics/README.md)). Block sets say which blocks are dealt. A skill that `needs` something no mechanic of a game type `gives` stops the build of the engine, and the guard.

The screens know none by name either. A skill, a mode or a mechanic with a screen part is one folder: `rules.js` (the match), `look.js` (pictures, sounds, what the screen does; it registers in `drawing/looks.js`) and `words.json`. The drawing, the sound and the screens go through what is registered and what `E.GAMES` and `E.SKILLS` say, so menus, How to play, the practice window and the first explanations show only what the settings define.

### No ids in core and screens
`core`, `drawing`, `graphics`, `ui`, `computer` and `friends` never write the id of a block, mechanic, mode or skill: not as a text, a class name, a key or a property. They ask what exists and what it needs. The guard fails otherwise (`ownIds` in `tools/checks.mjs`). Some ids are everyday words too (`bar`, `step`, `square`, `mat`, `clock`, `press`, `solo`); `ORDINARY` there gives the reason for each, and they still count as a quoted id or on a list (`effects.press`).

So a thing comes in, or goes out, through its folder, `blocks.json` and `balance.json`. `test/plug.test.mjs` proves it on a copy of the game: a new block, game type, skill, character and theme build and play, and the game builds and plays without a skill and a game type.

## Link Play: phones on one Wi-Fi
A web page cannot search the local network, so `server/` holds a relay: a Cloudflare Worker with one Durable Object (free plan), at `/together` beside the page. Devices that reach it from the same public address count as one network. It keeps only the open games, in memory, and passes messages on (`server/hub.mjs`, tested in node). `src/friends/link.js` is the only file that may open a connection, and only to the page's own address.

The starter's device orders everybody's presses tick by tick and sends them on; every device runs the same repeatable engine (`src/friends/play.js`). Normally only presses travel. About once a second the starter adds a hash of its match; a device that differs asks for the whole match and takes it over. Everything the engine is given (seed, settings, key repeat) comes from the starter. Devices must run the same version.

## The screens and the drawings
The screen files are in `src/ui/<subject>/` (`base`, `home`, `choose`, `sheets`, `controls`, `stage`, `app`), plus the two files of `friends/`. They are joined into one function, in the order of the `page` list in `files.mjs`.

Which screen is up, paused and the question asked are written only by `ui/base/state.js`; the others read them and call its helpers (`uiScreen`, `uiPause`, `uiCarryOn`, `uiAsk`, `uiAnswered`, `uiClosed`).

The screens reach the drawings only through `RowdyArt` (`drawing/art.js`). The files beside it share `RowdyArtKit`, which nothing outside `drawing/` uses.

## Where does it go?
| I want to ... | Folder | Then also |
|---|---|---|
| change a number | `src/balance/balance.json`, the only place for numbers (see `docs/agents/coding.md`) | `node tools/balance.mjs` |
| change a block: shape, colour, face | `src/blocks/blocks.json` (see its README; append only) | `node build.mjs`, look at it |
| change how a block cell is painted | `src/graphics/blocks` | look at it |
| change what happens when rows clear, or a window shakes | `src/effects` (one file per effect, see its README) | `src/drawing/board.js` calls it, `src/ui/stage/events.js` |
| add a mechanic | `src/mechanics` (see its README) | balance README, tests |
| add a skill | `src/skills/<id>/` (see its README) | `docs/game/RULES.md` §4, balance, tests |
| add a game | `gameTypes` in `src/balance/balance.json` and `src/modes/<id>/` | `docs/game/RULES.md` §3, tests |
| add a theme | `src/themes/<nn>-<name>/` | its name in its `words.json`; `node test/theme-shot.mjs <id> out.png` |
| add a character | `src/characters/<nn>-<name>/` | its `move.css` in the same folder, translate nothing |
| change a screen | `src/ui/<subject>`, `src/styles` (a new file also goes in `page` of `src/files.mjs`) | a browser test |
| change what stands where on Home | `src/ui/home/home.json` (see its README) | `node --test test/home.test.mjs` |
| change how choice cards look or move | `src/ui/cards/cards.json` (see its README) | `node test/ui-carousel.mjs` |
| change the frame of cards, buttons or windows | `src/styles/01-frames.css` | screen tests |
| add a language | `src/lang` | nothing, it is found by itself |

`src/README.md` lists what each kind of file must contain. `docs/tech/ENGINE_API.md` is the contract between the rules and the screens.

## Settings in JSON
What can change without code is in a JSON file beside the part it sets, with a README that explains each key. `build.mjs` puts each into the page as data; the code reads it and writes no id or number of its own.

| File in `src/` | What it sets | Explained in |
|---|---|---|
| `balance/balance.json` | every number of how the game plays | [balance](../../src/balance/README.md) |
| `blocks/blocks.json` | the blocks: shape, colour, face | [blocks](../../src/blocks/README.md) |
| `ui/home/home.json` | Home: the rows and the carousel for each screen size | [home](../../src/ui/home/README.md) |
| `ui/cards/cards.json` | the choice cards: carousel or grid for each screen, style, effects | [cards](../../src/ui/cards/README.md) |
| `modules/<name>/<name>.json` | the settings of one module | that module's README |
| `words.json` in an element's folder | its words in every language | [src](../../src/README.md) |

The choice cards go this way: `cards.json` (the settings) → `choiceCards()` in `ui/choose/cards.js` (which game, what a choice does) → `ui/cards/carousel.js` or a grid of cards (the drawing).

## Shape of a character and a theme
`tools/guard.mjs` and `test/shape.test.mjs` check it. To make a new one, copy the template; the build never loads a template.

| Kind | File in `src/` | Required keys | `group` | Template |
|---|---|---|---|---|
| Character | `characters/<nn>-<id>/character.js`, `move.css` | `id, name, group, color, light, ink, pattern, symbol, figure` | `brick` or `other` | `characters/_template/` |
| Theme | `themes/<nn>-<id>/theme.js` | `id, name, group, tokens, look, pet, back, front, backdrop, picture, closed, winnerBack, winnerFront, junk, solid` | `cute`, `fun`, `adventure` or `countries` | `themes/_template/theme.js` |
| Tune | `themes/<nn>-<id>/music.js` | `RowdyScenes.addTune(id, {...})` | none | `themes/_template/music.js` |
| Name | `themes/<nn>-<id>/words.json` | every language, the name only | none | `themes/_template/words.json` |

## Choices and why
| Choice | Why | Price |
|---|---|---|
| Plain scripts joined by `files.mjs` | no tooling to maintain, one file to host | order matters, names are global (`Rowdy...`) |
| Repeatable engine with seeded numbers | tests, simulator, fair rounds | no shortcuts with `Math.random` |
| Content files with one shape | an agent can add a theme by reading one example | a new hook means touching every theme or giving it a default |
| Drawings and music as code | tiny, sharp at any size, ours | no drawing program; `tools/export-art.mjs` writes SVGs to `art/` |
| Rules checked by a script | corrections are made once | the script must be kept up to date |

## Known weak points
- The screen files (`src/ui/<subject>/`) are joined into one function, so they see each other's names (`tools/backward.json` lists the ones that lean on a later file). Most of them use each other in one circle. ES modules would not remove it, so they are not planned (`docs/DECISIONS.md`).
- Browser tests run in Chromium only. Safari on a real iPhone is checked by hand.
- Drawings are held in memory as text; with many themes the page grows. Above 2 MB, load themes when chosen.
