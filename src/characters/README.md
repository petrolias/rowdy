# Characters

The neighbours. One folder each: `<number>-<id>/`, the id is the folder's after the number. The build finds them by itself and lists them by number (two or three digits); the first four are what the seats start with.

| File | What it holds |
|---|---|
| `character.js` | `RowdyCast.add`: colours, symbol and the drawing. The first line says the personality. Keys in [src/README.md](../README.md) |
| `move.css` | its signature move: the `.perform[data-move=<id>]` rules and the keyframes only it uses. Without a rule it does the shared hop |

Keyframes that two or more use, the hop and the extra moves stay in `styles/08-motion.css`. Character names are not translated, so there are no words. `_kit.js` holds the pencils, `_template/` a folder to copy that the build never loads.

## Original and one of a kind
Every new friend is our own and has no twin in the game: [the rule](../../docs/agents/coding.md#a-new-character-mascot-or-pet). It is checked by people, no test can.

## Add, remove
Copy `_template/` or the closest neighbour. Give the keyframes a name of their own (`mv-<id>`). To remove one, delete the folder.

## Checks
The guard: these two files and no other, the folder's id in `character.js`, every key, well-formed drawings, a `move.css` that moves only this one. `test/shape.test.mjs`: no unknown key, and the template too. `test/plug.test.mjs` adds one from the template.
