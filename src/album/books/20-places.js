/* Places: the pet of every other place a game was finished in. */
(function () {
  'use strict';
  var INK = 'stroke="#0E3B32" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  globalThis.RowdyAlbum.addBook({
    id: 'places', title: 'Places', byName: false, shadow: 'shape',
    cover: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      '<path d="M14 36 40 12l26 24v32H14z" fill="#FF9D86" ' + INK + '/>' +
      '<rect x="24" y="40" width="32" height="20" rx="5" fill="#FFD93D" ' + INK + '/>' +
      '<path d="M40 40v20M24 50h32" fill="none" ' + INK + '/></svg>',
    items: function (world) {
      return world.places.filter(function (p) { return !p.country; }).map(function (p) { return { id: p.id, name: p.name, art: p.pet }; });
    },
    earned: function (game) { return [game.place]; }
  });
})();
