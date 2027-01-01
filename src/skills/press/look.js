/* Press on the screen: its icon, its picture, its sound and the shutter that comes down. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;
  // their ceiling: a shutter with a grumpy face that has come down `rows` rows
  function drawPress(c, rows) {
    var g = c.g, S = c.S, dpr = c.dpr, INK = D.INK, WHITE = D.WHITE;
    var t = c.T(), w = c.COLS * S, h = rows * S, mid = w / 2;
    g.fillStyle = t.shutterA;
    g.fillRect(0, 0, w, h);
    g.fillStyle = t.shutterB;
    for (var y = h - S * 0.5; y > -S; y -= S * 0.55) g.fillRect(0, y, w, Math.max(1, S * 0.14));
    g.fillStyle = INK;
    g.fillRect(0, h - Math.max(2, S * 0.2), w, Math.max(2, S * 0.2));
    var fy = h - S * 0.85;
    g.fillStyle = WHITE; g.strokeStyle = INK; g.lineWidth = Math.max(dpr, S * 0.08);
    [-1, 1].forEach(function (side) {
      g.beginPath(); g.arc(mid + side * S * 0.8, fy, S * 0.34, 0, 6.2832); g.fill(); g.stroke();
    });
    g.fillStyle = INK;
    g.beginPath(); g.arc(mid - S * 0.75, fy + S * 0.08, S * 0.16, 0, 6.2832); g.arc(mid + S * 0.75, fy + S * 0.08, S * 0.16, 0, 6.2832); g.fill();
    g.lineWidth = Math.max(2, S * 0.18); g.lineCap = 'round';
    g.beginPath();
    g.moveTo(mid - S * 1.3, fy - S * 0.55); g.lineTo(mid - S * 0.4, fy - S * 0.25);
    g.moveTo(mid + S * 1.3, fy - S * 0.55); g.lineTo(mid + S * 0.4, fy - S * 0.25);
    g.moveTo(mid - S * 0.45, fy + S * 0.65); g.quadraticCurveTo(mid, fy + S * 0.3, mid + S * 0.45, fy + S * 0.65);
    g.stroke();
  }

  Looks.add('skill', 'press', {
    line: 'A rival’s ceiling comes down for a while.',
    icon: [['M3 2H21V13.500H3Z', '#9AA8B2', 1.8], ['M5 4H19', 'none:#D5DDE3', 1.5], ['M4 11H20V12.500H4Z', '#6F7E89', 0], ['M6 5L10.500 7.500M18 5L13.500 7.500', null, 2],
      [D.circ(8.500, 8.800, 1.300) + D.circ(15.500, 8.800, 1.300), D.INK, 0], ['M9.500 11.500Q12 9.500 14.500 11.500', null, 1.5],
      ['M4.500 15H10.500L7.500 22ZM13.500 15H19.500L16.500 22Z', '#FF8A3D', 1.5]],
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, box_ = H.box_, brick = H.brick, id = H.brickIds, INK = D.INK, spikes = '';
      for (var x = 58; x < 100; x += 14) spikes += 'M' + x + ' 34h10l-5 8Z';
      var shutter = line_('M66 2v12M94 2v12', INK, 4) + box_(54, 12, 52, 22, '#9AA8B2', 3, 2) + line_('M58 16h44', '#C9D3DA', 3) +
        '<rect x="56" y="28" width="48" height="4.500" fill="' + INK + '" opacity=".22"/>' + line_('M66 18l9 4M94 18l-9 4', INK, 3) +
        '<circle cx="71" cy="24" r="2.5" fill="' + INK + '"/><circle cx="89" cy="24" r="2.5" fill="' + INK + '"/>' + line_('M74 30q6 -4 12 0', INK, 2.5) +
        '<path d="' + spikes + '" fill="#FF8A3D" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
      return H.street('#EDB48D', '#DD9E74') + H.house(48, 18, 64, 61, '#2F8F74') + brick(id[0], 53, 79, 8, true) + brick(id[3], 85, 79, 8, true) +
        moving('press', shutter) + H.doll(0, 2, 40, 50, 'happy') + H.doll(1, 110, 40, 50, 'sad');
    },
    sounds: {
      press: function (S) {
        S.tone({ type: 'square', f: 150, to: 70, dur: 0.3, gain: 0.45, lowpass: 600 });
        S.tone({ type: 'square', f: 90, at: 0.32, dur: 0.12, gain: 0.5, lowpass: 500 });
      }
    },
    board: {
      // the ceiling slides down and back up, a few rows a second
      step: function (c) {
        var target = c.effect ? c.effect.rows : 0, at = c.state.at || 0;
        var step = Math.min(100, Math.max(0, c.now - (c.state.pressAt || 0))) * 0.004;
        c.state.pressAt = c.now;
        at = c.reduced ? target : at < target ? Math.min(target, at + step) : Math.max(target, at - step);
        c.state.at = c.ceiling = at;
        return { sig: at, moving: at !== target };
      },
      over: function (c) { if (c.state.at > 0.02) drawPress(c, c.state.at); }
    }
  });
})();
