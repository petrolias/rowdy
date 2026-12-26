/* Pranks: rows you clear send a rush, a fog, a flip or clunkers next door.
 * Its numbers are in src/gameplay/balance.js. The hooks a mode may have are listed in src/README.md. */
RowdyModes.add('pranks', function (K) {
  'use strict';
  var B = K.B, CLUNKER = K.CLUNKER, WARNING = K.WARNING, forgetDirections = K.forgetDirections, hasPrank = K.hasPrank,
    isShielded = K.isShielded, moveTargetOn = K.moveTargetOn, queueClunkers = K.queueClunkers, reviveBoard = K.reviveBoard,
    sec = K.sec, shuffle = K.shuffle, alwaysOut = K.alwaysOut, nothing = K.nothing;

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

  // what items and other rules reuse
  prankRules.deliverPrank = deliverPrank;
  prankRules.endPrank = endPrank;
  return prankRules;
});
