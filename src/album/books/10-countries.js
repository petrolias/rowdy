/* The passport: a stamp for every country a game was finished in. */
(function () {
  'use strict';
  var INK = 'stroke="#0E3B32" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  globalThis.RowdyAlbum.addBook({
    id: 'countries', title: 'Passport', look: 'passport', byName: true, shadow: 'grey', legacy: 'rowdy.passport',
    cover: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      '<rect x="15" y="6" width="50" height="68" rx="8" fill="#2F8F74" ' + INK + '/>' +
      '<circle cx="40" cy="34" r="15" fill="#FFD93D" ' + INK + '/>' +
      '<path d="M25 34h30M40 19q-14 15 0 30M40 19q14 15 0 30" fill="none" ' + INK + '/>' +
      '<path d="M28 62h24" fill="none" stroke="#FFD93D" stroke-width="5" stroke-linecap="round"/></svg>',
    items: function (world) {
      return world.places.filter(function (p) { return p.country; }).map(function (p) { return { id: p.id, name: p.name, art: p.picture }; });
    },
    earned: function (game) { return [game.place]; }
  });
})();
