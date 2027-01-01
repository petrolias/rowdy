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

## The ready-made shapes
`X` is a cell. A piece turns, it never flips.

| Block | Shape | Bricks | Rowdy |
|---|---|:-:|:-:|
| mat | `XXX` | yes | yes |
| shelf | `X.` / `XX` | yes | yes |
| square | `XX` / `XX` | yes | yes |
| step | `.X.` / `XXX` | yes | yes |
| corner_j | `X..` / `XXX` | yes | yes |
| corner_l | `..X` / `XXX` | yes | yes |
| pair_s | `.X` / `X.` | yes | |
| pair_z | `X.` / `.X` | yes | |
| stair_s | `..XX` / `XXX.` | | yes |
| stair_z | `XX..` / `.XXX` | | yes |
| bath | `X.X` / `XXX` | | yes |
| sofa | `XX.` / `XXX` | | yes |
| broom | `X...` / `XXXX` | | yes |

`bar`, `zig_s` and `zig_z` stay in the file and are dealt by no set.

**Keep it this way (copyright, [DECISIONS](../../docs/DECISIONS.md)):** no set holds all seven shapes of four cells. The four in a line and the two zigzags of four are not dealt, drawn on screens or offered as a ready-made choice.

## Add, remove
Add an entry at the end and list its name in a block set. To stop dealing a block, take it out of the block sets and keep its entry here: its position is its code. The practice window lays the first block of the first set to clear a row of three, so that one stays a flat three.

## Checks
The guard: exactly these keys, a square grid with one `E`, fewer than 20 blocks, no name written in core or screens. `test/plug.test.mjs` adds one and plays it.
