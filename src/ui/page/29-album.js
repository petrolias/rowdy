/* the one seam between the game and the sticker album (src/album/): what the album may see and do, and when it is told */

  /* ================= the album ================= */

  var Album = window.RowdyAlbum, AlbumScreen = window.RowdyAlbumScreen;
  HOME_PICS.album = window.RowdyAlbumArt.button;
  // the settings of the album (album/album.json). Off: no button, and no game tells it anything
  var albumSet = window.RowdyAlbumConfig;
  show($('openAlbum'), albumSet.enabled);

  function albumHost() {
    var storage;
    try { storage = window.localStorage; } catch (e) { storage = { getItem: function () { return null; }, setItem: function () {} }; }
    var byLetter = ((Scenes && Scenes.GROUPS) || []).filter(function (g) { return g.abc; }).map(function (g) { return g.id; });
    return {
      storage: storage, el: el, button: button, closeX: closeX,
      sound: function (name) { Sound.play(name); },
      over: function () { return $('sheet'); },
      changed: albumDot, setText: words,
      // the road hangs on the awning of the window of this device's player: it hides nothing that is played
      roadAt: function () {
        var seat = net ? net.me : 0;
        return (session.mods.filter(function (m) { return m.p === seat; })[0] || session.mods[0]).awning;
      },
      balloons: function (howMany) { window.RowdyFx.get('balloons').rise(howMany); },
      effect: function (name, node, howMany) { var fx = window.RowdyFx.get(name); if (fx) fx.burst(node, howMany); },
      fullBookEffect: albumSet.fullBookEffect,
      confetti: function (node, howMany) { window.RowdyFx.get('confetti').burst(node, howMany); },
      hop: function (node) { window.RowdyFx.get('hop').start(node); },
      wiggle: function (node) { window.RowdyFx.get('wiggle').start(node); },
      popIn: function (node) { window.RowdyFx.get('popIn').start(node); },
      fly: function (from, to, done) { window.RowdyFx.get('flyTo').start(from, to, done); },
      sheet: function (opener) { openSheet({ type: 'album', opener: opener }); return $('sheetCard'); },
      compare: function (a, b) { return Lang.tr(a).localeCompare(Lang.tr(b), Lang.current()); },
      world: function () {
        return {
          places: PLACES.map(function (s) {
            return { id: s.id, name: s.name, group: s.group, country: byLetter.indexOf(s.group) >= 0,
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

  // the yellow dot on Home's button while something in the album was not looked at yet
  function albumDot() {
    var host = albumNow(), fresh = Album.read(host.storage).fresh;
    $('openAlbum').classList.toggle('has-new', Object.keys(fresh).some(function (id) { return fresh[id].length; }));
  }

  var albumEarly = []; // won on the road, before the game was over

  // told every time the game changes screen
  function albumScreen(name) {
    if (!albumSet.enabled) return;
    if (name === 'ready') { albumEarly = []; AlbumScreen.endRoad(); }
    if (session && (name === 'ready' || name === 'countdown' || name === 'play') && Album.rule(albumNowPlaying()).rows) AlbumScreen.startRoad(albumNow(), session.place);
    else AlbumScreen.endRoad();
    if (name !== 'matchEnd') AlbumScreen.close();
    albumDot();
  }

  // the seats of the people at this device: the computer collects nothing, and in Link Play each device collects its own
  function albumSeats() {
    var s = session.settings;
    return net ? [net.me] : session.match.players.map(function (p, i) { return i; }).filter(function (i) { return !s.solo || i === 0; });
  }

  // a game with nobody to beat counts as won when it is finished
  function albumWon() {
    var m = session.match;
    return !!(m.shared || gameOf(m.mode).alone) || albumSeats().indexOf(m.winner) >= 0;
  }

  // the reason names the place, or the friend
  function albumWhy(won) {
    won.forEach(function (w) {
      w.why = w.book.kind === 'place' ? PLACES.filter(function (s) { return s.id === session.place; })[0].name : w.item.name;
    });
    return won;
  }

  // where and what is being played, for the rules of album.json
  function albumNowPlaying() {
    var place = PLACES.filter(function (s) { return s.id === session.place; })[0];
    return { place: session.place, group: place && place.group, mode: session.settings.mode };
  }
  function albumGame(more) {
    var game = albumNowPlaying();
    Object.keys(more).forEach(function (k) { game[k] = more[k]; });
    return game;
  }

  // after rows are cleared: the pet walks on, and at the end of the road the place is won there and then
  function albumRows() {
    if (!albumSet.enabled) return;
    var rows = albumSeats().reduce(function (sum, p) { return sum + session.match.players[p].stats.lines; }, 0);
    var host = albumNow(), need = Album.rule(albumNowPlaying()).rows;
    if (!need) return;
    AlbumScreen.walk(host, rows / need, function () {
      var won = albumWhy(Album.finish(host.storage, host.world(), albumGame({ friends: [], road: true })));
      albumEarly = albumEarly.concat(won);
      albumDot();
      return won.length > 0;
    });
  }

  // called when a game is finished. The computer collects nothing, and in Link Play each device collects its own
  function albumFinished() {
    if (!albumSet.enabled) return;
    var people = albumSeats().map(function (p) { return session.settings.cast[p]; });
    var host = albumNow(), won = albumWhy(Album.finish(host.storage, host.world(), albumGame({ friends: people, won: albumWon() })));
    AlbumScreen.celebrate(host, albumEarly.concat(won));
    albumEarly = [];
    albumDot();
  }
