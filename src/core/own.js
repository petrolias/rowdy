/* A set of blocks that a player made: what a piece and a set may be, and the set as text for an address. No page here.
 * A set is { blocks: [key of blocks.json | { shape, color, eyes, mouth, sleep }] }. Own pieces never have four cells. */
(function () {
  'use strict';

  var SIZES = [2, 3, 5], GRID = 5, FEWEST = 3, MOST = 12, MINE = 10;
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

  // every cell reaches every other one, over a side or a corner
  function joined(cells) {
    var seen = [0];
    for (var i = 0; i < seen.length; i++) {
      cells.forEach(function (c, k) {
        var a = cells[seen[i]];
        if (seen.indexOf(k) < 0 && Math.abs(a[0] - c[0]) <= 1 && Math.abs(a[1] - c[1]) <= 1) seen.push(k);
      });
    }
    return seen.length === cells.length;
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
    if (SIZES.indexOf(cells.length) < 0 || !joined(cells) || !/^#[0-9a-fA-F]{6}$/.test(p.color)) return null;
    return { shape: gridOf(cells), color: p.color.toUpperCase(), eyes: eyesFor(p.color),
      look: LOOKS.indexOf(p.look) >= 0 ? p.look : LOOKS[0],
      mouth: MOUTHS.indexOf(p.mouth) >= 0 ? p.mouth : MOUTHS[0], sleep: SLEEPS.indexOf(p.sleep) >= 0 ? p.sleep : SLEEPS[0] };
  }

  // a clean copy of a set, or null; ready: the keys of the game's blocks a set may take
  function set(def, ready) {
    if (!def || !Array.isArray(def.blocks) || def.blocks.length < FEWEST || def.blocks.length > MOST) return null;
    var blocks = def.blocks.map(function (b) { return typeof b === 'string' ? (ready.indexOf(b) >= 0 ? b : null) : piece(b); });
    if (blocks.indexOf(null) >= 0) return null;
    return NAMES[def.name] ? { name: def.name, blocks: blocks } : { blocks: blocks };
  }

  // the set as one word of an address (?set=...)
  function encode(def) { return btoa(JSON.stringify(def)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function decode(text, ready) {
    try { return text && text.length < 4000 ? set(JSON.parse(atob(text.replace(/-/g, '+').replace(/_/g, '/'))), ready) : null; } catch (e) { return null; }
  }

  var RowdyOwn = { SIZES: SIZES, GRID: GRID, FEWEST: FEWEST, MOST: MOST, MINE: MINE, MOUTHS: MOUTHS, LOOKS: LOOKS, NAMES: NAMES, piece: piece, set: set, encode: encode, decode: decode };
  globalThis.RowdyOwn = RowdyOwn;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyOwn;
})();
