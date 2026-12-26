/* Rowdy - scenes. Five places (V2.md section 3): flat posters, thick outlines, light from the top left.
   No blur, no glow, no ids. Characters, symbols and patterns come from RowdyCast (cast.js). */
(function (root) {
  'use strict';

  var LIST = [
    { id: 'city', name: 'City block' },
    { id: 'beach', name: 'Summer beach' },
    { id: 'xmas', name: 'Christmas' },
    { id: 'haunted', name: 'Haunted house' },
    { id: 'space', name: 'Space station' }
  ];

  var TOKENS = {
    city: { wall: '#F4A9B8', wallLine: '#E3899C', wallInk: '#0E3B32', ink: '#0E3B32', boardA: '#E4F3EC', boardB: '#CFE6DB',
      ghost: '#2F6B5A', shutterA: '#2F8F74', shutterB: '#48A78B', junk: '#BF8F5E', junkEdge: '#D9B182', solidA: '#0E3B32',
      solidB: '#2A5B4F', fog: '#F7FBF9', button: '#FFFFFF', buttonInk: '#0E3B32', chosen: '#0E3B32', chosenInk: '#FFFFFF', dark: false },
    beach: { wall: '#9ADCEB', wallLine: '#6FC6DC', wallInk: '#123A4C', ink: '#173B4A', boardA: '#FFF6DF', boardB: '#F8E9C4',
      ghost: '#7A5A2E', shutterA: '#C98F52', shutterB: '#E0AC6E', junk: '#E9C27C', junkEdge: '#F8DDA6', solidA: '#8C6A44',
      solidB: '#6E5133', fog: '#FFFDF6', button: '#FFFDF4', buttonInk: '#173B4A', chosen: '#B5341F', chosenInk: '#FFFFFF', dark: false },
    xmas: { wall: '#1F2F57', wallLine: '#31447A', wallInk: '#F6F3FF', ink: '#14213D', boardA: '#F4F2FA', boardB: '#E4E1F1',
      ghost: '#5B5590', shutterA: '#B5303A', shutterB: '#D34C55', junk: '#C9394A', junkEdge: '#FFFFFF', solidA: '#34608A',
      solidB: '#8DB8D8', fog: '#FBFAFF', button: '#FFF9EF', buttonInk: '#14213D', chosen: '#A8222F', chosenInk: '#FFFFFF', dark: true },
    haunted: { wall: '#3B2D5C', wallLine: '#4E3D76', wallInk: '#F3ECFF', ink: '#1E1433', boardA: '#EEEAE0', boardB: '#DFD9CD',
      ghost: '#645384', shutterA: '#7A5A48', shutterB: '#96735C', junk: '#8A7663', junkEdge: '#AE9A84', solidA: '#2E2547',
      solidB: '#8E88A0', fog: '#F8F6F0', button: '#F4EEDD', buttonInk: '#1E1433', chosen: '#F28C28', chosenInk: '#1E1433', dark: true },
    space: { wall: '#222B45', wallLine: '#37446A', wallInk: '#EAF2FF', ink: '#111A33', boardA: '#EDF1F3', boardB: '#DBE3E8',
      ghost: '#4A6079', shutterA: '#66758F', shutterB: '#8696B0', junk: '#9AA8BC', junkEdge: '#C9D3E2', solidA: '#46526B',
      solidB: '#8C99B0', fog: '#F8FBFD', button: '#EDF3FB', buttonInk: '#111A33', chosen: '#7FE3F0', chosenInk: '#111A33', dark: true }
  };

  // places that live in files of their own (src/places/*.js), put in by add() at the end of this file
  var MORE = {};

  function theme(id) { return TOKENS.hasOwnProperty(id) ? id : 'city'; }
  function tokens(id) {
    var t = TOKENS[theme(id)], out = {}, k;
    for (k in t) out[k] = t[k];
    return out;
  }

  var K = '#0E3B32'; // outline colour of the place being drawn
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
    return c || { id: id, color: '#8FA3AD', ink: '#0E3B32' };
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
    var top = id === 'xmas' ? Math.round(h * 0.2) : m;
    var bh = h - sd;
    var count = Math.max(3, Math.round((w - ol) / (sd * 2.2))), sw = (w - ol) / count;
    var pat = cast() ? cast().paintPattern(charId, w - ol, bh - top) : '';
    var s = R(m, top, w - ol, bh - top, col) + clip(m, top, w - ol, bh - top, pat);
    var k, x, a, b;

    if (id === 'city' || MORE[id]) {
      for (k = 0; k < count; k++) {
        s += P('M' + n(m + k * sw) + ' ' + bh + 'h' + n(sw) + 'a' + n(sw / 2) + ' ' + n(sd - m) + ' 0 0 1 ' + n(-sw) + ' 0Z', col, ol);
      }
    } else if (id === 'beach') {
      for (k = 0; k < count; k++) {
        s += P('M' + n(m + k * sw) + ' ' + bh + 'h' + n(sw) + 'l' + n(-sw / 2) + ' ' + n(sd - m) + 'Z', k % 2 ? W : col, ol);
      }
      s += R(m, bh - Math.max(2, h * 0.08), w - ol, Math.max(3, h * 0.11), W, ol > 2 ? 2 : 1);
    } else if (id === 'xmas') {
      for (k = 0; k < count; k++) {
        x = m + k * sw;
        a = k % 3 === 1 ? 1 : k % 3 === 2 ? 0.55 : 0.75;
        s += P('M' + n(x) + ' ' + bh + 'h' + n(sw) + 'l' + n(-sw / 2) + ' ' + n((sd - m) * a) + 'Z', '#E8F6FF', ol > 2 ? 2 : 1.2);
      }
    } else if (id === 'haunted') {
      var tear = [1, 0.5, 0.85, 0.35, 0.95, 0.6, 0.75];
      var d = 'M' + m + ' ' + (bh - 1);
      for (k = 0; k < count; k++) {
        x = m + k * sw;
        d += 'L' + n(x + sw * 0.45) + ' ' + n(bh + (sd - m) * tear[k % 7]) + 'L' + n(x + sw) + ' ' + n(bh + (sd - m) * 0.1);
      }
      s += P(d + 'V' + (bh - 1) + 'Z', col, ol);
    } else {
      for (k = 0; k < count; k++) {
        if (k % 2 === 0) s += R(m + k * sw, bh, sw, sd * 0.6, '#FFCF3F', ol > 2 ? 2 : 1);
        else s += R(m + k * sw, bh, sw, sd * 0.6, K, ol > 2 ? 2 : 1);
      }
    }

    s += L('M' + m + ' ' + bh + 'H' + n(w - m), K, 2);
    s += L('M' + m + ' ' + bh + 'V' + n(top) + 'H' + n(w - m) + 'V' + bh, K, ol);

    if (MORE[id]) {
      if (MORE[id].awningTop) s += MORE[id].awningTop(w, h, ol);
    } else if (id === 'xmas') {
      // snow lying on top, dripping over the edge
      var bumps = 5, bw = (w - ol) / bumps;
      var d2 = 'M' + m + ' ' + n(top + h * 0.1) + 'Q' + m + ' ' + m + ' ' + n(w * 0.18) + ' ' + n(h * 0.05) + 'Q' + n(w * 0.34) + ' ' + m + ' ' + n(w * 0.5) + ' ' + n(h * 0.06) +
        'Q' + n(w * 0.7) + ' ' + m + ' ' + n(w * 0.85) + ' ' + n(h * 0.05) + 'Q' + n(w - m) + ' ' + m + ' ' + n(w - m) + ' ' + n(top + h * 0.1);
      for (k = bumps - 1; k >= 0; k--) d2 += 'Q' + n(m + (k + 0.5) * bw) + ' ' + n(top + h * (k % 2 ? 0.26 : 0.13)) + ' ' + n(m + k * bw) + ' ' + n(top + h * 0.06);
      s += P(d2 + 'Z', W, ol);
    } else if (id === 'haunted') {
      a = Math.min(h * 0.75, w * 0.24);
      b = L('M' + m + ' ' + m + 'L' + n(a) + ' ' + n(a * 0.75) + 'M' + m + ' ' + m + 'L' + n(a * 1.1) + ' ' + n(a * 0.2) + 'M' + m + ' ' + m + 'L' + n(a * 0.3) + ' ' + n(a) +
        'M' + n(a * 0.45) + ' ' + n(a * 0.08) + 'Q' + n(a * 0.35) + ' ' + n(a * 0.3) + ' ' + n(a * 0.14) + ' ' + n(a * 0.45) +
        'M' + n(a * 0.85) + ' ' + n(a * 0.16) + 'Q' + n(a * 0.62) + ' ' + n(a * 0.6) + ' ' + n(a * 0.24) + ' ' + n(a * 0.8), W, Math.max(1, ol - 1.4));
      s += b;
      if (w >= 80) s += L('M' + n(w * 0.86) + ' ' + m + 'V' + n(h * 0.62), W, 1.2) + C(w * 0.86, h * 0.64, Math.max(3, h * 0.09), K) +
        C(w * 0.86 - 1.6, h * 0.63, 1.2, W) + C(w * 0.86 + 1.6, h * 0.63, 1.2, W);
    } else if (id === 'space') {
      var rim = Math.max(3, Math.min(h * 0.14, 8));
      s += R(m, m, w - ol, rim, '#AEB9CE', ol > 2 ? 2 : 1) + R(m, m, rim, bh - m, '#C9D3E2', ol > 2 ? 2 : 1) + R(w - m - rim, m, rim, bh - m, '#8593AD', ol > 2 ? 2 : 1);
      if (rim >= 5) {
        for (k = 0; k < 2; k++) {
          x = k ? w - m - rim / 2 : m + rim / 2;
          s += C(x, m + rim / 2, rim * 0.26, K) + C(x, bh - rim, rim * 0.26, K);
        }
      }
    }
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
  function pot(x, y, s, bloom) {
    var p = '';
    if (bloom) p += L('M0 -14V-26M0 -14Q-6 -18 -9 -25M0 -14Q7 -16 10 -22', '#2F8F74', 3) + C(0, -28, 5.5, bloom, 2.5) + C(-10, -26, 4.5, bloom, 2.5) + C(11, -23, 4.5, bloom, 2.5) + C(0, -28, 1.8, '#FFDD55');
    else p += P('M0 -13C-12 -14 -17 -26 -12 -30C-6 -28 -2 -22 0 -16C0 -28 4 -36 9 -35C14 -28 8 -18 1 -14C6 -20 14 -23 17 -19C15 -13 8 -11 0 -13Z', '#2F8F74', 2.5);
    p += P('M-10 -12H10L7 2H-7Z', '#D9713F', 3) + R(-12, -16, 24, 6, '#EE9460', 3, 2);
    return G(x, y, s, p);
  }
  function parcel(x, y, size, tape, rot) {
    var h = size / 2;
    return G(x, y, 1, R(-h, -h, size, size, '#BF8F5E', 2.6, 2) + R(-h, -size * 0.17, size, size * 0.34, tape, 2), rot);
  }

  // sits on y = 0
  function crab(x, y, s) {
    var c = L('M-14 -6L-24 -2L-26 3M-12 -3L-19 3M14 -6L24 -2L26 3M12 -3L19 3', K, 6) + L('M-14 -6L-24 -2L-26 3M-12 -3L-19 3M14 -6L24 -2L26 3M12 -3L19 3', '#EF5B3C', 2.6);
    c += P('M-12 -16C-22 -16 -30 -22 -28 -31L-23 -25L-19 -33C-12 -30 -10 -22 -12 -16Z', '#EF5B3C', 3);
    c += P('M12 -15C22 -14 31 -18 31 -27L25 -23L23 -31C16 -29 11 -22 12 -15Z', '#EF5B3C', 3);
    c += L('M-6 -16V-25M6 -16V-25', K, 3) + C(-6, -27, 5, W, 2.4) + C(6, -27, 5, W, 2.4) + C(-5, -26, 2, K) + C(5, -26, 2, K);
    c += E(0, -9, 17, 11, '#EF5B3C', 3) + L('M-9 -13Q-4 -17 2 -16', '#FF9A7E', 3) + L('M-5 -7q5 5 10 0', K, 2.4);
    return G(x, y, s, c);
  }
  function iceCream(x, y, s) {
    var c = E(2, 0, 24, 5, '#F78FC4', 2.6);
    c += P('M-20 -6L14 -18L4 -1Z', '#E8A94F', 2.8) + L('M-10 -10L2 -5M-1 -13L8 -9M-12 -6L6 -15', '#B87A2C', 1.6);
    c += P('M2 -20C12 -34 34 -26 30 -10C36 -6 30 1 24 -3C22 2 14 3 13 -3C6 -2 0 -10 2 -20Z', '#F78FC4', 2.8);
    c += C(14, -18, 2.6, W) + C(22, -14, 2, W) + C(25, -26, 5, '#D93A2B', 2.4) + L('M10 -23q5 -5 11 -3', '#FFC4E0', 2.6);
    return G(x, y, s, c);
  }
  function sun(x, y, r) {
    var s = '', k, a;
    for (k = 0; k < 10; k++) {
      a = k * Math.PI / 5 + 0.2;
      s += L('M' + n(x + Math.cos(a) * r * 1.3) + ' ' + n(y + Math.sin(a) * r * 1.3) + 'L' + n(x + Math.cos(a) * r * 1.7) + ' ' + n(y + Math.sin(a) * r * 1.7), '#FFC928', r * 0.2);
    }
    return s + C(x, y, r, '#FFDD55', 3) + L('M' + n(x - r * 0.6) + ' ' + n(y - r * 0.2) + 'a' + n(r * 0.65) + ' ' + n(r * 0.65) + ' 0 0 1 ' + n(r * 0.5) + ' ' + n(-r * 0.45), '#FFF4B0', r * 0.16);
  }
  // stick foot at 0,0
  function parasol(x, y, s, col, rot) {
    var p = L('M0 0V-92', K, 8) + L('M0 0V-92', '#E8D2A6', 3.5);
    p += P('M-52 -76C-44 -116 44 -116 52 -76Q39 -86 26 -76Q13 -86 0 -76Q-13 -86 -26 -76Q-39 -86 -52 -76Z', col, 3);
    p += P('M0 -106C-14 -100 -24 -90 -26 -76Q-13 -86 0 -76Z', W, 2.6) + P('M0 -106C24 -102 46 -92 52 -76Q39 -86 26 -76C22 -90 12 -100 0 -106Z', W, 2.6);
    p += C(0, -108, 4, '#FFDD55', 2.4);
    return G(x, y, s, p, rot);
  }
  function starfish(x, y, s) {
    return G(x, y, s, P('M0 -16L5 -5L17 -4L8 4L11 16L0 9L-11 16L-8 4L-17 -4L-5 -5Z', '#F2882E', 3) + C(-3, 0, 1.6, K) + C(4, 0, 1.6, K) + L('M-2 4q2.5 2 5 0', K, 1.6), -10);
  }
  function gull(x, y, s) { return G(x, y, s, L('M-20 2Q-10 -12 0 0Q10 -12 20 2', K, 7) + L('M-20 2Q-10 -12 0 0Q10 -12 20 2', W, 2.6)); }
  function sailboat(x, y, s) {
    return G(x, y, s, P('M2 -46L26 -8H2Z', W, 3) + P('M-4 -40L-22 -8H-4Z', '#D93A2B', 3) + P('M-28 -4H30L20 8H-18Z', '#FFC928', 3));
  }
  function wave(x, y, w, color, sw) {
    var d = 'M' + x + ' ' + y, k;
    for (k = 0; k < w / 24; k++) d += 'q6 -6 12 0t12 0';
    return L(d, color, sw);
  }

  function pine(x, y, s, lit) {
    var p = R(-7, -14, 14, 14, '#7A5234', 3);
    p += P('M0 -122L26 -84H13L38 -50H22L48 -12H-48L-22 -50H-38L-13 -84H-26Z', '#2E7D5B', 3);
    p += P('M0 -122L26 -84H13C8 -92 -2 -90 -10 -88L-13 -84H-26Z', W, 2.6);
    p += L('M-20 -50Q0 -40 20 -54M-34 -20Q0 -8 36 -30', '#FFC928', 3);
    if (lit) p += C(-12, -66, 5, '#D93A2B', 2.4) + C(12, -40, 5, '#7FE0C0', 2.4) + C(-18, -28, 5, '#F78FC4', 2.4) + C(24, -20, 5, '#D93A2B', 2.4) +
      P('M0 -140L4 -129L15 -128L6 -121L9 -110L0 -117L-9 -110L-6 -121L-15 -128L-4 -129Z', '#FFDD55', 2.6);
    return G(x, y, s, p);
  }
  function snowman(x, y, s, rot) {
    var p = C(0, -22, 27, '#F6FAFF', 3) + C(0, -62, 20, W, 3);
    p += P('M-22 -48Q0 -38 22 -48L20 -38Q0 -30 -20 -38Z', '#D93A2B', 3) + P('M10 -38L18 -16L28 -20L19 -41Z', '#D93A2B', 3);
    p += C(-7, -67, 3.2, K) + C(7, -67, 3.2, K) + P('M-1 -62L-22 -57L0 -55Z', '#F2882E', 2.4) + L('M-8 -51q8 5 15 -1', K, 2.4);
    p += R(-16, -96, 30, 20, '#14213D', 3, 2) + R(-23, -80, 44, 7, '#14213D', 3, 2) + R(-15, -86, 28, 5, '#D93A2B');
    p += C(0, -28, 3, K) + C(0, -14, 3, K);
    return G(x, y, s, p, rot);
  }
  function lights(x1, y, x2, sag, step) {
    var s = '', cols = ['#FF5A4E', '#FFDD55', '#7FE0C0', '#F78FC4', '#6FB6FF'], k = 0, x, t, by;
    var count = Math.max(1, Math.round((x2 - x1) / step));
    var sw = (x2 - x1) / count, d = 'M' + n(x1) + ' ' + y;
    for (k = 0; k < count; k++) d += 'q' + n(sw / 2) + ' ' + sag + ' ' + n(sw) + ' 0';
    s += L(d, K, 2.6);
    for (k = 0; k < count; k++) {
      for (t = 0; t < 2; t++) {
        x = x1 + k * sw + sw * (t ? 0.72 : 0.28);
        by = y + sag * 0.42;
        s += G(x, by, 1, R(-3, -2, 6, 5, K) + E(0, 8, 5, 7, cols[(k * 2 + t) % 5], 2), t ? -14 : 14);
      }
    }
    return s;
  }
  function wreath(x, y, r) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + K + '" stroke-width="' + n(r * 0.85) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2E7D5B" stroke-width="' + n(r * 0.55) + '"/>';
    s += C(x - r, y - 2, r * 0.17, '#FF5A4E') + C(x + r * 0.8, y + r * 0.5, r * 0.17, '#FF5A4E') + C(x + r * 0.3, y - r, r * 0.17, '#FFDD55');
    return s + P('M' + x + ' ' + (y + r) + 'l' + n(-r * 0.8) + ' ' + n(-r * 0.3) + 'v' + n(r * 0.7) + 'l' + n(r * 0.8) + ' ' + n(-r * 0.3) + 'l' + n(r * 0.8) + ' ' + n(r * 0.3) + 'v' + n(-r * 0.7) + 'Z', '#D93A2B', 2);
  }
  function flakes(list, r) {
    var s = '', k;
    for (k = 0; k < list.length; k++) s += C(list[k][0], list[k][1], r * (k % 3 === 0 ? 1.4 : 1), '#DCE6FF');
    return s;
  }
  function gift(x, y, w, h, col, rib) {
    return R(x, y - h, w, h, col, 3, 2) + R(x + w * 0.4, y - h, w * 0.2, h, rib, 2) +
      P('M' + n(x + w * 0.5) + ' ' + (y - h) + 'c-16 -16 -20 4 0 0c20 4 16 -16 0 0Z', rib, 2.2);
  }

  function moon(x, y, r) {
    return C(x, y, r, '#FFF1B8', 3) + C(x - r * 0.35, y - r * 0.2, r * 0.2, '#EBD98F') + C(x + r * 0.3, y + r * 0.35, r * 0.14, '#EBD98F') + C(x + r * 0.35, y - r * 0.4, r * 0.09, '#EBD98F');
  }
  function bat(x, y, s, rot) {
    return G(x, y, s, P('M0 -6L4 -12L6 -5C14 -14 26 -14 34 -6C28 -6 26 -1 26 4C22 -1 17 0 15 5C12 1 8 2 6 6Q0 11 -6 6C-8 2 -12 1 -15 5C-17 0 -22 -1 -26 4C-26 -1 -28 -6 -34 -6C-26 -14 -14 -14 -6 -5L-4 -12Z', '#1E1433', 2) +
      C(-3, -2, 1.8, '#FFDD55') + C(3, -2, 1.8, '#FFDD55'), rot);
  }
  // sits on y = 0
  function pumpkin(x, y, s, mood) {
    var p = P('M-4 -38Q-6 -50 5 -52L8 -45Q2 -44 4 -37Z', '#3F8F3A', 3);
    p += E(-13, -20, 17, 20, '#F2882E', 3) + E(13, -20, 17, 20, '#D9731C', 3) + E(0, -20, 15, 22, '#F2882E', 3) + L('M-22 -28q2 -7 8 -9', '#FFB26B', 3);
    if (mood === 'yawn') p += L('M-14 -25q5 4 10 0M5 -25q5 4 10 0', K, 3) + E(1, -10, 7, 9, K) + E(1, -6, 4, 3, '#F78FC4');
    else p += P('M-14 -28l9 0l-5 8ZM14 -28l-9 0l5 8Z', '#FFDD55', 2) + P('M-15 -13Q0 2 15 -13L9 -10L5 -13L0 -8L-5 -13L-10 -10Z', '#FFDD55', 2);
    return G(x, y, s, p);
  }
  function ghost(x, y, s, rot) {
    var p = P('M-24 30V-6C-24 -40 24 -40 24 -6V30L16 23L8 31L0 23L-8 31L-16 23Z', '#F7F3FF', 3);
    p += E(-7, -10, 4.5, 6, K) + E(8, -10, 4.5, 6, K) + C(-8, -12, 1.5, W) + C(7, -12, 1.5, W);
    p += E(-15, 1, 4.5, 3, '#F78FC4') + E(16, 1, 4.5, 3, '#F78FC4') + L('M-4 3q2 -3 4 0t4 0', K, 2);
    p += E(-19, 8, 6, 8, '#F7F3FF', 2.6) + E(19, 8, 6, 8, '#F7F3FF', 2.6);
    return G(x, y, s, p, rot);
  }
  // corner at x,y; dx,dy are +-1
  function web(x, y, r, dx, dy, color) {
    var a = [[1, 0.08], [0.88, 0.5], [0.5, 0.88], [0.08, 1]], d = '', k, j;
    for (k = 0; k < a.length; k++) d += 'M' + x + ' ' + y + 'L' + n(x + dx * r * a[k][0]) + ' ' + n(y + dy * r * a[k][1]);
    for (j = 0.4; j < 1; j += 0.27) {
      d += 'M' + n(x + dx * r * j * a[0][0]) + ' ' + n(y + dy * r * j * a[0][1]);
      for (k = 1; k < a.length; k++) {
        d += 'Q' + n(x + dx * r * j * 0.78 * (a[k][0] + a[k - 1][0]) / 2) + ' ' + n(y + dy * r * j * 0.78 * (a[k][1] + a[k - 1][1]) / 2) + ' ' +
          n(x + dx * r * j * a[k][0]) + ' ' + n(y + dy * r * j * a[k][1]);
      }
    }
    return L(d, color || '#CFC3EC', 1.8);
  }
  function tombstone(x, y, s, rot) {
    return G(x, y, s, P('M-18 0V-30C-18 -54 18 -54 18 -30V0Z', '#A7A1B8', 3) + L('M0 -40V-18M-8 -33H8', K, 4) + L('M-13 -30q1 -11 9 -13', '#C9C4D8', 3), rot);
  }

  function star(x, y, r, col) {
    return P('M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) +
      'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z', col || '#FFF1B8');
  }
  function planet(x, y, r, col, band, ring) {
    var back = ring ? '<ellipse cx="' + x + '" cy="' + y + '" rx="' + n(r * 1.75) + '" ry="' + n(r * 0.45) + '" fill="none" stroke="' + K + '" stroke-width="' + n(r * 0.3) + '" transform="rotate(-16 ' + x + ' ' + y + ')"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + n(r * 1.75) + '" ry="' + n(r * 0.45) + '" fill="none" stroke="' + ring + '" stroke-width="' + n(r * 0.14) + '" transform="rotate(-16 ' + x + ' ' + y + ')"/>' : '';
    var front = ring ? G(x, y, 1, L('M' + n(-r * 1.75) + ' 0A' + n(r * 1.75) + ' ' + n(r * 0.45) + ' 0 0 0 ' + n(r * 1.75) + ' 0', K, n(r * 0.3)) +
      L('M' + n(-r * 1.75) + ' 0A' + n(r * 1.75) + ' ' + n(r * 0.45) + ' 0 0 0 ' + n(r * 1.75) + ' 0', ring, n(r * 0.14)), -16) : '';
    return back + C(x, y, r, col, 3) + L('M' + n(x - r * 0.85) + ' ' + n(y - r * 0.2) + 'Q' + x + ' ' + n(y + r * 0.1) + ' ' + n(x + r * 0.9) + ' ' + n(y - r * 0.25), band, r * 0.2) +
      L('M' + n(x - r * 0.7) + ' ' + n(y + r * 0.45) + 'Q' + x + ' ' + n(y + r * 0.7) + ' ' + n(x + r * 0.6) + ' ' + n(y + r * 0.45), band, r * 0.16) + front;
  }
  function sandwich(x, y, s, rot) {
    var p = P('M-34 6Q-34 18 -22 18H26Q36 16 34 6Z', '#E8A94F', 3);
    p += P('M-36 6L-28 0H32L37 6L28 10L18 5L8 11L-4 5L-16 11L-26 5Z', '#57B05C', 2.6);
    p += R(-31, -5, 62, 7, '#D93A2B', 2.6, 3) + P('M-30 -5H32L18 2L12 -3Z', '#FFDD55', 2.2);
    p += P('M-34 -5C-36 -30 36 -30 34 -5Z', '#F2C069', 3) + L('M-24 -15q8 -9 20 -9', '#FFE0A0', 3.5) + C(6, -17, 1.6, W) + C(16, -13, 1.6, W) + C(-2, -12, 1.6, W);
    p += L('M-50 -6H-42M-48 6H-40M-46 -16l6 2', '#8FA3CE', 2.6);
    return G(x, y, s, p, rot);
  }
  function rocket(x, y, s, rot) {
    var p = P('M-10 24Q0 52 10 24Z', '#FFDD55', 2.6) + P('M-14 6L-28 30L-10 22ZM14 6L28 30L10 22Z', '#D93A2B', 3);
    p += P('M0 -40C18 -24 18 4 12 24H-12C-18 4 -18 -24 0 -40Z', '#EDF3FB', 3) + P('M-10 -28Q0 -40 10 -28Z', '#D93A2B', 2.6) + C(0, -10, 8, '#7FE3F0', 3);
    return G(x, y, s, p, rot);
  }
  function porthole(x, y, r, inside) {
    var s = C(x, y, r, '#AEB9CE', 3) + C(x, y, r * 0.74, '#10172E', 3) + (inside || ''), k;
    for (k = 0; k < 8; k++) s += C(x + Math.cos(k * Math.PI / 4) * r * 0.87, y + Math.sin(k * Math.PI / 4) * r * 0.87, r * 0.055, K);
    return s + L('M' + n(x - r * 0.52) + ' ' + n(y - r * 0.2) + 'a' + n(r * 0.55) + ' ' + n(r * 0.55) + ' 0 0 1 ' + n(r * 0.34) + ' ' + n(-r * 0.34), '#7F93BE', r * 0.08);
  }
  function rivets(list) {
    var s = '', k;
    for (k = 0; k < list.length; k++) s += C(list[k][0], list[k][1], 3, '#5B6B93');
    return s;
  }

  /* ------------------------------------------------------------------ one window: frame, figure, sill, top */

  var LOOK = {
    city: { frame: W, inside: '#E4F3EC', stripe: '#CFE6DB', sill: W, under: '#E3C3CB' },
    beach: { frame: W, inside: '#FFF6DF', stripe: '#F8E9C4', sill: '#E0AC6E', under: '#B97F45' },
    xmas: { frame: '#8A5A3B', inside: '#FFE7AE', stripe: '#FFDB8A', sill: W, under: '#C7D8F2' },
    haunted: { frame: '#6E5A96', inside: '#DCEBC4', stripe: '#CBDFAE', sill: '#8E7BB5', under: '#5A477F' },
    space: { frame: '#AEB9CE', inside: '#DCEFF5', stripe: '#C6E2EC', sill: '#C9D3E2', under: '#8593AD' }
  };

  function closed(id, x, y, w, h) {
    var s = '', k, half = w / 2, sx;
    if (MORE[id]) return MORE[id].closed(x, y, w, h);
    if (id === 'city' || id === 'xmas' || id === 'haunted') {
      var a = id === 'haunted' ? '#4A3A6E' : TOKENS[id].shutterA;
      var b = id === 'haunted' ? '#2E2250' : id === 'xmas' ? '#8C1F2C' : '#1F6B57';
      for (k = 0; k < 2; k++) {
        sx = x + k * half;
        s += R(sx, y, half, h, a, 3) + R(sx + 3, y + 3, 5, h - 6, id === 'haunted' ? '#63508E' : TOKENS[id].shutterB);
        if (id !== 'xmas') for (var j = 0; j < 7; j++) s += R(sx + 11, y + 30 + j * 14, half - 20, 5.5, b, 0, 2);
      }
      if (id === 'xmas') {
        s += P('M' + (x + half / 2) + ' ' + (y + 76) + 'c-22 -16 -8 -32 0 -19c8 -13 22 3 0 19Z', '#FFE7AE', 2.6) +
          P('M' + (x + half * 1.5) + ' ' + (y + 76) + 'c-22 -16 -8 -32 0 -19c8 -13 22 3 0 19Z', '#FFE7AE', 2.6);
        s += P('M' + x + ' ' + (y + h) + 'v-12q' + half * 0.5 + ' -10 ' + half + ' 2q' + half * 0.6 + ' -12 ' + half + ' -2v12Z', W, 2.6);
      } else if (id === 'haunted') {
        // planks nailed across, and somebody looking out between them
        s += E(x + half - 13, y + 100, 6, 4.5, '#FFDD55', 2) + E(x + half + 13, y + 100, 6, 4.5, '#FFDD55', 2) + C(x + half - 12, y + 100, 2, K) + C(x + half + 14, y + 100, 2, K);
        s += G(x + half, y + 58, 1, R(-half - 6, -10, w + 12, 20, '#96735C', 3, 2) + C(-half + 6, 0, 3, K) + C(half - 6, 0, 3, K) + L('M-30 -2h24M8 4h22', '#6E5040', 2), 8);
        s += G(x + half, y + 120, 1, R(-half - 6, -9, w + 12, 18, '#7A5A48', 3, 2) + C(-half + 6, 0, 3, K) + C(half - 6, 0, 3, K), -10);
      } else {
        s += C(x + half - 7, y + h * 0.6, 3.5, '#FFDD55', 2.5) + C(x + half + 7, y + h * 0.6, 3.5, '#FFDD55', 2.5);
      }
    } else if (id === 'beach') {
      s += R(x, y, w, h, '#C98F52', 3);
      for (k = 1; k < 6; k++) s += L('M' + n(x + k * w / 6) + ' ' + y + 'v' + h, K, 2.4);
      s += R(x + 5, y + 58, w - 10, 14, '#E0AC6E', 3, 2) + R(x + 5, y + h - 30, w - 10, 14, '#E0AC6E', 3, 2);
      // "gone swimming": a swim ring on a nail
      s += C(x + half, y + 72, 4, K) + '<circle cx="' + n(x + half) + '" cy="' + (y + 96) + '" r="20" fill="none" stroke="' + K + '" stroke-width="17"/>' +
        '<circle cx="' + n(x + half) + '" cy="' + (y + 96) + '" r="20" fill="none" stroke="#FFFFFF" stroke-width="11"/>' +
        '<circle cx="' + n(x + half) + '" cy="' + (y + 96) + '" r="20" fill="none" stroke="#E64A3B" stroke-width="11" stroke-dasharray="15.7 15.7"/>';
    } else {
      s += R(x, y, w, h, '#66758F', 3) + R(x + 6, y + 6, w - 12, h - 12, '#8696B0', 3, 12) + L('M' + n(x + half) + ' ' + (y + 6) + 'v' + (h - 12), K, 3);
      for (k = 0; k < 5; k++) s += P('M' + n(x + 10 + k * (w - 34) / 4) + ' ' + (y + h - 16) + 'l8 -16h9l-8 16Z', '#FFCF3F', 2);
      s += C(x + half, y + 70, 15, '#C9D3E2', 3) + L('M' + n(x + half - 9) + ' ' + (y + 70) + 'h18', K, 4) + C(x + half - 22, y + 46, 4, '#FF5A4E', 2) + C(x + half + 22, y + 46, 4, '#7FE0C0', 2);
    }
    return s;
  }

  // the tops of shut windows keep the four original colours
  var SHUT_CHAR = ['moon', 'bolt', 'clover', 'fish'];
  function n4(x) { return Math.max(0, Math.min(3, Math.floor(x / 170))); }

  // x,y,w,h is the opening; charId null = shut
  function windowUnit(id, x, y, w, h, charId, mood, roof) {
    var lk = LOOK[id], s = '', k, cx = x + w / 2, sy = y + h;
    var arch = id === 'haunted', round = id === 'space';
    if (arch) s += P('M' + (x - 7) + ' ' + (sy + 2) + 'V' + (y + 6) + 'Q' + (x - 2) + ' ' + (y - 24) + ' ' + cx + ' ' + (y - 46) + 'Q' + (x + w + 2) + ' ' + (y - 24) + ' ' + (x + w + 7) + ' ' + (y + 6) + 'V' + (sy + 2) + 'Z', lk.frame, 3);
    else if (round) s += R(x - 9, y - 10, w + 18, h + 14, lk.frame, 3, 24);
    else s += R(x - 7, y - 6, w + 14, h + 8, lk.frame, 3, 3);

    if (charId) {
      s += R(x, y, w, h, lk.inside, 3, round ? 16 : 0);
      for (k = 1; k < 6; k += 2) s += R(x + k * w / 6, y + 1.5, w / 6, h - 3, lk.stripe);
      // the whole window can be tapped: see .lodger in style.css and ui.js
      s += G(cx - 60, sy - 110 + 2, 1, '<g class="lodger" data-move="' + charId + '" style="--i:' + (cx % 7) + '"><rect width="120" height="112" fill="none" pointer-events="all"/>' + figure(charId, mood) + '</g>');
    } else {
      s += closed(id, x, y, w, h);
    }

    // sill
    s += R(x - 11, sy, w + 22, 13, lk.sill, 3, round ? 6 : 3) + R(x - 6, sy + 9, w + 12, 3, lk.under);
    if (id === 'xmas') s += P('M' + (x - 11) + ' ' + (sy + 4) + 'q12 -12 30 -5q18 -7 30 0q14 5 2 7q-30 -4 -62 -2Z', W, 2.4);

    // top
    var ah = roof || 50, aw = w + 20;
    s += G(x - 10, y - (ah - 12), 1, awningInner(id, charId || SHUT_CHAR[n4(x)], aw, ah));
    return s;
  }

  function unit(id, x, y, w, h, charId, mood, ah) {
    var s = windowUnit(id, x, y, w, h, charId, mood, ah);
    var top = y - ((ah || 50) - 12);
    if (charId) s += emblem(charId, x + w / 2, top + (ah || 50) * (id === 'xmas' ? 0.48 : 0.4), 27);
    return s;
  }

  /* ------------------------------------------------------------------ the facade */

  var CX = [108, 276, 444, 612];
  var WY = 96, WH = 138, WW = 128;
  var AH = { city: 50, beach: 50, xmas: 40, haunted: 36, space: 46 };

  function cityBack() {
    var s = R(-400, -400, 1520, 1100, '#F4A9B8'), k, x;
    var bricks = [[8, 60], [26, 74], [182, 132], [192, 146], [174, 262], [300, 44], [322, 58], [528, 262], [694, 120], [684, 136], [700, 262], [352, 268]];
    for (k = 0; k < bricks.length; k++) s += R(bricks[k][0], bricks[k][1], 20, 8, '#E3899C', 0, 2);
    s += R(-400, -400, 1520, 414, '#2F8F74') + R(-400, 14, 1520, 14, W, 3);
    for (x = -392; x < 1120; x += 24) s += R(x, 28, 12, 9, W, 2.5);
    s += R(353, 36, 14, 236, '#2F8F74', 3) + R(356, 40, 3.5, 228, '#6BC0A5') + R(345, 28, 30, 14, '#2F8F74', 3, 3);
    for (x = 92; x < 260; x += 76) s += R(349, x, 22, 7, K, 0, 2);
    s += P('M353 270V282Q353 290 363 290H383V278H371Q367 278 367 272V270Z', '#2F8F74', 3);
    return s;
  }
  function cityFront(ids) {
    var s = '', k;
    if (ids.length > 1) s += L('M146 126C164 62 232 58 262 118', K, 3.5, ' stroke-dasharray="2 10"') + parcel(205, 77, 28, charOf(ids[0]).color, 16);
    s += pot(CX[2] - 52, WY + WH - 2, 0.8) + pot(CX[1] + 54, WY + WH - 2, 0.75, '#D93A2B');
    s += cat(CX[3] + 46, WY + WH + 1, 0.82);
    // laundry
    s += L('M386 256Q520 276 694 254', K, 2.5);
    s += P('M414 259L424 262L430 258L440 267L435 273L431 270L430 287L413 285L414 267L409 270L405 263Z', '#7FE0C0', 3);
    s += P('M462 265H474L473 278Q482 280 480 286Q476 290 462 285Z', W, 3) + R(462, 268, 11, 4, '#D93A2B');
    s += P('M486 266H498L497 279Q506 281 504 287Q500 291 486 286Z', W, 3) + R(486, 269, 11, 4, '#D93A2B');
    s += P('M528 266H566L570 292L553 293L547 276L541 293L524 292Z', '#1D4FB8', 3) + R(596, 264, 28, 24, '#FFDD55', 3, 2) + L('M596 272H624M596 280H624', '#E3B62B', 3);
    var pegs = [[416, 258], [432, 259], [466, 264], [491, 265], [532, 265], [561, 265], [600, 263], [620, 262]];
    for (k = 0; k < pegs.length; k++) s += R(pegs[k][0], pegs[k][1] - 4, 5, 10, '#BF8F5E', 1.8, 1);
    s += R(-400, 290, 1520, 400, '#2F8F74', 3);
    s += pot(38, 289, 1.1) + pot(84, 289, 0.85, W) + pot(312, 288, 1.15, '#1D4FB8');
    return s;
  }

  function beachBack() {
    var s = R(-400, -400, 1520, 700, '#9ADCEB') + sun(30, 34, 20);
    s += E(200, 34, 34, 11, W) + E(222, 26, 22, 14, W) + E(520, 26, 30, 10, W) + gull(358, 24, 0.8) + gull(398, 40, 0.55) + gull(700, 32, 0.7);
    s += R(-400, 150, 1520, 120, '#2397AE', 3) + R(-400, 196, 1520, 74, '#35B2C2') + wave(-12, 172, 744, '#8FE0E4', 3);
    s += R(-400, 242, 1520, 400, '#F6D78F', 3);
    // one striped hut per window
    var cols = ['#E64A3B', '#2F8F74', '#F2A32B', '#3E7BF0'], k, j, cx;
    for (k = 0; k < 4; k++) {
      cx = CX[k];
      s += R(cx - 78, 66, 156, 202, W, 3);
      for (j = 0; j < 4; j++) s += R(cx - 78 + 39 * j + 1.5, 68, 19.5, 198, cols[k]);
      s += R(cx + 66, 68, 10, 198, 'rgba(23,59,74,.18)');
      s += P('M' + (cx - 84) + ' 70L' + cx + ' 8L' + (cx + 84) + ' 70Z', cols[k], 3.5) + L('M' + (cx - 70) + ' 62L' + cx + ' 11', W, 5) + C(cx, 38, 7, W, 3);
      s += R(cx - 82, 264, 164, 9, '#C98F52', 3, 2);
    }
    return s;
  }
  function beachFront() {
    var s = '';
    s += parasol(14, 296, 0.95, '#E64A3B', 10);
    s += crab(194, 296, 0.95) + L('M160 296h10M218 296h9', '#C9A25C', 3);
    s += iceCream(360, 290, 1);
    // sand castle with a flag
    s += P('M500 294V270H508V276H514V270H522V276H528V270H536V294Z', '#E9B45C', 3) + P('M488 296V282H500V296ZM536 296V282H548V296Z', '#E9B45C', 3) +
      P('M512 294v-9q6 -8 12 0v9Z', '#8C6A44', 2.4) + L('M522 270v-20', K, 2.6) + P('M522 250l18 6l-18 7Z', '#D93A2B', 2.4);
    s += starfish(668, 280, 0.95) + E(84, 284, 6, 4, W, 2) + E(430, 288, 7, 5, '#F78FC4', 2) + E(612, 292, 5, 3.5, W, 2);
    return s;
  }

  function xmasBack() {
    var s = R(-400, -400, 1520, 1100, '#1F2F57'), k, j;
    s += flakes([[18, 20], [70, 44], [130, 12], [590, 14], [660, 40], [705, 70], [12, 130], [708, 170], [30, 210], [700, 235], [250, 8], [470, 10], [360, 30]], 2.4);
    // chalet: log wall
    s += R(26, 70, 668, 206, '#9A6640', 3);
    for (j = 0; j < 9; j++) {
      s += L('M27 ' + (92 + j * 22) + 'H693', '#6E4426', 3);
    }
    for (k = 0; k < 2; k++) for (j = 0; j < 9; j++) s += C(k ? 696 : 24, 82 + j * 22, 10, '#B98457', 3) + C(k ? 696 : 24, 82 + j * 22, 3.5, '#8A5A3B');
    // chimney and roof under snow
    s += R(556, -2, 34, 40, '#8C3B32', 3) + P('M550 2q8 -12 22 -6q18 -8 26 6v4h-48Z', W, 3) + C(584, -18, 8, '#C9D3EE') + C(600, -30, 11, '#C9D3EE');
    s += P('M-6 82L120 20H600L726 82Z', '#6E4426', 3);
    s += P('M-10 78C6 66 60 40 120 14H600C660 40 712 64 730 78Q704 90 678 76Q650 92 622 72Q590 66 560 68Q530 84 500 68Q460 62 430 70Q400 86 372 68Q330 62 290 70Q262 84 232 68Q200 62 170 70Q140 86 112 70Q80 74 52 80Q22 92 -10 78Z', W, 3);
    s += L('M130 28Q220 22 300 28M470 40Q530 34 590 40M70 56q30 -16 60 -20', '#C9D9F4', 4);
    return s;
  }
  function xmasFront(ids) {
    var s = '', k;
    s += lights(30, 50, 690, 14, 82);
    for (k = 0; k < 4; k++) if (k >= ids.length) s += wreath(CX[k], 204, 16);
    s += P('M-400 280Q-200 262 0 278Q90 258 180 280Q300 268 420 282Q560 264 720 278Q900 270 1120 282V700H-400Z', '#EEF4FF', 3);
    s += pine(22, 294, 0.95, true);
    s += gift(150, 292, 28, 22, '#D93A2B', '#FFDD55') + gift(184, 294, 22, 30, '#2F8F74', W) + gift(520, 292, 34, 18, '#3E7BF0', W);
    s += cat(354, 280, 0.7) + P('M330 262q4 -22 22 -20q10 2 8 14l-8 -6Z', '#D93A2B', 2.6) + C(360, 257, 4.5, W, 2);
    // the snowman leans in from the side to have a look
    s += snowman(714, 300, 0.95, -24);
    return s;
  }

  function hauntedBack() {
    var s = R(-400, -400, 1520, 1100, '#2B1F4A') + moon(64, 40, 32);
    s += star(180, 20, 6) + star(300, 36, 4) + star(548, 16, 5) + star(700, 120, 4) + star(16, 150, 4) + star(420, 14, 4);
    s += E(96, 56, 40, 8, '#4E3D76') + E(636, 30, 46, 9, '#4E3D76');
    // crooked mansion
    s += P('M28 278L34 92L18 98L96 30L150 70L172 52L196 56L214 34L252 74L300 60L380 16L392 44L448 66L500 44L520 14L546 46L560 34L640 62L704 96L688 94L694 278Z', '#53417C', 3.5);
    s += P('M18 98L96 30L190 108L172 108L96 50L34 98ZM196 90L214 34L280 92L262 92L218 56ZM306 88L380 16L466 92L446 92L380 38L324 90ZM470 90L520 14L580 92L562 92L522 40L486 92ZM566 74L640 62L712 102L694 112L636 82L576 94Z', '#2E2250', 3);
    var k;
    for (k = 0; k < 7; k++) s += L('M36 ' + (110 + k * 26) + 'q180 ' + (k % 2 ? 6 : -5) + ' 330 1t326 ' + (k % 2 ? -4 : 3), '#44346A', 3);
    s += C(380, 56, 9, '#FFDD55', 3) + L('M380 47v18M371 56h18', K, 2);
    return s;
  }
  function hauntedFront(ids) {
    var s = '';
    s += web(20, 56, 54, 1, 1) + web(700, 62, 46, -1, 1);
    s += bat(186, 30, 0.8, -8) + bat(560, 58, 0.62, 12) + bat(478, 26, 0.5, -4);
    s += ghost(692, 196, 0.85, -18) + R(702, 150, 30, 130, '#53417C') + L('M702 150v130', K, 3.5);
    s += P('M-400 282Q-100 268 100 282Q250 272 400 284Q560 270 720 280Q900 272 1120 282V700H-400Z', '#261B40', 3);
    s += pumpkin(36, 292, 1, 'grin') + pumpkin(188, 296, 0.95, 'yawn') + L('M214 258q6 -4 3 -10M222 262q9 -3 8 -13', '#F3ECFF', 2.4);
    s += tombstone(362, 298, 0.8, -8) + pumpkin(528, 294, 0.66, 'grin') + tombstone(676, 300, 0.7, 10);
    return s;
  }

  function spaceBack() {
    var s = R(-400, -400, 1520, 1100, '#10172E'), k, x;
    s += star(24, 24, 7) + star(120, 14, 4) + star(214, 30, 5) + star(330, 10, 4) + star(470, 28, 6) + star(596, 12, 4) + star(704, 48, 5) + star(8, 120, 4);
    s += planet(652, 30, 22, '#F2882E', '#C56412', '#FFDD55') + planet(74, 30, 12, '#7FE0C0', '#3FAE92');
    // hull
    s += P('M14 80L40 52H680L706 80V300H14Z', '#8593AD', 3.5) + R(20, 58, 680, 238, '#8593AD') + P('M14 80L40 52H680L706 80H14Z', '#AEB9CE', 3);
    s += L('M28 72L44 58H420', '#D9E2F2', 4);
    for (k = 1; k < 4; k++) s += L('M' + ((CX[k - 1] + CX[k]) / 2) + ' 80V292', '#5B6B93', 3);
    var list = [];
    for (x = 40; x < 700; x += 34) list.push([x, 66], [x + 6, 268]);
    s += rivets(list);
    s += R(14, 250, 692, 12, '#46526B', 3) + R(330, 36, 8, 18, '#AEB9CE', 3) + P('M306 22Q334 46 362 22Z', '#EDF3FB', 3) + L('M334 33V8', K, 3) + C(334, 7, 4, '#FF5A4E', 2);
    return s;
  }
  function spaceFront() {
    var s = '';
    s += sandwich(196, 28, 0.82, -14);
    s += rocket(522, 30, 0.6, 62);
    s += R(-400, 284, 1520, 400, '#46526B', 3);
    var x;
    for (x = 8; x < 720; x += 48) s += P('M' + x + ' 300l10 -16h16l-10 16Z', '#FFCF3F');
    s += L('M0 284H720', K, 3);
    s += porthole(360, 268, 17, C(360, 272, 8, '#B6E03A', 2) + C(360, 270, 3.5, W) + C(361, 270, 1.6, K));
    // a loose sock
    s += G(30, 250, 0.9, P('M-6 -18H8L7 2Q18 6 14 14Q8 19 -6 10Z', W, 3) + R(-6, -15, 14, 5, '#D93A2B'), 34);
    return s;
  }

  var BACK = { city: cityBack, beach: beachBack, xmas: xmasBack, haunted: hauntedBack, space: spaceBack };
  var FRONT = { city: cityFront, beach: beachFront, xmas: xmasFront, haunted: hauntedFront, space: spaceFront };

  function facade(id, castIds) {
    id = theme(id); ink(id);
    var ids = (castIds || []).slice(0, 4), s = BACK[id](ids), i;
    var moods = ['happy', 'idle', 'idle', 'happy'];
    for (i = 0; i < 4; i++) {
      var u = unit(id, CX[i] - WW / 2, WY, WW, WH, ids[i] || null, moods[i], AH[id]);
      s += id === 'haunted' ? '<g transform="rotate(' + [-2.2, 1.6, -1.2, 2.4][i] + ' ' + CX[i] + ' 236)">' + u + '</g>' : u;
    }
    s += FRONT[id](ids);
    return svg('0 0 720 300', '100%', '100%', 'xMidYMax slice', s);
  }

  /* ------------------------------------------------------------------ the winner */

  function winner(id, charId) {
    id = theme(id); ink(id);
    var t = TOKENS[id], s = R(0, 0, 160, 200, t.wall, 0, 4), k, x, y;
    var cols = ['#D93A2B', '#3E7BF0', '#FFDD55', '#F78FC4', '#7FE0C0', '#F2882E'];
    if (MORE[id]) s += MORE[id].winnerBack();
    if (id === 'beach') s += R(1, 120, 158, 40, '#2397AE') + R(1, 150, 158, 49, '#F6D78F') + sun(22, 20, 9);
    if (id === 'xmas') s += R(8, 40, 144, 142, '#9A6640', 3) + flakes([[14, 16], [40, 8], [146, 24], [120, 6], [6, 90], [154, 120]], 2);
    if (id === 'haunted') s += moon(136, 24, 16) + web(3, 3, 40, 1, 1);
    if (id === 'space') s += star(12, 18, 5) + star(146, 30, 4) + star(150, 140, 5) + star(10, 120, 4) + R(8, 44, 144, 140, '#8593AD', 3, 14);
    s += unit(id, 16, 56, 128, 116, charId, 'happy', 50);

    var bits = [[14, 42, 20], [148, 70, -30], [10, 108, -15], [150, 128, 35], [40, 12, 40], [118, 14, -20], [152, 172, 15], [8, 160, -25], [78, 8, 30], [56, 192, -12], [104, 192, 25]];
    for (k = 0; k < bits.length; k++) {
      x = bits[k][0]; y = bits[k][1];
      if (id === 'city' || MORE[id]) s += G(x, y, 1, R(-5, -2.8, 10, 5.6, cols[k % 6], 1.8, 1), bits[k][2]);
      else if (id === 'beach') s += k % 3 === 0 ? starfish(x, y, 0.45) : G(x, y, 1, C(0, 0, 4, cols[k % 6], 1.8), bits[k][2]);
      else if (id === 'xmas') s += k % 2 ? G(x, y, 1, R(-4, -4, 8, 8, cols[k % 6], 1.8, 1) + L('M0 -4v8', W, 1.6), bits[k][2]) : star(x, y, 7, '#FFDD55');
      else if (id === 'haunted') s += k % 3 === 0 ? bat(x, y, 0.3, bits[k][2]) : G(x, y, 1, E(0, 0, 4.5, 6, k % 2 ? '#F2882E' : '#B6E03A', 1.8) + L('M0 6q3 4 0 8', W, 1), bits[k][2]);
      else s += k % 2 ? star(x, y, 7, cols[k % 6]) : C(x, y, 3.5, cols[k % 6], 1.8);
    }
    if (MORE[id]) s += MORE[id].winnerFront();
    else if (id === 'city') s += pot(24, 172, 0.9, '#D93A2B') + pot(136, 172, 0.9, W);
    else if (id === 'beach') s += crab(28, 196, 0.7) + iceCream(128, 195, 0.7);
    else if (id === 'xmas') s += pine(18, 198, 0.42, true) + snowman(146, 202, 0.5, -14);
    else if (id === 'haunted') s += pumpkin(22, 198, 0.62, 'grin') + ghost(142, 176, 0.48, 14);
    else s += sandwich(36, 188, 0.5, -10) + rocket(138, 178, 0.45, -30);
    return svg('0 0 160 200', '100%', '100%', 'xMidYMid meet', s + R(1.5, 1.5, 157, 197, 'none', 3, 4));
  }

  /* ------------------------------------------------------------------ theme picker pictures */

  function picture(id) {
    id = theme(id); ink(id);
    var s = R(0, 0, 160, 96, TOKENS[id].wall, 0, 4);
    if (MORE[id]) s += MORE[id].picture();
    else if (id === 'city') {
      s += R(1, 1, 158, 12, '#2F8F74') + R(1, 12, 158, 6, W, 2) + R(8, 84, 144, 11, '#2F8F74', 2.6);
      var k, x, cols = ['#1D4FB8', '#FFC928'];
      for (k = 0; k < 2; k++) {
        x = 20 + k * 76;
        s += R(x, 38, 44, 44, W, 2.6) + R(x + 4, 42, 36, 36, '#E4F3EC', 2) + P('M' + (x - 5) + ' 30H' + (x + 49) + 'V40q-9 9 -18 0q-9 9 -18 0q-9 9 -18 0Z', cols[k], 2.6) + R(x - 3, 80, 50, 6, W, 2.4);
      }
      s += R(25, 58, 34, 14, '#FFDD55', 2.6, 2) + R(34, 48, 15, 12, '#FFDD55', 2.6, 2) + C(38, 57, 3.4, W, 1.6) + C(46, 57, 3.4, W, 1.6) + C(38.5, 57.5, 1.4, K) + C(46.5, 57.5, 1.4, K);
      s += cat(118, 80, 0.6) + R(73, 18, 8, 66, '#2F8F74', 2.4) + parcel(77, 32, 13, '#1D4FB8', 15);
    } else if (id === 'beach') {
      s += R(0, 48, 160, 20, '#2397AE', 2.6) + wave(4, 57, 72, '#8FE0E4', 2) + R(0, 66, 160, 30, '#F6D78F', 2.6, 0) + sun(24, 22, 11) + sailboat(62, 52, 0.55);
      var j;
      s += R(104, 34, 44, 46, W, 2.6);
      for (j = 0; j < 3; j++) s += R(108 + j * 15, 36, 7, 42, '#E64A3B');
      s += P('M99 36L126 12L153 36Z', '#E64A3B', 2.8) + R(116, 52, 20, 28, '#C98F52', 2.4, 8);
      s += parasol(62, 88, 0.55, '#F2A32B', -10) + crab(24, 90, 0.6) + iceCream(96, 90, 0.55);
    } else if (id === 'xmas') {
      s += flakes([[10, 12], [34, 28], [60, 10], [150, 14], [138, 40], [12, 52], [96, 8]], 1.8);
      s += R(52, 44, 66, 38, '#9A6640', 2.6) + R(62, 54, 18, 18, '#FFE7AE', 2.4) + L('M71 54v18M62 63h18', K, 2) + R(90, 56, 18, 26, '#B5303A', 2.4) + wreath(99, 65, 4.5);
      s += P('M42 50L85 14L128 50Q118 56 108 48Q98 56 86 48Q74 56 64 48Q54 56 42 50Z', W, 2.8) + lights(52, 46, 118, 8, 33);
      s += P('M-2 82Q40 72 80 82Q120 74 162 82V98H-2Z', '#EEF4FF', 2.6) + pine(25, 88, 0.55, true) + snowman(141, 90, 0.55, -10) + gift(46, 90, 14, 11, '#D93A2B', '#FFDD55');
    } else if (id === 'haunted') {
      s += R(0, 0, 160, 96, '#2B1F4A', 0, 4) + moon(122, 26, 18) + web(2, 2, 34, 1, 1);
      s += P('M48 82L52 38L42 42L66 14L86 34L94 30L108 46L118 44L112 82Z', '#53417C', 2.8) + P('M42 42L66 14L90 40L82 40L66 22L52 40Z', '#2E2250', 2.2);
      s += R(61, 44, 12, 16, '#FFDD55', 2.4, 5) + L('M67 44v16', K, 1.8) + R(88, 52, 11, 14, '#DCEBC4', 2.4, 4) + P('M70 82v-14q7 -9 14 0v14Z', K);
      s += bat(104, 14, 0.42, -8) + bat(138, 50, 0.34, 10);
      s += P('M-2 82Q50 74 90 84Q130 76 162 82V98H-2Z', '#261B40', 2.4) + pumpkin(26, 90, 0.62, 'yawn') + ghost(138, 74, 0.55, -10) + tombstone(52, 90, 0.36, -10);
    } else {
      s += R(0, 0, 160, 96, '#10172E', 0, 4) + star(14, 14, 5) + star(48, 30, 3) + star(100, 12, 4) + star(150, 56, 4) + star(16, 62, 3);
      s += planet(128, 28, 15, '#F2882E', '#C56412', '#FFDD55') + P('M20 96V66L34 52H112L126 66V96Z', '#8593AD', 2.8) + L('M28 66L38 57H80', '#D9E2F2', 3);
      s += porthole(50, 76, 13) + porthole(96, 76, 13, C(96, 79, 6, '#B6E03A', 1.6) + C(96, 77, 2.6, W) + C(96.6, 77, 1.2, K)) + sandwich(66, 24, 0.55, -12) + rocket(140, 72, 0.45, 25);
    }
    return svg('0 0 160 96', '100%', '100%', 'xMidYMid meet', s + R(1.5, 1.5, 157, 93, 'none', 3, 4));
  }

  /* ------------------------------------------------------------------ backdrop */
  // 1200 x 800, sliced. Phone portrait shows x 377..823 (all of y); phone landscape shows y 158..642
  // (all of x). So life goes to the top and bottom of the middle column and to both side edges.

  function backdropBody(id) {
    var t = TOKENS[id], s = R(-10, -10, 1220, 820, t.wall), k, x, y, list;
    if (MORE[id]) s += MORE[id].backdrop();
    else if (id === 'city') {
      var b = [[80, 140], [104, 160], [1060, 240], [1088, 260], [150, 560], [1010, 600], [420, 120], [448, 138], [740, 700], [300, 300], [880, 380], [280, 690]];
      for (k = 0; k < b.length; k++) s += R(b[k][0], b[k][1], 36, 13, t.wallLine, 0, 3);
      s += R(-10, -10, 1220, 56, '#2F8F74') + R(-10, 46, 1220, 24, W, 3);
      for (x = 0; x < 1200; x += 40) s += R(x, 70, 20, 14, W, 2.5);
      // side windows
      var win = [[24, 210, '#1D4FB8', 0], [24, 440, '#FFC928', 1], [1072, 190, '#7FE0C0', 1], [1072, 440, '#D93A2B', 0]];
      for (k = 0; k < 4; k++) {
        x = win[k][0]; y = win[k][1];
        s += R(x, y, 104, 128, W, 3, 3);
        if (win[k][3]) s += R(x + 9, y + 9, 86, 110, '#2F8F74', 3) + L('M' + (x + 52) + ' ' + (y + 9) + 'v110', K, 3) + L('M' + (x + 18) + ' ' + (y + 54) + 'h24M' + (x + 62) + ' ' + (y + 54) + 'h24M' + (x + 18) + ' ' + (y + 76) + 'h24M' + (x + 62) + ' ' + (y + 76) + 'h24M' + (x + 18) + ' ' + (y + 98) + 'h24M' + (x + 62) + ' ' + (y + 98) + 'h24', '#1F6B57', 6);
        else s += R(x + 9, y + 9, 86, 110, '#E4F3EC', 3) + R(x + 52, y + 11, 20, 106, '#CFE6DB');
        s += P('M' + (x - 8) + ' ' + (y - 16) + 'h120v30q-15 16 -30 0q-15 16 -30 0q-15 16 -30 0q-15 16 -30 0Z', win[k][2], 3) + R(x - 8, y + 128, 120, 13, W, 3, 3);
      }
      s += cat(76, 566, 1.1) + pot(1108, 318, 1.1, '#D93A2B') + pot(46, 336, 1);
      s += R(168, 70, 16, 690, '#2F8F74', 3) + R(1016, 70, 16, 690, '#2F8F74', 3);
      for (y = 180; y < 760; y += 190) s += R(162, y, 28, 9, K) + R(1010, y + 60, 28, 9, K);
      // washing line at the top of the middle
      s += L('M392 92Q600 138 808 92', K, 2.5) + P('M452 110l14 5l8 -5l14 12l-7 8l-6 -4l-1 23l-22 -3l1 -24l-7 4l-6 -9Z', '#7FE0C0', 3) +
        R(580, 118, 38, 32, '#FFDD55', 3, 2) + P('M702 112h15l-1 18q12 2 9 11q-5 6 -23 -2Z', W, 3);
      s += R(-10, 730, 1220, 90, '#2F8F74', 3) + pot(70, 729, 1.6) + pot(400, 729, 1.3, W) + pot(792, 729, 1.3, '#1D4FB8') + pot(1140, 729, 1.6, '#D93A2B');
    } else if (id === 'beach') {
      s += sun(446, 112, 30);
      s += E(700, 110, 54, 17, W) + E(734, 96, 34, 22, W) + E(240, 130, 50, 15, W) + E(980, 190, 56, 16, W) + E(1010, 176, 30, 20, W);
      s += gull(560, 140, 1) + gull(604, 166, 0.7) + gull(1090, 240, 1) + gull(160, 320, 0.7);
      s += R(-10, 520, 1220, 140, '#7FD0DE') + L('M-10 520H1210', K, 3) + wave(40, 556, 250, '#C8EEF2', 3) + wave(520, 590, 170, '#C8EEF2', 3) + wave(900, 548, 260, '#C8EEF2', 3) + sailboat(300, 524, 0.9) + sailboat(1040, 522, 0.7);
      s += P('M-10 640Q200 615 420 648Q640 678 860 646Q1040 620 1210 642V810H-10Z', '#F6D78F', 3);
      // huts and parasols at the sides
      var hut = [[18, '#E64A3B'], [1086, '#2F8F74']];
      for (k = 0; k < 2; k++) {
        x = hut[k][0];
        s += R(x, 420, 96, 190, W, 3);
        for (y = 0; y < 3; y++) s += R(x + 8 + y * 32, 422, 16, 186, hut[k][1]);
        s += P('M' + (x - 12) + ' 424L' + (x + 48) + ' 370L' + (x + 108) + ' 424Z', hut[k][1], 3.5) + R(x + 26, 500, 44, 110, '#C98F52', 3, 18) + C(x + 60, 560, 4, K);
      }
      s += parasol(186, 668, 1.15, '#F2A32B', 12) + parasol(1012, 660, 1.05, '#E64A3B', -14);
      s += crab(470, 728, 1.3) + iceCream(744, 728, 1.3) + starfish(590, 716, 1) + starfish(90, 690, 1.2) + crab(1120, 700, 1) + E(400, 700, 9, 6, W, 2.5) + E(810, 696, 8, 5, '#F78FC4', 2.5);
    } else if (id === 'xmas') {
      list = [];
      for (k = 0; k < 90; k++) list.push([(k * 137.5) % 1200, (k * 89.3 + (k % 7) * 13) % 650]);
      s += flakes(list, 2.2);
      s += moon(770, 116, 26);
      s += lights(-10, 62, 1210, 34, 150);
      // chalets on the hills at both sides
      s += P('M-10 620Q160 560 330 650Q600 700 870 650Q1040 560 1210 610V810H-10Z', '#34477E', 3);
      var ch = [[30, 470], [1062, 450]];
      for (k = 0; k < 2; k++) {
        x = ch[k][0]; y = ch[k][1];
        s += R(x, y + 40, 108, 90, '#9A6640', 3) + R(x + 16, y + 62, 30, 30, '#FFE7AE', 3) + L('M' + (x + 31) + ' ' + (y + 62) + 'v30M' + (x + 16) + ' ' + (y + 77) + 'h30', K, 2.4) + R(x + 62, y + 76, 30, 54, '#B5303A', 3) + wreath(x + 77, y + 92, 8);
        s += P('M' + (x - 16) + ' ' + (y + 46) + 'L' + (x + 54) + ' ' + (y - 16) + 'L' + (x + 124) + ' ' + (y + 46) + 'q-18 12 -35 0q-18 12 -35 0q-18 12 -35 0q-18 12 -35 0Z', W, 3) + lights(x - 4, y + 52, x + 112, 10, 38);
      }
      s += pine(182, 640, 1.35, true) + pine(1008, 640, 1.1, true) + pine(120, 380, 0.7) + pine(1136, 330, 0.6);
      s += P('M-10 700Q200 660 420 716Q600 740 800 712Q1000 664 1210 700V810H-10Z', '#D5E2F7', 3);
      s += snowman(446, 738, 1.05, 8) + gift(712, 732, 44, 34, '#D93A2B', '#FFDD55') + gift(764, 738, 34, 46, '#2F8F74', W) + gift(70, 728, 46, 34, '#3E7BF0', W) + snowman(1130, 728, 0.9, -10);
    } else if (id === 'haunted') {
      s += moon(752, 122, 44) + moon(96, 222, 36);
      for (k = 0; k < 26; k++) s += star((k * 211 + 60) % 1200, (k * 97 + 30) % 420, k % 3 ? 4 : 7, '#8F7FC0');
      s += E(712, 120, 70, 11, t.wallLine) + E(130, 252, 66, 10, t.wallLine) + E(980, 190, 90, 13, t.wallLine);
      s += web(377, -2, 110, 1, 1, '#8272AE') + web(1202, -2, 190, -1, 1, '#8272AE') + web(-2, -2, 190, 1, 1, '#8272AE');
      s += bat(520, 100, 1, -10) + bat(470, 150, 0.6, 8) + bat(1050, 250, 0.9, 10) + bat(176, 190, 0.7, -12);
      s += P('M-10 640Q180 590 360 668Q600 710 850 666Q1040 590 1210 630V810H-10Z', '#2E2250', 3);
      // crooked houses at both sides
      s += P('M-10 660V430L-4 436L52 356L86 410L104 396L124 310L162 398L150 402L156 660Z', '#261B40', 3) + R(30, 462, 28, 40, '#FFDD55', 3, 12) + R(100, 440, 24, 36, '#FFDD55', 3, 10) + L('M44 462v40M112 440v36', K, 2.5);
      s += P('M1210 660V400L1196 406L1152 320L1118 396L1098 380L1064 452L1076 450L1060 660Z', '#261B40', 3) + R(1096, 470, 28, 40, '#FFDD55', 3, 12) + R(1152, 440, 24, 36, '#FFDD55', 3, 10) + L('M1110 470v40M1164 440v36', K, 2.5);
      s += ghost(196, 520, 1.1, 12) + tombstone(212, 676, 1.1, -10) + tombstone(1000, 668, 0.9, 12);
      s += P('M-10 716Q220 690 430 730Q640 748 800 724Q1000 694 1210 712V810H-10Z', '#261B40', 3);
      s += pumpkin(440, 738, 1.25, 'yawn') + pumpkin(768, 734, 1, 'grin') + pumpkin(718, 742, 0.62, 'grin') + pumpkin(80, 726, 1.3, 'grin') + pumpkin(1128, 728, 1.2, 'yawn') + ghost(1014, 560, 0.9, -12);
    } else {
      // hull panel lines, kept faint
      s += L('M-10 270H330M870 270H1210M-10 540H330M870 540H1210M230 -10V810M970 -10V810M377 130H823M377 690H823', t.wallLine, 4);
      list = [];
      for (y = 160; y < 680; y += 64) list.push([214, y], [246, y], [954, y], [986, y]);
      s += rivets(list);
      // windows into space
      s += porthole(98, 300, 82, planet(98, 300, 26, '#F2882E', '#C56412', '#FFDD55') + star(70, 268, 5) + star(128, 338, 4));
      s += porthole(100, 530, 66, star(80, 510, 6) + star(122, 548, 4) + star(112, 500, 3) + rocket(96, 532, 0.62, 40));
      s += porthole(1102, 290, 66, star(1080, 270, 6) + star(1122, 312, 4) + planet(1104, 292, 24, '#7FE0C0', '#3FAE92'));
      s += porthole(1100, 516, 82, C(1100, 540, 34, '#B6E03A', 3) + C(1100, 530, 15, W, 2.5) + C(1103, 531, 7, K) + L('M1088 556q12 8 24 0', K, 3));
      s += R(-10, -10, 1220, 150, '#10172E', 3) + star(420, 90, 8) + star(520, 114, 4) + star(660, 80, 5) + star(790, 118, 6) + star(150, 90, 6) + star(1050, 100, 7) + star(300, 116, 4) + star(930, 74, 4);
      s += planet(722, 98, 24, '#F78FC4', '#D7639F', '#FFDD55') + planet(230, 92, 18, '#3E7BF0', '#2A5AC0');
      s += R(-10, 134, 1220, 18, '#8593AD', 3) + R(-10, 692, 1220, 120, '#46526B', 3);
      for (x = 0; x < 1200; x += 70) s += P('M' + x + ' 712l14 -20h22l-14 20Z', '#FFCF3F');
      s += sandwich(496, 188, 1.05, -14) + rocket(1040, 170, 0.8, 55) +
        porthole(600, 736, 26, C(600, 742, 12, '#B6E03A', 2) + C(600, 738, 5.5, W) + C(601, 738, 2.4, K));
      s += G(752, 666, 1.3, P('M-6 -18H8L7 2Q18 6 14 14Q8 19 -6 10Z', W, 3) + R(-6, -15, 14, 5, '#D93A2B'), 34);
      s += R(430, 716, 56, 44, '#9AA8BC', 3, 6) + R(440, 726, 36, 10, '#FFCF3F', 2);
    }
    return s;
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
    var p = lw / 2, w = s - lw, big = s >= 20;
    function u(v) { return Math.round(s * v); }
    g.save();
    g.lineJoin = 'round'; g.lineCap = 'round';
    if (MORE[id]) MORE[id].junk(g, x, y, s, color, symbolPath, u, lw);
    else if (id === 'city') {
      // cardboard box with a wide tape
      box2(g, x + p, y + p, w, w, s * 0.1, t.junk, 0);
      rect(g, x + lw, y + lw, s - 2 * lw, Math.max(1, u(0.1)), t.junkEdge);
      rect(g, x + lw, y + u(0.23), s - 2 * lw, u(0.56), color);
      box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K);
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.51), u(0.52));
    } else if (id === 'beach') {
      // bucket full of sand
      box2(g, x + p, y + p, w, w, s * 0.1, t.junk, lw, K);
      g.beginPath();
      g.moveTo(x + lw, y + u(0.28)); g.lineTo(x + s - lw, y + u(0.28)); g.lineTo(x + s - u(0.13), y + s - lw); g.lineTo(x + u(0.13), y + s - lw); g.closePath();
      g.fillStyle = color; g.fill(); g.lineWidth = lw; g.strokeStyle = K; g.stroke();
      rect(g, x + p, y + u(0.25), w, Math.max(1, u(0.11)), '#FFFFFF');
      if (s >= 15) { dot(g, x + u(0.3), y + u(0.15), Math.max(1, s * 0.05), '#A97D40'); dot(g, x + u(0.68), y + u(0.13), Math.max(1, s * 0.05), '#A97D40'); }
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.66), u(0.46));
    } else if (id === 'xmas') {
      // wrapped present: paper in the sender's colour, ribbon to one side
      box2(g, x + p, y + p, w, w, s * 0.1, color, 0);
      var rib = color === '#FFFFFF' ? '#D93A2B' : '#FFFFFF', rw = Math.max(1, u(0.12));
      rect(g, x + u(0.12), y + lw, rw, s - 2 * lw, rib);
      rect(g, x + lw, y + u(0.2), s - 2 * lw, rw, rib);
      if (s >= 15) {
        dot(g, x + u(0.12) + rw / 2 - u(0.08), y + u(0.2), Math.max(1, s * 0.07), rib);
        dot(g, x + u(0.12) + rw / 2 + u(0.1), y + u(0.2), Math.max(1, s * 0.07), rib);
      }
      box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K);
      if (big) mark(g, symbolPath, color, x + u(0.62), y + u(0.64), u(0.5));
    } else if (id === 'haunted') {
      // old crate, painted by its sender, nails in the corners
      box2(g, x + p, y + p, w, w, s * 0.06, t.junk, 0);
      poly(g, [x + lw, y + u(0.2), x + s - lw, y + u(0.14), x + s - lw, y + u(0.8), x + lw, y + u(0.87)], color);
      g.strokeStyle = K; g.lineWidth = Math.max(1, lw * 0.6);
      g.beginPath(); g.moveTo(x + lw, y + u(0.2)); g.lineTo(x + s - lw, y + u(0.14)); g.moveTo(x + lw, y + u(0.87)); g.lineTo(x + s - lw, y + u(0.8)); g.stroke();
      var nr = Math.max(0.8, s * 0.05);
      dot(g, x + u(0.16), y + u(0.1), nr, K); dot(g, x + u(0.84), y + u(0.08), nr, K); dot(g, x + u(0.16), y + u(0.93), nr, K); dot(g, x + u(0.84), y + u(0.9), nr, K);
      box2(g, x + p, y + p, w, w, s * 0.06, null, lw, K);
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.5), u(0.54));
    } else {
      // metal pod with a wide coloured window
      box2(g, x + p, y + p, w, w, s * 0.3, t.junk, 0);
      rect(g, x + u(0.2), y + lw, u(0.6), Math.max(1, u(0.09)), t.junkEdge);
      box2(g, x + u(0.12), y + u(0.18), u(0.76), u(0.66), s * 0.22, color, Math.max(1, lw * 0.6), K);
      box2(g, x + p, y + p, w, w, s * 0.3, null, lw, K);
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.51), u(0.5));
    }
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
    if (MORE[id]) MORE[id].solid(g, x, y, s, col, u, lw);
    else if (id === 'city') {
      var h = u(0.5), m = Math.max(1, u(0.09));
      rect(g, x, y + m, u(0.5) - m, h - m, t.solidB);
      rect(g, x + u(0.5), y + m, s - u(0.5), h - m, t.solidB);
      rect(g, x, y + h + m, u(0.25), h - 2 * m, t.solidB);
      rect(g, x + u(0.25) + m, y + h + m, u(0.5) - m, h - 2 * m, t.solidB);
      rect(g, x + u(0.75) + m, y + h + m, s - u(0.75) - m, h - 2 * m, t.solidB);
    } else if (id === 'beach') {
      // wet sand with stones
      rect(g, x, y, s, u(0.2), '#A8855A');
      var a = c % 2;
      dot(g, x + u(a ? 0.32 : 0.62), y + u(0.55), s * 0.2, t.solidB);
      dot(g, x + u(a ? 0.27 : 0.57), y + u(0.5), s * 0.09, '#B5A391');
      dot(g, x + u(a ? 0.76 : 0.2), y + u(0.77), s * 0.11, t.solidB);
      dot(g, x + u(a ? 0.72 : 0.18), y + u(0.34), s * 0.05, '#F0DCB0');
    } else if (id === 'xmas') {
      // ice with a slanted shine
      poly(g, [x + u(0.14), y + u(0.86), x + u(0.56), y + u(0.14), x + u(0.76), y + u(0.14), x + u(0.34), y + u(0.86)], '#4E7FAC');
      poly(g, [x + u(0.66), y + u(0.86), x + u(0.9), y + u(0.46), x + u(0.98), y + u(0.46), x + u(0.74), y + u(0.86)], t.solidB);
      rect(g, x, y + u(0.05), s, Math.max(1, u(0.13)), '#EAF6FF');
    } else if (id === 'haunted') {
      // a row of gravestones
      g.beginPath();
      g.moveTo(x + u(0.1), y + s);
      g.lineTo(x + u(0.1), y + u(0.45));
      g.arc(x + s / 2, y + u(0.45), s / 2 - u(0.1), Math.PI, 0);
      g.lineTo(x + s - u(0.1), y + s);
      g.closePath();
      g.fillStyle = t.solidB; g.fill(); g.lineWidth = lw; g.strokeStyle = K; g.stroke();
      rect(g, x + u(0.43), y + u(0.3), Math.max(1, u(0.14)), u(0.45), t.solidA);
      rect(g, x + u(0.3), y + u(0.42), u(0.4), Math.max(1, u(0.13)), t.solidA);
    } else {
      // hull plate, hazard stripe along the middle
      rect(g, x, y + u(0.08), s, u(0.2), t.solidB);
      var yy = y + u(0.44), hh = u(0.3);
      rect(g, x, yy, s, hh, '#FFCF3F');
      poly(g, [x + u(0.5), yy, x + s, yy, x + u(0.7), yy + hh, x + u(0.2), yy + hh], K);
      if (s >= 15) { dot(g, x + u(0.16), y + u(0.87), s * 0.06, K); dot(g, x + u(0.84), y + u(0.87), s * 0.06, K); }
    }
    rect(g, x, y, s, lw, K);
    rect(g, x, y + s - lw, s, lw, K);
    g.restore();
  }

  // what a place in its own file draws with. ink() is the outline colour of the place
  var KIT = { P: P, L: L, R: R, C: C, E: E, G: G, star: star, wave: wave, CX: CX, box2: box2, rect: rect, dot: dot, poly: poly, mark: mark,
    ink: function () { return K; } };

  // def(KIT) returns { id, name, tokens, look, awningHeight, and the drawing functions }
  function add(def) {
    var d = def(KIT);
    LIST.push({ id: d.id, name: d.name });
    TOKENS[d.id] = d.tokens;
    LOOK[d.id] = d.look;
    AH[d.id] = d.awningHeight || 50;
    BACK[d.id] = d.back;
    FRONT[d.id] = d.front;
    MORE[d.id] = d;
  }

  root.RowdyScenes = {
    add: add,
    LIST: LIST, tokens: tokens, facade: facade, winner: winner, picture: picture, backdrop: backdrop,
    awning: awning, paintJunk: paintJunk, paintSolid: paintSolid
  };
})(typeof window !== 'undefined' ? window : globalThis);
