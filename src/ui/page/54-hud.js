/* score, lives, items, warnings */

  /* ================= HUD: only write what changed ================= */

  function inFlight(p, kind) {
    var n = 0;
    session.flights.forEach(function (f) { if (f.to === p && f.kind === kind) n += f.n; });
    return n;
  }

  function fmtClock(ticks) {
    if (ticks < 600) return (Math.floor(ticks / 6) / 10).toFixed(1);
    var s = Math.ceil(ticks / 60);
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }

  function renderComing(mod) {
    var m = session.match, pl = m.players[mod.p], mode = m.mode, key = '', data = null;
    if (pl.alive && (mode === 'junk' || mode === 'potato')) {
      var rows = [];
      pl.queue.forEach(function (q) { for (var i = 0; i < q.rows; i++) rows.push(q.from); });
      var shown = Math.max(0, rows.length - inFlight(mod.p, 'junk'));
      rows = rows.slice(0, shown);
      var bomb = m.bomb && m.bomb.live && m.bomb.holder === mod.p && !inFlight(mod.p, 'bomb');
      if (bomb) { data = { bomb: Math.ceil(m.bomb.fuse / 60) }; key = 'b' + data.bomb; }
      else if (rows.length) { data = { rows: rows }; key = 'r' + rows.join(','); }
    }
    if (mod.cache.coming === key) return;
    mod.cache.coming = key;
    mod.coming.textContent = '';
    mod.coming.removeAttribute('title');
    if (!data) return;
    if (data.rows) {
      data.rows.slice(0, 8).forEach(function (from) {
        var box = el('i', 'box ' + (from === null ? 'from-bomb' : 'from' + from), mod.coming);
        el('i', 'tape', box);
      });
      if (data.rows.length > 8) el('b', 'many', mod.coming, String(data.rows.length));
      hoverText(mod.coming, data.rows.length + (data.rows.length === 1 ? ' row' : ' rows') + ' on the way');
    } else {
      var potato = el('span', 'potato', mod.coming);
      svg(potato, Art.icon('bomb', 24));
      el('b', '', potato, String(data.bomb));
      hoverText(mod.coming, 'You have the potato');
    }
  }

  // pranks: the one in force on the left of the awning, the one on its way on the right; never over the board
  function renderPranks(mod) {
    var m = session.match, pl = m.players[mod.p];
    var now = pl.alive ? pl.prank : null;
    var next = pl.alive && pl.prankNext && !inFlight(mod.p, 'prank') ? pl.prankNext : null;
    var key = (now ? now.id + (now.id === 'clunkers' ? now.left : '') : '') + '|' + (next ? next.id + next.from : '');
    if (mod.cache.coming !== key) {
      mod.cache.coming = key;
      mod.cache.bar = null;
      mod.bar = null;
      mod.coming.textContent = '';
      if (now) {
        var sign = el('span', 'sign ' + now.id, mod.coming);
        var top = el('span', 'sign-top', sign);
        svg(top, Art.icon(now.id, 15));
        el('b', '', top, PRANKS[now.id] + (now.id === 'clunkers' && now.left !== null ? ' ' + now.left : ''));
        if (now.end !== null && now.end !== undefined) mod.bar = el('i', 'shrink', el('span', 'track', sign));
        hoverText(sign, now.id === 'flip' ? 'Left and right are swapped' : PRANKS[now.id]);
      }
      if (next) {
        var wait = el('span', 'waiting from' + next.from, mod.coming);
        svg(wait, Art.icon(next.id, 17));
        svg(wait, Art.symbol(next.from, 11)).classList.add('badge', 'from' + next.from);
        hoverText(wait, PRANKS[next.id] + ' from ' + who(next.from) + ' is on its way');
      }
    }
    if (now && mod.bar) {
      var part = clamp(Math.round(100 * (now.end - m.tick) / Math.max(1, now.total)), 0, 100);
      if (mod.cache.bar !== part) {
        mod.cache.bar = part;
        mod.bar.style.transform = 'scaleX(' + part / 100 + ')';
      }
    }
  }

  function renderHud(mod) {
    var m = session.match, pl = m.players[mod.p], c = mod.cache;
    var wins = session.wins[mod.p], refit = false;
    var score = points(pl.score);
    if (c.score !== score) {
      refit = c.score === undefined || c.score.length !== score.length;
      c.score = score;
      mod.score.textContent = score;
    }
    var faster = session.fasterUntil > ui.clock;
    var level = (m.level || 0) + 1 + (faster ? '!' : '');
    if (c.level !== level) {
      c.level = level;
      refit = true;
      mod.levelNum.textContent = (m.level || 0) + 1;
      ariaLabel(mod.level, 'Level ' + ((m.level || 0) + 1));
      setClass(mod.level, 'is-faster', faster);
    }
    var have = pl.lives || 0, slots = Math.max(session.settings.lives, have);
    if (c.lives !== have + '/' + slots) {
      c.lives = have + '/' + slots;
      refit = true;
      mod.lives.textContent = '';
      for (var h = 0; h < slots; h++) svg(mod.lives, icon(h < have ? 'heart' : 'heartEmpty', 14));
      ariaLabel(mod.lives, have + (have === 1 ? ' life' : ' lives'));
      show(mod.lives, slots > 0);
    }
    if (mod.cherries) {
      var got = (pl.cherries || 0) % CHERRIES;
      if (c.cherries !== got) {
        c.cherries = got;
        mod.dots.forEach(function (d, i) { setClass(d, 'on', i < got); });
        ariaLabel(mod.cherries, got + ' of ' + CHERRIES + ' cherries');
      }
    }
    renderPocket(mod, pl);
    if (c.wins !== wins) {
      c.wins = wins;
      refit = true;
      mod.potSpans.forEach(function (span, i) { span.innerHTML = Art.icon(i < wins ? 'bloom' : 'pot', 17); });
      mod.potNum.textContent = wins + '/' + session.settings.rounds;
      ariaLabel(mod.pots, wins + ' of ' + session.settings.rounds + ' rounds won');
    }
    if (mod.tgt) {
      var t = pl.alive && pl.target !== null ? pl.target : -1;
      if (c.target !== t) {
        c.target = t;
        mod.tgtSym.textContent = '';
        if (t >= 0) svg(mod.tgtSym, Art.symbol(t, 15)).classList.add('badge', 'from' + t);
        hoverText(mod.tgt, t >= 0 ? 'Aiming at ' + who(t) : '');
      }
    }
    if (mod.clock && pl.clock !== null) {
      var text = fmtClock(Math.max(0, pl.clock));
      if (c.clock !== text) { c.clock = text; mod.clock.textContent = text; setClass(mod.clock, 'low', pl.clock < 600); }
    }
    var next = pl.next.join(',') + JSON.stringify(pl.nextGoods || '');
    if (c.next !== next) { c.next = next; mod.nextArt.draw(pl.alive ? pl.next.slice(0, settings.nexts) : [], pl.alive ? pl.nextGoods.slice(0, settings.nexts) : undefined); }
    if (refit) fitHead(mod);
    if (m.mode === 'pranks') renderPranks(mod);
    else renderComing(mod);
    var squeezing = mod.squeezeUntil > ui.clock && pl.alive && ui.screen === 'play' && !ui.paused;
    show(mod.squeeze, squeezing);
    if (mod.chips.length) {
      var mask = session.input.heldMask(mod.p);
      if (c.held !== mask) {
        c.held = mask;
        mod.chips.forEach(function (chip) { setClass(chip.node, 'on', (mask & chip.action) !== 0); });
      }
    }
  }

  function renderPocket(mod, pl) {
    var c = mod.cache, ready = ui.screen === 'ready';
    var pocket = pl.alive && pl.pocket ? pl.pocket : [];
    var key = pocket.join(',') + (ready ? '|r' : '');
    if (c.pocket === key) return;
    c.pocket = key;
    var first = GOODS[pocket[0]], second = GOODS[pocket[1]];
    var says = first ? 'Use ' + GOOD_NAMES[first].toLowerCase() + (second ? ', then ' + GOOD_NAMES[second].toLowerCase() : '') : 'No item yet';
    if (mod.buttons.item) {
      mod.itemBig.innerHTML = first ? icon(first, 28) : '';
      mod.itemSmall.innerHTML = second ? icon(second, 16) : '';
      setText(mod.itemLbl, ready ? 'Use item' : first ? GOOD_NAMES[first] : 'Item');
      setClass(mod.buttons.item, 'empty', !first && !ready);
      setClass(mod.buttons.item, 'none', !first);
      setClass(mod.buttons.item, 'ready', ready);
      ariaLabel(mod.buttons.item, who(mod.p) + ' use item. ' + says);
    }
    mod.chips.forEach(function (chip) {
      if (chip.name !== 'USE') return;
      chip.pic.innerHTML = first ? icon(first, 15) + (second ? icon(second, 11) : '') : icon('box', 13);
      setText(chip.word, ready ? 'Use item' : 'Item');
      setClass(chip.node, 'empty', !first && !ready);
      hoverText(chip.node, says);
    });
    if (mod.mini) {
      mod.mini.innerHTML = first ? icon(first, 15) + (second ? icon(second, 11) : '') : '';
      hoverText(mod.mini, says);
    }
  }

  // drop things from the head until what is left fits, the cherry counter first
  var SQUEEZE = ['nocherry', 'compact', 'shortlv', 'nobadge', 'noname', 'tinypots', 'notgt'];
  function fitHead(mod) {
    var head = mod.head;
    SQUEEZE.forEach(function (c) { head.classList.remove(c); });
    if (mod.level.parentNode === mod.r1) mod.r2.insertBefore(mod.level, mod.stats[0].nextSibling);
    function over() {
      if (head.scrollWidth > head.clientWidth + 1 || head.scrollHeight > head.clientHeight + 1) return true;
      return mod.rows.some(function (r) { return r.clientWidth > 0 && r.scrollWidth > r.clientWidth + 1; });
    }
    for (var i = 0; i < SQUEEZE.length && over(); i++) head.classList.add(SQUEEZE[i]);
    // the narrowest heads: the level goes up beside the lives
    if (mod.level.parentNode === mod.r2 && over()) mod.r1.appendChild(mod.level);
    setClass(mod.root, 'sym-away', head.classList.contains('nobadge'));
  }

  function render(now) {
    if (!session || !session.match || !layout || !layout.ok) return;
    var m = session.match;
    var view = m;
    if (ui.screen === 'ready') {
      view = Object.assign({}, m, { players: m.players.map(function (pl) { return Object.assign({}, pl, { piece: null }); }) });
    }
    session.mods.forEach(function (mod) {
      renderHud(mod);
      var pl = m.players[mod.p], pc = pl.piece;
      var sig = (view === m ? '' : 'ready|') + pl.boardRev + '|' + pl.state + '|' +
        (pc ? pc.type + ',' + pc.rot + ',' + pc.x + ',' + pc.y + (pc.tnt ? 't' : '') + (pc.good ? 'g' : '') : '') +
        '|' + (pl.prank ? pl.prank.id : '') + '|' + (pl.alive ? 1 : 0) + '|' + (m.tick < pl.shieldUntil ? 's' : '');
      if (mod.dirty || mod.animating || mod.sig !== sig) {
        mod.sig = sig;
        mod.dirty = false;
        mod.animating = !!mod.board.draw(view, mod.p, now, { ghost: settings.ghost });
      }
    });
    if (fx) {
      if (session.fxLive || session.flights.length) session.fxLive = !!fx.draw(now);
    }
  }
