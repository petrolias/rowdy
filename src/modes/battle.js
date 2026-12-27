/* Battle: every row you clear falls on a rival, one for one. Skills: bomb, rush, cloud, press, boomerang. */
RowdyModes.add('battle', 1, function (K) {
  'use strict';
  var B = K.B;

  // Eat your own waiting rows, oldest first. Returns what is left to send.
  function cancel(player, power, events) {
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

  function send(match, sender, rows, events) {
    if (sender.target === null) return;
    var victim = match.players[sender.target];
    var aimed = victim.easy ? Math.ceil(rows * B.easy.attacks) : rows;
    sender.stats.sent += rows;
    victim.stats.created += rows;
    if (K.isShielded(match, victim)) {
      victim.stats.voided += rows - aimed;
      victim.stats.blocked += aimed;
      events.push({ type: 'blocked', p: victim.id, kind: 'junk', amount: aimed });
    } else {
      var accepted = Math.max(0, Math.min(aimed, B.junk.waiting - K.queuedRows(victim)));
      victim.stats.voided += rows - accepted;
      if (accepted > 0) {
        K.queueJunk(victim, accepted, sender.id, match.tick + K.sec(B.junk.warning));
        events.push({ type: 'sentRows', p: sender.id, to: victim.id, n: accepted });
      }
    }
    K.moveTargetOn(match, sender);
  }

  return {
    name: 'Battle',
    squeezeAt: K.sec(B.junk.squeezeAfter),
    onClears: function (match, clears, events) {
      var sends = [];
      clears.forEach(function (clear) {
        var left = cancel(match.players[clear.p], clear.n, events);
        if (left > 0) sends.push({ p: clear.p, rows: left });
      });
      // Simultaneous attacks arrive in random order so no seat is favoured.
      if (sends.length > 1) K.shuffle(sends, match, 'rngMode');
      sends.forEach(function (s) { send(match, match.players[s.p], s.rows, events); });
    }
  };
});
