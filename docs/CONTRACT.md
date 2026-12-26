# Rowdy: engine rules and code contract (frozen; everybody builds to this)

Rowdy is a falling-block battle for 2-4 people on one device. The name, art, characters and wording are our own: never use another game's name in code, text or comments.
Plain JS, no libraries, no bundler, no TypeScript, readable, unminified. Files in `src/`, joined by `node build.mjs` into `build/index.html`.
Each JS file is an IIFE that sets ONE global and, if `module` exists, `module.exports`: `RowdyEngine`, `RowdyArt`, `RowdySound`, `RowdyInput`. `ui.js` boots the page.

## 0. Version 3 (branch `v3`): what replaces the text below
- Board: W 9, H 21, HIDDEN 4, so 17 rows show. Piece names and shapes: `GAME` at the top of `src/engine.js` (nobody else's set). `blocks 'plain'` deals types 1, 2, 4, 6, 7, 8.
- `RowdyEngine.build(game)` makes the same rules for another board and piece set. The rule tests use it (`test/board.mjs`, 10 by 22), so every number below that names a column, a row or a shape is about that test board.
- Junk does not rise any more. One "row" of junk is one load: a mattress (3 cells), a trunk (2) and a box (1). At a lock without a clear, up to 4 ready loads (bomb loads: all) fall on the pile, each thing on the lower of two random spots. A thing never completes a row and never stops above the window; with no spot left the player tops out. Owed solid rows rise first. Queue entries have no `hole`, players have no `lastHole`, `junkLand` also has `cells: [[x, y], ...]`.
- Every number of the balance is in `src/balance.js`; the rule tests keep a frozen copy in `test/board.mjs`, so the numbers below are about that copy. `RowdyEngine.build(game, balance)` takes both.
- `src/bot.js`: `RowdyBot.think(match, p, brain) -> {held, pressed}`, called once a tick before `step`. It never changes the match.
- Places: `RowdyScenes.add(def)`, one file each in `src/places/`.

## 1. Engine basics (`src/engine.js`)
Pure and deterministic: no DOM, Date, performance, Math.random. All state is plain JSON (no typed arrays, functions, class instances, undefined).
60 ticks per second. All durations below are ticks unless "s".

```js
RowdyEngine = {
  TICK_HZ: 60, W: 10, H: 22, HIDDEN: 4,                 // visible rows are y = 4..21, y grows DOWN
  ACTION: { LEFT:1, RIGHT:2, SOFT:4, SLAM:8, TURN:16, USE:32, TURNL:64 },  // TURN clockwise, TURNL counter-clockwise
  MODES: ['junk','pranks','thief','potato'],
  PIECES: ['I','O','T','S','Z','J','L','C','P'],        // type ids 1..9. C = three-cell corner, P = plus-shaped clunker
  createMatch(config) -> match,                          // one ROUND. throws RangeError on bad config
  step(match, inputs) -> events[],                       // mutates match, exactly one tick. After match.over it does nothing and returns []
  cellsOf(type, rot) -> [[dx,dy],...],                   // inside the piece's box, y down
  ghostY(match, p) -> int|null,                          // box y where the active piece would land
  collides(player, type, rot, x, y) -> bool,
  hash(match) -> string                                  // stable hash of the JSON
}
config = { mode, players:[{easy:bool}, ...2-4 of them], seed:uint32, handling:{das:10, arr:2} /* optional */, blocks:'all'|'plain' /* optional, default 'all' */ }
// blocks 'plain': bags of types 1-7 only, never 8 or 9; a pranks clear of 4 rows sends flip with +180 ticks instead of clunkers
inputs = array with one {held:int, pressed:int} per player (bit masks of ACTION). Missing entry = no input.
```
`pressed` = went down since the previous step (even if already released). `held` = down now. DAS/ARR (auto-repeat) lives ONLY in the engine.

```js
match = { v:1, mode, seed, tick, level, over:bool, winner:int|null, squeeze:bool, nextSqueezeTick,
  handling:{das,arr}, blocks:'all'|'plain', rngMode:uint32, bomb:null|{live:bool, holder:int|null, fuse:int, booms:int, nextTick:int}, players:[player] }
player = { id, alive, place:int|null, easy,
  board:int[220],   // row-major W*H. 0 empty, 1-9 piece type, 10 solid squeeze row, 11-14 junk sent by player 0-3, 15 junk from the bomb
  links:int[220],   // for drawing: bit1 up, bit2 right, bit4 down, bit8 left = joined to a cell of the same piece; bit16 = this cell carries the face
  boardRev:int,     // +1 on every board change
  piece:null|{type,rot,x,y}, next:int[2],               // next is what will spawn (clunkers included)
  state:'falling'|'wait'|'clearing'|'out', timer:int,    // timer = ticks left in wait/clearing
  clearRows:int[],  // y of full rows while state is 'clearing' (rows are still in board)
  streak:int,       // consecutive clearing locks; 0 after a non-clearing lock
  target:int|null,  // who the next attack goes to
  queue:[{rows, from:int|null, ready:tick, hole:int}],   // junk on its way (from null = bomb)
  prank:null|{id, from, end:tick|null, left:int|null, total:int},      // active. left = clunkers still to spawn/lock (id 'clunkers' only)
  prankNext:null|{id, from, n, ready:tick}, prankGapUntil:tick,
  clock:int|null,   // thief only, ticks left
  solidOwed:int, motion:{...engine private...}, bag:int[], rngPiece:uint32, rngHole:uint32, lastHole:int|null,
  stats:{pieces, lines, sent, blocked, landed, voided, created, bestStreak, wipes, cellsLocked, cellsAdded, cellsRemoved} }
```

### Pieces
Boxes, top row first. I (4x4) `....|XXXX|....|....`; T `.X.|XXX|...`; J `X..|XXX|...`; L `..X|XXX|...`; S `.XX|XX.|...`; Z `XX.|.XX|...`; O (2x2) `XX|XX`; C (2x2) `X.|XX`; P (3x3) `.X.|XXX|.X.`.
Turn = rotate the whole box clockwise. Tries offsets (x, up) in order, first that fits wins: (0,0)(-1,0)(1,0)(0,-1)(-1,-1)(1,-1)(0,1)(-1,1)(1,1)(-2,0)(2,0). (up is positive upward, so (0,-1) means one row DOWN.)
Spawn: rot 0, box left column 3 (4 for the 2-wide boxes), placed so its LOWEST filled cell is on y=3, then moved down one row at once if that is free. If the first position collides: top-out.
Bag: shuffled bag of the 8 types 1-8, refilled when empty. Every player uses the same seed so all get the same sequence. In the very first bag, if the first piece is S, Z or O, swap it with the first piece in the bag that is not one of those. `rngHole` and `rngMode` are separate streams and never disturb the pieces.

### Movement
- Gravity: ticks per row = max(6, round(48 * 0.85^level)); level = floor(tick / 1200). Easy player: x1.5 (rounded). Rush prank: halved (rounded), min 5.
- Sideways: a press moves 1 at once. Held for `das` ticks then repeats every `arr` ticks. Left and right both held: newest wins; releasing it returns to the other, which starts a fresh `das` (and moves 1 at once). The charge keeps building while there is no piece and carries over to the next piece. pressed without held (quick tap) moves exactly 1.
- Soft drop: while SOFT is held AND was pressed during this piece's life (or pressed while waiting for it): 1 row per 2 ticks (or gravity if faster). A SOFT still held from the previous piece does nothing.
- Slam: drops and locks in the same tick. Ignored in the first 6 ticks after a spawn. Never auto-repeats. Not buffered.
- TURNL is TURN turned the other way: rot -1, kick offsets with x mirrored. Both pressed on one tick: TURN first, then TURNL.
- LEFT, RIGHT, TURN and TURNL presses made while the player has no piece are buffered (at most one each) and applied on the piece's first tick.
- Lock delay: 30 ticks grounded (easy 48). Each successful move or turn while grounded restarts it and spends one of 12 resets. A turn that uses an upward offset always spends one. Reaching a new lowest row restores all 12. With 0 resets left the timer no longer restarts and upward offsets are not allowed. The timer keeps its value when the piece becomes airborne with 0 resets.
- After a lock without clears: state 'wait' 6 ticks then spawn. With clears: state 'clearing' 18 ticks, rows removed at the end, spawn on that same tick.
- Board changes only at lock, at the end of 'clearing', or at a wipe. Never while a piece is falling.

### Order inside one step (this is what makes it fair; no player gets an advantage from their seat number)
1. tick++, level. 2. Every living player: input, gravity, lock (locks only collect results). 3. All clears are given to the mode: first everybody's own cancelling, then everybody's sending. 4. Rises: for players who locked WITHOUT clearing this tick: owed solid rows, then ready junk. (A clearing lock also takes its owed solid rows, but only at the end of 'clearing', never junk.) 5. Mode tick (clocks, bomb, squeeze timer). 6. 'wait'/'clearing' timers end, rows removed, spawns, pranks start/end. 7. All eliminations together. 8. Over check. 9. Return events in that order.

### Top-out (player is out; in thief see below)
A non-empty cell pushed above y=0; or a blocked spawn; or a lock without clears whose cells are all in y<4. Insert all due rows first, then check.
Eliminated on the same tick = same `place`. place 1 = winner. An out player: piece null, queue [], pranks null, state 'out', board left as it was. Later attacks never go to them; attacks they already sent stand.
Over when 1 or 0 alive. 0 alive: of those who died on that last tick, most stats.lines wins; still level = winner null.

### Targeting
"Rival" = living opponent. Each player has `target`, starting at the next seat. One attack goes to `target`, then target moves on to the next living rival in seat order. If target dies, move on. With 2 players it is always the other one.

### Junk rows
A junk row = all cells filled except one hole. One hole column per attack (all its rows share it), never the same as that board's previous attack's hole. Rows rise from the bottom, but above any solid squeeze rows. Cells use code 11+sender (15 for the bomb).

## 2. Modes (each is a plain object with hooks init/onClears/onTick/onTopOut; the core must not say `if mode ===`)

| Rows cleared at once | 1 | 2 | 3 | 4 | streak (streak counts this clear; first clear = 1) |
|---|---|---|---|---|---|
| junk: rows sent | 1 | 2 | 3 | 5 | streak 3-4: +1, streak 5+: +2 |
| pranks: prank | rush | fog | flip | clunkers | +60 ticks per streak step after the first, max +180 (clunkers: none) |
| thief: seconds stolen | 3 | 7 | 12 | 18 | +1 s per step after the first, max +5 s |
| potato: seconds cut from the fuse | 1 | 2 | 3 | 4 | none |

**junk.** A clear first cancels your own queued rows one for one, oldest first (ready or not). What is left is sent to `target` with ready = tick+120. Easy victim: rows = ceil(rows/2). Queue cap 12 rows, the excess is dropped (voided). At a non-clearing lock every ready entry rises, oldest first, at most 4 rows per lock (split an entry if needed, keeping its hole). Accounting: created = landed + blocked + voided + still queued, counted on the victim (created is counted before the easy halving; halved-away and capped rows are voided; rows wiped from the queue by an elimination are voided).
**pranks.** Goes to `target`'s waiting slot `prankNext` with ready = tick+120, n = rows cleared. Same id already active: just refresh its end time (or left=3). Slot occupied: the higher n stays; equal keeps the old one. A clear with n >= your own prankNext.n removes it and then fires nothing; otherwise your clear fires normally. A ready prankNext starts at a spawn, only when no prank is active and tick >= prankGapUntil. A timed prank ends at the first spawn after its `end`; then prankGapUntil = tick+180. Durations: rush 300, fog 360, flip 360, plus streak bonus (easy: half). clunkers: the next 3 pieces (easy 2) are type 9, taken from outside the bag so the sequence is not used up; ends when the last one has locked. flip swaps LEFT and RIGHT in the engine; at start and end any held direction is forgotten until pressed again. fog is purely visual (UI hides rows y 14..21 of the stack; falling piece and ghost stay visible).
**thief.** clock starts at 90 s (easy 120 s) and always runs. A clear steals from the living rival with the most time (tie: next seat after the thief). Never takes a clock below 5 s; the thief gains exactly what was taken. Several steals on one tick: all are worked out from the clocks before that tick's steals; if one victim is asked for more than allowed, share it in proportion (floor). Clock 0 = out. Topping out does not eliminate: the board, queue are wiped, clock loses 15 s (0 = out), and a new piece spawns after a 'wait'.
**potato.** At tick 600 a random living player gets the bomb, fuse 15 s. A clear by the holder passes it to the next living rival in seat order and raises the fuse to 5 s if it is shorter. A clear by anyone else cuts the fuse by the table, never below 5 s (no effect if already below). Same tick: the holder's pass first, then the cuts. At fuse 0: boom, the holder gets min(8, 4 + earlier booms) junk rows (easy: half, rounded up), code 15, ready at once, not cancellable, may exceed the 4-per-lock limit so all rise at the next non-clearing lock. New bomb 180 ticks later to the living player with the lowest stack (tie: random). If the holder is eliminated the bomb goes away and a new one comes 180 ticks later. A clear on the boom tick saves the holder.
**Squeeze** (junk, potato from tick 10800; pranks from 7200; not thief): match.squeeze = true, and then every 480 ticks (first one at once) every living player owes one solid row (code 10, full width, never clears, sits at the very bottom). This guarantees every round ends.

## 3. Events (type, p = player it is about, plus fields)
```
spawn{p,piece} move{p,dx} turn{p} slam{p,rows,x,y,piece,rot} lock{p,cells:[[x,y]..],piece} clear{p,rows:[y..],n,streak}
attack{p:from, to, kind:'junk'|'prank'|'steal'|'bomb', amount, id?}   // amount: rows / n / ticks stolen / fuse left. id for prank
blocked{p, kind:'junk'|'prank', amount}   junkLand{p, rows, from}   prankStart{p,id,from}   prankEnd{p,id}
bombNew{p}  fuseCut{p, amount}  boom{p, rows}   squeezeStart{p:null}  squeezeRow{p}   levelUp{p:null, level}
wipe{p}  out{p, place}  over{p:null, winner}
```

## 4. Art (`src/art.js`), sound (`src/sound.js`)
```js
RowdyArt = {
  PLAYERS: [{name:'Moon',color,ink}, 'Bolt', 'Clover', 'Fish'],     // index = player id
  PALETTE: {...},
  setReducedMotion(bool),
  symbol(i, size, color?) -> svg string,      icon(name, size) -> svg string,
  // icons: left right turn down slam pause play sound mute full exitfull keyboard touch box bomb clock rush fog flip clunkers pot bloom target
  modePicture(mode) -> svg string (viewBox 0 0 160 96, scales to its container),
  facade(playerCount) -> svg string,          // the setup picture: the apartment block, first N windows open with tenants, the others shuttered
  awning(i, w, h) -> svg string,              // striped/patterned awning in the player's colour, w x h CSS px, scalloped lower edge
  createBoard(canvas) -> { resize(cell, dpr), onEvents(events, p, now), draw(match, p, now) -> bool /* still animating */ },   // canvas shows the 10x18 visible field
  createNext(canvas)  -> { resize(w, h, dpr), draw(types) },        // up to 2 previews, first one larger
  createFx(canvas)    -> { resize(w, h, dpr), fly({x0,y0,x1,y1,kind,n,player,id,now}), draw(now) -> bool, clear() }   // full-stage overlay, coordinates in CSS px
}
RowdySound = { unlock(), play(name, n?), setMuted(bool), isMuted() }   // silent no-ops if WebAudio is missing or blocked, never throws
// names: move turn lock slam clear(n rows) throw land drop out tick go win prank boom steal ready
```
`now` is always performance.now() passed in. Nothing in art keeps timers or listeners.

## 5. Input (`src/input.js`)
```js
RowdyInput = { create({players, kind:'keys'|'touch'}) -> { take(p) -> {held,pressed}, press(p, action, source), release(source), releaseAll(), attachKeys(target, {onKey}), detach() },
  KEYSETS, keysFor(count) -> array of {LEFT,RIGHT,SOFT,SLAM,TURN,USE,TURNL: code} }
// TURNL defaults: A KeyX, B KeyV, C KeyM, D Period (numpad alias Numpad1). cleanSets gives saved sets without TURNL its default, or a free letter.
```
