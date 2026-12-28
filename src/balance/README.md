# The numbers of the game: balance.json

Every number that decides how the game feels is in `balance.json`, and nowhere else. The build puts the file into the page; the game never fetches it. The file has `//` comments, so it is read with `read.js`, not with plain `JSON.parse`. Every key is also explained here. Times are in seconds. Factors are decimals (0.5 = half). `null` means: off in this game.

After a change run `node tools/guard.mjs`, `node --test test/*.test.mjs` and `node tools/balance.mjs`. Try a number without saving it with `--set`, for example `node tools/balance.mjs --mode battle --set gameTypes.battle.floorRises.floorRiseAfterSeconds=120`.

## `common`: for every game

| Key | Meaning |
|---|---|
| `fall` | the falling pieces |
| `secondsPerRow` | seconds to fall one row at level 1; smaller is faster |
| `levelTimeFactor` | each level keeps this share of the time of the level before |
| `secondsPerLevel` | a new level starts after this many seconds (Together counts rows instead) |
| `fastestSecondsPerRow` | no row falls quicker than this |
| `lockSeconds` | time a landed piece can still be moved |
| `lockResetMoves` | this many moves may start the lock time again |
| `easy` | the Easy box next to a player |
| `easy.fall` | rows take this many times longer |
| `easy.lock` | lock time in seconds (not a factor) |
| `easy.attacks` | share of the junk that gets through, rounded up |
| `easy.effects` | share of the time that rush, cloud and press last |
| `easy.clock` | Beat the clock: seconds at the start |
| `skillsPocket` | the skills a player keeps |
| `slots` | how many skills fit |
| `appearAfterPieces` | one in this many pieces carries a skill |
| `junkMaxWidth` | widest solid thing in a junk row, in cells |
| `floorRiseSeconds` | once the floor rises, one row this often |

### `common.skills`
One entry per skill: `bomb`, `rush`, `cloud`, `press`, `boomerang`, `clock`. Which games use it is in `gameTypes`.

| Key | Meaning |
|---|---|
| `target` | `self` = you, `rival` = the player you aim at, `guard` = works by itself |
| `weight` | how often it is picked, compared with the other skills the game uses |
| `rows` | bomb: rows it clears; press: rows the ceiling comes down |
| `seconds` | rush, cloud, press: how long it lasts; clock: seconds added |
| `speed` | rush: rows take this share of their normal time |
| `room` | press: rows that always stay free above the pile |

### `common.score`
| Key | Meaning |
|---|---|
| `rowPoints` | points for clearing 0, 1, 2, 3, 4 rows at once |
| `streakBonusPerClear` | extra points for each clear after the first in a row |
| `streakBonusMax` | the streak bonus never goes above this |
| `fullPocketSkillPoints` | points for a skill won while the pocket is full |
| `rivalOutPoints` | points when a rival goes out |
| `winPoints` | points for winning |

## `gameTypes`: one entry per game

| Key | Meaning |
|---|---|
| `name` | the id of the game: its file in `src/modes/` |
| `description` | one short sentence for the reader; the game does not show it |
| `players` | fewest and most players |
| `sameBricksForAll` | `false` = every player gets their own bricks; `true` = all get the same, in the same order. No effect with one player |
| `floorRises` | `null`, or when the floor starts to rise |
| `floorRiseAfterSeconds` | the floor starts to rise after this long |
| `skills` | the skills of the game, for each kind of blocks |
| `bricks`, `rowdy` | per skill: `{}` = used, with the numbers in `common.skills`; `null` = not used. Nothing goes inside `{}` |
| `mechanics` | what only this game needs |
| `rowClear` | what clearing rows does to rivals |
| `sendJunk` | battle: junk rows go to a rival |
| `cutTime` | Beat the clock: time goes from a rival to you |
| `hotPotato` | Hot potato: a rival's clears burn the fuse |
| `blast` | Hot potato: what the potato drops when it goes off |

Lists by player count are `[1 player, 2 players, 3 players, 4 players]`; inside each, the value for clearing 0 to 4 rows. `null` for 1 player: there is no rival. The count is the players who started the game.

| Game | Key | Meaning |
|---|---|---|
| battle | `sendJunk.junkRowsSent` | junk rows sent to a rival (also what you cancel of your own waiting rows) |
| battle | `sendJunk.junkWarningSeconds` | time before the junk may fall |
| battle | `sendJunk.junkDropAtOnce` | most junk rows that fall together |
| battle | `sendJunk.junkMaxQueued` | most junk rows that can wait |
| clock | `cutTime.rivalSecondsCut` | seconds taken from a rival and given to you |
| clock | `clockStartSeconds` | time on every clock at the start |
| clock | `clockSafeSeconds` | nobody is taken below this |
| clock | `clockDoubleSpeedAfter` | from this moment clocks run at double speed |
| clock | `clockSpeedUpEverySeconds` | and one step faster again this often |
| potato | `hotPotato.rivalFuseSecondsCut` | fuse seconds burnt by a rival's rows |
| potato | `potatoGapSeconds` | wait after a blast before the next potato (the first one comes with the first cleared row) |
| potato | `potatoFuseSeconds` | fuse of a new potato |
| potato | `potatoMinFuseSeconds` | the least fuse a receiver gets, and rivals cannot burn below it |
| potato | `blast.firstBlastRows` | rows dropped by the first blast |
| potato | `blast.extraRowsPerBlast` | rows added for each blast after that |
| potato | `blast.maxRowsPerBlast` | most rows one blast drops |
| coop | `coopColumns` | width of the shared board for 1, 2, 3 and 4 players |
| coop | `coopRowsPerLevel` | rows to clear for the next level |
| solo | `soloStars` | points for one, two and three stars |

## `computer`: the four levels
`easy`, `normal`, `hard`, `expert` have the same keys. Pairs are `[shortest, longest]` seconds; every piece draws its own.

| Key | Meaning |
|---|---|
| `look` | time to look at a new piece before the first move |
| `press` | time between two key presses |
| `check` | last look before the piece is dropped |
| `wobble` | how far off its judgement may be |
| `slip` | chance to go one column too far, then come back |
| `miss` | chance to end one column off |
| `slam` | chance to drop the piece at once; otherwise it holds Down |
| `dream` | chance to look away for a moment |
| `notice` | time it takes to notice danger |
| `next` | `true` = it also plans the next piece |
| `hold` | `true` = it holds a key down for long ways |
| `greed` | how much it waits to clear several rows at once (0 = clears at once) |
