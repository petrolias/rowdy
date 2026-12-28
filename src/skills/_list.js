/* The skills. Every other file in this folder adds one. All have the same shape:
 *   id, name, order
 *   use(match, player, from, events)  it lands on `player` (yourself, or the rival it was sent to)
 *   start(match, player, effect, events), tick(match, player, events), end(match, player, events)
 * Skills that last call K.startEffect from use; their numbers are in src/balance/balance.json,
 * which also says whom a skill lands on (target) and which games use it. */
(function () {
  'use strict';
  function nothing() {}
  var RowdySkills = {
    list: [],
    add: function (id, order, make) {
      RowdySkills.list.push({
        order: order,
        make: function (K) {
          var skill = make(K);
          skill.id = id;
          skill.target = K.common.skills[id].target;
          skill.games = Object.keys(K.gameTypes).filter(function (name) {
            var used = K.gameTypes[name].skills;
            return used.bricks[id] || used.rowdy[id];
          });
          ['use', 'start', 'tick', 'end'].forEach(function (hook) { if (!skill[hook]) skill[hook] = nothing; });
          return skill;
        }
      });
      RowdySkills.list.sort(function (a, b) { return a.order - b.order; });
    }
  };
  globalThis.RowdySkills = RowdySkills;
  if (typeof module !== 'undefined' && module.exports) { // in tests
    module.exports = RowdySkills;
    require('node:fs').readdirSync(__dirname).filter(function (f) { return f.endsWith('.js') && f[0] !== '_'; }).sort()
      .forEach(function (f) { require('./' + f); });
  }
})();
