# Hidden worlds and mascots

A module of its own (issue #153). What the player sees is in the game's rules: [RULES, "Hidden worlds and friends"](../../../docs/game/RULES.md#hidden-worlds-and-friends).

## The parts
| File | What it is | Touches the page |
|---|---|---|
| `module.json` | on or off, and which files are the module's | no |
| `rewards.json` | the settings | no |
| `rewards.js` | what a game gives, what is open, how it is kept | no |
| `main.js` | locks what is not won, the cards, the stars | yes |
| `check.mjs` | what the guard checks of the settings | no |
| `rewards.css` | the look | |
| `words.json` | its words in every language | |

The mascot characters are made in `src/drawing/mascots.js` from the pet each theme draws, so a new theme has its mascot by itself.

## rewards.json
| Key | Says |
|---|---|
| `starsPerGame` | stars a finished game gives |
| `starSeconds` | how long a game must last to give them, without pauses |
| `price` | stars to open a `country`, a `world` or a `friend` |
| `openFriends` | the groups of characters that are always open |
| `mascotGames` | finished games in a world that reveal its mascot |
| `demoStars` | the stars of the flag `demoStars` |
| `hiddenWorlds` | the worlds that start hidden (theme ids); move one in or out here |
| `openCountries` | the countries that start open; every other one is hidden |
| `byLanguage` | the country that also starts open for each language |
| `kept` | the older keys read once, so nothing already played is taken away |

## What is kept
`localStorage`, key `rowdy.rewards`: `{ "stars": n, "open": [place ids], "friends": [character ids], "plays": { id: games } }`. It stays on the device.

## Flags
`featureHiddenWorlds`, `demoAllOpen`, `demoAllHidden`, `demoStars`, `demoWorldsOpen`, `demoFriendsOpen`: [FLAGS](../../../docs/tech/FLAGS.md).

Logic: `test/rewards.test.mjs`. In the page: `test/ui-rewards.mjs`. To take it out: `"enabled": false` in `module.json`, or delete this folder, its tests, its flags and its section of RULES.
