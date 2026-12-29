/* Pets: a sticker of the pet of every other place a game was finished in. */
(function () {
  'use strict';
  globalThis.RowdyAlbum.addBook({
    id: 'pets', title: 'Pets', byName: false, shadow: 'shape',
    tint: '#7EE0C0', play: 'place',
    why: 'You finished a game in {0}!', how: 'Finish a game here to win it!',
    items: function (world) {
      return world.places.filter(function (p) { return !p.country; }).map(function (p) { return { id: p.id, name: p.name, art: p.pet }; });
    },
    earned: function (game) { return [game.place]; }
  });
})();
