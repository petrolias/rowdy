/* Send junk: cleared rows cancel your own waiting rows; what is left falls on the rival you aim at. */
RowdyMechanics.add('sendJunk', { keys: ['junkRowsSent', 'junkWarningSeconds', 'junkDropAtOnce', 'junkMaxQueued'] }, function (K, N) {
  'use strict';
  var easy = K.common.easy;

  // Eat your own waiting rows, oldest first. Returns what is left to send.
  function cancel(player, power, events) {
    var cancelled = 0;
    for (var i = 0; power > 0 && i < player.queue.length;) {
      var entry = player.queue[i];
      if (entry.from === null) { i++; continue; } // the potato's blast cannot be cancelled
      var n = Math.min(entry.rows, power);
      entry.rows -= n;
      power -= n;
      cancelled += n;
      if (entry.rows === 0) player.queue.splice(i, 1);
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
    var aimed = victim.easy ? Math.ceil(rows * easy.attacks) : rows;
    sender.stats.sent += rows;
    victim.stats.created += rows;
    var accepted = Math.max(0, Math.min(aimed, N.junkMaxQueued - K.queuedRows(victim)));
    victim.stats.voided += rows - accepted;
    if (accepted > 0) {
      K.queueJunk(victim, accepted, sender.id, match.tick + K.sec(N.junkWarningSeconds));
      events.push({ type: 'sentRows', p: sender.id, to: victim.id, n: accepted });
    }
    K.moveTargetOn(match, sender);
  }

  return {
    dropAtOnce: function () { return N.junkDropAtOnce; },
    clear: function (match, clears, events) {
      var sends = [];
      clears.forEach(function (clear) {
        var rows = N.junkRowsSent[match.players.length - 1][clear.n];
        var left = cancel(match.players[clear.p], rows, events);
        if (left > 0) sends.push({ p: clear.p, rows: left });
      });
      // Simultaneous attacks arrive in random order so no seat is favoured.
      if (sends.length > 1) K.shuffle(sends, match, 'rngMode');
      sends.forEach(function (s) { send(match, match.players[s.p], s.rows, events); });
    }
  };
});
