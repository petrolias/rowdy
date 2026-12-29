/* Countries: a stamp for every country a game was finished in (it was the passport). */
(function () {
  'use strict';
  var INK = 'stroke="#0E3B32" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  globalThis.RowdyAlbum.addBook({
    id: 'countries', title: 'Countries', byName: true, shadow: 'grey', legacy: 'rowdy.passport',
    cover: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      '<circle cx="40" cy="40" r="30" fill="#9FC4E8" ' + INK + '/>' +
      '<path d="M18 24q10-6 18 2t-2 14q-8 2-10 12-12-10-6-28z" fill="#7EE0C0" ' + INK + '/>' +
      '<path d="M50 38q12-6 16 4-4 18-14 22 2-10-4-14t2-12z" fill="#7EE0C0" ' + INK + '/></svg>',
    items: function (world) {
      return world.places.filter(function (p) { return p.country; }).map(function (p) { return { id: p.id, name: p.name, art: p.picture }; });
    },
    earned: function (game) { return [game.place]; }
  });
})();
