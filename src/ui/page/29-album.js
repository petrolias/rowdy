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
      sound: function (name) { Sound.play(name); },
      over: function () { return $('sheet'); },
      changed: albumDot,
      play: albumPlay,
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

  // the button under a missing sticker: start the very game that wins it
  function albumPlay(kind, id) {
    closeSheet();
    if (kind === 'friend') {
      var cast = settings.cast.slice(), was = cast.indexOf(id);
      if (was >= 0) cast[was] = cast[0];
      cast[0] = id;
      settings.cast = cast;
    } else settings.theme = id;
    playNow();
  }

  // the yellow dot on Home's button while something in the album was not looked at yet
  function albumDot() {
    var host = albumNow(), fresh = Album.read(host.storage).fresh;
    $('openAlbum').classList.toggle('has-new', Object.keys(fresh).some(function (id) { return fresh[id].length; }));
  }

  // told every time the game changes screen
  function albumScreen(name) {
    AlbumScreen.goal(albumNow(), name === 'ready' && session ? session.place : null);
    if (name !== 'matchEnd') AlbumScreen.close();
    albumDot();
  }

  // called when a game is finished. The computer collects nothing, and in Link Play each device collects its own
  function albumFinished() {
    var s = session.settings, people = net ? [s.cast[net.me]] : s.cast.slice(0, s.solo ? 1 : session.match.players.length);
    var host = albumNow();
    var world = host.world(), won = Album.finish(host.storage, world, { place: session.place, friends: people });
    // the reason names the place, or the friend
    won.forEach(function (w) {
      w.why = w.book.play === 'place' ? PLACES.filter(function (s) { return s.id === session.place; })[0].name : w.item.name;
    });
    AlbumScreen.celebrate(host, won);
    albumDot();
  }
