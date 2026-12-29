/* The passport: a stamp for every country a game was finished in. */
(function () {
  'use strict';
  globalThis.RowdyAlbum.addBook({
    id: 'countries', title: 'Passport', look: 'passport', byName: true, shadow: 'grey', legacy: 'rowdy.passport',
    tint: '#9FC4E8', play: 'place',
    why: 'You finished a game in {0}!', how: 'Finish a game here to win it!',
    items: function (world) {
      return world.places.filter(function (p) { return p.country; }).map(function (p) { return { id: p.id, name: p.name, art: p.picture }; });
    },
    earned: function (game) { return [game.place]; }
  });
})();
