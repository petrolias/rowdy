/* Friends: every character somebody on this device finished a game with. */
(function () {
  'use strict';
  globalThis.RowdyAlbum.addBook({
    id: 'friends', title: 'Friends', byName: false, shadow: 'shape',
    tint: '#F78FC4', play: 'friend',
    why: 'You finished a game with {0}!', how: 'Finish a game with this friend to win it!',
    items: function (world) {
      return world.friends.map(function (f) { return { id: f.id, name: f.name, art: f.figure }; });
    },
    earned: function (game) { return game.friends; }
  });
})();
