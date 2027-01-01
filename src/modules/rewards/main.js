/* Hidden worlds and mascots as a module (src/modules/README.md): it locks what is not yet won, gives stars for finished games and opens things. */
(function () {
  'use strict';

  globalThis.RowdyModules.add('rewards', function (app) {
    var R = globalThis.RowdyRewards, set = app.config, demo = null, box = null;
    var STAR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.5 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#FFD93D" style="stroke:var(--bottle)" stroke-width="2" stroke-linejoin="round"/></svg>';

    function on() { return app.flag('featureHiddenWorlds') && !app.flag('demoAllOpen'); }
    function locks(kind) { return on() && !(kind === 'place' ? app.flag('demoWorldsOpen') : app.flag('demoFriendsOpen')); }
    // the demo flags: a made-up state kept in memory, never the player's own
    function storage() {
      var hidden = app.flag('demoAllHidden'), extra = app.flag('demoStars') ? set.demoStars : 0;
      if (!hidden && !extra) { demo = null; return app.storage; }
      var made = hidden + ' ' + extra;
      if (!demo || demo.made !== made) {
        // like a new player, or what the player has, with the made-up stars on top
        var start = hidden ? { stars: 0, open: [], friends: [], plays: {} } : R.read(app.storage, set);
        start.stars += extra;
        var kept = JSON.stringify(start);
        demo = { made: made, getItem: function (k) { return k === R.KEY ? kept : null; }, setItem: function (k, v) { kept = v; } };
      }
      return demo;
    }
    function state() { return R.read(storage(), set); }
    function places() { return app.world().places; }
    function placeOf(id) { return places().filter(function (p) { return p.id === id; })[0]; }
    function open(place, s) { return !locks('place') || R.isOpen(set, s || state(), place, app.lang()); }

    /* ---------- the card ---------- */

    function close() {
      if (box) box.remove();
      box = null;
    }
    function card(title) {
      close();
      box = app.el('div', 'popcard rewards-card', document.body);
      var inner = app.el('div', 'popbox frame-window', box);
      inner.setAttribute('role', 'dialog');
      app.el('h2', '', inner, title);
      box.addEventListener('click', function (e) { if (e.target === box) close(); });
      return inner;
    }
    function button(parent, label, cls, press) {
      var b = app.button('btn wide ' + cls, parent, label);
      b.addEventListener('click', press);
      return b;
    }
    function stars(parent, n, cls) {
      var line = app.el('p', 'starline ' + (cls || ''), parent);
      app.el('span', '', line).textContent = n + ' ';
      app.el('i', '', line).innerHTML = STAR;
      return line;
    }
    function meter(parent, have, of) {
      app.el('i', '', app.el('span', 'meter', parent)).style.width = Math.min(1, have / of) * 100 + '%';
    }
    function picture(parent, place, shadow) {
      var pic = app.el('div', 'scene frame-window' + (shadow ? ' shadow' : ''), parent);
      pic.innerHTML = place.picture();
      return pic;
    }

    // something with a price was tapped: its shadow, the stars held, and the button when they are enough.
    // opt: { title, cost, show(inner, shadow), name, buy(), after() }
    function offer(opt) {
      var have = state().stars, inner = card(opt.title);
      opt.show(inner, true);
      stars(inner, have + ' / ' + opt.cost);
      meter(inner, have, opt.cost);
      if (have >= opt.cost) button(inner, 'Open it!', 'ink', function () {
        if (!opt.buy()) return;
        app.sound('win');
        var done = card('It is open!');
        opt.show(done);
        app.el('b', 'name', done, opt.name);
        var f = app.fx('confetti'); if (f) f.rain(90);
        button(done, 'Got it', 'ink', function () { close(); opt.after(); badge(); });
      });
      else app.el('p', 'line', inner, 'Stars left to open it: ' + (opt.cost - have));
      button(inner, 'Got it', '', close);
      app.sound('tick');
    }

    function tapPlace(place) {
      offer({ title: 'Hidden world!', cost: R.price(set, place), name: place.name, after: app.redraw,
        show: function (inner, shadow) { picture(inner, place, shadow); },
        buy: function () { return R.unlock(storage(), set, place); } });
    }

    // again() draws the choice of characters anew
    function tapFriend(friend, again) {
      offer({ title: 'Hidden friend!', cost: set.price.friend, name: friend.name, after: again,
        show: function (inner, shadow) { app.el('div', 'who' + (shadow ? ' shadow' : ''), inner).innerHTML = friend.figure(); },
        buy: function () { return R.unlockFriend(storage(), set, friend); } });
    }

    // a hidden mascot was tapped: where to play, and how far it is
    function tapMascot(m) {
      var s = state(), place = placeOf(m.place), inner = card('Hidden friend!');
      var who = app.el('div', 'who shadow', inner);
      who.innerHTML = m.figure();
      picture(inner, place, !open(place, s));
      if (!open(place, s)) app.el('p', 'line', inner, 'Open that world first: ' + place.name);
      else {
        var have = s.plays[m.place] || 0;
        app.el('p', 'line', inner, 'Games to play in ' + place.name + ': ' + (set.mascotGames - have));
        meter(inner, have, set.mascotGames);
      }
      button(inner, 'Got it', 'ink', close);
      app.sound('tick');
    }

    // the game asks, for a world or a friend: locked? Then how it looks and what a tap does
    app.lock(function (kind, id) {
      if (!locks(kind)) return null;
      if (kind === 'place') {
        var place = placeOf(id);
        if (!place || open(place)) return null;
        return {
          dress: function (node) {
            node.classList.add('locked');
            var tag = app.el('span', 'price', node);
            tag.innerHTML = STAR;
            app.el('span', '', tag).textContent = R.price(set, place);
          },
          tap: function () { tapPlace(place); }
        };
      }
      var friend = app.world().friends.filter(function (x) { return x.id === id; })[0];
      if (friend) {
        if (R.friendOpen(set, state(), friend)) return null;
        return {
          dress: function (node, face) {
            node.classList.add('locked');
            face.innerHTML = friend.figure();
            var tag = app.el('span', 'price', node);
            tag.innerHTML = STAR;
            app.el('span', '', tag).textContent = set.price.friend;
          },
          tap: function (again) { tapFriend(friend, again); }
        };
      }
      var m = app.world().mascots.filter(function (x) { return x.id === id; })[0];
      if (!m || R.mascotOpen(set, state(), m.place)) return null;
      return {
        dress: function (node, face) {
          node.classList.add('locked');
          face.innerHTML = m.figure();
        },
        tap: function () { tapMascot(m); }
      };
    });

    /* ---------- stars seen ---------- */

    function total() { return STAR + '<b>' + state().stars + '</b>'; }
    function badge() {
      app.playBadge(on() ? total() : '');
    }

    // after a game, on its card: the stars held now, and a mascot that joined
    app.on('finished', function (news) {
      if (!on()) return;
      var got = R.finish(storage(), set, news.place, news.seconds);
      var m = got.mascot && app.world().mascots.filter(function (x) { return x.place === news.place; })[0];
      if (!got.gained && !m) return;
      var html = got.gained ? '<span class="stars-held">' + total() + '</span>' : '';
      if (m) {
        var who = document.createElement('div');
        who.className = 'joined';
        app.el('span', 'who', who).innerHTML = m.figure();
        app.el('b', '', who, 'New friend!');
        html += who.outerHTML;
        var f = app.fx('confetti'); if (f) f.rain(70);
      }
      app.resultNote(html);
      badge();
    });

    app.on('screen', function (news) {
      if (news.screen !== 'matchEnd') app.resultNote('');
      close();
      badge();
    });
    app.on('places', function () {
      if (on()) app.placesNote(total());
    });
    app.on('friends', function () {
      if (on()) app.friendsNote(total());
    });

    badge();
  });
})();
