/* a player's own sets of blocks: where they are kept, drawing their blocks, and the set that a game is played with */

  /* ================= own sets ================= */

  var Own = globalThis.RowdyOwn, SETS_STORE = 'rowdy.sets', SCRATCH = 99; // a code that only pictures use
  var newSetAt = false; // the card for a new set stands in the middle
  var openMySets = null; // the page of the player's sets, for Settings; own/editor.js gives it
  var whichBlocks = null; // draws the cards of the sets; own/cards.js gives it, after the files it uses

  // what the game gives a set to take: the blocks of blocks.json that some set deals
  function lookOf(block) { return typeof block === 'string' ? globalThis.RowdyBlocks[block] : block; }

  // makes a set the one that is played and drawn; null when it is not a set
  function ownUse(def) {
    var clean = Engine.useOwn(def);
    if (!clean) return null;
    var codes = Engine.setOf('own').blocks;
    clean.blocks.forEach(function (b, i) { if (typeof b !== 'string') globalThis.RowdyGfx.define(codes[i], b); });
    return clean;
  }

  function ownSets() {
    try {
      var kept = JSON.parse(window.localStorage.getItem(SETS_STORE));
      return kept.sets.map(function (s) { return Own.set(s, Engine.READY); }).filter(Boolean).slice(0, Own.MOST);
    } catch (e) { return []; }
  }
  function keepSets(list) {
    try { window.localStorage.setItem(SETS_STORE, JSON.stringify({ v: 1, sets: list })); } catch (e) { /* storage is not available here */ }
  }
  function sameSet(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function nameOf(def, i) { return Own.NAMES[def.name === undefined ? i % Own.NAMES.length : def.name]; }
  // a name that no other set has yet, by chance
  function newName(list) {
    var free = Own.NAMES.map(function (n, i) { return i; }).filter(function (i) { return !list.some(function (s) { return s.name === i; }); });
    if (!free.length) free = [0];
    return free[Math.floor(Math.random() * free.length)];
  }
  function placeOfSet(list, def) { for (var i = 0; i < list.length; i++) if (sameSet(list[i], def)) return i; return -1; }

  // one block as a picture, painted by the painter of the game; each cell `css` wide
  function blockPicture(block, css, face) {
    var look = lookOf(block), Gfx = globalThis.RowdyGfx, cells = [];
    Gfx.define(SCRATCH, look);
    look.shape.forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (row[x] !== '.') cells.push([x, y, row[x]]); });
    var left = Math.min.apply(null, cells.map(function (c) { return c[0]; })), top = Math.min.apply(null, cells.map(function (c) { return c[1]; }));
    var wide = 1 + Math.max.apply(null, cells.map(function (c) { return c[0]; })) - left, high = 1 + Math.max.apply(null, cells.map(function (c) { return c[1]; })) - top;
    var dpr = window.devicePixelRatio || 1, S = Math.round(css * dpr), out = document.createElement('canvas');
    out.width = wide * S; out.height = high * S;
    var g = out.getContext('2d');
    var has = function (x, y) { return cells.some(function (c) { return c[0] === x && c[1] === y; }); };
    cells.forEach(function (c) {
      var mask = (has(c[0], c[1] - 1) ? 1 : 0) | (has(c[0] + 1, c[1]) ? 2 : 0) | (has(c[0], c[1] + 1) ? 4 : 0) | (has(c[0] - 1, c[1]) ? 8 : 0);
      g.drawImage(Gfx.piece(SCRATCH, mask, c[2] === 'E' ? face || 1 : 0, S, dpr), (c[0] - left) * S, (c[1] - top) * S);
    });
    return '<img alt="" width="' + Math.round(out.width / dpr) + '" src="' + out.toDataURL() + '">';
  }

  // the eyes or the mouth of a face alone, as a choice shows it: nothing behind it
  function partPicture(part, look) {
    var Gfx = globalThis.RowdyGfx, dpr = window.devicePixelRatio || 1, S = Math.round(64 * dpr), out = document.createElement('canvas');
    out.width = S; out.height = Math.round(S / 2);
    Gfx.define(SCRATCH, { shape: ['E'], color: '#FFFFFF', eyes: 'ink', look: look.look, mouth: look.mouth, sleep: 'o' });
    var g = out.getContext('2d');
    var zoom = part === 'eyes' ? 1 : 1.6;
    g.translate(S / 2, S / 4);
    g.scale(zoom, zoom);
    g.translate(-S / 2, -(part === 'eyes' ? 13 : 24.5) * S / 32);
    Gfx.face(g, SCRATCH, S, dpr, 2, part);
    out.style.width = '64px'; out.style.height = '32px';
    return out;
  }
  // the picture of a set's card: what is in it, the player's own blocks first
  function setPicture(def) {
    var own = def.blocks.filter(function (b) { return typeof b !== 'string'; }), rest = def.blocks.filter(function (b) { return typeof b === 'string'; });
    return '<span class="setpic">' + own.concat(rest).slice(0, 4).map(function (b) { return blockPicture(b, 11); }).join('') +
      '<i class="pencil">' + icon('pencil', 14) + '</i></span>';
  }
