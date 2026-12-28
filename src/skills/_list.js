/* The skills. Every folder here is one; its rules.js adds it. All have the same shape:
 *   RowdySkills.add(id, { order, keys, needs }, make)
 *   keys: its numbers in common.skills of src/balance/balance.json, besides target and weight
 *   needs: what a mechanic of the game type must give, for example a clock
 *   make(K, id) returns name and any of
 *   use(match, player, from, events)  it lands on `player` (yourself, or the rival it was sent to)
 *   start(match, player, effect, events), tick(match, player, events), end(match, player, events)
 *   lasting: true when it stays for a while (K.startEffect); then it may also have
 *   gravity(ticks, player) -> ticks a row takes, spawnY(match, player, field, type, x, y) -> where a new piece starts
 *   wobble(level) -> how much worse the computer judges meanwhile
 *   bot(level, { match, me, tall, full }) -> true when the computer should use it now
 * balance.json also says whom a skill lands on (target) and which games use it. See README.md here. */
(function () {
  'use strict';
  function nothing() {}
  var RowdySkills = {
    list: [],
    add: function (id, about, make) {
      RowdySkills.list.push({
        id: id,
        about: about,
        make: function (K) {
          var skill = make(K, id);
          skill.id = id;
          skill.needs = about.needs || [];
          skill.target = K.common.skills[id].target;
          skill.games = Object.keys(K.gameTypes).filter(function (name) {
            var used = K.gameTypes[name].skills;
            return Object.keys(used).some(function (set) { return used[set][id]; });
          });
          ['use', 'start', 'tick', 'end'].forEach(function (hook) { if (!skill[hook]) skill[hook] = nothing; });
          return skill;
        }
      });
      RowdySkills.list.sort(function (a, b) { return a.about.order - b.about.order; });
    }
  };
  globalThis.RowdySkills = RowdySkills;
  if (typeof module !== 'undefined' && module.exports) { // in tests
    module.exports = RowdySkills;
    require('node:fs').readdirSync(__dirname, { withFileTypes: true }).filter(function (f) { return f.isDirectory() && f.name[0] !== '_'; })
      .map(function (f) { return f.name; }).sort().forEach(function (f) { require('./' + f + '/rules.js'); });
  }
})();
