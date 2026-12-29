/* the one seam between the game and the sticker album (src/album/): what the album may see and do, and when it is told */

  /* ================= the album ================= */

  var Album = window.RowdyAlbum, AlbumScreen = window.RowdyAlbumScreen;
  HOME_PICS.album = window.RowdyAlbumArt.button;

  function albumHost() {
    var storage;
    try { storage = window.localStorage; } catch (e) { storage = { getItem: function () { return null; }, setItem: function () {} }; }
    var byLetter = ((Scenes && Scenes.GROUPS) || []).filter(function (g) { return g.abc; }).map(function (g) { return g.id; });
    return {
      storage: storage, el: el, button: button, closeX: closeX,
      sheet: function (opener) { openSheet({ type: 'album', opener: opener }); return $('sheetCard'); },
      compare: function (a, b) { return Lang.tr(a).localeCompare(Lang.tr(b), Lang.current()); },
      world: function () {
        return {
          places: PLACES.map(function (s) {
            return { id: s.id, name: s.name, country: byLetter.indexOf(s.group) >= 0,
              picture: function () { return Scenes.picture(s.id); }, pet: function () { return Scenes.pet(s.id); } };
          }),
          friends: (Cast ? Cast.LIST : []).map(function (c) {
            return { id: c.id, name: c.name, figure: function () { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 132 132">' + Cast.figure(c.id, 'happy') + '</svg>'; } };
          })
        };
      }
    };
  }

  // PREVIEW ONLY: the build of a feat/album/ branch shows the album half full, so it can be judged.
  // Nothing is saved on the device, and a build of main has no branch in its version, so players never see it
  var halfFull = null;
  function previewStorage(world) {
    if (!halfFull) {
      var state = { have: {}, fresh: {} };
      Album.books().forEach(function (b) {
        state.have[b.id] = b.items(world).filter(function (item, i) { return i % 2 === 0; }).map(function (item) { return item.id; });
        state.fresh[b.id] = [];
      });
      var kept = JSON.stringify(state);
      halfFull = { getItem: function (k) { return k === Album.KEY ? kept : null; }, setItem: function (k, v) { kept = v; } };
    }
    return halfFull;
  }
  function albumNow() {
    var host = albumHost();
    if (/\(feat\/album\//.test($('version').textContent)) host.storage = previewStorage(host.world());
    return host;
  }

  function openAlbum(opener) { AlbumScreen.open(albumNow(), opener); }

  // called when a game is finished. The computer collects nothing, and in Link Play each device collects its own
  function albumFinished() {
    var s = session.settings, people = net ? [s.cast[net.me]] : s.cast.slice(0, s.solo ? 1 : session.match.players.length);
    var host = albumNow();
    AlbumScreen.celebrate(host, Album.finish(host.storage, host.world(), { place: session.place, friends: people }));
  }
