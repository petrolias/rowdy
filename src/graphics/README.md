# Graphics

How the things on a board are painted. Today only the block cells, in `blocks/`. The boards themselves (`board.js`), the icons (`icons.js`) and the cache of sprites (`sprites.js`) are in `drawing/`; the screens reach them through `drawing/art.js`.

| File | Paints |
|---|---|
| `blocks/piece.js` | a cell of a block, with the colour from [blocks.json](../blocks/blocks.json); the kit the other three use, so it loads first |
| `blocks/face.js` | the face on the one cell that wears it |
| `blocks/junk.js` | junk rows |
| `blocks/solid.js` | the solid rows that rise |

Each file puts its painter on `RowdyGfx`. A painter draws on the canvas it is given: it never reads the match, the page or what is stored, and it names no block.

## Add, remove
A new block needs nothing here: it is an entry of `blocks.json`. A new painter is a structural change: its file is named in the `graphics` list of `src/files.mjs`, so ask the owner first. To remove one, delete the file, its name in that list and what calls it.

## Checks
The guard: no match, no storage, no id of a block, mechanic, mode or skill, the file is in a list of `files.mjs`, under 420 lines. Look at a changed block with `node test/run-ui.mjs`.
