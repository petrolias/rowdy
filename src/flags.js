/* Flags: every flag of the game and all the logic of them, in this one file. Each is true or false. Rules: docs/tech/FLAGS.md.
 * The code asks with RowdyFlags.get('name'), a module with app.flag('name').
 * To remove a flag, take out its entry: npm test then names every file that still asks for it. */
(function () {
  'use strict';

  var FLAGS = {
    // the switch of the whole system: false, and the address changes nothing
    on: true,

    // two kinds, by the name: feature... is a feature of the game (value: what players get), demo... is only for a try
    // (value: always false). usedIn: the files that ask (npm test checks)
    list: {
      featureHiddenWorlds: { value: true, about: 'Some worlds and mascots are hidden until they are won.', usedIn: ['modules/rewards/main.js'] },
      demoAllOpen: { value: false, about: 'Every world and mascot open.', usedIn: ['modules/rewards/main.js'] },
      demoAllHidden: { value: false, about: 'Like a new player: nothing opened, no stars.', usedIn: ['modules/rewards/main.js'] },
      demoStars: { value: false, about: 'A made-up pile of stars, to try opening.', usedIn: ['modules/rewards/main.js'] },
      demoAlbumEmpty: { value: false, about: 'The sticker album with nothing in it.', usedIn: ['modules/album/main.js'] },
      demoAlbumHalf: { value: false, about: 'The sticker album half full.', usedIn: ['modules/album/main.js'] },
      demoAlbumFull: { value: false, about: 'The sticker album full.', usedIn: ['modules/album/main.js'] },
      demoCarouselEdges: { value: false, about: 'The choice cards in the carousel style "edges".', usedIn: ['ui/choose/cards.js'] },
      demoCarouselDeck: { value: false, about: 'The choice cards in the carousel style "deck".', usedIn: ['ui/choose/cards.js'] }
    },

    // what the address says (?name=true or ?name=false), else the value of the list
    get: function (name) {
      var flag = FLAGS.list[name];
      if (!flag) return false;
      var asked = FLAGS.on && globalThis.location && new URLSearchParams(globalThis.location.search).get(name);
      return asked === 'true' || asked === 'false' ? asked === 'true' : flag.value;
    }
  };

  globalThis.RowdyFlags = FLAGS;
})();
