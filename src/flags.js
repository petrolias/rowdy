/* Feature flags: every flag of the game and all the logic of them, in this one file. Rules: docs/tech/FLAGS.md.
 * The code asks with RowdyFlags.get('demoName'), a module with app.flag('demoName').
 * To remove a flag, take out its entry: npm test then names every file that still asks for it. */
(function () {
  'use strict';

  var FLAGS = {
    // the switch of the whole system: false, and every flag is as for players, on demo and by address too
    on: true,

    // live: for players. demo: on the branch demo. values: what it can be. usedIn: the files that ask (npm test checks)
    list: {
      demoAlbumFill: {
        live: 'real', demo: 'half', values: ['real', 'empty', 'half', 'full'],
        about: 'How full the sticker album is: real (what was won here), or empty, half or full for a try (nothing is saved).',
        usedIn: ['modules/album/main.js']
      }
    },

    // the value now: of the address (?demoName=value) if it names one, else of the demo build, else of the players
    get: function (name) {
      var flag = FLAGS.list[name];
      if (!flag) return undefined;
      if (!FLAGS.on) return flag.live;
      var asked = globalThis.location && new URLSearchParams(globalThis.location.search).get(name);
      if (flag.values.indexOf(asked) >= 0) return asked;
      return globalThis.RowdyDemoBuild ? flag.demo : flag.live;
    }
  };

  globalThis.RowdyFlags = FLAGS;
})();
