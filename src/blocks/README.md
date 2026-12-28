# The blocks: blocks.json

What every block is and how it looks. The rules take the shapes from here, the drawings take the rest. Plain JSON, no comments. The build puts the file into the page.

**The position of a key is the block's code on the board** (the first key is 1). Only add at the end: moving or removing a key breaks saved matches. Codes stay under 20 (20 and up are solid rows and junk).

| Key | Value |
|---|---|
| `shape` | a square grid of rows. `.` is empty, `X` a cell, `E` the one cell that wears the face |
| `color` | `#RRGGBB`. In Together the colour turns a little with each level |
| `eyes` | `white` or `ink`: the colour of closed eyes and mouth, so they can be seen on the block |
| `mouth` | awake: `smile` or `frown` |
| `sleep` | asleep: `o`, `flat`, `wave`, `frown` or `smile` |

The names become `E.PIECES[].name` in capitals. Which blocks a player is dealt is in `blockSets` of [balance.json](../balance/balance.json). The cells are painted by [graphics/blocks/](../graphics/README.md).

## Add, remove
Add an entry at the end and list its name in a block set. To stop dealing a block, take it out of the block sets and keep its entry here: its position is its code. The practice window lays the first block of this file to clear a row, so that one stays a flat bar.

## Checks
The guard: exactly these keys, a square grid with one `E`, fewer than 20 blocks, no name written in core or screens. `test/plug.test.mjs` adds one and plays it.
