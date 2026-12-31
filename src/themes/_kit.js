/* Rowdy themes: the shared pencils and the frame every theme fills in. Each theme has a file of its own in this folder.
   Flat posters, thick outlines, light from the top left. No blur, no glow, no ids. See docs/game/AESTHETICS.md and src/README.md. */
(function (root) {
  'use strict';

  var LIST = [];

  var TOKENS = {};

  // everything a theme file gave to add(), by id
  var MORE = {};

  function theme(id) { return TOKENS.hasOwnProperty(id) ? id : LIST[0].id; }
  function tokens(id) {
    var t = TOKENS[theme(id)], out = {}, k;
    for (k in t) out[k] = t[k];
    return out;
  }

  var K = globalThis.RowdyInk; // outline colour of the place being drawn
  var W = '#FFFFFF';
  function ink(id) { K = TOKENS[id].ink; }

  /* ------------------------------------------------------------------ svg helpers */

  function n(v) { return Math.round(v * 10) / 10; }
  function stroke(sw) { return sw ? ' stroke="' + K + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"' : ''; }
  function P(d, fill, sw, extra) { return '<path d="' + d + '" fill="' + fill + '"' + stroke(sw) + (extra || '') + '/>'; }
  function L(d, color, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + sw +
      '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function R(x, y, w, h, fill, sw, rx) {
    return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + fill + '"' +
      (rx ? ' rx="' + rx + '"' : '') + stroke(sw) + '/>';
  }
  function C(x, y, r, fill, sw) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + fill + '"' + stroke(sw) + '/>'; }
  function E(x, y, rx, ry, fill, sw) {
    return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + fill + '"' + stroke(sw) + '/>';
  }
  function G(x, y, s, inner, rot) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (rot ? ' rotate(' + rot + ')' : '') +
      (s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>';
  }
  function svg(vb, w, h, par, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="' + w + '" height="' + h + '"' +
      (par ? ' preserveAspectRatio="' + par + '"' : '') + ' aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  // cuts its content at the box without ids; the inline style beats page rules such as ".facade svg { width: 100% }"
  function clip(x, y, w, h, inner) {
    return '<svg x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" overflow="hidden" style="width:' +
      n(w) + 'px;height:' + n(h) + 'px">' + inner + '</svg>';
  }

  /* ------------------------------------------------------------------ the cast */

  function cast() { return root.RowdyCast; }
  function charOf(id) {
    var c = cast() && cast().get(id);
    return c || { id: id, color: '#8FA3AD', ink: globalThis.RowdyInk };
  }
  function figure(id, mood) { return cast() ? cast().figure(id, mood) : ''; }
  function emblem(id, cx, cy, size) {
    var sym = cast() && cast().symbol(id);
    if (!sym) return '';
    var k = size / 24;
    return '<path d="' + sym.d + '" fill="' + charOf(id).ink + '" fill-rule="evenodd" stroke="' + K + '" stroke-width="' + n(1.5 / k) +
      '" stroke-linejoin="round" paint-order="stroke" transform="translate(' + n(cx - size / 2) + ' ' + n(cy - size / 2) + ') scale(' + n(k * 100) / 100 + ')"/>';
  }

  /* ------------------------------------------------------------------ window tops */

  // Top left corner at 0,0, everything stays inside w x h.
  function awningInner(id, charId, w, h) {
    var col = charOf(charId).color;
    var ol = h >= 20 && w >= 60 ? 3 : 2, m = ol / 2;
    var sd = Math.max(4, Math.min(Math.round(h * 0.28), 16));
    var d = MORE[id], top = d.awningDrop ? Math.round(h * d.awningDrop) : m;
    var bh = h - sd;
    var count = Math.max(3, Math.round((w - ol) / (sd * 2.2))), sw = (w - ol) / count;
    var pat = cast() ? cast().paintPattern(charId, w - ol, bh - top) : '';
    var s = R(m, top, w - ol, bh - top, col) + clip(m, top, w - ol, bh - top, pat);
    var k;

    if (d.awningEdge) s += d.awningEdge({ w: w, h: h, ol: ol, m: m, sd: sd, bh: bh, count: count, sw: sw, col: col });
    else {
      for (k = 0; k < count; k++) {
        s += P('M' + n(m + k * sw) + ' ' + bh + 'h' + n(sw) + 'a' + n(sw / 2) + ' ' + n(sd - m) + ' 0 0 1 ' + n(-sw) + ' 0Z', col, ol);
      }
    }

    s += L('M' + m + ' ' + bh + 'H' + n(w - m), K, 2);
    s += L('M' + m + ' ' + bh + 'V' + n(top) + 'H' + n(w - m) + 'V' + bh, K, ol);

    if (d.awningTop) s += d.awningTop(w, h, ol, m, top, bh);
    return s;
  }

  function awning(id, charId, w, h) {
    id = theme(id); ink(id);
    w = Math.max(20, +w || 170);
    h = Math.max(12, +h || 28);
    return svg('0 0 ' + w + ' ' + h, w, h, '', awningInner(id, charId, w, h));
  }

  /* ------------------------------------------------------------------ motifs */

  function cat(x, y, s) {
    var c = P('M18 -2C40 0 40 16 30 22C24 24 24 16 29 13C30 7 26 3 20 4Z', '#F2882E', 3) +
      P('M-22 0C-24 -20 -6 -30 8 -27C22 -25 28 -14 26 0Z', '#F2882E', 3) +
      P('M-28 -13L-28 -30L-18 -24Q-12 -26 -7 -24L2 -30L2 -13C2 1 -28 1 -28 -13Z', '#F2882E', 3) +
      L('M-22 -15q4 4 7 0M-10 -15q4 4 7 0', K, 2.2) + P('M-15 -10H-11L-13 -7Z', K) + L('M8 -26q0 6 -3 9M17 -23q0 6 -3 9', '#C56412', 3.5);
    return G(x, y, s, c);
  }
  
  

  
  
  
  
  
  
  
  function wave(x, y, w, color, sw) {
    var d = 'M' + x + ' ' + y, k;
    for (k = 0; k < w / 24; k++) d += 'q6 -6 12 0t12 0';
    return L(d, color, sw);
  }

  
  
  
  
  
  

  function moon(x, y, r) {
    return C(x, y, r, '#FFF1B8', 3) + C(x - r * 0.35, y - r * 0.2, r * 0.2, '#EBD98F') + C(x + r * 0.3, y + r * 0.35, r * 0.14, '#EBD98F') + C(x + r * 0.35, y - r * 0.4, r * 0.09, '#EBD98F');
  }
  
  
  
  
  

  function star(x, y, r, col) {
    return P('M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) +
      'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z', col || '#FFF1B8');
  }
  
  
  
  
  

  /* ------------------------------------------------------------------ one window: frame, figure, sill, top */

  var LOOK = {};

  

  // the tops of shut windows keep the four original colours
  var SHUT_CHAR = ['moon', 'volta', 'clover', 'fish'];
  function n4(x) { return Math.max(0, Math.min(3, Math.floor(x / 170))); }

  // x,y,w,h is the opening; charId null = shut
  function windowUnit(id, x, y, w, h, charId, mood, roof, shutter) {
    var lk = LOOK[id], s = '', k, cx = x + w / 2, sy = y + h;
    var arch = MORE[id].frame === 'arch', round = MORE[id].frame === 'round';
    if (arch) s += P('M' + (x - 7) + ' ' + (sy + 2) + 'V' + (y + 6) + 'Q' + (x - 2) + ' ' + (y - 24) + ' ' + cx + ' ' + (y - 46) + 'Q' + (x + w + 2) + ' ' + (y - 24) + ' ' + (x + w + 7) + ' ' + (y + 6) + 'V' + (sy + 2) + 'Z', lk.frame, 3);
    else if (round) s += R(x - 9, y - 10, w + 18, h + 14, lk.frame, 3, 24);
    else s += R(x - 7, y - 6, w + 14, h + 8, lk.frame, 3, 3);

    if (charId) {
      s += R(x, y, w, h, lk.inside, 3, round ? 16 : 0);
      for (k = 1; k < 6; k += 2) s += R(x + k * w / 6, y + 1.5, w / 6, h - 3, lk.stripe);
      // the whole window can be tapped: see .lodger in style.css and ui.js
      s += G(cx - 60, sy - 110 + 2, 1, '<g class="lodger" data-move="' + charId + '" style="--i:' + (cx % 7) + '"><rect width="120" height="112" fill="none" pointer-events="all"/>' + figure(charId, mood) + '</g>');
      // rolled up out of sight: the street of Home lowers it, see .win in the styles
      if (shutter) s += '<g class="shut" transform="scale(0)">' + MORE[id].closed(x, y, w, h) + '</g>'; // hidden in a picture without styles too
    } else {
      s += MORE[id].closed(x, y, w, h);
    }

    // sill
    s += R(x - 11, sy, w + 22, 13, lk.sill, 3, round ? 6 : 3) + R(x - 6, sy + 9, w + 12, 3, lk.under);
    if (MORE[id].sillTop) s += MORE[id].sillTop(x, sy, w);

    // top
    var ah = roof || 50, aw = w + 20;
    s += G(x - 10, y - (ah - 12), 1, awningInner(id, charId || SHUT_CHAR[n4(x)], aw, ah));
    return s;
  }

  function unit(id, x, y, w, h, charId, mood, ah, shutter) {
    var s = windowUnit(id, x, y, w, h, charId, mood, ah, shutter);
    var top = y - ((ah || 50) - 12);
    if (charId) s += emblem(charId, x + w / 2, top + (ah || 50) * (MORE[id].emblemAt || 0.4), 27);
    return s;
  }

  /* ------------------------------------------------------------------ the facade */

  var CX = [108, 276, 444, 612];
  var WY = 96, WH = 138, WW = 128;
  var AH = {};

  
  

  
  

  
  

  
  

  
  

  function facade(id, castIds) {
    id = theme(id); ink(id);
    var ids = (castIds || []).slice(0, 4), s = MORE[id].back(ids), i;
    var moods = ['happy', 'idle', 'idle', 'happy'];
    for (i = 0; i < 4; i++) {
      var u = '<g class="win">' + unit(id, CX[i] - WW / 2, WY, WW, WH, ids[i] || null, moods[i], AH[id], true) + '</g>';
      s += MORE[id].tilt ? '<g transform="rotate(' + MORE[id].tilt[i] + ' ' + CX[i] + ' 236)">' + u + '</g>' : u;
    }
    s += MORE[id].front(ids);
    return svg('0 0 720 300', '100%', '100%', 'xMidYMax slice', s);
  }

  /* ------------------------------------------------------------------ the winner */

  function winner(id, charId) {
    id = theme(id); ink(id);
    var t = TOKENS[id], s = R(0, 0, 160, 200, t.wall, 0, 4), k, x, y;
    var cols = ['#D93A2B', '#3E7BF0', '#FFDD55', '#F78FC4', '#7FE0C0', '#F2882E'];
    s += MORE[id].winnerBack();
    s += unit(id, 16, 56, 128, 116, charId, 'happy', 50);

    var bits = [[14, 42, 20], [148, 70, -30], [10, 108, -15], [150, 128, 35], [40, 12, 40], [118, 14, -20], [152, 172, 15], [8, 160, -25], [78, 8, 30], [56, 192, -12], [104, 192, 25]];
    for (k = 0; k < bits.length; k++) {
      x = bits[k][0]; y = bits[k][1];
      s += MORE[id].confetti ? MORE[id].confetti(k, x, y, bits[k][2], cols[k % 6]) : G(x, y, 1, R(-5, -2.8, 10, 5.6, cols[k % 6], 1.8, 1), bits[k][2]);
    }
    s += MORE[id].winnerFront();
    return svg('0 0 160 200', '100%', '100%', 'xMidYMid meet', s + R(1.5, 1.5, 157, 197, 'none', 3, 4));
  }

  /* ------------------------------------------------------------------ theme picker pictures */

  function picture(id) {
    id = theme(id); ink(id);
    var s = R(0, 0, 160, 96, TOKENS[id].wall, 0, 4);
    s += MORE[id].picture();
    return svg('0 0 160 96', '100%', '100%', 'xMidYMid meet', s + R(1.5, 1.5, 157, 93, 'none', 3, 4));
  }

  /* ------------------------------------------------------------------ backdrop */
  // 1200 x 800, sliced. Phone portrait shows x 377..823 (all of y); phone landscape shows y 158..642
  // (all of x). So life goes to the top and bottom of the middle column and to both side edges.

  function backdropBody(id) {
    return R(-10, -10, 1220, 820, TOKENS[id].wall) + MORE[id].backdrop();
  }

  function backdrop(id) {
    id = theme(id); ink(id);
    return svg('0 0 1200 800', '100%', '100%', 'xMidYMid slice', backdropBody(id));
  }

  /* ------------------------------------------------------------------ canvas cells */

  function box2(g, x, y, w, h, r, fill, lw, edge) {
    g.beginPath();
    if (r && g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (lw) { g.lineWidth = lw; g.strokeStyle = edge; g.stroke(); }
  }
  function rect(g, x, y, w, h, fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); }
  function dot(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fill; g.fill(); }
  function poly(g, pts, fill) {
    g.beginPath(); g.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.closePath(); g.fillStyle = fill; g.fill();
  }
  function isDark(c) {
    var m = /^#([0-9a-f]{6})$/i.exec(c || '');
    if (!m) return false;
    var v = parseInt(m[1], 16);
    return 0.299 * (v >> 16) + 0.587 * (v >> 8 & 255) + 0.114 * (v & 255) < 140;
  }
  // the sender's symbol, on the sender's own colour
  function mark(g, path, color, cx, cy, size) {
    if (!path) return;
    g.save();
    g.translate(cx - size / 2, cy - size / 2);
    g.scale(size / 24, size / 24);
    g.fillStyle = isDark(color) ? '#FFFFFF' : K;
    g.fill(path, 'evenodd');
    g.restore();
  }

  function paintJunk(g, id, x, y, s, color, symbolPath) {
    id = theme(id); ink(id);
    var t = TOKENS[id];
    var lw = s < 17 ? 1 : Math.max(1.5, Math.round(s * 0.08));
    function u(v) { return Math.round(s * v); }
    g.save();
    g.lineJoin = 'round'; g.lineCap = 'round';
    MORE[id].junk(g, x, y, s, color, symbolPath, u, lw);
    g.restore();
  }

  // Squeeze rows. Cells join into one ledge: no vertical outline at the cell borders.
  function paintSolid(g, id, x, y, s, col) {
    id = theme(id); ink(id);
    var t = TOKENS[id];
    var lw = s < 17 ? 1 : Math.max(1.5, Math.round(s * 0.08));
    var c = col | 0;
    function u(v) { return Math.round(s * v); }
    g.save();
    g.lineJoin = 'round'; g.lineCap = 'round';
    rect(g, x, y, s, s, t.solidA);
    MORE[id].solid(g, x, y, s, c, u, lw);
    rect(g, x, y, s, lw, K);
    rect(g, x, y + s - lw, s, lw, K);
    g.restore();
  }

  // a part that moves when the theme's street dances: 'spin' turns round its middle, 'flap' beats like a wing, 'wag' swings like a tail
  function live(how, inner) { return '<g class="lv-' + how + '">' + inner + '</g>'; }

  // the one drawn thing that crosses the screen when a theme is chosen. It looks to the right.
  function petOf(id) {
    id = theme(id); ink(id);
    var d = MORE[id].pet;
    return d ? svg('-70 -60 140 120', 140, 120, 'xMidYMid meet', d.draw()) : '';
  }
  function petMove(id) { var d = MORE[theme(id)].pet; return d ? d.move : ''; }

  var TUNES = {}; // from each theme's music.js
  function addTune(id, tune) { TUNES[id] = tune; }
  function tuneOf(id) { return TUNES[theme(id)] || null; }

  // what stands on the sill while everybody waits for the game to start
  function porch(id) {
    id = theme(id); ink(id);
    return svg('0 0 160 200', '100%', '100%', 'xMidYMax slice', MORE[id].winnerBack() + MORE[id].winnerFront());
  }

  // what a theme file draws with. ink() is the outline colour of the theme
  var KIT = { P: P, L: L, R: R, C: C, E: E, G: G, n: n, star: star, wave: wave, clip: clip, emblem: emblem, unit: unit,
    CX: CX, box2: box2, rect: rect, dot: dot, poly: poly, mark: mark, awningInner: awningInner, cast: cast,
    charOf: charOf, figure: figure, svg: svg, WY: WY, WH: WH, WW: WW, windowUnit: windowUnit, SHUT_CHAR: SHUT_CHAR,
    cat: cat, moon: moon, live: live,
    ink: function () { return K; } };

  // def(KIT) returns { id, name, tokens, look, awningHeight, and the drawing functions }
  function add(def) {
    var d = def(KIT);
    LIST.push({ id: d.id, name: d.name, group: d.group });
    TOKENS[d.id] = d.tokens;
    LOOK[d.id] = d.look;
    AH[d.id] = d.awningHeight || 50;
    MORE[d.id] = d;
  }

  root.RowdyScenes = {
    add: add,
    GROUPS: [{ id: 'cute', name: 'Cute' }, { id: 'fun', name: 'Fun' }, { id: 'adventure', name: 'Adventure' }, { id: 'countries', name: 'Countries', abc: true }],
    LIST: LIST, tokens: tokens, facade: facade, winner: winner, picture: picture, backdrop: backdrop,
    pet: petOf, petMove: petMove, tune: tuneOf, addTune: addTune, porch: porch, awning: awning, paintJunk: paintJunk, paintSolid: paintSolid
  };
})(typeof window !== 'undefined' ? window : globalThis);
