/* One window of the game on its canvas: the stack, the falling piece and what happens to them. */
(function () {
  'use strict';

  var K = globalThis.RowdyArtKit, INK = K.INK, PLAYERS = K.PLAYERS, T = K.T, Fx = K.Fx, looks = K.looks, paintSkill = K.paintSkill,
      makeCanvas = K.Gfx.kit.canvas, spriteCache = K.spriteCache,
      FULL = K.FULL, HID = K.HID, ROWS = K.ROWS, cellsOf = K.cellsOf, eyeCell = K.eyeCell, fits = K.fits,
      linkMasks = K.linkMasks, otherFace = K.otherFace, faceCells = K.faceCells;

  /* ------------------------------------------------------------------ board */

  // cols: how wide this window is (9, or the shared width in Together)
  function createBoard(canvas, cols) {
    var COLS = cols || K.COLS;
    var g = canvas.getContext('2d');
    var cache = spriteCache();
    var S = 0, dpr = 1;
    var stack = null, stackKey = '', stackBoard = null;
    var clearStart = null, riseStart = null, riseRows = 0, lookDir = 0, lookUntil = 0, lastSig = '';
    var falling = null, drawnGen = 0;
    var landed = []; // pieces that just came to rest: { start, cells, piece, rows (of a drop) }
    var landing = Fx.get('landing');
    var kept = {}; // what each skill keeps for this window: state stays, cache is emptied with the window

    // every skill that draws on a window, with what it may use
    function skillBoards(effects, now) {
      return Object.keys(looks().skill).filter(function (id) { return looks().skill[id].board; }).map(function (id) {
        var own = kept[id] || (kept[id] = { state: {}, cache: {} });
        return { board: looks().skill[id].board, c: {
          g: g, S: S, dpr: dpr, COLS: COLS, ROWS: ROWS, HID: HID, now: now, reduced: K.reduced(), ceiling: 0, T: T, makeCanvas: makeCanvas,
          paint: function (skill, x, y, size) { paintSkill(g, skill, x, y, size); },
          effect: effects[id] || null, state: own.state, cache: own.cache
        } };
      });
    }
    function forget() { Object.keys(kept).forEach(function (id) { kept[id].cache = {}; }); }

    function resize(cell, ratio) {
      dpr = ratio || 1;
      S = Math.max(4, Math.round((cell || 20) * dpr));
      canvas.width = COLS * S;
      canvas.height = ROWS * S;
      if (canvas.style) {
        canvas.style.width = (COLS * S / dpr) + 'px';
        canvas.style.height = (ROWS * S / dpr) + 'px';
      }
      cache.reset(S, dpr);
      stack = makeCanvas(COLS * S, ROWS * S);
      stackKey = '';
      forget();
      lastSig = '';
    }

    function onEvents(events, p, now) {
      if (!events) return;
      var reduced = K.reduced(), dropped = {};
      for (var i = 0; i < events.length; i++) {
        var ev = events[i];
        if (p !== null && ev.p !== p) continue; // null: the shared window hears everybody
        skillBoards({}, now).forEach(function (s) { if (s.board.event) s.board.event(ev, s.c.state, now); });
        if (ev.type === 'clear') clearStart = now;
        else if (ev.type === 'slam') dropped[ev.p] = ev.rows;
        else if (ev.type === 'lock') { if (!reduced && ev.cells) landed.push({ start: now, cells: ev.cells, piece: ev.piece, rows: dropped[ev.p] || 0 }); }
        else if (ev.type === 'move') { lookDir = ev.dx < 0 ? -1 : 1; lookUntil = now + 220; }
        else if (ev.type === 'junkLand') {
          if (!reduced && ev.cells) {
            if (!falling || now - falling.start > 20) falling = { start: now, cells: [] };
            falling.cells = falling.cells.concat(ev.cells);
          }
        } else if (ev.type === 'squeezeRow') {
          if (riseStart !== null && now - riseStart < 20) riseRows++;
          else riseRows = 1;
          riseStart = now;
        } else if (ev.type === 'spawn') { lookUntil = 0; }
        else if (ev.type === 'wipe') { falling = null; landed = []; riseStart = null; clearStart = null; }
      }
    }

    // a cell of a rival's row or of the blast; higher codes are the blocks a player drew
    function isJunk(v) {
      var CELL = globalThis.RowdyEngine.CELL;
      return v >= CELL.JUNK && v <= CELL.BLAST;
    }

    // the picture of one board cell
    function cellSprite(player, idx, mask, faceState, faces) {
      var v = player.board[idx];
      if (v === 20) return cache.brick(idx % COLS);
      if (isJunk(v)) return cache.junk(player.links ? player.links[idx] & 10 : 0);
      return cache.piece(v, mask, faces[idx] ? faceState : 0);
    }

    function drawCell(to, player, idx, mask, faceState, faces, x, y) {
      to.drawImage(cellSprite(player, idx, mask, faceState, faces), x, y);
      if (player.goods && player.goods[idx]) to.drawImage(cache.good(player.goods[idx]), x, y);
    }

    function rebuildStack(player, clearing, skip) {
      var sg = stack.getContext('2d');
      sg.clearRect(0, 0, stack.width, stack.height);
      var faces = faceCells(player, COLS);
      for (var y = HID; y < FULL; y++) {
        if (clearing[y]) continue;
        for (var x = 0; x < COLS; x++) {
          var idx = y * COLS + x;
          if (!player.board[idx] || skip[idx]) continue;
          var mask = player.links ? player.links[idx] & 15 : 0;
          if (clearing[y - 1]) mask &= ~1;
          if (clearing[y + 1]) mask &= ~4;
          drawCell(sg, player, idx, mask, 1, faces, x * S, (y - HID) * S);
        }
      }
    }

    // the window behind the blocks is plain: the two board colours
    function drawBackground() {
      g.fillStyle = T().boardA;
      g.fillRect(0, 0, COLS * S, ROWS * S);
      g.fillStyle = T().boardB;
      for (var x = 1; x < COLS; x += 2) g.fillRect(x * S, 0, S, ROWS * S);
    }

    // where a landed piece stands: its sides and top, and the feet of its lowest row, in pixels
    function footing(cells) {
      var xs = cells.map(function (c) { return c[0]; }), ys = cells.map(function (c) { return c[1]; });
      var low = Math.max.apply(null, ys);
      var feet = cells.filter(function (c) { return c[1] === low; }).map(function (c) { return c[0]; });
      return { left: Math.min.apply(null, xs) * S, right: (Math.max.apply(null, xs) + 1) * S, top: (Math.min.apply(null, ys) - HID) * S,
        footL: Math.min.apply(null, feet) * S, footR: (Math.max.apply(null, feet) + 1) * S, bottom: (low - HID + 1) * S };
    }

    // a landed piece is drawn apart from the stack while it squashes, with its dust
    function drawLanded(field, l, now, push) {
      var t = (now - l.start) / landing.MS, at = footing(l.cells), sq = landing.squash(t, l.rows > 0);
      var cx = (at.left + at.right) / 2, faces = faceCells(field, COLS);
      g.save();
      g.translate(cx, at.bottom + push);
      g.scale(sq.x, sq.y);
      g.translate(-cx, -at.bottom);
      l.cells.forEach(function (c) {
        if (c[1] < HID) return;
        var i = c[1] * COLS + c[0];
        drawCell(g, field, i, field.links ? field.links[i] & 15 : 0, 1, faces, c[0] * S, (c[1] - HID) * S);
      });
      g.restore();
      if (!l.rows) return;
      landing.lines(g, at.left, at.right, at.top, S, l.rows, t, T().ghost);
      landing.dust(g, at.footL, at.footR, at.bottom + push, S, t, INK);
    }

    // Together: a ring in the owner's colour round the falling piece
    function drawOwner(cells, masks, piece, who) {
      var lw = Math.max(2 * dpr, Math.round(S * 0.16));
      [[INK, lw + 2 * dpr], [PLAYERS[who].color, lw]].forEach(function (ring) {
        g.fillStyle = ring[0];
        var w = ring[1];
        cells.forEach(function (c, i) {
          var x = (piece.x + c[0]) * S, y = (piece.y + c[1] - HID) * S;
          if (!(masks[i] & 1)) g.fillRect(x - w / 2, y - w / 2, S + w, w);
          if (!(masks[i] & 4)) g.fillRect(x - w / 2, y + S - w / 2, S + w, w);
          if (!(masks[i] & 8)) g.fillRect(x - w / 2, y - w / 2, w, S + w);
          if (!(masks[i] & 2)) g.fillRect(x + S - w / 2, y - w / 2, w, S + w);
        });
      });
    }

    // a flat shadow on whatever the piece will come to rest on, one strip per column
    function drawShadow(cells, px, gy) {
      var low = {}, h = Math.max(3 * dpr, Math.round(S * 0.24));
      cells.forEach(function (c) { if (low[c[0]] === undefined || c[1] > low[c[0]]) low[c[0]] = c[1]; });
      g.fillStyle = T().ghost;
      Object.keys(low).forEach(function (k) {
        var col = +k, x = (px + col) * S, y = (gy + low[k] - HID + 1) * S - h;
        var l = low[col - 1] === low[k] ? 0 : Math.round(S * 0.12), r = low[col + 1] === low[k] ? 0 : Math.round(S * 0.12);
        g.fillRect(x + l, y, S - l - r, h);
      });
    }

    function draw(match, p, now, opts) {
      if (!S || !match || !match.players || !match.players[p]) return false;
      var reduced = K.reduced(), generation = K.version();
      var player = match.players[p], field = match.shared || player;
      var owners = match.shared ? match.players : [player];
      var effects = (!match.shared && player.effects) || {};
      var shadowForAll = !!(opts && opts.ghost); // the tutorial; in a game only a player on Easy has a shadow
      cache.reset(S, dpr);
      if (drawnGen !== generation) { drawnGen = generation; stackKey = ''; forget(); lastSig = ''; }
      var clearing = {}, i, y, x;
      var rows = field.clearRows || [];
      var isClearing = rows.length > 0 && (!!match.shared || player.state === 'clearing');
      if (isClearing) for (i = 0; i < rows.length; i++) clearing[rows[i]] = 1;

      var prog = 0;
      if (isClearing) {
        var base = Math.max(0, Math.min(1, (18 - field.timer) / 18));
        prog = clearStart === null ? base : Math.max(base, Math.min(base + 1 / 18, (now - clearStart) / 300));
        prog = Math.max(0, Math.min(1, prog));
      }

      var rise = 0;
      if (riseStart !== null) {
        var t = (now - riseStart) / 120;
        if (reduced || t >= 1 || t < 0) riseStart = null;
        else rise = Math.round(riseRows * S * (1 - t) * (1 - t));
      }
      // junk that just landed is drawn on its way down
      var fallT = falling ? (now - falling.start) / 260 : 1;
      if (fallT >= 1 || fallT < 0 || isClearing) falling = null;
      // a landing ends early when its cells go: a cleared row, a risen floor, another skill
      landed = landed.filter(function (l) {
        return !isClearing && !rise && now >= l.start && now - l.start < landing.MS &&
          l.cells.every(function (c) { return field.board[c[1] * COLS + c[0]] === l.piece; });
      });
      var skip = {}, push = 0;
      if (falling) falling.cells.forEach(function (c) { skip[c[1] * COLS + c[0]] = 1; });
      landed.forEach(function (l) {
        l.cells.forEach(function (c) { skip[c[1] * COLS + c[0]] = 1; });
        if (l.rows) push = Math.max(push, Math.round(landing.nudge((now - l.start) / landing.MS) * S));
      });
      var skills = skillBoards(effects, now), ceiling = 0, skillSig = [], moving = false;
      skills.forEach(function (s) {
        var state = s.board.step(s.c);
        skillSig.push(state.sig);
        moving = moving || state.moving;
        ceiling = Math.max(ceiling, s.c.ceiling);
      });
      skills.forEach(function (s) { s.c.ceiling = ceiling; });
      function layer(name, a, b, c) { skills.forEach(function (s) { if (s.board[name]) s.board[name](s.c, a, b, c); }); }
      var look = lookUntil > now ? lookDir : 0;
      var pieces = owners.map(function (o) { return o.piece; });
      var sig = [generation, shadowForAll, owners.map(function (o) { return o.easy ? 1 : 0; }).join(''), match.seed, p, field.boardRev, isClearing ? rows.join('.') : '',
        pieces.map(function (q) { return q ? [q.type, q.rot, q.x, q.y, q.good ? q.good.id + q.good.cell : ''].join(':') : ''; }).join(';'),
        skillSig.join(), look, S].join('|');
      var animating = isClearing || falling !== null || landed.length > 0 || rise > 0 || riseStart !== null || moving;
      if (!animating && sig === lastSig && stackBoard === field.board) return look !== 0;
      lastSig = animating ? '' : sig;

      var key = [match.seed, p, field.boardRev, isClearing ? rows.join('.') : '', falling ? falling.start : '', landed.map(function (l) { return l.start; }).join(), S].join('|');
      if (key !== stackKey || stackBoard !== field.board) {
        stackKey = key;
        stackBoard = field.board;
        rebuildStack(field, clearing, skip);
      }

      drawBackground();
      if (rise > 0) g.drawImage(stack, 0, rise);
      else g.drawImage(stack, 0, push);
      landed.forEach(function (l) { drawLanded(field, l, now, push); });
      if (falling) falling.cells.forEach(function (c) {
        var at = c[1] * COLS + c[0], deep = c[1] - HID + 1;
        if (isJunk(field.board[at])) g.drawImage(cellSprite(field, at, 0, 0, {}), c[0] * S, Math.round((deep * fallT * fallT - 1) * S));
      });

      if (isClearing) {
        var faces = faceCells(field, COLS);
        for (i = 0; i < rows.length; i++) {
          y = rows[i];
          if (y < HID) continue;
          if (reduced && prog > 0.5) continue;
          var off = Math.round(Fx.get('rowSlide').cells(prog, i, COLS, reduced) * S);
          for (x = 0; x < COLS; x++) {
            var idx = y * COLS + x;
            if (!field.board[idx]) continue;
            var mask = field.links ? field.links[idx] & 15 : 0;
            if (!clearing[y - 1]) mask &= ~1;
            if (!clearing[y + 1]) mask &= ~4;
            drawCell(g, field, idx, mask, 5, faces, x * S + off, (y - HID) * S);
          }
        }
      }

      // a ceiling that has come down: rows of the same ledge the risen floor is made of
      var roof = field.ceiling || 0;
      for (y = 0; y < roof; y++) for (x = 0; x < COLS; x++) g.drawImage(cache.brick(x), x * S, y * S);
      if (roof) {
        g.fillStyle = INK;
        g.fillRect(0, roof * S - Math.max(2, Math.round(S * 0.14)), COLS * S, Math.max(2, Math.round(S * 0.14)));
      }

      layer('pile');

      // danger: stack within four rows of the top of the window
      var danger = false;
      for (i = 0; i < 8 * COLS && !danger; i++) if (field.board[i] && !clearing[(i / COLS) | 0]) danger = true;
      if (danger && player.alive !== false) {
        var dw = Math.max(2, Math.round(S * 0.12));
        var dy = Math.max(2, Math.round(S * 0.16));
        g.fillStyle = INK;
        for (x = 0; x < COLS * S; x += S) g.fillRect(Math.round(x + S * 0.2), dy, Math.round(S * 0.6), dw);
      }

      owners.forEach(function (owner, who) {
        var piece = owner.piece;
        if (!piece) return;
        var cells = cellsOf(piece.type, piece.rot);
        var masks = linkMasks(cells);
        var gy = piece.y;
        while (fits(field, cells, piece.x, gy + 1, COLS)) gy++;
        if ((shadowForAll || owner.easy) && gy !== piece.y) drawShadow(cells, piece.x, gy);
        layer('piece', cells, piece.x, piece.y);
        var fi = eyeCell(piece.type);
        var fs = look < 0 ? 3 : look > 0 ? 4 : 2;
        var gc = piece.good ? piece.good.cell : -1;
        if (gc === fi) fi = otherFace(masks, cells, fi);
        for (i = 0; i < cells.length; i++) {
          var cx = (piece.x + cells[i][0]) * S, cy = (piece.y + cells[i][1] - HID) * S;
          g.drawImage(cache.piece(piece.type, masks[i], i === fi ? fs : 0), cx, cy);
          if (i === gc) g.drawImage(cache.good(piece.good.id), cx, cy);
        }
        if (match.shared) drawOwner(cells, masks, piece, who);
      });

      layer('over');
      layer('top');

      return animating || look !== 0;
    }

    return { resize: resize, onEvents: onEvents, draw: draw };
  }

  K.createBoard = createBoard;
})();
