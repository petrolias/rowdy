/* Friends: every character somebody on this device finished a game with. */
(function () {
  'use strict';
  var INK = 'stroke="#0E3B32" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  function face(x, y, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="38" height="38" rx="12" fill="' + fill + '" ' + INK + '/>' +
      '<circle cx="' + (x + 13) + '" cy="' + (y + 15) + '" r="3.5" fill="#0E3B32"/><circle cx="' + (x + 25) + '" cy="' + (y + 15) + '" r="3.5" fill="#0E3B32"/>' +
      '<path d="M' + (x + 11) + ' ' + (y + 25) + 'q8 8 16 0" fill="none" ' + INK + '/>';
  }
  globalThis.RowdyAlbum.addBook({
    id: 'friends', title: 'Friends', byName: false, shadow: 'shape',
    cover: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      face(8, 14, '#9FC4E8') + face(34, 30, '#F78FC4') + '</svg>',
    items: function (world) {
      return world.friends.map(function (f) { return { id: f.id, name: f.name, art: f.figure }; });
    },
    earned: function (game) { return game.friends; }
  });
})();
