/* Pets: a sticker of the pet of every other place a game was finished in. */
(function () {
  'use strict';
  var INK = 'stroke="#0E3B32" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  globalThis.RowdyAlbum.addBook({
    id: 'pets', title: 'Pets', byName: false, shadow: 'shape',
    cover: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      '<path d="M40 38c12 0 24 16 19 26-4 8-12 2-19 2s-15 6-19-2c-5-10 7-26 19-26z" fill="#FF9D86" ' + INK + '/>' +
      '<circle cx="16" cy="36" r="8" fill="#FFD93D" ' + INK + '/><circle cx="29" cy="18" r="8" fill="#FFD93D" ' + INK + '/>' +
      '<circle cx="51" cy="18" r="8" fill="#FFD93D" ' + INK + '/><circle cx="64" cy="36" r="8" fill="#FFD93D" ' + INK + '/></svg>',
    items: function (world) {
      return world.places.filter(function (p) { return !p.country; }).map(function (p) { return { id: p.id, name: p.name, art: p.pet }; });
    },
    earned: function (game) { return [game.place]; }
  });
})();
