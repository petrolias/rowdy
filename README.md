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

## Flags: try things
A flag in the address shows something that players do not get. Examples:
- [hidden worlds and friends as a new player](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAllHidden=true)
- [30 stars, to open a hidden world](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoStars=true)
- [every world and friend open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAllOpen=true)
- [no hidden worlds at all](https://rowdy-bricks.petroliaschristopher.workers.dev/?featureHiddenWorlds=false)
- [sticker frames: a full album](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumFull=true)
- [full sticker album](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumFull=true)
- [half full sticker album](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumHalf=true)
- [choice cards as a deck](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoCarouselDeck=true)

All flags, each with its link: [FLAGS](docs/tech/FLAGS.md).

## Documents
| File | For |
|---|---|
| [docs/game/RULES.md](docs/game/RULES.md) | how the game is played; the source of truth |
| [docs/FEATURES.md](docs/FEATURES.md) | what the app can do |
| [docs/game/CARDS.md](docs/game/CARDS.md) | where X, back and next are; how choices look |
| [.github/workflows/README.md](.github/workflows/README.md) | what runs on GitHub |
| [docs/tech/INFRASTRUCTURE.md](docs/tech/INFRASTRUCTURE.md) | Cloudflare, GitHub, Google Play: what and how |
| [CONTRIBUTING.md](CONTRIBUTING.md) | start here if you are new |
| [AGENTS.md](AGENTS.md) | how AI agents write code here |
| [docs/tech/ARCHITECTURE.md](docs/tech/ARCHITECTURE.md) | the parts, diagrams, where things go |
| [docs/game/AESTHETICS.md](docs/game/AESTHETICS.md) | look, sound and character |
| [docs/WORKFLOW.md](docs/WORKFLOW.md) | branches, issues, pull requests, releases |
| [docs/tech/TESTING.md](docs/tech/TESTING.md) | checks that prove it works |
| [docs/tech/ENGINE_API.md](docs/tech/ENGINE_API.md) | contract between rules and screens |
| [docs/DECISIONS.md](docs/DECISIONS.md), [CHANGELOG.md](CHANGELOG.md) | why, what changed (ideas are issues) |

## Secret codes
In Settings, the lock takes three **faces of characters** (never numbers or letters, as everywhere in the game): [the list of codes](src/modules/codes/README.md).

## Settings files
Change what the game does or shows without touching code. A change reaches players with the next publish.

| File | What it sets | How it works |
|---|---|---|
| [src/ui/home/home.json](src/ui/home/home.json) | what stands where on Home, per screen size: rows, carousel, "Play again" | [ui/home](src/ui/home/README.md) |
| [src/ui/cards/cards.json](src/ui/cards/cards.json) | the choice cards: carousel or grid per screen, style, effects | [ui/cards](src/ui/cards/README.md) |
| [src/balance/balance.json](src/balance/balance.json) | the numbers of the games: speeds, skills, computer players | [balance](src/balance/README.md) |
| [src/blocks/blocks.json](src/blocks/blocks.json) | the blocks: shape, colour, face | [blocks](src/blocks/README.md) |
| [src/modules/codes/codes.json](src/modules/codes/codes.json) | the secret codes and what each one opens | [codes](src/modules/codes/README.md) |
| [src/modules/album/album.json](src/modules/album/album.json) | the sticker album: its books and how stickers are won | [album](src/modules/album/README.md) |
| `src/modules/<name>/module.json` | a module: on or off, and its files | [modules](src/modules/README.md) |

`home.json` and `balance.json` may hold `//` comments; the others are plain JSON.

### Secret codes
Tapped in Settings, on the lock: four faces of characters. How they work: [the codes module](src/modules/codes/README.md).

| Code | What it does |
|---|---|
| Clover, Robo, Octi, Donut | 30 stars |
| Robo, Donut, Clover, Moon | every character and mascot |
| Donut, Clover, Fish, Octi | every world |
| Octi, Moon, Donut, Clover | the sticker album full |
| Fish, Octi, Volta, Robo | all four |
| Yeti, Fish, Moon, Volta | switches all codes off |

## How the code is built
The core does not know what it will play. It puts a match together from what the folders of `src/` hold and what [balance.json](src/balance/balance.json) asks for.

```mermaid
flowchart LR
  folders["folders: blocks, mechanics, skills, modes, themes, characters"] --> build["build.mjs: one page"]
  build --> balance["balance.json: what each game is made of"]
  balance --> core["core: puts the match together and runs it"]
  core --> screen["drawing and screens"]
```

```
src/
  core/        the engine: puts a match together, plays it; also sound and keys
  balance/     balance.json: every number, and what each game type is made of
  blocks/      blocks.json: shape, colour and face of every block
  mechanics/   the parts a game type is made of
  modes/       one folder per game type: name, words, pictures
  skills/      one folder per power: rules, look, words
  themes/      one folder per place: drawing, tune, name
  characters/  one folder per character: drawing and move
  graphics/    how a block cell is painted
  drawing/     draws the boards and keeps what the looks add
  effects/     one file per effect: rows sliding away, a window shaking
  computer/    the computer player
  ui/          the screens
  friends/     playing together from several devices
  lang/        the shared words, one file per language
  styles/      how the screens look
  platforms/   what differs between web and game portals
  offline/     playing with no network, and the Android app's own updates
```

| I want to add... | Where | Touches `balance.json`? |
|---|---|---|
| a block | an entry at the end of [src/blocks/blocks.json](src/blocks/README.md) | yes: a block set |
| a game type | [src/modes/](src/modes/README.md)`<id>/` | yes: `gameTypes` |
| a mechanic (a new rule of play) | [src/mechanics/](src/mechanics/README.md) | yes: the game types that use it |
| a skill | [src/skills/](src/skills/README.md)`<id>/` | yes: `common.skills` and the game types |
| a theme, country or party | [src/themes/](src/themes/README.md)`<nn>-<id>/` | no |
| a character | [src/characters/](src/characters/README.md)`<nn>-<id>/` | no |
| a language | [src/lang/](src/README.md), and a line in every `words.json` | no |
| a game portal | [src/platforms/](docs/tech/PLATFORMS.md) | no |
| a book in the sticker album | [src/modules/album/](src/modules/album/README.md) | no |

A new key in `balance.json` also gets its line in [src/balance/README.md](src/balance/README.md). Nothing else is filled in by hand: the folder name (or the key in `blocks.json`) is the id, and core and screens never write one. More: [src/README.md](src/README.md), [ARCHITECTURE](docs/tech/ARCHITECTURE.md), [ENGINE_API](docs/tech/ENGINE_API.md).

## Assets

**[See all the pictures](art/README.md)**: characters, themes, pets.
Everything is made for this game and is drawn or composed in code.

| Asset | Source | As files |
|---|---|---|
| Characters, three moods each | `src/characters/*/character.js` | `art/characters/*.svg` |
| Themes: street, backdrop, card, winner, pet | `src/themes/*/theme.js` | `art/places/*.svg` |
| Colours | `src/themes`, `src/characters` | `art/colours.json` |
| Blocks and icons | `src/graphics`, `src/drawing`, `src/skills/*/look.js` | |
| Tunes | `src/themes/*/music.js` | |
| Sound effects | `src/core/sound.js`, `look.js` of skills and mechanics | |
| Fonts: Gasoek One, Atkinson Hyperlegible | SIL Open Font License 1.1 | `src/styles/00-fonts.css` |

`node tools/export-art.mjs` refreshes `art/`.

## Licence
All rights reserved, see [LICENSE](LICENSE).
