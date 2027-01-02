/* Rowdy bot: the computer in the other window. It only presses the same buttons a person has.
 * think(match, p, brain) is called once a tick, before the engine's step, and returns {held, pressed, use}.
 * brain is a plain object the caller keeps; start with { level: 'normal' }. */
(function () {
  'use strict';

  var root = typeof globalThis !== 'undefined' ? globalThis : window;
  // the four levels come from src/balance/balance.json (explained in the README next to it); here they are in ticks
  function levelsOf(balance) {
    var out = {};
    Object.keys(balance.computer).forEach(function (name) {
      var from = balance.computer[name], to = {};
      Object.keys(from).forEach(function (k) {
        to[k] = Array.isArray(from[k]) ? from[k].map(function (s) { return Math.max(1, Math.round(s * 60)); }) : k === 'notice' ? Math.round(from[k] * 60) : from[k];
      });
      out[name] = to;
    });
    return out;
  }
  var LEVELS = levelsOf(root.RowdyBalance || require('../balance/read.js').load());

  // cheap noise that repeats for the same match, so a round can be replayed
  function noise(a, b, c) {
    var t = Math.imul(a ^ (b * 374761393), 668265263) ^ Math.imul(c + 1, 1274126177);
    t = Math.imul(t ^ (t >>> 13), 1103515245);
    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  }

  // the board after a piece lands, with its full rows gone
  function land(E, W, board, cells, x, y) {
    var b = board.slice(), rows = 0, i, cx, cy;
    for (i = 0; i < cells.length; i++) b[(y + cells[i][1]) * W + x + cells[i][0]] = 1;
    for (cy = E.H - 1; cy >= 0; cy--) {
      var n = 0;
      for (cx = 0; cx < W; cx++) if (b[cy * W + cx] !== 0 && b[cy * W + cx] !== E.CELL.SOLID) n++;
      if (n === W) { rows++; b.splice(cy * W, W); for (i = 0; i < W; i++) b.unshift(0); cy++; }
    }
    return { board: b, rows: rows };
  }

  // how good the pile looks: low, flat, no covered gaps
  function judge(E, W, b) {
    var H = E.H, tall = 0, sum = 0, gaps = 0, rough = 0, last = -1;
    for (var cx = 0; cx < W; cx++) {
      var top = 0;
      while (top < H && b[top * W + cx] === 0) top++;
      for (var cy = top + 1; cy < H; cy++) if (b[cy * W + cx] === 0) gaps++;
      var h = H - top;
      sum += h;
      tall = Math.max(tall, h);
      if (last >= 0) rough += Math.abs(h - last);
      last = h;
    }
    return -sum * 0.51 - gaps * 5 - rough * 1.8 - (tall > H - E.HIDDEN - 4 ? tall * 3 : 0);
  }

  function height(E, W, b) {
    for (var i = 0; i < b.length; i++) if (b[i] !== 0) return E.H - Math.floor(i / W);
    return 0;
  }

  // every spot a piece can be dropped into from row y0
  function spots(E, W, board, type, y0, ceiling) {
    var field = { board: board, cols: W, ceiling: ceiling }, list = [];
    if (ceiling) y0 = Math.max(y0, E.HIDDEN + ceiling); // a lower ceiling leaves no room above
    for (var rot = 0; rot < 4; rot++) {
      var cells = E.cellsOf(type, rot);
      for (var x = -3; x < W; x++) {
        var y = y0;
        if (E.collides(field, type, rot, x, y)) continue;
        while (!E.collides(field, type, rot, x, y + 1)) y++;
        list.push({ rot: rot, x: x, y: y, cells: cells });
      }
    }
    return list;
  }

  // the best spot, and how close the second best came (a close call takes a person longer)
  function choose(E, match, p, level, wobble) {
    var me = match.players[p], piece = me.piece, field = match.shared || me, W = field.cols || E.W;
    var pay = function (rows) { return rows * 7.6 + (rows > 1 ? (rows - 1) * (rows - 1) * level.greed : 0); };
    var list = spots(E, W, field.board, piece.type, piece.y, field.ceiling);
    list.forEach(function (s) {
      var after = land(E, W, field.board, s.cells, s.x, s.y);
      s.board = after.board;
      s.paid = pay(after.rows);
      s.score = s.paid + judge(E, W, after.board) - Math.min(s.rot, 4 - s.rot) * 0.1 + wobble * noise(match.seed + p, me.stats.pieces, s.rot * 32 + s.x);
    });
    list.sort(function (a, b) { return b.score - a.score; });
    if (level.next && me.next.length) {
      list = list.slice(0, 7);
      list.forEach(function (s) {
        var best = -999;
        spots(E, W, s.board, me.next[0], 0, field.ceiling).forEach(function (t) {
          var after = land(E, W, s.board, t.cells, t.x, t.y);
          best = Math.max(best, pay(after.rows) + judge(E, W, after.board));
        });
        s.score = s.paid + best;
      });
      list.sort(function (a, b) { return b.score - a.score; });
    }
    if (!list.length) return null;
    return { rot: list[0].rot, x: list[0].x, close: list.length > 1 && list[0].score - list[1].score < 1.5 };
  }

  // which pocket slot it would tap now, from what it can see; -1 for none
  function wantsSkill(E, match, me, level) {
    var field = match.shared || me, pocket = field.pocket, W = field.cols || E.W;
    var tall = height(E, W, field.board);
    var full = pocket.length >= 3;
    for (var i = 0; i < pocket.length; i++) {
      var id = pocket[i], skill = E.SKILLS.filter(function (s) { return s.id === id; })[0];
      if (!skill) continue;
      if (skill.bot) { // the skill says itself when
        if (skill.bot(level, { match: match, me: me, tall: tall, full: full })) return i;
      } else if (skill.target === 'rival') { // once on a rival who does not have it yet
        var rival = me.target === null ? null : match.players[me.target];
        if (rival && !rival.effects[id]) return i;
      }
    }
    return -1;
  }

  function think(match, p, brain) {
    var E = root.RowdyEngine, A = E.ACTION, me = match.players[p], out = { held: 0, pressed: 0, use: null };
    var level = LEVELS[brain.level] || LEVELS.normal;
    if (!me || !me.alive || !me.piece) { brain.piece = -1; return out; }
    var field = match.shared || me, W = field.cols || E.W;
    var piece = me.piece, n = me.stats.pieces;
    var luck = function (salt) { return noise(match.seed + p * 7919, n, salt); };
    var span = function (range, salt) { return Math.round((range[0] + (range[1] - range[0]) * luck(salt)) * brain.mood); };

    if (brain.piece !== n || brain.rev !== field.boardRev || brain.seed !== match.seed) {
      var fresh = brain.piece !== n || brain.seed !== match.seed, tall = height(E, W, field.board);
      brain.piece = n; brain.rev = field.boardRev; brain.seed = match.seed;
      // a tall pile makes everybody but the best hurry and misjudge
      var scared = tall > E.H - E.HIDDEN - 6 && level.wobble > 0;
      brain.mood = scared ? 0.75 : 1;
      var blind = 0; // what a skill on it takes from its judgement
      E.SKILLS.forEach(function (s) { if (s.wobble && me.effects[s.id]) blind += s.wobble(level); });
      brain.goal = choose(E, match, p, level, level.wobble * (scared ? 1.4 : 1) + blind);
      brain.tries = 0;
      brain.step = 0;
      brain.sure = false;
      brain.slide = brain.again = 0;
      brain.down = false;
      if (fresh) {
        brain.wait = span(level.look, 901);
        if (brain.goal && brain.goal.close) brain.wait = Math.round(brain.wait * 1.35);
        if (n < 2) brain.wait += level.look[0];                       // finding its feet
        if (luck(902) < level.dream) brain.wait += 30 + Math.round(40 * luck(903)); // looking out of the window
        brain.turnFirst = luck(904) < 0.6;
        brain.over = luck(905) < level.slip ? 1 : 0;
        if (brain.goal && luck(906) < level.miss) brain.goal.x += luck(907) < 0.5 ? -1 : 1;
        brain.slams = luck(908) < level.slam;
      }
    }

    // a skill is used after a moment, not at once
    var slot = wantsSkill(E, match, me, level);
    brain.alarm = slot >= 0 ? (brain.alarm || 0) + 1 : 0;
    if (brain.alarm > level.notice) { brain.alarm = -60; out.use = slot; return out; }
    var side = function (right) { return right ? A.RIGHT : A.LEFT; };

    // Down stays held until the piece has landed
    if (brain.down) { out.held = A.SOFT; return out; }

    var goal = brain.goal;
    if (!goal) { out.pressed = A.SLAM; return out; }
    // a long way to go: keep the key down and let go on arrival
    if (brain.slide) {
      var there = brain.slide > 0 ? piece.x >= goal.x : piece.x <= goal.x;
      if (!there && brain.slid++ < 40 && brain.slidFor === n) { out.held = side(brain.slide > 0); return out; }
      brain.slide = 0;
      brain.wait = span(level.press, 40 + brain.step++);
      return out;
    }
    if (--brain.wait > 0) return out;
    brain.wait = span(level.press, 10 + brain.step++);

    var turn = (goal.rot - piece.rot + 4) % 4, way = goal.x - piece.x;
    if (++brain.tries > 22) { out.pressed = A.SLAM; return out; } // stuck: let it go
    if (turn && (brain.turnFirst || !way)) { out.pressed = turn === 3 ? A.TURNL : A.TURN; return out; }
    if (way) {
      out.pressed = side(way > 0);
      if (level.hold && Math.abs(way) > 2) {
        out.held = out.pressed;
        brain.slide = way > 0 ? 1 : -1;
        brain.slid = 0;
        brain.slidFor = n;
      } else if (Math.abs(way) === 1 && brain.over) { // one too many, and back again
        brain.over = 0;
        brain.wait = 1 + (level.press[0] >> 1);
        brain.again = out.pressed;
      }
      return out;
    }
    if (brain.again) { out.pressed = brain.again; brain.again = 0; brain.wait = level.press[1] + 4; return out; }
    if (turn) { out.pressed = turn === 3 ? A.TURNL : A.TURN; return out; }
    if (!brain.sure) { brain.sure = true; brain.wait = span(level.check, 950); return out; }
    if (brain.slams) { out.pressed = A.SLAM; return out; }
    brain.down = true;
    out.pressed = out.held = A.SOFT;
    return out;
  }

  var RowdyBot = { think: think, LEVELS: Object.keys(LEVELS), use: function (balance) { LEVELS = levelsOf(balance); } };
  root.RowdyBot = RowdyBot;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyBot;
})();
