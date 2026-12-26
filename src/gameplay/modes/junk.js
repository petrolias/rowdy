/* Junk: rows you clear fall on the neighbour as mattresses, trunks and boxes.
 * Its numbers are in src/gameplay/balance.js. The hooks a mode may have are listed in src/README.md. */
RowdyModes.add('junk', function (K) {
  'use strict';
  var B = K.B, WARNING = K.WARNING, isShielded = K.isShielded, moveTargetOn = K.moveTargetOn, queueJunk = K.queueJunk,
    queuedRows = K.queuedRows, reviveBoard = K.reviveBoard, shuffle = K.shuffle, sec = K.sec, alwaysOut = K.alwaysOut,
    nothing = K.nothing;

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

  // what items and other rules reuse
  junkRules.deliverJunk = deliverJunk;
  return junkRules;
});
