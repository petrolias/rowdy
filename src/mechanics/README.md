# Mechanics

What a game type is made of. One file each; the file name is the id. A game type lists the ones it uses, with their numbers, in [balance.json](../balance/balance.json); they act in the order of their keys there. [core/mechanics.js](../core/mechanics.js) puts them together.

| Mechanic | What it does |
|---|---|
| `sendJunk` | cleared rows cancel your waiting rows and send the rest to a rival |
| `cutTime` | a clock per player; cleared rows take time from a rival (gives `clock`) |
| `hotPotato` | one bomb with a fuse, thrown on by clearing |
| `floorRise` | after a while the floor comes up |
| `lastStanding` | who is out, who wins |
| `sharedBoard` | one wide board for everybody, shared score and level |

## Interface
`RowdyMechanics.add(id, { keys, gives }, make)`. `keys` are the numbers it needs, `gives` what a skill may `need`. `make(K, N)` gets the engine's kit and its numbers and returns any of:

| Hook | When |
|---|---|
| `board(match, count)` | the match is made: width of one board for everybody |
| `start(match)` | the players are there, before the first pieces |
| `lock(match, player, cells, events, locks)` | a piece has landed. Return `true` to replace the normal clearing on your own board |
| `clear(match, clears, events)` | somebody cleared rows on their own board this tick |
| `tick(match, events)` | every tick |
| `rise(match, events)` | every tick, after all `tick` |
| `out(match, player)` | a player is going out (called by `lastStanding`) |
| `end(match, events)` | last: who is out, is it over |
| `dropAtOnce()` | most sent junk rows that fall together |

A new moment of a match is a structural change: ask the owner.

## Add, remove
Add a file here, give it to a game type in `balance.json` and explain its keys in [balance/README.md](../balance/README.md). To remove one, delete the file and its entries. Words, pictures and the HUD are still in the screens ([issue #81](https://github.com/petrolias/rowdy/issues/81), step 5).

## Checks
The guard: the file is named after its id, every game type has exactly its `keys`, every skill's `needs` is given, rules never touch the page or chance. The golden replay: the same matches as before.
