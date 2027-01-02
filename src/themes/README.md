# Themes

The places a match is played in. One folder each: `<number>-<id>/`, the id is the folder's after the number. The build finds them by itself and lists them by number (two or three digits: 56 comes before 100). 01 to 39 and 117 and up are places and parties, 40 to 116 countries. In "Where?" every group is listed alphabetically in the player's language, with letters down the side.

| File | What it holds |
|---|---|
| `theme.js` | `RowdyScenes.add` (a country: `RowdyScenes.addCountry`): colours, drawings, pet. Keys in [src/README.md](../README.md) |
| `music.js` | its tune: `RowdyScenes.addTune(id, {...})`, notation at the top of `core/music.js` |
| `words.json` | its name in every language: `{ "el": { "Greece": "..." } }`, and nothing else |

`_kit.js` holds the pencils, `_country.js` the frame the countries share, `_template/` a folder to copy that the build never loads.

A new mascot or pet follows the [rule for a new character](../../docs/agents/coding.md#a-new-character-mascot-or-pet).

## Add, remove
Copy `40-greece` for a country, `_template/` or the closest neighbour for anything else; how the work is shared is in [THEMES.md](../../docs/game/THEMES.md). To remove one, delete the folder. Nothing else names it (the first by number is what a first visit shows).

## Checks
The guard: these three files and no other, the folder's id in `theme.js` and `music.js`, every key, well-formed drawings, readable colours, a tune that plays, the name in every language. `test/shape.test.mjs`: no unknown key, and the template too. `test/plug.test.mjs` adds one from the template.
