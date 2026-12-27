/* The pocket, using skills, the effects they leave behind, and hearts. */
(function () {
  'use strict';

  function add(K) {
    var B = K.B, sec = K.sec;

    function isShielded(match, player) { return match.tick < player.shieldUntil; }

    function nextRival(match, self, after) {
      var n = match.players.length;
      for (var k = 1; k <= n; k++) {
        var j = (after + k) % n;
        if (j !== self && match.players[j].alive) return j;
      }
      return null;
    }

    function moveTargetOn(match, player) {
      player.target = nextRival(match, player.id, player.target === null ? player.id : player.target);
    }

    // the skills this match can hand out
    // With Bricks, Beat the clock and Hot potato are the simple games: only bombs, and clocks buy time.
    function skillsIn(match) {
      var simple = match.blocks === 'plain' && (match.mode === 'clock' || match.mode === 'potato');
      return K.SKILL_LIST.filter(function (s) { return s.games.indexOf(match.mode) >= 0 && (!simple || s.id === 'bomb' || s.id === 'clock'); });
    }

    // Called just before rows are removed: the skills in them go into the pocket.
    function collectSkills(match, player, rows, events) {
      var field = K.fieldOf(match, player), W = K.colsOf(field), pocket = field.pocket;
      rows.forEach(function (y) {
        for (var x = 0; x < W; x++) {
          var id = field.goods[y * W + x];
          if (!id) continue;
          field.goods[y * W + x] = 0;
          if (pocket.length < B.skills.pocket) {
            pocket.push(id);
            events.push({ type: 'gotSkill', p: player.id, id: id });
          } else {
            K.addScore(match, player, B.score.fullPocket);
          }
        }
      });
    }

    // A player taps a slot. Skills for yourself work at once; skills for a rival are
    // only noted, and flown in later in random order, so that no seat is better.
    function useSkill(match, player, slot, events, uses) {
      var pocket = K.fieldOf(match, player).pocket, id = pocket[slot];
      if (!id) return;
      var skill = K.SKILLS[id];
      if (skill.on === 'guard') return; // it works by itself
      if (skill.on === 'rival' && player.target === null) return;
      pocket.splice(slot, 1);
      events.push({ type: 'useSkill', p: player.id, id: id, slot: slot });
      if (skill.on === 'self') skill.use(match, player, player.id, events);
      else {
        uses.push({ p: player.id, to: player.target, id: id });
        moveTargetOn(match, player);
      }
    }

    // True when the victim holds a boomerang: it is used up now.
    function boomerang(match, victim, from, id, events) {
      var pocket = K.fieldOf(match, victim).pocket, at = pocket.indexOf('boomerang');
      if (at < 0) return false;
      pocket.splice(at, 1);
      events.push({ type: 'boomerang', p: victim.id, to: from, id: id });
      return true;
    }

    function sendSkills(match, uses, events) {
      if (uses.length > 1) K.shuffle(uses, match, 'rngMode');
      uses.forEach(function (use) {
        var sender = match.players[use.p], victim = match.players[use.to], skill = K.SKILLS[use.id];
        if (!victim.alive) return;
        if (isShielded(match, victim)) {
          events.push({ type: 'blocked', p: victim.id, kind: 'skill', id: use.id });
        } else if (boomerang(match, victim, sender.id, use.id, events)) {
          skill.use(match, sender, victim.id, events); // flown back: it cannot fly back again
        } else {
          skill.use(match, victim, sender.id, events);
        }
      });
    }

    // a skill that lasts a while
    function startEffect(match, player, id, from, seconds, events) {
      var ticks = sec(seconds);
      if (player.easy) ticks = Math.round(ticks * B.easy.effects);
      var effect = player.effects[id] = { from: from, end: match.tick + ticks, total: ticks };
      K.SKILLS[id].start(match, player, effect, events);
      events.push({ type: 'effectStart', p: player.id, id: id, from: from });
    }

    function endEffect(match, player, id, events) {
      if (!player.effects[id]) return;
      player.effects[id] = null;
      K.SKILLS[id].end(match, player, events);
      events.push({ type: 'effectEnd', p: player.id, id: id });
    }

    function tickEffects(match, events) {
      match.players.forEach(function (player) {
        if (!player.alive) return;
        Object.keys(player.effects).forEach(function (id) {
          if (!player.effects[id]) return;
          if (match.tick >= player.effects[id].end) endEffect(match, player, id, events);
          else K.SKILLS[id].tick(match, player, events);
        });
      });
    }

    function endEffects(match, player, events) {
      Object.keys(player.effects).forEach(function (id) { endEffect(match, player, id, events); });
    }

    // One heart is lost. Returns true when it was the last one.
    function loseHeart(match, player, events) {
      player.lives--;
      events.push({ type: 'lifeLost', p: player.id, left: player.lives });
      return player.lives <= 0;
    }

    K.isShielded = isShielded;
    K.nextRival = nextRival;
    K.moveTargetOn = moveTargetOn;
    K.skillsIn = skillsIn;
    K.collectSkills = collectSkills;
    K.useSkill = useSkill;
    K.sendSkills = sendSkills;
    K.boomerang = boomerang;
    K.startEffect = startEffect;
    K.tickEffects = tickEffects;
    K.endEffects = endEffects;
    K.loseHeart = loseHeart;
  }

  var RowdyCore = globalThis.RowdyCore = globalThis.RowdyCore || {};
  RowdyCore.pocket = add;
})();
