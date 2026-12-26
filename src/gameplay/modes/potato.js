/* Hot potato: clear a row to pass the bomb before it goes off.
 * Its numbers are in src/gameplay/balance.js. The hooks a mode may have are listed in src/README.md. */
RowdyModes.add('potato', function (K) {
  'use strict';
  var B = K.B, CELLS = K.CELLS, H = K.H, W = K.W, isShielded = K.isShielded, queueJunk = K.queueJunk, randomInt = K.randomInt,
    reviveBoard = K.reviveBoard, sec = K.sec, alwaysOut = K.alwaysOut;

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
  return potatoRules;
});
