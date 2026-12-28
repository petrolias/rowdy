/* The skills. Every other file in this folder adds one. All have the same shape:
 *   RowdySkills.add(id, { order, keys, needs }, make)
 *   keys: its numbers in common.skills of src/balance/balance.json, besides target and weight
 *   needs: what a mechanic of the game type must give, for example a clock
 *   make(K) returns name and any of
 *   use(match, player, from, events)  it lands on `player` (yourself, or the rival it was sent to)
 *   start(match, player, effect, events), tick(match, player, events), end(match, player, events)
 * Skills that last call K.startEffect from use; balance.json also says whom a skill lands on (target)
 * and which games use it. */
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
          var skill = make(K);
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
    require('node:fs').readdirSync(__dirname).filter(function (f) { return f.endsWith('.js') && f[0] !== '_'; }).sort()
      .forEach(function (f) { require('./' + f); });
  }
})();
