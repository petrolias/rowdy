/* Score race: nobody can hurt anybody. The time runs out or somebody reaches the finish level, and the most points win.
 * A player's level comes from their own rows; the speed of the pieces comes from the time, from the start level up. */
RowdyMechanics.add('scoreRace', { keys: ['rowsPerLevel', 'minutes', 'startLevel', 'finishLevel'], choices: ['minutes', 'startLevel', 'finishLevel'] }, function (K, N) {
  'use strict';

  // what the players chose, when the balance offers it; else the first choice
  function chosen(key, choices) {
    var want = choices ? choices[key] : undefined;
    return N[key].pick.indexOf(want) >= 0 ? want : N[key].first;
  }

  function judge(match, events) {
    var race = match.race;
    var gone = match.players.filter(function (p) { return p.alive && p.motion.doomed; });
    gone.forEach(function (player) {
      player.motion.doomed = false;
      K.endEffects(match, player, events);
      K.retire(player);
      events.push({ type: 'out', p: player.id, place: null }); // places are known only at the end
    });
    match.players.forEach(function (player) {
      var level = Math.min(race.finish, race.start + Math.floor(player.stats.lines / N.rowsPerLevel));
      if (level <= player.level) return;
      player.level = level;
      events.push({ type: 'raceLevel', p: player.id, level: level });
    });
    var living = match.players.filter(function (p) { return p.alive; });
    var alone = living.length === 1 && match.players.every(function (p) { return p === living[0] || p.score < living[0].score; });
    var over = match.tick >= race.end || !living.length || alone || // one left who already leads: nobody can pass
      match.players.some(function (p) { return p.level >= race.finish; });
    if (!over) return;
    match.players.forEach(function (player) {
      player.place = 1 + match.players.filter(function (p) { return p.score > player.score; }).length;
    });
    var top = match.players.filter(function (p) { return p.place === 1; });
    match.over = true;
    match.winner = top.length === 1 ? top[0].id : null;
    events.push({ type: 'matchEnd', p: null, winner: match.winner });
  }

  return {
    start: function (match, choices) {
      var start = chosen('startLevel', choices);
      match.race = { end: K.sec(chosen('minutes', choices) * 60), start: start, finish: chosen('finishLevel', choices) };
      match.level = match.baseLevel = start - 1;
      match.players.forEach(function (p) {
        p.clock = match.race.end;
        p.level = start;
        p.goal = match.race.finish;
        p.target = null;
      });
    },
    tick: function (match) {
      match.players.forEach(function (p) { if (p.alive) p.clock = Math.max(0, match.race.end - match.tick); });
    },
    end: judge
  };
});
