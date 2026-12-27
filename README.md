# Rowdy Bricks

A falling-block party game for children and the people next to them: 1 to 4 players on one phone, tablet or computer, with touch, keyboard or controllers. Clear rows, shove your junk next door, or clear a wide window together.

Play: https://rowdy-nine.vercel.app. Made by petrolias.

## Start
```
npm install
node build.mjs        # makes build/index.html, open it in a browser
npm test              # house rules and rules of the game
git config core.hooksPath .githooks   # once: checks before every commit
```

## Documents
| File | For |
|---|---|
| [RULES.md](RULES.md) | how the game is played; the source of truth |
| [AGENTS.md](AGENTS.md) | how AI agents write code here |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | the parts, diagrams, where things go |
| [docs/AESTHETICS.md](docs/AESTHETICS.md) | look, sound and character |
| [docs/WORKFLOW.md](docs/WORKFLOW.md) | branches, issues, pull requests, releases |
| [docs/TESTING.md](docs/TESTING.md) | checks that prove it works |
| [docs/ENGINE_API.md](docs/ENGINE_API.md) | contract between rules and screens |
| [docs/DECISIONS.md](docs/DECISIONS.md), [docs/IDEAS.md](docs/IDEAS.md), [CHANGELOG.md](CHANGELOG.md) | why, what next, what changed |

## Folders
```
src/core         the engine, sound, music player, keys and controllers
src/skills       bomb, rush, cloud, press, boomerang, clock: one file each
src/modes        battle, clock, potato, coop: one file each
src/balance      every number of the game
src/computer     the computer player
src/themes       one folder per theme: theme.js, music.js
src/characters   one file per character
src/drawing      blocks and icons
src/ui           screens
src/styles       looks of the screens
src/lang         one file per language
test, tools      checks, simulator, picture export
art              the pictures as SVG
```

## Assets

**[See all the pictures](art/README.md)**: characters, themes, pets.
Everything is made for this game and is drawn or composed in code.

| Asset | Source | As files |
|---|---|---|
| Characters, three moods each | `src/characters` | `art/characters/*.svg` |
| Themes: street, backdrop, card, winner, pet | `src/themes/*/theme.js` | `art/places/*.svg` |
| Colours | `src/themes`, `src/characters` | `art/colours.json` |
| Blocks and icons | `src/drawing/art.js` | |
| Tunes | `src/themes/*/music.js` | |
| Sound effects | `src/core/sound.js` | |
| Fonts: Gasoek One, Atkinson Hyperlegible | SIL Open Font License 1.1 | `src/styles/00-fonts.css` |

`node tools/export-art.mjs` refreshes `art/`.
