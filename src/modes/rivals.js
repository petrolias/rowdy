/* What the games against each other share: clearing on your own board, hearts, going out and winning. */
RowdyModes.rivals = function (K) {
  'use strict';
  var B = K.B, HIDDEN = K.HIDDEN;

  function nothing() {}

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

  // Each cleared row falls on a rival, after cancelling rows that wait for you.
  K.sendRows = function (match, clears, events) {
    var sends = [];
    clears.forEach(function (clear) {
      var left = cancel(match.players[clear.p], clear.n, events);
      if (left > 0) sends.push({ p: clear.p, rows: left });
    });
    // Simultaneous attacks arrive in random order so no seat is favoured.
    if (sends.length > 1) K.shuffle(sends, match, 'rngMode');
    sends.forEach(function (s) { send(match, match.players[s.p], s.rows, events); });
  };


  function onLock(match, player, cells, events, locks) {
    var rows = K.fullRows(player), n = rows.length;
    if (n) {
      player.streak++;
      player.score += B.score.rows[n] + Math.min(250, 50 * (player.streak - 1));
      player.stats.lines += n;
      player.stats.bestStreak = Math.max(player.stats.bestStreak, player.streak);
      events.push({ type: 'clear', p: player.id, rows: rows.slice(), n: n, streak: player.streak });
      locks.clears.push({ p: player.id, n: n, streak: player.streak });
      player.state = 'clearing';
      player.timer = K.CLEAR_TICKS;
      player.clearRows = rows;
    } else {
      player.state = 'wait';
      player.timer = K.WAIT_TICKS;
      player.streak = 0;
      var lowest = Math.max.apply(null, cells.map(function (c) { return c[1]; }));
      locks.plain.push({ p: player.id, lowest: lowest }); // judged after the due rows have risen
    }
  }

  // The pile reached the ceiling: most of it is swept away.
  function revive(match, player) {
    K.sweep(player, B.lives.keepRows, player.stats);
    K.rest(player, K.LIFE_WAIT_TICKS);
  }

  function retire(player) {
    player.alive = false;
    player.stats.voided += K.queuedRows(player);
    player.queue = [];
    player.piece = null;
    player.clearRows = [];
    player.solidOwed = 0;
    player.state = 'out';
    player.timer = 0;
  }

  // Nobody survived: the most lines among those who fell last wins, if only one has that many.
  function breakTie(gone) {
    var most = Math.max.apply(null, gone.map(function (p) { return p.stats.lines; }));
    var top = gone.filter(function (p) { return p.stats.lines === most; });
    if (top.length === 1) gone.forEach(function (p) { p.place = p === top[0] ? 1 : 2; });
  }

  function eliminate(match, rules, events) {
    var gone = [];
    match.players.forEach(function (player) {
      if (!player.alive || !player.motion.doomed) return;
      player.motion.doomed = false;
      var last = K.loseHeart(match, player, events);
      player.stats.voided += K.queuedRows(player);
      player.queue = [];
      K.endEffects(match, player, events);
      if (last) gone.push(player);
      else {
        player.shieldUntil = Math.max(player.shieldUntil, match.tick + K.sec(B.lives.shield));
        rules.revive(match, player, events);
      }
      player.motion.overflow = false;
    });
    if (!gone.length) return gone;
    gone.forEach(function (player) { rules.onOut(match, player); });
    gone.forEach(retire);
    match.players.forEach(function (p) { if (p.alive) p.score += B.score.rivalOut * gone.length; });
    var left = match.players.filter(function (p) { return p.alive; }).length;
    gone.forEach(function (player) { player.place = left + 1; });
    if (left === 0) breakTie(gone);
    gone.forEach(function (player) { events.push({ type: 'out', p: player.id, place: player.place }); });
    match.players.forEach(function (player) {
      if (player.alive && player.target !== null && !match.players[player.target].alive) K.moveTargetOn(match, player);
    });
    return gone;
  }

  function judge(match, events) {
    var gone = eliminate(match, this, events);
    var living = match.players.filter(function (p) { return p.alive; });
    if (living.length > (match.players.length > 1 ? 1 : 0)) return; // alone, the match ends with the last heart
    var winner = null;
    if (living.length === 1) {
      winner = living[0];
      winner.place = 1;
    } else {
      var first = gone.filter(function (p) { return p.place === 1; });
      if (first.length === 1 && match.players.length > 1) winner = first[0];
    }
    if (winner) winner.score += B.score.win;
    match.over = true;
    match.winner = winner ? winner.id : null;
    events.push({ type: 'matchEnd', p: null, winner: match.winner });
  }

  return {
    seats: [2, 4], together: false, squeezeAt: 0,
    init: nothing, onLock: onLock, onClears: nothing, onTick: nothing, judge: judge,
    onTopOut: nothing, revive: revive, onOut: nothing
  };
};
