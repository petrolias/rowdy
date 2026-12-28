/* Last one standing: a full window or whatever else marks a player as doomed puts them out; the last one wins.
 * Alone, the game ends when you are out. */
RowdyMechanics.add('lastStanding', { keys: [] }, function (K) {
  'use strict';
  var score = K.common.score;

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
    var gone = match.players.filter(function (p) { return p.alive && p.motion.doomed; });
    gone.forEach(function (player) {
      player.motion.doomed = false;
      K.endEffects(match, player, events);
    });
    if (!gone.length) return gone;
    gone.forEach(function (player) { rules.out(match, player); });
    gone.forEach(retire);
    match.players.forEach(function (p) { if (p.alive) p.score += score.rivalOutPoints * gone.length; });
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
    var gone = eliminate(match, K.RULES[match.mode], events);
    var living = match.players.filter(function (p) { return p.alive; });
    if (living.length > (match.players.length > 1 ? 1 : 0)) return; // alone, the match ends when you are out
    var winner = null;
    if (living.length === 1) {
      winner = living[0];
      winner.place = 1;
    } else {
      var first = gone.filter(function (p) { return p.place === 1; });
      if (first.length === 1 && match.players.length > 1) winner = first[0];
    }
    if (winner) winner.score += score.winPoints;
    match.over = true;
    match.winner = winner ? winner.id : null;
    events.push({ type: 'matchEnd', p: null, winner: match.winner });
  }

  return { end: judge };
});
