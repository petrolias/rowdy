/* A set of blocks that a player made: what a piece and a set may be, and the set as text for an address. No page here.
 * A set is { blocks: [key of blocks.json | { shape, color, eyes, mouth, sleep }] }. Own pieces never have four cells.
 * A store is what a player keeps: { blocks: [own pieces], sets: [sets] }. No shape is in it twice, turned or not.
 * `ready` is { key of blocks.json: shape }, the game's blocks a set may take. */
(function () {
  'use strict';

  var SIZES = [1, 2, 3, 5], GRID = 5, MOST = 12;
  // FEWEST and SETS: what a player keeps. A match also takes PLAYS blocks, so one saved with fewer still opens
  var FEWEST = 5, SETS = 5, PLAYS = 3;
  var MOUTHS = ['smile', 'tongue', 'moustache'], LOOKS = ['plain', 'glasses', 'lashes'], SLEEPS = ['o', 'flat', 'wave', 'frown', 'smile'];

  // what a set is called: one of these, kept as its place in the list, so every language reads its own
  var NAMES = ['Wobbly Waffles', 'Sleepy Socks', 'Jumpy Jellies', 'Noisy Noodles', 'Giggly Goats', 'Dancing Donuts', 'Silly Sausages',
    'Bouncy Bananas', 'Sneezy Penguins', 'Ticklish Turnips'];

  function cellsOf(shape) {
    var out = [];
    shape.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) if (row[x] === 'X' || row[x] === 'E') out.push([x, y, row[x]]);
    });
    return out;
  }

  // cells as the smallest square grid; the cell marked 'E' wears the face, else the first one
  function gridOf(cells) {
    var left = Math.min.apply(null, cells.map(function (c) { return c[0]; })), top = Math.min.apply(null, cells.map(function (c) { return c[1]; }));
    var size = 1 + Math.max.apply(null, cells.map(function (c) { return Math.max(c[0] - left, c[1] - top); }));
    var face = cells.filter(function (c) { return c[2] === 'E'; })[0] || cells[0], rows = [];
    for (var y = 0; y < size; y++) {
      var row = '';
      for (var x = 0; x < size; x++) {
        var at = cells.filter(function (c) { return c[0] - left === x && c[1] - top === y; })[0];
        row += !at ? '.' : at === face ? 'E' : 'X';
      }
      rows.push(row);
    }
    return rows;
  }

  // dark blocks get white closed eyes and mouth, light ones dark
  function eyesFor(color) {
    var v = parseInt(color.slice(1), 16);
    return 0.299 * (v >> 16) + 0.587 * (v >> 8 & 255) + 0.114 * (v & 255) < 130 ? 'white' : 'ink';
  }

  // a clean copy of a piece, or null when it is not one
  function piece(p) {
    if (!p || !Array.isArray(p.shape) || p.shape.length > GRID) return null;
    if (!p.shape.every(function (row) { return typeof row === 'string' && row.length <= GRID && /^[.XE]*$/.test(row); })) return null;
    var cells = cellsOf(p.shape);
    if (SIZES.indexOf(cells.length) < 0 || !/^#[0-9a-fA-F]{6}$/.test(p.color)) return null;
    return { shape: gridOf(cells), color: p.color.toUpperCase(), eyes: eyesFor(p.color),
      look: LOOKS.indexOf(p.look) >= 0 ? p.look : LOOKS[0],
      mouth: MOUTHS.indexOf(p.mouth) >= 0 ? p.mouth : MOUTHS[0], sleep: SLEEPS.indexOf(p.sleep) >= 0 ? p.sleep : SLEEPS[0] };
  }

  // a clean copy of a set that a match can deal, or null; ready: the keys of the game's blocks a set may take
  function set(def, ready) {
    if (!def || !Array.isArray(def.blocks) || def.blocks.length < PLAYS || def.blocks.length > MOST) return null;
    var blocks = def.blocks.map(function (b) { return typeof b === 'string' ? (ready.indexOf(b) >= 0 ? b : null) : piece(b); });
    if (blocks.indexOf(null) >= 0) return null;
    return NAMES[def.name] ? { name: def.name, blocks: blocks } : { blocks: blocks };
  }

  // the same word for the same shape, wherever it stands and however it is turned; a mirrored one is another shape
  function form(shape) {
    var cells = cellsOf(shape), turns = [];
    for (var t = 0; t < 4; t++) {
      cells = cells.map(function (c) { return [-c[1], c[0]]; });
      var left = Math.min.apply(null, cells.map(function (c) { return c[0]; })), top = Math.min.apply(null, cells.map(function (c) { return c[1]; }));
      turns.push(cells.map(function (c) { return (c[0] - left) + '' + (c[1] - top); }).sort().join());
    }
    return turns.sort()[0];
  }
  function formOf(block, ready) { return form(typeof block === 'string' ? ready[block] : block.shape); }

  function listOf(list) { return Array.isArray(list) ? list : []; }

  // a clean copy of a store: one piece per shape (the game's own block wins), every set uses those, small sets are gone
  function tidy(store, ready) {
    var game = {}, mine = {}, blocks = [], sets = listOf(store && store.sets);
    Object.keys(ready).forEach(function (key) { game[form(ready[key])] = key; });
    function keep(b) {
      var clean = typeof b === 'string' ? null : piece(b);
      if (!clean) return;
      var f = form(clean.shape);
      if (!game[f] && !mine[f]) blocks.push(mine[f] = clean);
    }
    listOf(store && store.blocks).forEach(keep);
    sets.forEach(function (s) { listOf(s && s.blocks).forEach(keep); });
    function entry(b) {
      if (typeof b === 'string') return ready[b] ? b : null;
      var clean = piece(b);
      return clean && (game[form(clean.shape)] || mine[form(clean.shape)]);
    }
    return { blocks: blocks, sets: sets.map(function (s) {
      var list = listOf(s && s.blocks).map(entry).filter(function (b, i, all) { return b && all.indexOf(b) === i; }).slice(0, MOST);
      if (list.length < FEWEST) return null;
      return NAMES[s.name] ? { name: s.name, blocks: list } : { blocks: list };
    }).filter(Boolean) };
  }

  // the places of the sets that are too small once the shape of `piece` is taken away
  function lost(store, gone, ready) {
    var f = form(gone.shape);
    return store.sets.map(function (s, i) { return s.blocks.filter(function (b) { return formOf(b, ready) !== f; }).length < FEWEST ? i : -1; })
      .filter(function (i) { return i >= 0; });
  }
  // the store with one own piece changed to `next`, or taken away (next null), in the list and in every set
  function swap(store, old, next, ready) {
    var f = form(old.shape);
    function change(list) {
      return list.map(function (b) { return typeof b !== 'string' && form(b.shape) === f ? next : b; }).filter(Boolean);
    }
    return tidy({ blocks: change(store.blocks), sets: store.sets.map(function (s) { return { name: s.name, blocks: change(s.blocks) }; }) }, ready);
  }

  // the set as one word of an address (?set=...)
  function encode(def) { return btoa(JSON.stringify(def)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function decode(text, ready) {
    try {
      var def = text && text.length < 4000 ? set(JSON.parse(atob(text.replace(/-/g, '+').replace(/_/g, '/'))), Object.keys(ready)) : null;
      // and only what a player may keep: enough blocks, no shape twice
      var kept = def && tidy({ sets: [def] }, ready).sets[0];
      return kept && kept.blocks.length === def.blocks.length ? kept : null;
    } catch (e) { return null; }
  }

  var RowdyOwn = { SIZES: SIZES, GRID: GRID, FEWEST: FEWEST, MOST: MOST, SETS: SETS, MOUTHS: MOUTHS, LOOKS: LOOKS, NAMES: NAMES, piece: piece, set: set, form: form, tidy: tidy, lost: lost, swap: swap, encode: encode, decode: decode };
  globalThis.RowdyOwn = RowdyOwn;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyOwn;
})();
