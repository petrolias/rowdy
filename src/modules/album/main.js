/* The sticker album as a module: it listens to the game (src/modules/README.md) and hands its screen what it needs. */
(function () {
  'use strict';

  globalThis.RowdyModules.add('album', function (app) {
    var Album = globalThis.RowdyAlbum, Screen = globalThis.RowdyAlbumScreen, set = app.config;
    var early = [], counted = false, tried = null, last = { screen: 'setup' };
    Album.load(set);

    var home = app.homeCard({ id: 'openAlbum', className: 'album-home', press: function (opener) { Screen.open(host(), opener); } });
    var button = home.button;
    app.setText(home.title, 'Album');

    // the demo flags of the album (docs/tech/FLAGS.md): a made-up album for a try, kept in memory only. '' is the real one
    function fill() {
      return app.flag('demoAlbumFull') ? 'full' : app.flag('demoAlbumHalf') ? 'half' : app.flag('demoAlbumEmpty') ? 'empty' : '';
    }
    function triedStorage(world, fill) {
      if (!tried || tried.fill !== fill) {
        var state = { have: {}, fresh: {}, games: {} }, steps = set.levels;
        var keeps = { empty: function () { return false; }, half: function (item, i) { return i % 2 === 0; }, full: function () { return true; } };
        Album.books().forEach(function (b) {
          state.have[b.id] = b.items(world).filter(keeps[fill]).map(function (item) { return item.id; });
          state.fresh[b.id] = [];
          // every frame is seen among the won ones; a half album also has some on their way
          var games = state.games[b.id] = {};
          state.have[b.id].forEach(function (id, i) { games[id] = steps[i % steps.length].games; });
          if (fill === 'half') b.items(world).forEach(function (item, i) { if (i % 4 === 1) games[item.id] = steps[0].games - 1; });
        });
        var kept = JSON.stringify(state);
        tried = { fill: fill, getItem: function (k) { return k === Album.KEY ? kept : null; }, setItem: function (k, v) { kept = v; } };
      }
      return tried;
    }

    function fx(id, how) {
      return function (a, b, c) { var f = app.fx(id); if (f) f[how](a, b, c); };
    }

    // the host of the screen (screen.js)
    function host() {
      return {
        storage: fill() ? triedStorage(app.world(), fill()) : app.storage,
        el: app.el, button: app.button, closeX: app.closeX, sheetTitle: app.sheetTitle, setText: app.setText, compare: app.compare, letterBar: app.letterBar,
        sheet: function (opener) { var card = app.sheet(opener); return card; },
        over: app.over, roadAt: app.awning, world: app.world, sound: app.sound, changed: dot,
        fullBookEffect: set.fullBookEffect,
        effect: function (name, node, howMany) { var f = app.fx(name); if (f) f.burst(node, howMany); },
        balloons: fx('balloons', 'rise'), confetti: fx('confetti', 'rain'), fly: fx('flyTo', 'start'),
        hop: fx('hop', 'start'), popIn: fx('popIn', 'start')
      };
    }

    // the card on Home: a few stickers that change now and then (won ones in colour, shadows of the rest), how many
    // were found, and a yellow dot while something in the album was not looked at yet
    var got = [], missing = [], turn = 0;
    function stickers(pop) {
      home.art.textContent = '';
      for (var i = 0; i < 3; i++) {
        // every other place is for a won one, so one is always seen once there is one
        var k = turn * 3 + i, won = got.length && (k % 2 === 0 || !missing.length), list = won ? got : missing;
        if (!list.length) continue;
        var item = list[(got.length && missing.length ? Math.floor(k / 2) : k) % list.length];
        var slot = app.el('i', won ? 'got' : 'missing', home.art);
        slot.innerHTML = item.art();
        var popIn = pop && app.fx('popIn');
        if (popIn) popIn.start(slot);
      }
    }
    function dot() {
      var h = host(), state = Album.read(h.storage), fresh = state.fresh, world = h.world(), have = 0, of = 0;
      got = [];
      missing = [];
      Album.books().forEach(function (b) {
        var n = Album.count(state, b, world), mine = state.have[b.id];
        have += n.have;
        of += n.of;
        b.items(world).forEach(function (item) {
          // a shadow only of a shape: a whole picture would be a grey square
          if (mine.indexOf(item.id) >= 0) got.push(item);
          else if (b.shadow === 'shape') missing.push(item);
        });
      });
      got.reverse();
      stickers(false);
      app.setText(home.note, 'Found ' + have + ' of ' + of);
      button.classList.toggle('has-new', Object.keys(fresh).some(function (id) { return fresh[id].length; }));
    }
    // they change only while Home is looked at, and stand still for a device that asks for less motion
    setInterval(function () {
      if (document.hidden || !home.art.offsetParent || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      turn++;
      stickers(true);
    }, 10000);

    function now(more) {
      var game = { place: last.place, group: last.group, mode: last.mode };
      Object.keys(more || {}).forEach(function (k) { game[k] = more[k]; });
      return game;
    }

    // the reason names the place, or the friend
    function why(won) {
      won.forEach(function (w) { w.why = w.book.kind === 'place' ? last.placeName : w.item.name; });
      return won;
    }

    // where a theme is chosen, the won ones wear a check mark, the others an empty frame
    app.on('places', function () {
      var h = host();
      app.markPlaces(Album.wonPlaces(h.storage), 'album-has');
      app.markPlaces(Album.missingPlaces(h.storage, h.world()), 'album-missing');
    });

    app.on('screen', function (news) {
      last = news;
      var h = host();
      if (news.screen === 'ready') { early = []; counted = false; Screen.endRoad(); }
      if (['ready', 'countdown', 'play'].indexOf(news.screen) >= 0 && Album.rule(now()).rows) Screen.startRoad(h, news.place);
      else Screen.endRoad();
      if (news.screen !== 'matchEnd') Screen.close();
      dot();
    });

    // after rows are cleared the pet walks on, and at the end of the road the place is won there and then
    app.on('rows', function (news) {
      last = news;
      var h = host(), need = Album.rule(now()).rows;
      if (!need) return;
      Screen.walk(h, news.rows / need, function () {
        var done = why(Album.finish(h.storage, h.world(), now({ friends: [], road: true })));
        early = early.concat(done);
        counted = done.length > 0;
        dot();
        return done[0];
      });
    });

    app.on('finished', function (news) {
      last = news;
      var h = host(), done = why(Album.finish(h.storage, h.world(), now({ friends: news.people, won: news.won, counted: counted })));
      Screen.celebrate(h, early.concat(done));
      early = [];
      counted = false;
      dot();
    });

    dot();
  });
})();
