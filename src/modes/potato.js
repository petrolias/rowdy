/* Hot potato: one potato, one fuse. Clear a row to throw it next door. Bricks: only bombs. Rowdy: all skills, and rows fly too. */
RowdyModes.add('potato', 3, function (K) {
  'use strict';
  var B = K.B, H = K.H, W = K.W, isShielded = K.isShielded, randomInt = K.randomInt, sec = K.sec;

  var FIRST_BOMB = sec(B.potato.first), BOMB_GAP = sec(B.potato.gap), FUSE_START = sec(B.potato.fuse), FUSE_MIN = sec(B.potato.fuseLeast);

  function stackHeight(player) { return H - K.topRow(player); }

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
    var rows = Math.min(B.potato.rowsMost, B.potato.rows + B.potato.rowsMore * bomb.booms);
    var accepted = player.easy ? Math.ceil(rows * B.easy.attacks) : rows;
    player.stats.created += rows;
    player.stats.voided += rows - accepted;
    bomb.booms++;
    if (isShielded(match, player)) {
      player.stats.blocked += accepted;
      events.push({ type: 'boom', p: player.id, rows: 0 });
      events.push({ type: 'blocked', p: player.id, kind: 'junk', amount: accepted });
    } else {
      K.queueJunk(player, accepted, null, match.tick);
      events.push({ type: 'boom', p: player.id, rows: accepted });
    }
    removeBomb(match);
  }

  // To the next living rival without a shield; if there is none it stays where it is.
  // A boomerang throws it straight back.
  function passBomb(match, holder, events) {
    var bomb = match.bomb, n = match.players.length;
    bomb.fuse = Math.max(bomb.fuse, FUSE_MIN);
    for (var k = 1; k < n; k++) {
      var j = (holder + k) % n, rival = match.players[j];
      if (!rival.alive) continue;
      if (isShielded(match, rival)) {
        events.push({ type: 'blocked', p: j, kind: 'potato', amount: bomb.fuse });
        continue;
      }
      match.players[holder].stats.sent++;
      events.push({ type: 'attack', p: holder, to: j, kind: 'potato', amount: bomb.fuse });
      if (!K.boomerang(match, rival, holder, 'potato', events)) bomb.holder = j;
      return;
    }
  }

  return {
    name: 'Hot potato',
    squeezeAt: sec(B.potato.squeezeAfter),
    init: function (match) {
      match.bomb = { live: false, holder: null, fuse: 0, booms: 0, nextTick: FIRST_BOMB };
    },
    onClears: function (match, clears, events) {
      var bomb = match.bomb;
      if (match.blocks === 'all') K.sendRows(match, clears, events); // Rowdy: rows fly too
      if (!bomb.live) return;
      var holder = bomb.holder;
      // first the holder's pass, then everyone else's cuts
      if (clears.some(function (c) { return c.p === holder; })) passBomb(match, holder, events);
      clears.forEach(function (clear) {
        if (clear.p === holder) return;
        var cut = Math.min(clear.n * sec(B.potato.cut), Math.max(0, bomb.fuse - FUSE_MIN));
        if (cut <= 0) return;
        bomb.fuse -= cut;
        events.push({ type: 'fuseCut', p: bomb.holder, amount: cut });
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
    onOut: function (match, player) {
      if (match.bomb.live && match.bomb.holder === player.id) removeBomb(match);
    }
  };
});
