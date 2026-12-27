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
    if (pl.alive && (mode === 'battle' || mode === 'potato')) {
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

  function renderHud(mod) {
    var m = session.match, pl = m.players[mod.p], c = mod.cache, shared = m.shared;
    var wins = session.wins[mod.p], refit = false;
    var score = points(shared ? m.score : pl.score);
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
    var have = Math.max(0, (shared ? shared.lives : pl.lives) || 0), slots = Math.max(m.hearts || 3, have);
    if (c.lives !== have + '/' + slots) {
      var was = c.lives === undefined ? have : parseInt(c.lives, 10);
      c.lives = have + '/' + slots;
      refit = true;
      mod.lives.textContent = '';
      for (var h = 0; h < slots; h++) {
        var heart = svg(mod.lives, icon(h < have ? 'heart' : 'heartEmpty', 26));
        if (h >= have && h < was) heart.classList.add('broke');
      }
      ariaLabel(mod.lives, have + (have === 1 ? ' life' : ' lives'));
    }
    renderPocket(mod);
    if (mod.pots && c.wins !== wins) {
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
        refit = true;
        mod.tgtSym.textContent = '';
        if (t >= 0) svg(mod.tgtSym, Art.symbol(t, 15)).classList.add('badge', 'from' + t);
        show(mod.tgt, t >= 0);
        hoverText(mod.tgt, t >= 0 ? 'Aiming at ' + who(t) : '');
      }
    }
    var next = pl.next.join(',') + JSON.stringify(pl.nextGoods || '') + '|' + Art.version();
    if (c.next !== next) { c.next = next; mod.nextArt.draw(pl.alive ? pl.next.slice(0, settings.nexts) : [], pl.alive ? pl.nextGoods.slice(0, settings.nexts) : undefined); }
    if (refit) fitHead(mod);
    if (mod.chips.length) {
      var mask = session.input.heldMask(mod.p);
      if (c.held !== mask) {
        c.held = mask;
        mod.chips.forEach(function (chip) { setClass(chip.node, 'on', (mask & chip.action) !== 0); });
      }
    }
  }

  // what hangs over a window: rows on the way, the potato, the clock, the warning
  function renderOver(mod) {
    var m = session.match, pl = m.players[mod.p];
    if (mod.clock && pl.clock !== null) {
      var text = fmtClock(Math.max(0, pl.clock));
      if (mod.cache.clock !== text) { mod.cache.clock = text; mod.clock.textContent = text; setClass(mod.clock, 'low', pl.clock < 600); }
    }
    renderComing(mod);
    show(mod.squeeze, mod.squeezeUntil > ui.clock && pl.alive && ui.screen === 'play' && !ui.paused);
  }

  // drop things from the head until what is left fits
  var SQUEEZE = ['compact', 'shortlv', 'nobadge', 'tinypots', 'smallhearts', 'notgt', 'nopots', 'noname', 'nolevel'];
  function fitHead(mod) {
    var head = mod.head;
    SQUEEZE.forEach(function (c) { head.classList.remove(c); });
    head.classList.add('measuring'); // a heart that is breaking is drawn large; do not squeeze for it
    if (mod.level.parentNode === mod.r1) mod.r2.insertBefore(mod.level, mod.stats[0].nextSibling);
    function over() {
      if (head.scrollWidth > head.clientWidth + 1 || head.scrollHeight > head.clientHeight + 1) return true;
      return mod.rows.some(function (r) { return r.clientWidth > 0 && r.scrollWidth > r.clientWidth + 1; });
    }
    for (var i = 0; i < SQUEEZE.length && over(); i++) {
      // before the level is given up, it tries the line with the lives
      if (SQUEEZE[i] === 'nolevel' && mod.level.parentNode === mod.r2) {
        mod.r1.appendChild(mod.level);
        if (!over()) break;
      }
      head.classList.add(SQUEEZE[i]);
    }
    head.classList.remove('measuring');
    setClass(mod.root, 'sym-away', head.classList.contains('nobadge'));
  }

  function render(now) {
    if (!session || !session.match || !layout || !layout.ok) return;
    var m = session.match;
    var view = m;
    if (ui.screen === 'ready') {
      view = Object.assign({}, m, { players: m.players.map(function (pl) { return Object.assign({}, pl, { piece: null }); }) });
    }
    session.mods.forEach(renderHud);
    session.screens.forEach(function (mod) {
      renderOver(mod);
      var field = m.shared || m.players[mod.p];
      var who_ = m.shared ? m.players : [m.players[mod.p]];
      var sig = (view === m ? '' : 'ready|') + field.boardRev + '|' + Art.version() + '|' + who_.map(function (pl) {
        var pc = pl.piece, e = pl.effects;
        return pl.state + (pc ? pc.type + ',' + pc.rot + ',' + pc.x + ',' + pc.y : '') + '|' + (e.cloud ? 'c' : '') + (e.press ? e.press.rows : '') +
          (e.rush ? 'r' : '') + (pl.alive ? 1 : 0) + (m.tick < pl.shieldUntil ? 's' : '');
      }).join(';');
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
