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
      featureCardsRelief: { value: true, about: 'Cards and buttons with a light edge, a darker band and uneven corners.', usedIn: ['ui/base/start-here.js'] },
      featureLineParty: { value: false, about: 'Cleared rows are celebrated: paper out of the window, and the pet for four.', usedIn: ['ui/stage/events.js'] },
      featureFear: { value: false, about: 'A high stack: the faces on the board open wide and sweat.', usedIn: ['ui/stage/hud.js'] },
      featureGrumpy: { value: false, about: 'A neighbour who gets junk pops up and huffs, and the window shakes.', usedIn: ['ui/stage/events.js'] },
      featureEndShow: { value: false, about: 'The end of a game: confetti and fireworks.', usedIn: ['ui/stage/screens.js'] },
      featureHiddenWorlds: { value: true, about: 'Some worlds and mascots are hidden until they are won.', usedIn: ['modules/rewards/main.js'] },
      demoAllOpen: { value: false, about: 'Every world and mascot open.', usedIn: ['modules/rewards/main.js'] },
      demoWorldsOpen: { value: false, about: 'Every world open.', usedIn: ['modules/rewards/main.js'] },
      demoFriendsOpen: { value: false, about: 'Every character and mascot open.', usedIn: ['modules/rewards/main.js'] },
      demoAllHidden: { value: false, about: 'Like a new player: nothing opened, no stars.', usedIn: ['modules/rewards/main.js'] },
      demoStars: { value: false, about: 'A made-up pile of stars, to try opening.', usedIn: ['modules/rewards/main.js'] },
      demoAlbumEmpty: { value: false, about: 'The sticker album with nothing in it.', usedIn: ['modules/album/main.js'] },
      demoAlbumHalf: { value: false, about: 'The sticker album half full.', usedIn: ['modules/album/main.js'] },
      demoAlbumFull: { value: false, about: 'The sticker album full.', usedIn: ['modules/album/main.js'] },
      demoCarouselEdges: { value: false, about: 'The choice cards in the carousel style "edges".', usedIn: ['ui/choose/cards.js'] },
      demoCarouselDeck: { value: false, about: 'The choice cards in the carousel style "deck".', usedIn: ['ui/choose/cards.js'] },
      demoCardsRetro: { value: false, about: 'Cards and buttons with a light edge, a darker band and square corners.', usedIn: ['ui/base/start-here.js'] },
      demoLineParty: { value: false, about: 'Every piece that lands shows the line party of 1, 2, 3 and 4 rows in turn.', usedIn: ['ui/stage/events.js'] },
      demoGrumpy: { value: false, about: 'Every piece that lands makes its window huff.', usedIn: ['ui/stage/events.js'] }
    },

    // the demo flags switched on by a secret code (modules/codes)
    codes: [],

    // what the address says (?name=true or ?name=false), else on by a code, else the value of the list
    get: function (name) {
      var flag = FLAGS.list[name];
      if (!flag) return false;
      var asked = FLAGS.on && globalThis.location && new URLSearchParams(globalThis.location.search).get(name);
      if (asked === 'true' || asked === 'false') return asked === 'true';
      return (FLAGS.on && FLAGS.codes.indexOf(name) >= 0) || flag.value;
    }
  };

  globalThis.RowdyFlags = FLAGS;
})();
