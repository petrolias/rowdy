/* The pocket, using skills, and the effects they leave behind. */
(function () {
  'use strict';

  function add(K) {
    var common = K.common, sec = K.sec;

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
    function skillsIn(match) {
      var used = K.gameTypes[match.mode].skills[K.skillSet(match.blocks)] || {};
      return K.SKILL_LIST.filter(function (s) { return used[s.id]; });
    }

    // Called just before rows are removed: the skills in them go into the pocket.
    function collectSkills(match, player, rows, events) {
      var field = K.fieldOf(match, player), W = K.colsOf(field), pocket = field.pocket;
      rows.forEach(function (y) {
        for (var x = 0; x < W; x++) {
          var id = field.goods[y * W + x];
          if (!id) continue;
          field.goods[y * W + x] = 0;
          if (pocket.length < common.skillsPocket.slots) {
            pocket.push(id);
            events.push({ type: 'gotSkill', p: player.id, id: id });
          } else {
            K.addScore(match, player, common.score.fullPocketSkillPoints);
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
      if (skill.target === 'guard') return; // it works by itself
      if (skill.target === 'rival' && player.target === null) return;
      pocket.splice(slot, 1);
      events.push({ type: 'useSkill', p: player.id, id: id, slot: slot });
      if (skill.target === 'self') skill.use(match, player, player.id, events);
      else {
        uses.push({ p: player.id, to: player.target, id: id });
        moveTargetOn(match, player);
      }
    }

    // True when the victim holds a skill that guards: it is used up now. The event has its name.
    function guard(match, victim, from, id, events) {
      var pocket = K.fieldOf(match, victim).pocket;
      for (var at = 0; at < pocket.length; at++) {
        if (K.SKILLS[pocket[at]] && K.SKILLS[pocket[at]].target === 'guard') break;
      }
      if (at === pocket.length) return false;
      events.push({ type: pocket.splice(at, 1)[0], p: victim.id, to: from, id: id });
      return true;
    }

    function sendSkills(match, uses, events) {
      if (uses.length > 1) K.shuffle(uses, match, 'rngMode');
      uses.forEach(function (use) {
        var sender = match.players[use.p], victim = match.players[use.to], skill = K.SKILLS[use.id];
        if (!victim.alive) return;
        if (guard(match, victim, sender.id, use.id, events)) {
          skill.use(match, sender, victim.id, events); // flown back: it cannot fly back again
        } else {
          skill.use(match, victim, sender.id, events);
        }
      });
    }

    // a skill that lasts a while
    function startEffect(match, player, id, from, seconds, events) {
      var ticks = sec(seconds);
      if (player.easy) ticks = Math.round(ticks * common.easy.effects);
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

    K.nextRival = nextRival;
    K.moveTargetOn = moveTargetOn;
    K.skillsIn = skillsIn;
    K.collectSkills = collectSkills;
    K.useSkill = useSkill;
    K.sendSkills = sendSkills;
    K.guard = guard;
    K.startEffect = startEffect;
    K.tickEffects = tickEffects;
    K.endEffects = endEffects;
  }

  var RowdyCore = globalThis.RowdyCore = globalThis.RowdyCore || {};
  RowdyCore.pocket = add;
})();
