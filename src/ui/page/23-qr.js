// A QR code drawn by the page itself: bytes, the strongest error correction (so a picture can sit in the middle), versions 1 to 10.

  // per version: check bytes per block, then pairs of (blocks, data bytes in each)
  var QR_BLOCKS = [[17, 1, 9], [28, 1, 16], [22, 2, 13], [16, 4, 9], [22, 2, 11, 2, 12], [28, 4, 15], [26, 4, 13, 1, 14], [26, 4, 14, 2, 15], [24, 4, 12, 4, 13], [28, 6, 15, 2, 16]];

  function qrTimes(a, b) { // in the field of 256 numbers the check bytes live in
    var r = 0;
    for (var i = 7; i >= 0; i--) r = ((r << 1) ^ ((r >>> 7) * 0x11d)) ^ (((b >>> i) & 1) * a);
    return r & 255;
  }

  function qrCheck(data, n) {
    var gen = [1], root = 1, rest = [];
    for (var i = 0; i < n; i++, root = qrTimes(root, 2)) {
      gen.push(0);
      for (var j = gen.length - 1; j > 0; j--) gen[j] ^= qrTimes(gen[j - 1], root);
    }
    for (var k = 0; k < n; k++) rest.push(0);
    data.forEach(function (byte) {
      var f = byte ^ rest.shift();
      rest.push(0);
      for (var m = 0; m < n; m++) rest[m] ^= qrTimes(gen[m + 1], f);
    });
    return rest;
  }

  // the message as blocks of data and check bytes, dealt out in turns
  function qrBytes(bytes, v) {
    var t = QR_BLOCKS[v - 1], sizes = [], bits = [], data = [];
    for (var i = 1; i < t.length; i += 2) for (var b = 0; b < t[i]; b++) sizes.push(t[i + 1]);
    var room = sizes.reduce(function (a, c) { return a + c; }, 0), count = v < 10 ? 8 : 16;
    if (4 + count + 8 * bytes.length > 8 * room) return null;
    function put(value, len) { while (len--) bits.push((value >>> len) & 1); }
    put(4, 4); put(bytes.length, count);
    bytes.forEach(function (c) { put(c, 8); });
    put(0, Math.min(4, 8 * room - bits.length));
    while (bits.length % 8) bits.push(0);
    for (var k = 0; k < bits.length; k += 8) data.push(parseInt(bits.slice(k, k + 8).join(''), 2));
    for (var pad = 236; data.length < room; pad ^= 236 ^ 17) data.push(pad);
    var at = 0, blocks = sizes.map(function (n) { var d = data.slice(at, at += n); return { data: d, check: qrCheck(d, t[0]) }; });
    var out = [];
    ['data', 'check'].forEach(function (part) {
      for (var n = 0; n < Math.max(t[0], sizes[sizes.length - 1]); n++) blocks.forEach(function (bl) { if (n < bl[part].length) out.push(bl[part][n]); });
    });
    return out;
  }

  // the squares of the code, row by row, true is dark; null when the text is too long
  function qrGrid(text) {
    var bytes = unescape(encodeURIComponent(text)).split('').map(function (c) { return c.charCodeAt(0); });
    var v = 0, stream = null;
    while (!stream && v < 10) stream = qrBytes(bytes, ++v);
    if (!stream) return null;
    var size = 17 + 4 * v, grid = [], fixed = [];
    for (var y = 0; y < size; y++) { grid.push(new Array(size)); fixed.push(new Array(size)); }
    function set(x, y, dark) { if (x >= 0 && y >= 0 && x < size && y < size) { grid[y][x] = !!dark; fixed[y][x] = true; } }
    function square(cx, cy, r, light) { // rings around a centre; light names the rings left white
      for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) set(cx + dx, cy + dy, light.indexOf(Math.max(Math.abs(dx), Math.abs(dy))) < 0);
    }
    for (var i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    square(3, 3, 4, [2, 4]); square(size - 4, 3, 4, [2, 4]); square(3, size - 4, 4, [2, 4]);
    var marks = v === 1 ? [] : v < 7 ? [6, size - 7] : [6, (6 + size - 7) / 2, size - 7];
    var last = size - 7;
    marks.forEach(function (my) {
      marks.forEach(function (mx) {
        var corner = (mx === 6 && my === 6) || (mx === 6 && my === last) || (mx === last && my === 6); // the three big squares
        if (!corner) square(mx, my, 2, [1]);
      });
    });
    // which correction and mask (correction H, mask 0: every other square), written twice
    var word = 2 << 3, rem = word;
    for (var f = 0; f < 10; f++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    var format = ((word << 10) | rem) ^ 0x5412;
    function bit(n) { return (format >>> n) & 1; }
    for (var a = 0; a <= 5; a++) set(8, a, bit(a));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (var c = 9; c < 15; c++) set(14 - c, 8, bit(c));
    for (var d = 0; d < 8; d++) set(size - 1 - d, 8, bit(d));
    for (var e = 8; e < 15; e++) set(8, size - 15 + e, bit(e));
    set(8, size - 8, 1);
    if (v >= 7) {
      var left = v;
      for (var g = 0; g < 12; g++) left = (left << 1) ^ ((left >>> 11) * 0x1f25);
      var info = (v << 12) | left;
      for (var h = 0; h < 18; h++) {
        var across = size - 11 + h % 3, down = Math.floor(h / 3);
        set(across, down, (info >>> h) & 1); set(down, across, (info >>> h) & 1);
      }
    }
    var next = 0;
    for (var right = size - 1; right >= 1; right -= 2) { // the bytes snake up and down in columns of two
      if (right === 6) right = 5;
      for (var step = 0; step < size; step++) for (var side = 0; side < 2; side++) {
        var x = right - side, row = (right + 1) & 2 ? step : size - 1 - step;
        if (fixed[row][x]) continue;
        var dark = next < 8 * stream.length && (stream[next >>> 3] >>> (7 - (next & 7))) & 1;
        grid[row][x] = !!dark !== ((x + row) % 2 === 0);
        next++;
      }
    }
    return grid;
  }

  // the picture of the code with its white edge, as svg
  function qrMarkup(text) {
    var grid = qrGrid(text);
    if (!grid) return '';
    var path = '';
    grid.forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (row[x]) path += 'M' + x + ' ' + y + 'h1v1h-1z'; });
    var side = grid.length + 8;
    return '<svg viewBox="-4 -4 ' + side + ' ' + side + '" shape-rendering="crispEdges"><rect x="-4" y="-4" width="' + side + '" height="' + side + '" fill="#fff"/><path fill="#000" d="' + path + '"/></svg>';
  }
