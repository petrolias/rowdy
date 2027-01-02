/* How a game type is put together: the mechanics its entry in balance.json names, on the moments of a match.
 * They act in the order of their keys there. */
(function () {
  'use strict';

  function add(K) {
    var score = K.common.score;

    // what a landed piece does on your own board, when no mechanic says otherwise
    function ownLock(match, player, cells, events, locks) {
      var rows = K.fullRows(player), n = rows.length;
      if (n) {
        player.streak++;
        player.score += (score.rowPoints[n] + Math.min(score.streakBonusMax, score.streakBonusPerClear * (player.streak - 1))) * (player.times || 1);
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

    // a player leaves the game; what that means for the others is the mechanic's business
    K.retire = function (player) {
      player.alive = false;
      player.stats.voided += K.queuedRows(player);
      player.queue = [];
      player.piece = null;
      player.clearRows = [];
      player.solidOwed = 0;
      delete player.ceilingOwed;
      player.state = 'out';
      player.timer = 0;
    };

    function assemble(type, files) {
      var gives = [], parts = Object.keys(type.mechanics).map(function (id) {
        var file = files.list[id];
        if (!file) throw new Error(type.id + ': there is no mechanic "' + id + '"');
        gives = gives.concat(file.about.gives || []);
        return file.make(K, type.mechanics[id]);
      });
      var rules = { players: type.players };
      function having(hook) { return parts.filter(function (part) { return part[hook]; }); }
      ['start', 'clear', 'tick', 'rise', 'out', 'end'].forEach(function (hook) {
        var on = having(hook);
        rules[hook] = function (match, a, b) { on.forEach(function (part) { part[hook](match, a, b); }); };
      });
      var lockers = having('lock');
      rules.lock = function (match, player, cells, events, locks) {
        if (!lockers.some(function (part) { return part.lock(match, player, cells, events, locks); })) ownLock(match, player, cells, events, locks);
      };
      rules.board = having('board').map(function (part) { return part.board; })[0] || null;
      rules.dropAtOnce = having('dropAtOnce').map(function (part) { return part.dropAtOnce; })[0] || function () { return Infinity; };
      // a skill that needs something no mechanic of this game gives cannot be in it
      Object.keys(type.skills).forEach(function (set) {
        Object.keys(type.skills[set]).forEach(function (id) {
          if (!K.SKILLS[id]) throw new Error(type.id + ': there is no skill "' + id + '"');
          K.SKILLS[id].needs.forEach(function (need) {
            if (gives.indexOf(need) < 0) throw new Error(type.id + ': the skill "' + id + '" needs "' + need + '", which no mechanic there gives');
          });
        });
      });
      return rules;
    }

    K.assemble = assemble;
  }

  var RowdyCore = globalThis.RowdyCore = globalThis.RowdyCore || {};
  RowdyCore.mechanics = add;
})();
