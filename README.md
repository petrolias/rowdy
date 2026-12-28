# Rowdy Bricks

A falling-block party game for children and the people next to them: 1 to 4 players on one phone, tablet or computer, with touch, keyboard or controllers. Clear rows, shove your junk next door, or clear a wide window together.

Play: https://rowdy-bricks.petroliaschristopher.workers.dev. Made by petroliaschristopher@gmail.com.

## Start
```
npm install
node build.mjs        # makes build/index.html, open it in a browser
npm test              # house rules and rules of the game
git config core.hooksPath .githooks   # once: checks before every commit
```

## Publishing
The game is on Cloudflare Workers (it was on Vercel before). After a merge to `main`, a robot raises the version and Cloudflare builds and publishes that commit by itself; the throwaway `beta` branch has its own address, https://beta-rowdy-bricks.petroliaschristopher.workers.dev, and every other branch gets a preview address. Settings and details: [docs/agents/deploy.md](docs/agents/deploy.md).

## Documents
| File | For |
|---|---|
| [docs/game/RULES.md](docs/game/RULES.md) | how the game is played; the source of truth |
| [CONTRIBUTING.md](CONTRIBUTING.md) | start here if you are new |
| [AGENTS.md](AGENTS.md) | how AI agents write code here |
| [docs/tech/ARCHITECTURE.md](docs/tech/ARCHITECTURE.md) | the parts, diagrams, where things go |
| [docs/game/AESTHETICS.md](docs/game/AESTHETICS.md) | look, sound and character |
| [docs/WORKFLOW.md](docs/WORKFLOW.md) | branches, issues, pull requests, releases |
| [docs/tech/TESTING.md](docs/tech/TESTING.md) | checks that prove it works |
| [docs/tech/ENGINE_API.md](docs/tech/ENGINE_API.md) | contract between rules and screens |
| [docs/DECISIONS.md](docs/DECISIONS.md), [CHANGELOG.md](CHANGELOG.md) | why, what changed (ideas are issues) |

## Folders
```
src/core         the engine, sound, music player, keys and controllers
src/skills       bomb, rush, cloud, press, boomerang, clock: one file each
src/mechanics    what a game type is made of
src/modes        one folder per game type: rules, look, words
src/skills       one folder per skill: rules, look, words
src/balance      every number of the game, in one JSON file
src/computer     the computer player
src/themes       one folder per theme: theme.js, music.js
src/characters   one file per character
src/drawing      boards and icons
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
| Blocks and icons | `src/graphics`, `src/drawing/art.js`, `src/skills/*/look.js` | |
| Tunes | `src/themes/*/music.js` | |
| Sound effects | `src/core/sound.js`, `look.js` of skills and mechanics | |
| Fonts: Gasoek One, Atkinson Hyperlegible | SIL Open Font License 1.1 | `src/styles/00-fonts.css` |

`node tools/export-art.mjs` refreshes `art/`.
