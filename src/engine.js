/* Rowdy engine: pure, deterministic rules. No DOM, no clock, no Math.random.
 * Everything inside a match is plain JSON, so it can be saved and resumed mid-game.
 * One call to step() is one tick (60 per second). All durations are in ticks. */
(function () {
  'use strict';

  // The board and the pieces of the game. Everything below works for any set like this one,
  // so the rule tests can run on a board of their own (test/board.mjs).
  var GAME = {
    w: 9, h: 21, // the top 4 rows are hidden, 17 show
    pieces: ['MAT', 'CRATE', 'BATH', 'SOFA', 'BROOM', 'BOOT', 'LAMP', 'SHELF', 'CLUNKER'],
    shapes: [
      ['...', 'XXX', '...'],
      ['XX', 'XX'],
      ['X.X', 'XXX', '...'],
      ['XX.', 'XXX', '...'],
      ['X...', 'XXXX', '....', '....'],
      ['X..', 'XXX', '...'],
      ['..X', 'XXX', '...'],
      ['X.', 'XX'],
      ['.X.', 'XXX', '.X.']
    ],
    bags: { all: [1, 2, 3, 4, 5, 6, 7, 8], plain: [1, 2, 4, 6, 7, 8] }, // type ids; 9 only comes from pranks
    awkward: [] // never the very first piece
  };

  var BALANCE = (typeof globalThis !== 'undefined' && globalThis.RowdyBalance) || require('./balance.js');

  // B: the numbers of src/balance.js, or another set shaped like it
  function build(game, B) {
  B = B || BALANCE;
  function sec(s) { return Math.round(s * 60); } // seconds to ticks

  // ---------- constants ----------

  var TICK_HZ = 60, W = game.w, H = game.h, HIDDEN = 4, CELLS = W * H;
  var ACTION = { LEFT: 1, RIGHT: 2, SOFT: 4, SLAM: 8, TURN: 16, USE: 32, TURNL: 64 };
  var GOODS = { CHERRY: 1, TNT: 2, UMBRELLA: 3, BOOMERANG: 4, HEART: 5 };
  var MODES = ['junk', 'pranks', 'thief', 'potato'];
  var PIECES = game.pieces.slice();
  var SOLID = 10, JUNK_BASE = 11, BOMB_JUNK = 15, CLUNKER = 9;
  var UP = 1, RIGHT_LINK = 2, DOWN = 4, LEFT_LINK = 8, FACE = 16;

  var LEVEL_TICKS = sec(B.fall.levelEvery), SOFT_TICKS = 2, SLAM_GUARD = 6, WAIT_TICKS = 6, CLEAR_TICKS = 18;
  var LOCK_DELAY = sec(B.fall.lock), LOCK_DELAY_EASY = sec(B.easy.lock), LOCK_RESETS = B.fall.lockMoves;
  var SQUEEZE_EVERY = sec(B.squeezeEvery), WARNING = { junk: sec(B.junk.warning), pranks: sec(B.pranks.warning) };

  var GOODIE_EVERY = B.goodies.every, CHERRIES_PER_LIFE = B.goodies.cherriesPerLife, MAX_LIVES = B.lives.most, POCKET_SIZE = B.goodies.pocket;
  var SHIELD_TICKS = sec(B.goodies.umbrella), LIFE_SHIELD_TICKS = sec(B.lives.shield), LIFE_WAIT_TICKS = sec(B.lives.pause), LIFE_KEEP_ROWS = B.lives.keepRows;
  var CLEAR_SCORE = B.score.rows;
  var CHERRY_SCORE = B.score.cherry, FULL_POCKET_SCORE = B.score.fullPocket, FULL_LIVES_SCORE = B.score.fullLives, BLAST_ROW_SCORE = B.score.blastRow;
  var RIVAL_OUT_SCORE = B.score.rivalOut, WIN_SCORE = B.score.win;

  var SHAPES = game.shapes;
  // Turn offsets (x, up), tried in order.
  var KICKS = [[0, 0], [-1, 0], [1, 0], [0, -1], [-1, -1], [1, -1], [0, 1], [-1, 1], [1, 1], [-2, 0], [2, 0]];

  // ---------- piece tables ----------

  // ROTATIONS[type-1][rot] = [[dx,dy],...]. Cell i is the same physical cell in every rotation.
  var ROTATIONS = SHAPES.map(function (rows) {
    var size = rows.length, base = [];
    rows.forEach(function (row, y) {
      for (var x = 0; x < size; x++) if (row[x] === 'X') base.push([x, y]);
    });
    var all = [base];
    for (var r = 1; r < 4; r++) {
      all.push(all[r - 1].map(function (c) { return [size - 1 - c[1], c[0]]; }));
    }
    return all;
  });

  // The face sits on the best-connected cell (first one on a tie).
  var FACE_CELL = ROTATIONS.map(function (all) {
    var cells = all[0], best = 0, bestCount = -1;
    cells.forEach(function (a, i) {
      var n = 0;
      cells.forEach(function (b) { if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1) n++; });
      if (n > bestCount) { bestCount = n; best = i; }
    });
    return best;
  });

  function normRot(rot) { return ((rot % 4) + 4) % 4; }

  function cellsOf(type, rot) {
    return ROTATIONS[type - 1][normRot(rot)].map(function (c) { return [c[0], c[1]]; });
  }

  function cellsRef(type, rot) { return ROTATIONS[type - 1][normRot(rot)]; }

  function bottomRow(type, rot, y) {
    var cells = cellsRef(type, rot), low = 0;
    for (var i = 0; i < cells.length; i++) if (cells[i][1] > low) low = cells[i][1];
    return y + low;
  }

  function collides(player, type, rot, x, y) {
    var cells = cellsRef(type, rot), board = player.board;
    for (var i = 0; i < cells.length; i++) {
      var cx = x + cells[i][0], cy = y + cells[i][1];
      if (cx < 0 || cx >= W || cy < 0 || cy >= H || board[cy * W + cx] !== 0) return true;
    }
    return false;
  }

  function dropY(player) {
    var piece = player.piece, y = piece.y;
    while (!collides(player, piece.type, piece.rot, piece.x, y + 1)) y++;
    return y;
  }

  function ghostY(match, p) {
    var player = match.players[p];
    return player && player.piece ? dropY(player) : null;
  }

  function isGrounded(player) {
    var piece = player.piece;
    return collides(player, piece.type, piece.rot, piece.x, piece.y + 1);
  }

  // ---------- random ----------

  // mulberry32 with its state kept in holder[key], so it survives JSON.
  function random(holder, key) {
    var a = (holder[key] + 0x6D2B79F5) >>> 0;
    holder[key] = a;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function randomInt(holder, key, n) { return Math.floor(random(holder, key) * n); }

  function shuffle(list, holder, key) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = randomInt(holder, key, i + 1), t = list[i];
      list[i] = list[j];
      list[j] = t;
    }
    return list;
  }

  // ---------- piece sequence ----------

  function newBag(player) {
    return shuffle(game.bags[player.motion.plain ? 'plain' : 'all'].slice(), player, 'rngPiece');
  }

  function isAwkwardOpener(type) { return game.awkward.indexOf(type) >= 0; }

  function firstBag(player) {
    var bag = newBag(player);
    if (isAwkwardOpener(bag[0])) {
      for (var i = 1; i < bag.length; i++) {
        if (!isAwkwardOpener(bag[i])) {
          var t = bag[0];
          bag[0] = bag[i];
          bag[i] = t;
          break;
        }
      }
    }
    return bag;
  }

  function drawFromBag(player) {
    if (player.bag.length === 0) player.bag = newBag(player);
    return player.bag.shift();
  }

  // A bag piece and, with goodies on, what every 4th one carries. The goodie stream is seeded
  // alike for everybody, so all players meet the same goodies in the same pieces.
  function drawPiece(player) {
    var type = drawFromBag(player), m = player.motion, good = null;
    m.drawn++;
    if (m.goodies && m.drawn % GOODIE_EVERY === 0) {
      var roll = randomInt(m, 'rngGood', 100), odds = B.goodies.chance, kind = GOODS.HEART;
      if (roll < odds.cherry) kind = GOODS.CHERRY;
      else if (roll < odds.cherry + odds.dynamite) kind = GOODS.TNT;
      else if (roll < odds.cherry + odds.dynamite + odds.umbrella) kind = GOODS.UMBRELLA;
      else if (roll < odds.cherry + odds.dynamite + odds.umbrella + odds.boomerang) kind = GOODS.BOOMERANG;
      good = { kind: kind, cell: randomInt(m, 'rngGood', cellsRef(type, 0).length) };
    }
    return { type: type, good: good };
  }

  // Upcoming order is: next[0], next[1], motion.reserve (pushed back by clunkers), then the bag.
  // Each type has its goodie beside it, in nextGoods and motion.reserveGoods.
  function readLine(player) {
    var m = player.motion;
    var goods = player.nextGoods.concat(m.reserveGoods);
    return player.next.concat(m.reserve).map(function (type, i) { return { type: type, good: goods[i] }; });
  }

  function writeLine(player, line) {
    while (line.length < 2) line.push(drawPiece(player));
    var types = line.map(function (e) { return e.type; });
    var goods = line.map(function (e) { return e.good; });
    player.next = types.slice(0, 2);
    player.nextGoods = goods.slice(0, 2);
    player.motion.reserve = types.slice(2);
    player.motion.reserveGoods = goods.slice(2);
  }

  function takeNext(player) {
    var line = readLine(player), first = line.shift();
    writeLine(player, line);
    return first;
  }

  // Make sure exactly `count` clunkers are waiting at the front of the sequence.
  function queueClunkers(player, count) {
    var line = readLine(player);
    var have = 0;
    while (have < line.length && line[have].type === CLUNKER) have++;
    for (var i = have; i < count; i++) line.unshift({ type: CLUNKER, good: null });
    writeLine(player, line);
  }

  function removeClunkers(player) {
    writeLine(player, readLine(player).filter(function (e) { return e.type !== CLUNKER; }));
  }

  // ---------- seats ----------

  function nextRival(match, self, after) {
    var n = match.players.length;
    for (var k = 1; k <= n; k++) {
      var j = (after + k) % n;
      if (j !== self && match.players[j].alive) return j;
    }
    return null;
  }

  function isShielded(match, player) { return match.tick < player.shieldUntil; }

  function moveTargetOn(match, player) {
    player.target = nextRival(match, player.id, player.target === null ? player.id : player.target);
  }

  // ---------- board surgery ----------

  function countFilled(board) {
    var n = 0;
    for (var i = 0; i < CELLS; i++) if (board[i] !== 0) n++;
    return n;
  }

  function solidRowCount(board) {
    var n = 0;
    while (n < H && board[(H - 1 - n) * W] === SOLID) n++;
    return n;
  }

  function fullRows(board) {
    var rows = [];
    for (var y = 0; y < H; y++) {
      var full = true;
      for (var x = 0; x < W; x++) {
        var v = board[y * W + x];
        if (v === 0 || v === SOLID) { full = false; break; }
      }
      if (full) rows.push(y);
    }
    return rows;
  }

  function cutLinks(links, y, bit) {
    if (y < 0 || y >= H) return;
    for (var x = 0; x < W; x++) links[y * W + x] &= ~bit;
  }

  function removeRows(player, rows) {
    var i, x, y;
    for (i = 0; i < rows.length; i++) {
      cutLinks(player.links, rows[i] - 1, DOWN);
      cutLinks(player.links, rows[i] + 1, UP);
    }
    var board = [], links = [], goods = [];
    for (i = 0; i < rows.length * W; i++) { board.push(0); links.push(0); goods.push(0); }
    for (y = 0; y < H; y++) {
      var gone = rows.indexOf(y) >= 0; // a blasted row need not be full
      for (x = 0; x < W; x++) {
        var c = y * W + x;
        if (gone) {
          if (player.board[c] !== 0) player.stats.cellsRemoved++;
          continue;
        }
        board.push(player.board[c]);
        links.push(player.links[c]);
        goods.push(player.goods[c]);
      }
    }
    player.board = board;
    player.links = links;
    player.goods = goods;
    player.boardRev++;
  }

  function overflow(player) {
    player.motion.doomed = true;
    player.motion.overflow = true;
  }

  // Put one row so that it ends up at y = at-1, pushing everything above it up by one.
  // A filled cell pushed out of the top dooms the player.
  function insertRow(player, at, values) {
    var lost = 0, x;
    for (x = 0; x < W; x++) if (player.board[x] !== 0) lost++;
    cutLinks(player.links, at - 1, DOWN);
    cutLinks(player.links, at, UP);
    player.board.splice(0, W);
    player.links.splice(0, W);
    player.goods.splice(0, W);
    var blank = values.map(function () { return 0; });
    Array.prototype.splice.apply(player.board, [(at - 1) * W, 0].concat(values));
    Array.prototype.splice.apply(player.links, [(at - 1) * W, 0].concat(blank));
    Array.prototype.splice.apply(player.goods, [(at - 1) * W, 0].concat(blank));
    cutLinks(player.links, 0, UP);
    for (x = 0; x < W; x++) if (values[x] !== 0) player.stats.cellsAdded++;
    if (lost) {
      player.stats.cellsRemoved += lost;
      overflow(player);
    }
    player.boardRev++;
  }

  function addSolidRows(match, player, events) {
    while (player.solidOwed > 0) {
      player.solidOwed--;
      var row = [];
      for (var x = 0; x < W; x++) row.push(SOLID);
      insertRow(player, H, row);
      events.push({ type: 'squeezeRow', p: player.id });
    }
  }

  // ---------- junk ----------

  function queuedRows(player) {
    var n = 0;
    for (var i = 0; i < player.queue.length; i++) n += player.queue[i].rows;
    return n;
  }

  function queueJunk(player, rows, from, ready) {
    player.queue.push({ rows: rows, from: from, ready: ready });
  }

  // Where a thing of this width comes to rest when it falls from the top with its left end in column x.
  function restRow(player, x, width) {
    for (var y = 0; y < H; y++) {
      for (var i = 0; i < width; i++) if (player.board[y * W + x + i] !== 0) return y - 1;
    }
    return H - 1;
  }

  function wouldFill(player, x, y, width) {
    for (var i = 0; i < W; i++) if ((i < x || i >= x + width) && player.board[y * W + i] === 0) return false;
    return true;
  }

  // One thing falls on the pile: it never completes a row and never stops above the window.
  // Two spots are drawn and the lower one is taken. With no spot left the pile is over the top.
  function throwThing(player, code, width, cells) {
    var spots = [], x, y;
    for (x = 0; x + width <= W; x++) {
      y = restRow(player, x, width);
      if (y >= HIDDEN && !wouldFill(player, x, y, width)) spots.push([x, y]);
    }
    if (!spots.length) {
      overflow(player);
      return;
    }
    var a = spots[randomInt(player, 'rngHole', spots.length)], b = spots[randomInt(player, 'rngHole', spots.length)];
    var spot = b[1] > a[1] ? b : a;
    for (var i = 0; i < width; i++) {
      var c = spot[1] * W + spot[0] + i;
      player.board[c] = code;
      player.links[c] = (i > 0 ? LEFT_LINK : 0) | (i < width - 1 ? RIGHT_LINK : 0);
      player.goods[c] = 0;
      cells.push([spot[0] + i, spot[1]]);
    }
    player.stats.cellsAdded += width;
    player.boardRev++;
  }

  // Ready junk falls, oldest first, 4 loads at most. A load is a mattress, a trunk and a box.
  // Bomb loads (from null) ignore that limit.
  function dropJunk(match, player, events) {
    var budget = B.junk.atOnce, waiting = [];
    for (var i = 0; i < player.queue.length; i++) {
      var entry = player.queue[i];
      var fromBomb = entry.from === null;
      var rows = entry.ready > match.tick ? 0 : fromBomb ? entry.rows : Math.min(entry.rows, budget);
      if (rows > 0) {
        var cells = [];
        for (var k = 0; k < rows; k++) {
          shuffle(B.junk.load.slice().reverse(), player, 'rngHole').forEach(function (width) {
            if (!player.motion.doomed) throwThing(player, fromBomb ? BOMB_JUNK : JUNK_BASE + entry.from, width, cells);
          });
        }
        if (!fromBomb) budget -= rows;
        entry.rows -= rows;
        player.stats.landed += rows;
        events.push({ type: 'junkLand', p: player.id, rows: rows, from: entry.from, cells: cells });
      }
      if (entry.rows > 0) waiting.push(entry);
    }
    player.queue = waiting;
  }

  // ---------- goodies, items, lives ----------

  function gainLife(player, events) {
    if (player.lives >= MAX_LIVES) {
      player.score += FULL_LIVES_SCORE;
      return;
    }
    player.lives++;
    events.push({ type: 'lifeUp', p: player.id });
  }

  // Called just before rows are removed: whatever sits in them is now yours.
  function collectGoodies(player, rows, events) {
    rows.forEach(function (y) {
      for (var x = 0; x < W; x++) {
        var kind = player.goods[y * W + x];
        if (!kind) continue;
        player.goods[y * W + x] = 0;
        events.push({ type: 'good', p: player.id, kind: kind, x: x, y: y });
        if (kind === GOODS.CHERRY) {
          player.score += CHERRY_SCORE;
          player.cherries++;
          if (player.cherries % CHERRIES_PER_LIFE === 0) gainLife(player, events);
        } else if (kind === GOODS.HEART) {
          gainLife(player, events);
        } else if (player.pocket.length < POCKET_SIZE) {
          player.pocket.push(kind);
        } else {
          player.score += FULL_POCKET_SCORE;
        }
      }
    });
  }

  // Throw away everything on its way to this player, and any prank already running.
  function clearThreats(match, player, events) {
    var rows = queuedRows(player);
    if (rows) {
      player.queue = [];
      player.stats.blocked += rows;
      events.push({ type: 'blocked', p: player.id, kind: 'junk', amount: rows });
    }
    if (player.prankNext) {
      events.push({ type: 'blocked', p: player.id, kind: 'prank', amount: player.prankNext.n });
      player.prankNext = null;
    }
    if (player.prank) endPrank(match, player, events);
    removeClunkers(player);
  }

  // One item per tick. A boomerang only notes who threw it: it flies in step 3, so that what
  // it does cannot depend on seat order.
  function useItem(match, player, events, boomerangs) {
    if (!player.pocket.length) return;
    var kind = player.pocket[0];
    if (kind === GOODS.TNT && player.piece.tnt) return;
    player.pocket.shift();
    events.push({ type: 'use', p: player.id, kind: kind });
    if (kind === GOODS.TNT) {
      player.piece.tnt = true;
    } else if (kind === GOODS.UMBRELLA) {
      clearThreats(match, player, events);
      player.shieldUntil = match.tick + SHIELD_TICKS;
    } else {
      boomerangs.push(player.id);
    }
  }

  // Pick up everything on its way to the throwers. Returns the parcels to deliver, and the
  // throwers who had nothing coming (their mode decides what the boomerang does instead).
  function catchBoomerangs(match, throwers) {
    var parcels = [], empty = [];
    throwers.forEach(function (id) {
      var player = match.players[id], usedTarget = false;
      function homeOf(from) {
        if (from !== null && from !== id && match.players[from].alive) return from;
        usedTarget = true;
        return player.target;
      }
      if (!player.queue.length && !player.prankNext) {
        empty.push(id);
        return;
      }
      player.queue.forEach(function (entry) {
        player.stats.voided += entry.rows;
        parcels.push({ p: id, to: homeOf(entry.from), rows: entry.rows, prank: null, bonus: 0 });
      });
      player.queue = [];
      var waiting = player.prankNext;
      if (waiting) {
        parcels.push({ p: id, to: homeOf(waiting.from), rows: 0, prank: waiting, bonus: player.motion.prankBonus });
        player.prankNext = null;
      }
      if (usedTarget) moveTargetOn(match, player);
    });
    return { parcels: parcels, empty: empty };
  }

  function deliverParcels(match, parcels, events) {
    if (parcels.length > 1) shuffle(parcels, match, 'rngMode');
    parcels.forEach(function (parcel) {
      if (parcel.to === null) return;
      var sender = match.players[parcel.p], victim = match.players[parcel.to];
      if (parcel.prank) deliverPrank(match, sender, victim, parcel.prank.id, parcel.prank.n, parcel.bonus, events, true);
      else deliverJunk(match, sender, victim, parcel.rows, events, true);
    });
  }

  // Spending a life, board modes: keep the solid rows and the 4 rows resting on them.
  function reviveBoard(match, player, events) {
    var keep = Math.max(0, H - solidRowCount(player.board) - LIFE_KEEP_ROWS);
    for (var c = 0; c < keep * W; c++) {
      if (player.board[c] !== 0) player.stats.cellsRemoved++;
      player.board[c] = 0;
      player.links[c] = 0;
      player.goods[c] = 0;
    }
    cutLinks(player.links, keep, UP);
    player.boardRev++;
    player.piece = null;
    player.clearRows = [];
    player.streak = 0;
    player.state = 'wait';
    player.timer = LIFE_WAIT_TICKS;
    player.motion.softArmed = false;
    player.motion.buffer = 0;
  }

  function loseLife(match, player, events) {
    player.lives--;
    events.push({ type: 'lifeLost', p: player.id });
    player.stats.voided += queuedRows(player);
    player.queue = [];
    player.prankNext = null;
    if (player.prank) endPrank(match, player, events);
    removeClunkers(player);
    player.shieldUntil = Math.max(player.shieldUntil, match.tick + LIFE_SHIELD_TICKS);
    RULES[match.mode].revive(match, player, events);
  }

  // ---------- movement and input ----------

  function hasPrank(player, id) { return player.prank !== null && player.prank.id === id; }

  function forgetDirections(player) {
    var m = player.motion;
    m.down = 0;
    m.dir = 0;
    m.charge = 0;
  }

  // Track which direction keys are down and work out what they ask for this tick.
  // Directions here are the physical keys; the flip prank is applied when the piece moves.
  function readDirections(match, player, held, pressed) {
    var m = player.motion, taps = [], fresh = false, repeat = 0;
    var keys = [ACTION.LEFT, ACTION.RIGHT];
    for (var i = 0; i < 2; i++) {
      var key = keys[i];
      if (!(held & key)) m.down &= ~key;
      if (pressed & key) {
        taps.push(key);
        if (held & key) {
          m.down |= key;
          m.dir = key;
          m.charge = 0;
          fresh = true;
        }
      }
    }
    if (m.dir && !(m.down & m.dir)) {
      // the winning key was let go: fall back to the other one, which starts over
      m.dir = m.down;
      m.charge = 0;
      fresh = true;
      if (m.dir) taps.push(m.dir);
    }
    if (m.dir && !fresh) {
      var das = match.handling.das, arr = match.handling.arr;
      m.charge++;
      if (arr === 0) {
        if (m.charge >= das) { repeat = m.dir; m.charge = das; }
      } else {
        if (m.charge >= das && (m.charge - das) % arr === 0) repeat = m.dir;
        if (m.charge >= das + arr) m.charge = das;
      }
    }
    return { taps: taps, repeat: repeat };
  }

  function noteDepth(player) {
    var m = player.motion, piece = player.piece;
    var low = bottomRow(piece.type, piece.rot, piece.y);
    if (low > m.lowest) {
      m.lowest = low;
      m.resets = LOCK_RESETS;
      m.lock = 0;
    }
  }

  // A successful move or turn: restart the lock timer if grounded and resets remain.
  function spendReset(player, wasGrounded, wentUp) {
    var m = player.motion;
    if ((wasGrounded || wentUp) && m.resets > 0) {
      m.resets--;
      if (wasGrounded) m.lock = 0;
    }
  }

  function shift(player, key, events) {
    var piece = player.piece;
    var dx = key === ACTION.LEFT ? -1 : 1;
    if (hasPrank(player, 'flip')) dx = -dx;
    if (collides(player, piece.type, piece.rot, piece.x + dx, piece.y)) return false;
    var grounded = isGrounded(player);
    piece.x += dx;
    spendReset(player, grounded, false);
    noteDepth(player);
    events.push({ type: 'move', p: player.id, dx: dx });
    return true;
  }

  // dir 1 turns clockwise, -1 counter-clockwise with the offsets mirrored.
  function turn(player, events, dir) {
    var piece = player.piece, rot = (piece.rot + 4 + dir) % 4;
    for (var i = 0; i < KICKS.length; i++) {
      var x = piece.x + dir * KICKS[i][0], up = KICKS[i][1], y = piece.y - up;
      if (up > 0 && player.motion.resets === 0) continue;
      if (collides(player, piece.type, rot, x, y)) continue;
      var grounded = isGrounded(player);
      piece.rot = rot;
      piece.x = x;
      piece.y = y;
      spendReset(player, grounded, up > 0);
      noteDepth(player);
      events.push({ type: 'turn', p: player.id });
      return;
    }
  }

  function gravityTicks(match, player) {
    var speed = B.fall.row * 60;
    for (var i = 0; i < match.level && speed > 1; i++) speed *= B.fall.faster;
    var ticks = Math.max(sec(B.fall.fastest), Math.round(speed));
    if (player.easy) ticks = Math.round(ticks * B.easy.fall);
    if (hasPrank(player, 'rush')) ticks = Math.max(5, Math.round(ticks * B.pranks.rushSpeed));
    return ticks;
  }

  // ---------- one player's tick ----------

  function idleInput(match, player, held, pressed) {
    var m = player.motion;
    readDirections(match, player, held, pressed); // the auto-repeat charge keeps building
    if (pressed & ACTION.SOFT) m.softArmed = true;
    var keys = ACTION.LEFT | ACTION.RIGHT | ACTION.TURN | ACTION.TURNL | (player.pocket.length ? ACTION.USE : 0);
    m.buffer |= pressed & keys;
  }

  function steer(player, buffered, pressed, wanted, slide, events) {
    var i;
    if (buffered & ACTION.TURN) turn(player, events, 1);
    if (buffered & ACTION.TURNL) turn(player, events, -1);
    if (pressed & ACTION.TURN) turn(player, events, 1);
    if (pressed & ACTION.TURNL) turn(player, events, -1);
    if (buffered & ACTION.LEFT) shift(player, ACTION.LEFT, events);
    if (buffered & ACTION.RIGHT) shift(player, ACTION.RIGHT, events);
    for (i = 0; i < wanted.taps.length; i++) shift(player, wanted.taps[i], events);
    if (wanted.repeat && !(buffered & wanted.repeat)) {
      var moved = shift(player, wanted.repeat, events);
      while (moved && slide) moved = shift(player, wanted.repeat, events); // arr 0: straight to the wall
    }
  }

  function fallingInput(match, player, held, pressed, events, locks) {
    var m = player.motion;
    if (pressed & ACTION.SOFT) m.softArmed = true;
    var buffered = m.buffer;
    m.buffer = 0;
    if ((buffered | pressed) & ACTION.USE) useItem(match, player, events, locks.boomerangs); // before a slam, for tnt
    var wanted = readDirections(match, player, held, pressed);
    steer(player, buffered, pressed, wanted, match.handling.arr === 0, events);

    if ((pressed & ACTION.SLAM) && match.tick - m.spawnTick > SLAM_GUARD) {
      slam(match, player, events, locks);
      return;
    }
    fall(match, player, held, events, locks);
  }

  function slam(match, player, events, locks) {
    var piece = player.piece, y = dropY(player), rows = y - piece.y;
    piece.y = y;
    player.score += rows;
    events.push({ type: 'slam', p: player.id, rows: rows, x: piece.x, y: y, piece: piece.type, rot: piece.rot });
    lockPiece(match, player, events, locks);
  }

  function fall(match, player, held, events, locks) {
    var m = player.motion;
    if (!isGrounded(player)) {
      var ticks = gravityTicks(match, player);
      if ((held & ACTION.SOFT) && m.softArmed) ticks = Math.min(ticks, SOFT_TICKS);
      m.fall++;
      if (m.fall >= ticks) {
        player.piece.y++;
        m.fall = 0;
        noteDepth(player);
      }
    }
    if (isGrounded(player)) {
      m.lock++;
      if (m.lock >= (player.easy ? LOCK_DELAY_EASY : LOCK_DELAY)) lockPiece(match, player, events, locks);
    }
  }

  // ---------- locking and spawning ----------

  function writePiece(player, piece) {
    var cells = cellsRef(piece.type, piece.rot), placed = [];
    for (var i = 0; i < cells.length; i++) {
      var dx = cells[i][0], dy = cells[i][1], link = 0;
      for (var j = 0; j < cells.length; j++) {
        var ox = cells[j][0] - dx, oy = cells[j][1] - dy;
        if (ox === 0 && oy === -1) link |= UP;
        if (ox === 1 && oy === 0) link |= RIGHT_LINK;
        if (ox === 0 && oy === 1) link |= DOWN;
        if (ox === -1 && oy === 0) link |= LEFT_LINK;
      }
      if (i === FACE_CELL[piece.type - 1]) link |= FACE;
      var x = piece.x + dx, y = piece.y + dy;
      player.board[y * W + x] = piece.type;
      player.links[y * W + x] = link;
      player.goods[y * W + x] = piece.good && piece.good.cell === i ? piece.good.kind : 0;
      placed.push([x, y]);
    }
    return placed;
  }

  function lockPiece(match, player, events, locks) {
    var piece = player.piece, m = player.motion, stats = player.stats;
    var cells = writePiece(player, piece);
    stats.pieces++;
    stats.cellsLocked += cells.length;
    player.boardRev++;
    player.piece = null;
    m.lockTick = match.tick;
    m.softArmed = false;
    m.buffer = 0;
    events.push({ type: 'lock', p: player.id, cells: cells, piece: piece.type });
    var rules = RULES[match.mode];
    if (rules.onLock) rules.onLock(match, player, piece.type, events);

    var rows = fullRows(player.board);
    var blast = piece.tnt ? blastRows(player, cells) : null;
    if (rows.length) {
      player.streak++;
      player.score += CLEAR_SCORE[rows.length] + Math.min(250, 50 * (player.streak - 1));
      stats.lines += rows.length;
      stats.bestStreak = Math.max(stats.bestStreak, player.streak);
      events.push({ type: 'clear', p: player.id, rows: rows.slice(), n: rows.length, streak: player.streak });
      locks.clears.push({ p: player.id, n: rows.length, streak: player.streak });
    }
    if (blast) {
      events.push({ type: 'blast', p: player.id, rows: blast.slice() });
      player.score += BLAST_ROW_SCORE * blast.filter(function (y) { return rows.indexOf(y) < 0; }).length;
    }
    if (blast || rows.length) {
      player.state = 'clearing';
      player.timer = CLEAR_TICKS;
      player.clearRows = blast || rows; // the blast covers every full row of this lock
    } else {
      player.state = 'wait';
      player.timer = WAIT_TICKS;
      player.streak = 0;
      var lowest = Math.max.apply(null, cells.map(function (c) { return c[1]; }));
      locks.plain.push({ p: player.id, lowest: lowest }); // judged after the due rows have risen
    }
  }

  // The rows dynamite touches and the 2 below them; solid rows survive it.
  function blastRows(player, cells) {
    var ys = cells.map(function (c) { return c[1]; });
    var last = Math.min(H - 1 - solidRowCount(player.board), Math.max.apply(null, ys) + 2);
    var rows = [];
    for (var y = Math.min.apply(null, ys); y <= last; y++) rows.push(y);
    return rows;
  }

  function spawn(match, player, events) {
    var m = player.motion;
    var type = player.next[0]; // only taken from the sequence once it actually fits
    var size = SHAPES[type - 1].length;
    var x = Math.floor((W - size) / 2);
    var y = 3 - bottomRow(type, 0, 0);
    player.timer = 0;
    if (collides(player, type, 0, x, y)) {
      overflow(player);
      return;
    }
    var taken = takeNext(player);
    if (!collides(player, type, 0, x, y + 1)) y++;
    player.piece = { type: type, rot: 0, x: x, y: y, good: taken.good, tnt: false };
    player.state = 'falling';
    m.fall = 0;
    m.lock = 0;
    m.resets = LOCK_RESETS;
    m.lowest = bottomRow(type, 0, y);
    m.spawnTick = match.tick;
    events.push({ type: 'spawn', p: player.id, piece: type });
    var rules = RULES[match.mode];
    if (rules.onSpawn) rules.onSpawn(match, player, events);
  }

  // ---------- modes ----------
  // Each mode is a bag of hooks. init, onClears, onTick, onTopOut are always there;
  // revive is what spending a life does; onLock, onSpawn and onOut are optional.
  // squeezeAt = tick the solid rows begin (0 = never).
  // onTopOut returns true when the player is beaten (a life may still save them).
  // onClears also gets the ids of boomerang throwers who had nothing coming their way.

  function nothing() {}
  function alwaysOut() { return true; }

  // junk ------------------------------------------------

  var JUNK_ROWS = B.junk.rows;

  function junkPower(clear) {
    var bonus = 0;
    B.junk.streak.forEach(function (step) { if (clear.streak >= step[0]) bonus = step[1]; });
    return JUNK_ROWS[clear.n] + bonus;
  }

  // Eat your own waiting rows, oldest first. Returns what is left to send.
  function cancelJunk(player, power, events) {
    var cancelled = 0;
    while (power > 0 && player.queue.length) {
      var entry = player.queue[0], n = Math.min(entry.rows, power);
      entry.rows -= n;
      power -= n;
      cancelled += n;
      if (entry.rows === 0) player.queue.shift();
    }
    if (cancelled) {
      player.stats.blocked += cancelled;
      events.push({ type: 'blocked', p: player.id, kind: 'junk', amount: cancelled });
    }
    return power;
  }

  function deliverJunk(match, sender, victim, rows, events, back) {
    var aimed = victim.easy ? Math.ceil(rows * B.easy.attacks) : rows;
    sender.stats.sent += rows;
    victim.stats.created += rows;
    if (isShielded(match, victim)) {
      victim.stats.voided += rows - aimed;
      victim.stats.blocked += aimed;
      events.push({ type: 'blocked', p: victim.id, kind: 'junk', amount: aimed });
      return;
    }
    var accepted = Math.max(0, Math.min(aimed, B.junk.waiting - queuedRows(victim)));
    victim.stats.voided += rows - accepted;
    if (accepted > 0) {
      queueJunk(victim, accepted, sender.id, match.tick + WARNING.junk);
      var event = { type: 'attack', p: sender.id, to: victim.id, kind: 'junk', amount: accepted };
      if (back) event.back = true;
      events.push(event);
    }
  }

  function sendJunk(match, sender, rows, events) {
    if (sender.target === null) return;
    deliverJunk(match, sender, match.players[sender.target], rows, events, false);
    moveTargetOn(match, sender);
  }

  var junkRules = {
    squeezeAt: sec(B.junk.squeezeAfter),
    init: nothing,
    onClears: function (match, clears, events, boomers) {
      var sends = [];
      clears.forEach(function (clear) {
        var left = cancelJunk(match.players[clear.p], junkPower(clear), events);
        if (left > 0) sends.push({ p: clear.p, rows: left });
      });
      boomers.forEach(function (p) { sends.push({ p: p, rows: B.junk.boomerang }); });
      // Simultaneous attacks arrive in random order so no seat is favoured.
      if (sends.length > 1) shuffle(sends, match, 'rngMode');
      sends.forEach(function (send) { sendJunk(match, match.players[send.p], send.rows, events); });
    },
    onTick: nothing,
    onTopOut: alwaysOut,
    revive: reviveBoard
  };

  // pranks ----------------------------------------------

  var PRANK_IDS = [null, 'rush', 'fog', 'flip', 'clunkers'];
  var PRANK_TICKS = { rush: sec(B.pranks.rush), fog: sec(B.pranks.fog), flip: sec(B.pranks.flip), clunkers: 0 };

  function clunkerCount(player) { return player.easy ? B.easy.clunkers : B.pranks.clunkers; }

  function prankDuration(player, id, bonus) {
    var ticks = PRANK_TICKS[id] + bonus;
    return player.easy ? Math.round(ticks * B.easy.pranks) : ticks;
  }

  function refreshPrank(match, victim, bonus) {
    var prank = victim.prank;
    if (prank.id === 'clunkers') {
      var count = clunkerCount(victim);
      var falling = victim.piece && victim.piece.type === CLUNKER ? 1 : 0;
      prank.left = count;
      prank.total = count;
      queueClunkers(victim, count - falling);
    } else {
      var duration = prankDuration(victim, prank.id, bonus);
      if (match.tick + duration > prank.end) {
        prank.end = match.tick + duration;
        prank.total = duration;
      }
    }
  }

  function deliverPrank(match, sender, victim, id, n, bonus, events, back) {
    sender.stats.sent++;
    if (isShielded(match, victim)) {
      events.push({ type: 'blocked', p: victim.id, kind: 'prank', amount: n });
      return;
    }
    if (victim.prank && victim.prank.id === id) {
      refreshPrank(match, victim, bonus);
    } else if (!victim.prankNext || n > victim.prankNext.n) {
      victim.prankNext = { id: id, from: sender.id, n: n, ready: match.tick + WARNING.pranks };
      victim.motion.prankBonus = bonus;
    }
    var event = { type: 'attack', p: sender.id, to: victim.id, kind: 'prank', amount: n, id: id };
    if (back) event.back = true;
    events.push(event);
  }

  function sendPrank(match, sender, clear, events) {
    if (sender.target === null) return;
    var id = PRANK_IDS[clear.n];
    var bonus = id === 'clunkers' ? 0 : Math.min(sec(B.pranks.streakMost), sec(B.pranks.streak) * (clear.streak - 1));
    if (id === 'clunkers' && match.blocks === 'plain') { id = 'flip'; bonus = sec(B.pranks.bigFlip); }
    deliverPrank(match, sender, match.players[sender.target], id, clear.n, bonus, events, false);
    moveTargetOn(match, sender);
  }

  function endPrank(match, player, events) {
    var id = player.prank.id;
    player.prank = null;
    player.prankGapUntil = match.tick + sec(B.pranks.rest);
    if (id === 'flip') forgetDirections(player);
    events.push({ type: 'prankEnd', p: player.id, id: id });
  }

  function startPrank(match, player, events) {
    var waiting = player.prankNext, id = waiting.id;
    var clunkers = id === 'clunkers';
    var total = clunkers ? clunkerCount(player) : prankDuration(player, id, player.motion.prankBonus);
    player.prank = {
      id: id,
      from: waiting.from,
      end: clunkers ? null : match.tick + total,
      left: clunkers ? total : null,
      total: total
    };
    player.prankNext = null;
    if (clunkers) queueClunkers(player, total);
    if (id === 'flip') forgetDirections(player);
    events.push({ type: 'prankStart', p: player.id, id: id, from: waiting.from });
  }

  var prankRules = {
    squeezeAt: sec(B.pranks.squeezeAfter),
    init: nothing,
    onClears: function (match, clears, events, boomers) {
      var sends = [];
      clears.forEach(function (clear) {
        var player = match.players[clear.p], waiting = player.prankNext;
        if (waiting && clear.n >= waiting.n) {
          player.prankNext = null;
          events.push({ type: 'blocked', p: player.id, kind: 'prank', amount: waiting.n });
        } else {
          sends.push(clear);
        }
      });
      boomers.forEach(function (p) { sends.push({ p: p, n: 1, streak: 1 }); }); // a small rush
      if (sends.length > 1) shuffle(sends, match, 'rngMode');
      sends.forEach(function (clear) { sendPrank(match, match.players[clear.p], clear, events); });
    },
    onTick: nothing,
    onTopOut: alwaysOut,
    revive: reviveBoard,
    onLock: function (match, player, type, events) {
      if (type !== CLUNKER || !hasPrank(player, 'clunkers')) return;
      player.prank.left--;
      if (player.prank.left <= 0) endPrank(match, player, events);
    },
    // Runs right after a piece appears. Clunkers therefore begin with the piece after this one,
    // and are visible in the preview before they arrive.
    onSpawn: function (match, player, events) {
      if (player.prank && player.prank.end !== null && match.tick > player.prank.end) endPrank(match, player, events);
      var waiting = player.prankNext;
      if (!player.prank && waiting && match.tick >= waiting.ready && match.tick >= player.prankGapUntil) {
        startPrank(match, player, events);
      }
    }
  };

  // thief -----------------------------------------------

  var STEAL_SECONDS = B.thief.steal;
  var CLOCK_FLOOR = sec(B.thief.safe), TOPOUT_COST = sec(B.thief.topOut);
  var BOOMERANG_STEAL = sec(B.thief.boomerang), LIFE_CLOCK = sec(B.thief.life);
  var SUDDEN_DEATH = sec(B.thief.suddenDeath), SUDDEN_STEP = sec(B.thief.suddenStep);

  // The living rival with the most time; ties go to the next seat after `self`.
  function richestRival(match, self, clocks) {
    var n = match.players.length, best = null;
    for (var k = 1; k < n; k++) {
      var j = (self + k) % n;
      if (match.players[j].alive && (best === null || clocks[j] > clocks[best])) best = j;
    }
    return best;
  }

  function clocksOf(match) { return match.players.map(function (p) { return p.clock; }); }

  function wipe(player, events) {
    player.stats.cellsRemoved += countFilled(player.board);
    player.stats.voided += queuedRows(player);
    for (var i = 0; i < CELLS; i++) { player.board[i] = 0; player.links[i] = 0; player.goods[i] = 0; }
    player.queue = [];
    player.boardRev++;
    player.stats.wipes++;
    player.piece = null;
    player.clearRows = [];
    player.streak = 0;
    player.state = 'wait';
    player.timer = WAIT_TICKS;
    player.motion.softArmed = false;
    player.motion.buffer = 0;
    events.push({ type: 'wipe', p: player.id });
  }

  var thiefRules = {
    squeezeAt: 0,
    init: function (match) {
      match.players.forEach(function (p) { p.clock = sec(p.easy ? B.easy.clock : B.thief.clock); });
    },
    onClears: function (match, clears, events, boomers) {
      var clocks = clocksOf(match); // everything is judged on the clocks before any steal
      var asked = [0, 0, 0, 0];
      var steals = [];
      function ask(p, ticks) {
        var victim = richestRival(match, p, clocks);
        if (victim === null) return;
        if (isShielded(match, match.players[victim])) {
          events.push({ type: 'blocked', p: victim, kind: 'steal', amount: ticks });
          return;
        }
        asked[victim] += ticks;
        steals.push({ p: p, victim: victim, ticks: ticks });
      }
      clears.forEach(function (clear) {
        ask(clear.p, (STEAL_SECONDS[clear.n] + Math.min(B.thief.streakMost, clear.streak - 1)) * TICK_HZ);
      });
      boomers.forEach(function (p) { ask(p, BOOMERANG_STEAL); });
      steals.forEach(function (s) {
        var allowed = Math.max(0, clocks[s.victim] - CLOCK_FLOOR);
        var taken = asked[s.victim] <= allowed ? s.ticks : Math.floor(allowed * s.ticks / asked[s.victim]);
        if (taken <= 0) return;
        var thief = match.players[s.p];
        match.players[s.victim].clock -= taken;
        thief.clock += taken;
        thief.stats.sent += Math.floor(taken / TICK_HZ);
        events.push({ type: 'attack', p: s.p, to: s.victim, kind: 'steal', amount: taken });
      });
    },
    onTick: function (match) {
      // Hearts and cherries buy time, so a quick table could play forever: with goodies on,
      // clocks run at double speed after 4 minutes, and faster again every minute after.
      var drain = match.goodies && match.tick >= SUDDEN_DEATH ?
        2 + Math.floor((match.tick - SUDDEN_DEATH) / SUDDEN_STEP) : 1;
      match.players.forEach(function (p) {
        if (!p.alive) return;
        p.clock = Math.max(0, p.clock - drain);
        if (p.clock === 0) p.motion.doomed = true;
      });
      // keep `target` showing who the next clear would rob
      var clocks = clocksOf(match);
      match.players.forEach(function (p) {
        if (p.alive) p.target = richestRival(match, p.id, clocks);
      });
    },
    // A full board costs time and is wiped; only an empty clock beats you.
    onTopOut: function (match, player, events) {
      if (player.motion.overflow) {
        player.clock = Math.max(0, player.clock - TOPOUT_COST);
        if (player.clock > 0 || player.lives > 0) wipe(player, events);
      }
      return player.clock <= 0;
    },
    // A life buys time. The board is left alone, unless it was also full (then it has been wiped).
    revive: function (match, player) {
      player.clock = LIFE_CLOCK;
      if (player.motion.overflow) player.timer = LIFE_WAIT_TICKS;
    }
  };

  // potato ----------------------------------------------

  var FIRST_BOMB = sec(B.potato.first), BOMB_GAP = sec(B.potato.gap), FUSE_START = sec(B.potato.fuse), FUSE_MIN = sec(B.potato.fuseLeast);
  var BOOMERANG_CUT = sec(B.potato.boomerang);

  function stackHeight(player) {
    for (var i = 0; i < CELLS; i++) if (player.board[i] !== 0) return H - Math.floor(i / W);
    return 0;
  }

  function chooseBombHolder(match) {
    var living = match.players.filter(function (p) { return p.alive; });
    var open = living.filter(function (p) { return !isShielded(match, p); });
    if (open.length) living = open;
    if (match.bomb.nextTick !== FIRST_BOMB) { // every later bomb goes to the lowest stack
      var low = Math.min.apply(null, living.map(stackHeight));
      living = living.filter(function (p) { return stackHeight(p) === low; });
    }
    return living[randomInt(match, 'rngMode', living.length)].id;
  }

  function removeBomb(match) {
    var bomb = match.bomb;
    bomb.live = false;
    bomb.holder = null;
    bomb.fuse = 0;
    bomb.nextTick = match.tick + BOMB_GAP;
  }

  function explode(match, events) {
    var bomb = match.bomb, player = match.players[bomb.holder];
    var rows = Math.min(B.potato.loadsMost, B.potato.loads + B.potato.loadsMore * bomb.booms);
    var accepted = player.easy ? Math.ceil(rows * B.easy.attacks) : rows;
    player.stats.created += rows;
    player.stats.voided += rows - accepted;
    bomb.booms++;
    if (isShielded(match, player)) {
      player.stats.blocked += accepted;
      events.push({ type: 'boom', p: player.id, rows: 0 });
      events.push({ type: 'blocked', p: player.id, kind: 'junk', amount: accepted });
    } else {
      queueJunk(player, accepted, null, match.tick);
      events.push({ type: 'boom', p: player.id, rows: accepted });
    }
    removeBomb(match);
  }

  // To the next living rival without a shield; if there is none it stays where it is.
  function passBomb(match, holder, events) {
    var bomb = match.bomb, n = match.players.length;
    bomb.fuse = Math.max(bomb.fuse, FUSE_MIN);
    for (var k = 1; k < n; k++) {
      var j = (holder + k) % n, rival = match.players[j];
      if (!rival.alive) continue;
      if (isShielded(match, rival)) {
        events.push({ type: 'blocked', p: j, kind: 'bomb', amount: bomb.fuse });
        continue;
      }
      bomb.holder = j;
      match.players[holder].stats.sent++;
      events.push({ type: 'attack', p: holder, to: j, kind: 'bomb', amount: bomb.fuse });
      return;
    }
  }

  var potatoRules = {
    squeezeAt: sec(B.potato.squeezeAfter),
    init: function (match) {
      match.bomb = { live: false, holder: null, fuse: 0, booms: 0, nextTick: FIRST_BOMB };
    },
    onClears: function (match, clears, events, boomers) {
      var bomb = match.bomb;
      if (!bomb.live) return;
      var holder = bomb.holder;
      function cutFuse(ticks) {
        var cut = Math.min(ticks, Math.max(0, bomb.fuse - FUSE_MIN));
        if (cut <= 0) return;
        bomb.fuse -= cut;
        events.push({ type: 'fuseCut', p: bomb.holder, amount: cut });
      }
      // first the holder's pass, then everyone else's cuts
      if (boomers.indexOf(holder) >= 0 || clears.some(function (c) { return c.p === holder; })) {
        passBomb(match, holder, events);
      }
      clears.forEach(function (clear) {
        if (clear.p !== holder) cutFuse(clear.n * sec(B.potato.cut));
      });
      boomers.forEach(function (p) {
        if (p !== holder) cutFuse(BOOMERANG_CUT);
      });
    },
    onTick: function (match, events) {
      var bomb = match.bomb;
      if (bomb.live) {
        bomb.fuse--;
        if (bomb.fuse <= 0) explode(match, events);
      } else if (match.tick >= bomb.nextTick) {
        bomb.holder = chooseBombHolder(match);
        bomb.live = true;
        bomb.fuse = FUSE_START;
        events.push({ type: 'bombNew', p: bomb.holder });
      }
    },
    onTopOut: alwaysOut,
    revive: reviveBoard,
    onOut: function (match, player) {
      if (match.bomb.live && match.bomb.holder === player.id) removeBomb(match);
    }
  };

  var RULES = { junk: junkRules, pranks: prankRules, thief: thiefRules, potato: potatoRules };

  // ---------- match ----------

  function fail(message) { throw new RangeError('createMatch: ' + message); }

  function isWhole(v, max) { return typeof v === 'number' && Math.floor(v) === v && v >= 0 && v <= max; }

  function readHandling(handling) {
    var das = 10, arr = 2;
    if (handling !== undefined && handling !== null) {
      if (typeof handling !== 'object') fail('bad handling');
      if (handling.das !== undefined) das = handling.das;
      if (handling.arr !== undefined) arr = handling.arr;
    }
    if (!isWhole(das, 600) || !isWhole(arr, 600)) fail('das and arr must be whole numbers of ticks');
    return { das: das, arr: arr };
  }

  function newPlayer(id, count, easy, seed, lives, goodies, plain) {
    var board = [], links = [], goods = [];
    for (var i = 0; i < CELLS; i++) { board.push(0); links.push(0); goods.push(0); }
    var player = {
      id: id, alive: true, place: null, easy: easy,
      board: board, links: links, boardRev: 0,
      score: 0, lives: lives, cherries: 0, pocket: [], goods: goods, nextGoods: [], shieldUntil: 0,
      piece: null, next: [], state: 'wait', timer: 0,
      clearRows: [], streak: 0, target: (id + 1) % count,
      queue: [], prank: null, prankNext: null, prankGapUntil: 0,
      clock: null, solidOwed: 0,
      motion: {
        fall: 0, lock: 0, resets: LOCK_RESETS, lowest: 0, spawnTick: 0, lockTick: 0,
        softArmed: false, down: 0, dir: 0, charge: 0, buffer: 0,
        doomed: false, overflow: false, reserve: [], reserveGoods: [], prankBonus: 0,
        goodies: goodies, plain: plain, drawn: 0, rngGood: (seed ^ 0x2545F491) >>> 0
      },
      bag: [], rngPiece: seed >>> 0, rngHole: (seed ^ 0x9E3779B9) >>> 0,
      stats: {
        pieces: 0, lines: 0, sent: 0, blocked: 0, landed: 0, voided: 0, created: 0,
        bestStreak: 0, wipes: 0, cellsLocked: 0, cellsAdded: 0, cellsRemoved: 0
      }
    };
    player.bag = firstBag(player);
    writeLine(player, []);
    return player;
  }

  function createMatch(config) {
    if (!config || typeof config !== 'object') fail('missing config');
    if (MODES.indexOf(config.mode) < 0) fail('unknown mode');
    var list = config.players;
    if (!Array.isArray(list) || list.length < 2 || list.length > 4) fail('2 to 4 players');
    if (!isWhole(config.seed, 4294967295)) fail('seed must be a uint32');
    var lives = config.lives === undefined ? 0 : config.lives;
    if (!isWhole(lives, MAX_LIVES)) fail('lives must be 0 to 3');
    var rules = RULES[config.mode];
    var match = {
      v: 1, mode: config.mode, seed: config.seed, tick: 0, level: 0, over: false, winner: null,
      squeeze: false, nextSqueezeTick: rules.squeezeAt || -1,
      handling: readHandling(config.handling), goodies: !!config.goodies,
      blocks: config.blocks === 'plain' ? 'plain' : 'all',
      rngMode: (config.seed ^ 0x5851F42D) >>> 0,
      bomb: null, players: []
    };
    for (var i = 0; i < list.length; i++) {
      if (!list[i] || typeof list[i] !== 'object') fail('bad player');
      match.players.push(newPlayer(i, list.length, !!list[i].easy, config.seed, lives, match.goodies, match.blocks === 'plain'));
    }
    rules.init(match);
    match.players.forEach(function (player) { spawn(match, player, []); });
    return match;
  }

  // ---------- step ----------

  function advanceTime(match, events) {
    match.tick++;
    var level = Math.floor(match.tick / LEVEL_TICKS);
    if (level !== match.level) {
      match.level = level;
      events.push({ type: 'levelUp', p: null, level: level });
    }
  }

  function playPieces(match, inputs, events) {
    var locks = { clears: [], plain: [], boomerangs: [] };
    match.players.forEach(function (player, i) {
      if (!player.alive) return;
      var input = inputs && inputs[i];
      var held = input ? input.held | 0 : 0;
      var pressed = input ? input.pressed | 0 : 0;
      if (player.piece) fallingInput(match, player, held, pressed, events, locks);
      else idleInput(match, player, held, pressed);
    });
    return locks;
  }

  // Solid rows rise and junk falls only for players who just locked without clearing, so never into a falling piece.
  function settleRows(match, plain, events) {
    plain.forEach(function (lock) {
      var player = match.players[lock.p];
      var risen = player.solidOwed;
      addSolidRows(match, player, events);
      if (lock.lowest - risen < HIDDEN) overflow(player); // the whole piece ended up above the window
      if (!player.motion.doomed) dropJunk(match, player, events);
    });
  }

  function squeezeTimer(match, events) {
    var rules = RULES[match.mode];
    if (!rules.squeezeAt || match.tick < match.nextSqueezeTick) return;
    if (!match.squeeze) {
      match.squeeze = true;
      events.push({ type: 'squeezeStart', p: null });
    }
    match.players.forEach(function (p) { if (p.alive) p.solidOwed++; });
    match.nextSqueezeTick += SQUEEZE_EVERY;
  }

  function finishTimers(match, events) {
    match.players.forEach(function (player) {
      var m = player.motion;
      if (!player.alive || m.doomed || player.piece || m.lockTick === match.tick) return;
      player.timer--;
      if (player.timer > 0) return;
      if (player.state === 'clearing') {
        collectGoodies(player, player.clearRows, events);
        removeRows(player, player.clearRows);
        player.clearRows = [];
        addSolidRows(match, player, events);
        if (m.doomed) return;
      }
      spawn(match, player, events);
    });
  }

  function retire(player) {
    player.alive = false;
    player.stats.voided += queuedRows(player);
    player.queue = [];
    player.prank = null;
    player.prankNext = null;
    player.piece = null;
    player.clearRows = [];
    player.solidOwed = 0;
    player.state = 'out';
    player.timer = 0;
  }

  function eliminate(match, events) {
    var rules = RULES[match.mode], gone = [];
    match.players.forEach(function (player) {
      if (!player.alive || !player.motion.doomed) return;
      player.motion.doomed = false;
      if (rules.onTopOut(match, player, events)) {
        if (player.lives > 0) loseLife(match, player, events);
        else gone.push(player);
      }
      player.motion.overflow = false;
    });
    if (!gone.length) return gone;
    gone.forEach(function (player) { if (rules.onOut) rules.onOut(match, player); });
    gone.forEach(retire);
    match.players.forEach(function (p) { if (p.alive) p.score += RIVAL_OUT_SCORE * gone.length; });
    var left = match.players.filter(function (p) { return p.alive; }).length;
    gone.forEach(function (player) { player.place = left + 1; });
    if (left === 0) breakTie(gone);
    gone.forEach(function (player) { events.push({ type: 'out', p: player.id, place: player.place }); });
    match.players.forEach(function (player) {
      if (player.alive && player.target !== null && !match.players[player.target].alive) moveTargetOn(match, player);
    });
    return gone;
  }

  // Nobody survived: the most lines among those who fell last wins, if only one has that many.
  function breakTie(gone) {
    var most = Math.max.apply(null, gone.map(function (p) { return p.stats.lines; }));
    var top = gone.filter(function (p) { return p.stats.lines === most; });
    if (top.length === 1) gone.forEach(function (p) { p.place = p === top[0] ? 1 : 2; });
  }

  function checkOver(match, gone, events) {
    var living = match.players.filter(function (p) { return p.alive; });
    if (living.length > 1) return;
    var winner = null;
    if (living.length === 1) {
      winner = living[0];
      winner.place = 1;
    } else {
      var first = gone.filter(function (p) { return p.place === 1; });
      if (first.length === 1) winner = first[0];
    }
    if (winner) winner.score += WIN_SCORE;
    match.over = true;
    match.winner = winner ? winner.id : null;
    events.push({ type: 'over', p: null, winner: match.winner });
  }

  function step(match, inputs) {
    if (match.over) return [];
    var events = [], rules = RULES[match.mode];
    advanceTime(match, events);                 // 1
    var locks = playPieces(match, inputs, events); // 2
    if (locks.clears.length || locks.boomerangs.length) {                 // 3
      var caught = catchBoomerangs(match, locks.boomerangs);
      rules.onClears(match, locks.clears, events, caught.empty);
      deliverParcels(match, caught.parcels, events); // after the cancelling: returns get their warning
    }
    settleRows(match, locks.plain, events);       // 4
    rules.onTick(match, events);                // 5
    squeezeTimer(match, events);
    finishTimers(match, events);                // 6
    var gone = eliminate(match, events);        // 7
    checkOver(match, gone, events);             // 8
    return events;                              // 9
  }

  // ---------- hash ----------

  function hash(match) {
    var text = JSON.stringify(match);
    var a = 0x811c9dc5, b = 0x01000193;
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      a = Math.imul(a ^ c, 0x01000193);
      b = Math.imul(b ^ c, 0x85ebca6b);
    }
    return ('0000000' + (a >>> 0).toString(16)).slice(-8) + ('0000000' + (b >>> 0).toString(16)).slice(-8);
  }

  return {
    TICK_HZ: TICK_HZ, W: W, H: H, HIDDEN: HIDDEN,
    ACTION: ACTION,
    MODES: MODES,
    PIECES: PIECES,
    createMatch: createMatch,
    step: step,
    cellsOf: cellsOf,
    ghostY: ghostY,
    collides: collides,
    hash: hash,
    GOODS: GOODS,
    SHIELD_TICKS: SHIELD_TICKS,
    CHERRIES_PER_LIFE: CHERRIES_PER_LIFE
  };
  }

  var RowdyEngine = build(GAME);
  RowdyEngine.build = build;

  if (typeof window !== 'undefined') window.RowdyEngine = RowdyEngine;
  else if (typeof globalThis !== 'undefined') globalThis.RowdyEngine = RowdyEngine;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyEngine;
})();
