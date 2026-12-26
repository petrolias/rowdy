/* Rowdy bot: the computer in the other window. It only presses the same buttons a person has.
 * think(match, p, brain) is called once a tick, before the engine's step, and returns {held, pressed}.
 * brain is a plain object the caller keeps; start with {}. */
(function () {
  'use strict';

  var root = typeof globalThis !== 'undefined' ? globalThis : window;
  // ticks before it starts moving a piece, ticks between two presses, how far off its judgement may be
  var PACE = { normal: { look: 20, press: 8, wobble: 1.2 }, easy: { look: 40, press: 14, wobble: 5 } };

  // cheap noise that repeats for the same match, so a round can be replayed
  function noise(a, b, c) {
    var t = Math.imul(a ^ (b * 374761393), 668265263) ^ Math.imul(c + 1, 1274126177);
    t = Math.imul(t ^ (t >>> 13), 1103515245);
    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  }

  // how good the pile looks: low, flat, no covered gaps, rows completed
  function judge(E, board, cells, x, y) {
    var W = E.W, H = E.H, b = board.slice(), rows = 0, tall = 0, sum = 0, gaps = 0, rough = 0, last = -1, i, cx, cy;
    for (i = 0; i < cells.length; i++) b[(y + cells[i][1]) * W + x + cells[i][0]] = 1;
    for (cy = H - 1; cy >= 0; cy--) {
      var n = 0;
      for (cx = 0; cx < W; cx++) if (b[cy * W + cx] !== 0 && b[cy * W + cx] !== 10) n++;
      if (n === W) { rows++; b.splice(cy * W, W); for (i = 0; i < W; i++) b.unshift(0); cy++; }
    }
    for (cx = 0; cx < W; cx++) {
      var top = 0;
      while (top < H && b[top * W + cx] === 0) top++;
      for (cy = top + 1; cy < H; cy++) if (b[cy * W + cx] === 0) gaps++;
      var h = H - top;
      sum += h;
      tall = Math.max(tall, h);
      if (last >= 0) rough += Math.abs(h - last);
      last = h;
    }
    return rows * 7.6 - sum * 0.51 - gaps * 5 - rough * 1.8 - (tall > H - E.HIDDEN - 4 ? tall * 3 : 0);
  }

  function choose(E, match, p, wobble) {
    var me = match.players[p], piece = me.piece, best = null, bestScore = -Infinity;
    for (var rot = 0; rot < 4; rot++) {
      var cells = E.cellsOf(piece.type, rot);
      for (var x = -3; x < E.W; x++) {
        var y = piece.y;
        if (E.collides(me, piece.type, rot, x, y)) continue;
        while (!E.collides(me, piece.type, rot, x, y + 1)) y++;
        var turns = Math.min(rot, 4 - rot);
        var score = judge(E, me.board, cells, x, y) - turns * 0.1 + wobble * noise(match.seed + p, me.stats.pieces, rot * 32 + x);
        if (score > bestScore) { bestScore = score; best = { rot: rot, x: x }; }
      }
    }
    return best;
  }

  function think(match, p, brain) {
    var E = root.RowdyEngine, A = E.ACTION, me = match.players[p], out = { held: 0, pressed: 0 };
    if (!me || !me.alive || !me.piece) { brain.piece = -1; return out; }
    var piece = me.piece, pace = me.easy ? PACE.easy : PACE.normal;
    if (brain.piece !== me.stats.pieces || brain.rev !== me.boardRev) {
      brain.piece = me.stats.pieces;
      brain.rev = me.boardRev;
      brain.goal = choose(E, match, p, pace.wobble);
      brain.wait = pace.look;
      brain.tries = 0;
    }
    if (--brain.wait > 0) return out;
    brain.wait = pace.press;
    brain.tries++;
    // an item goes off when trouble is on its way
    var danger = me.queue.length > 0 || me.prankNext || me.prank || (match.bomb && match.bomb.live && match.bomb.holder === p);
    if (me.pocket.length && danger && brain.used !== me.stats.pieces) {
      brain.used = me.stats.pieces;
      out.pressed = A.USE;
      return out;
    }
    var goal = brain.goal;
    if (!goal || brain.tries > 24) { out.pressed = A.SLAM; return out; }
    if (piece.rot !== goal.rot) out.pressed = (goal.rot - piece.rot + 4) % 4 === 3 ? A.TURNL : A.TURN;
    else if (piece.x !== goal.x) {
      var right = goal.x > piece.x;
      if (me.prank && me.prank.id === 'flip' && !me.easy) right = !right; // the easy one gets confused, like people do
      out.pressed = right ? A.RIGHT : A.LEFT;
    } else out.pressed = A.SLAM;
    return out;
  }

  var RowdyBot = { think: think };
  root.RowdyBot = RowdyBot;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyBot;
})();
