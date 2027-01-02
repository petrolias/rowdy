# Decisions

Only what still matters. One line of what, one of why. Older history is in git.

| Date | Decision | Why |
|---|---|---|
| 2026-12-25 | No server, no accounts, one HTML file | free to host, private, works on game portals |
| 2026-12-26 | The look is approved and stays | the owner likes it |
| 2026-12-26 | Two turn buttons, left and right | easier for small hands |
| 2026-12-26 | Board 9 wide with our own drawing, junk falls from above as things | our own game, not a copy |
| 2026-12-26 | The words listed in `tools/guard.mjs` are never used | trademarks |
| 2026-12-26 | Brazil shows the Sugarloaf, the Eiffel Tower is shown by day | the statue and the night lights are protected |
| 2026-12-27 | Bricks deals only the seven four-cell shapes; Rowdy adds the furniture | the owner's choice; replaced on 2027-01-01 (below) |
| 2026-12-27 | Skills: bomb, rush, cloud, press, boomerang, clock. Cherries, umbrella, heart, flip and clunkers are gone | fewer, clearer, chosen by a tap |
| 2026-12-27 | One cleared row sends one row | a child can count it |
| 2026-12-27 | Git flow, stories as GitHub issues, plan with Opus and build with cheaper models | the owner's way of working |
| 2026-12-28 | No hearts: one game is one run, a full window or an empty clock puts you out (issue #24) | hearts added rules nobody needed (shield, pause, kept rows) |
| 2026-12-28 | A game type is data: `balance.json` names its mechanics (`src/mechanics/`) and its blocks are sets with ids; no `modes` folder (issue #81) | a new game is put together without touching the core |
| 2026-12-28 | Skills, modes and mechanics with a screen part are folders: rules, look, words; this replaces "no `modes` folder" (issue #81) | screens name none of them; what is removed shows nowhere |
| 2026-12-28 | Every theme and character is a folder that owns its words or its move; numbers may go past 99 (issue #81) | many more country themes are coming; adding or removing one touches no shared file |
| 2026-12-28 | Core and screens write no id of a block, mechanic, mode or skill; the guard checks it and `test/plug.test.mjs` adds and removes things through folders (issue #81) | a thing can be added or taken out without touching the core |
| 2026-12-30 | Only `ui/base/state.js` writes the state of the screens (issue #207) | one place to look when a screen goes wrong |
| 2026-12-30 | No ES modules for the screen files for now (issue #209) | 29 of 41 files use each other in one circle; imports would write it down, not remove it |

## Cost of work (issue #32), measured on 4 cores
| | before | after |
|---|---|---|
| `npm test` | 83 s | 36 s |
| output of a passing rule-test run | 11,264 characters | under 500 |
| `AGENTS.md`, `coding.md` and the testing files, read for a typical change | 6,929 bytes | 6,753 bytes |

The fuzz cases run side by side (`test/pool.mjs`) and build a failure message only when a check fails. Same cases, seeds, rounds and checks.
| 2026-12-30 | Settings and pause are one menu of pictures. No switches for next pieces, skills, funny scenes or full screen (issue #217) | a child reads pictures, and fewer choices are enough |
| 2026-12-31 | The X and the back arrow are a round picture half outside the card's top right corner; a button that is off is crossed out, not recoloured (issue #217) | a child sees them at once and needs no words |
| 2027-01-01 | No set deals the four in a line or the zigzags of four: Bricks has a mat and a shelf in their place (the corner-touching pairs are not dealt either: a player may draw them), Rowdy has two long stairs of five (issue #296) | the seven shapes of four together are the part closest to another game (copyright) |
| 2027-01-01 | Players draw their own blocks, of 2, 3 or 5 squares, never 4 (issue #293) | nobody can rebuild the seven shapes of four with the editor or a link; replaced on 2027-01-02 (below) |
| 2027-01-02 | Players draw blocks of any number of squares, the seven shapes of four too; the game's own sets stay as they are (issue #378) | the owner's choice, told of the copyright risk: anyone can rebuild those shapes with the editor or a link |
| 2026-12-31 | Each subject has one document; the owner is told before what it says changes, and the same pull request updates it (issue #218) | rules that are written but stale are not followed |
