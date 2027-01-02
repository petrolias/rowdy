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
| pair_s | `.X` / `X.` |  | |
| pair_z | `X.` / `.X` |  | |
| stair_s | `..XX` / `XXX.` | | yes |
| stair_z | `XX..` / `.XXX` | | yes |
| bath | `X.X` / `XXX` | | yes |
| sofa | `XX.` / `XXX` | | yes |
| broom | `X...` / `XXXX` | | yes |

`bar`, `zig_s` and `zig_z` stay in the file and are dealt by no set.

**Keep it this way (copyright, [DECISIONS](../../docs/DECISIONS.md)):** no set holds all seven shapes of four cells. The four in a line and the two zigzags of four are not dealt, drawn on screens or offered as a ready-made choice. A player may draw them (issue #378).

## A player's own sets
Before a game, "Which blocks?" has the game's sets, the player's own and "New set". A tap on the chosen card opens it. The picture of a card shows the first three blocks of its set (the game's sets after the first show the first three that the first set has not). A player keeps at most 5 sets (`SETS`), with one place for a new one while fewer; and any number of blocks of their own, with always one empty square for the next. A block of the player has its own colour, eyes (`plain`, `glasses`, `lashes`) and mouth (`smile`, `tongue`, `moustache`). The editor's buttons have only pictures, and a grey ✓ waits until the drawing can be kept; "Done" gives a new set one of ten funny names (`NAMES` in `src/core/own.js`), translated for each player. Settings (from Home) has "My blocks": the player's sets and a new one; with no set yet it opens the editor at once.
In the editor the game's blocks are on top and the player's own below; a tap takes a block into the set or out of it (5 to 12 blocks).

- **Drawing:** a tap fills an empty square and empties a filled one. The face places itself. Any number of squares can be filled.
- **No shape twice**, whatever its colour, eyes or mouth. A turned shape is the same shape; a mirrored one is not. A drawing cannot repeat a game's block either.
- **Only own blocks** are changed or removed, with the pencil next to the tick of a chosen one: a block that is not in the set shows none. The change shows in every set; a removed block leaves every set.
- **A set with fewer than 5 blocks is deleted.** Before that the game shows which sets and asks ("Keep it" or "Delete").

| In a new block | Choices |
|---|---|
| squares | 1 to 25, anywhere on a 5 by 5 grid, joined or apart |
| face | a tap on a filled square moves the face there |
| colour | 8 colours; closed eyes and mouth are white or dark by themselves |
| mouth | smile or frown |

Blocks and sets are JSON, kept on the device (`localStorage`, `rowdy.sets`) as `{ "v": 2, "blocks": [own blocks], "sets": [sets] }`. Version 1 had only sets: their blocks are found in them, and sets under 5 go. One set:

```json
{ "blocks": ["mat", "step", "square", "shelf", { "shape": ["..X", "EX.", "..."], "color": "#F78FC4", "eyes": "ink", "mouth": "smile", "sleep": "o" }] }
```

A game's block is its name in this file, an own block is written out; `name` is the place of its funny name in the list. An address with `?set=...` (the same JSON in base64) gives the set to whoever opens it; the app itself makes no such link. A link can carry only what the editor allows (`src/core/own.js`), and is not taken when there are already 5 sets. A match also takes a set of 3 or 4, so one saved before still opens. A match keeps its set in `match.own`, so saved games and Link Play have it. Its blocks take the board codes from 26.

## Add, remove
Add an entry at the end and list its name in a block set. To stop dealing a block, take it out of the block sets and keep its entry here: its position is its code. The practice window lays the first block of the first set to clear a row of three, so that one stays a flat three.

## Checks
The guard: exactly these keys, a square grid with one `E`, fewer than 20 blocks, no name written in core or screens. `test/plug.test.mjs` adds one and plays it.
