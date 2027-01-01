/* Bomb on the screen: its icon, its picture, the burst on the window and the lesson in the practice window. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  // the grey cap that holds the fuse
  function box_(H, x, y, w, h) { return H.box_(x, y, w, h, '#9AA8B2', 2.5, 2); }

  // flat puffs where blasted rows burst: they swell and shrink once, nothing flashes
  function drawPuffs(c, rows, t) {
    var g = c.g, S = c.S, COLS = c.COLS, HID = c.HID, dpr = c.dpr, reduced = c.reduced, INK = D.INK, WHITE = D.WHITE;
    var size = reduced ? 0.45 : Math.sin(Math.min(1, t) * Math.PI) * 0.32 + 0.3 * (1 - t);
    g.lineWidth = Math.max(dpr, S * 0.09);
    g.strokeStyle = INK;
    for (var i = 0; i < rows.length; i++) {
      var y = (rows[i] - HID + 0.5) * S;
      for (var k = 0; k < 5; k++) {
        var x = (k + 0.5) * COLS / 5 * S, r = size * S * (k % 2 ? 1.15 : 0.9);
        if (r < 1) continue;
        var dy = (k % 2 ? -0.25 : 0.2) * S;
        g.fillStyle = k % 2 ? '#FFC928' : WHITE;
        g.beginPath();
        for (var a = 0; a < 6; a++) {
          var an = a * 1.0472 + k;
          g.moveTo(x + Math.cos(an) * r * 0.6 + r * 0.6, y + dy + Math.sin(an) * r * 0.6);
          g.arc(x + Math.cos(an) * r * 0.6, y + dy + Math.sin(an) * r * 0.6, r * 0.6, 0, 6.2832);
        }
        g.stroke();
        g.fill();
      }
    }
  }

  // a bomb with a burning fuse, in the middle of the rows it is about to take
  function drawBombs(c, rows, t) {
    var S = c.S, size = 3 * S * (1 + Math.sin(t * 9) * 0.06), mid = (rows[0] + rows[rows.length - 1]) / 2 - c.HID + 0.5;
    c.paint('bomb', (c.COLS * S - size) / 2, Math.min(c.ROWS * S - size, mid * S - size / 2), size);
  }

  Looks.add('skill', 'bomb', {
    line: 'It clears your three lowest rows.',
    icon: [['M15 7.5Q15.500 2.500 20.500 4', null, 2.4], ['M10 5.500L15.500 7L17 10.500L13 11Z', '#9AA8B2', 1.6], [D.circ(11, 14.5, 8.6), '#2B333A', 1.8],
      ['M5 13.500Q5.500 9.500 9.500 8.200', 'none:#8996A3', 1.8],
      ['M5.800 13L10 14.800Q8 17.200 5.800 13ZM16.200 13L12 14.800Q14 17.200 16.200 13Z', '#FFFFFF', 0], [D.circ(8.4, 14.8, 0.9) + D.circ(13.6, 14.8, 0.9), D.INK, 0],
      ['M7.500 18Q11 22 14.800 17.600Z', '#FFFFFF', 0.8],
      ['M20.500 0.500L21.600 3L23.700 3.200L22 5L23 7.600L20.500 6.400L18.500 8L18.700 5.400L16.800 4L19.200 3.300Z', '#FFC928', 1.2]],
    flat: 'fuse',
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, brick = H.brick, id = H.brickIds, INK = D.INK;
      var pile = brick(id[0], 53, 79, 8, true) + brick(id[3], 85, 79, 8, true) + brick(id[1], 56, 71, 8) + brick(id[2], 81, 63, 8);
      var bomb = '<circle cx="80" cy="38" r="17" fill="#2B333A" stroke="' + INK + '" stroke-width="3"/>' +
        line_('M68 35q2-10 12-13', '#8996A3', 3) + box_(H, 81, 17, 11, 9) + line_('M88 18q3-10 13-7', INK, 3) +
        '<path d="M103 2l3 6l7 1l-5 5l2 7l-7-3l-6 4v-7l-6-4l7-2Z" fill="#FFC928" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M69 36l10 4q-6 6-10-4ZM93 36l-10 4q6 6 10-4Z" fill="#fff"/><circle cx="76" cy="40" r="2" fill="' + INK + '"/><circle cx="86" cy="40" r="2" fill="' + INK + '"/>' +
        '<path d="M72 46q9 10 18-2Z" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
      return H.street('#9DC8E8', '#83B4D8') + H.house(48, 18, 64, 61, '#E0524A') + moving('gone', pile) + moving('shake', bomb) +
        H.doll(0, 3, 40, 50, 'happy') + H.doll(1, 110, 40, 50, 'sad');
    },
    useSound: null,
    sounds: {
      bomb: function (S) { // a fizzing fuse, then a puff
        S.noise({ filter: 'highpass', f: 3000, to: 5000, dur: 0.3, gain: 0.3 });
        S.tone({ type: 'sine', f: 120, to: 40, at: 0.3, dur: 0.35, gain: 0.85 });
        S.noise({ filter: 'lowpass', f: 900, to: 200, at: 0.3, dur: 0.28, gain: 0.5 });
      },
      blast: function (S) {
        S.tone({ type: 'sine', f: 120, to: 40, dur: 0.35, gain: 0.85 });
        S.noise({ filter: 'lowpass', f: 900, to: 200, dur: 0.28, gain: 0.5 });
      }
    },
    // the event it sends itself
    event: function (ev, a) { a.Sound.play('bomb'); },
    // the last lesson of the practice window: a pile to clear and the bomb in the pocket
    lesson: {
      words: 'Tap the bomb!', key: 'KeyB', heard: 'blast',
      pile: function (x, y, last, W) { return y > last - 3 && x !== (y * 4) % W; }
    },
    board: {
      event: function (ev, state, now) { if (ev.type === 'bomb') state.burst = { start: now, rows: (ev.rows || []).slice() }; },
      step: function (c) {
        var burst = c.state.burst;
        c.burstT = burst ? Math.max(0, (c.now - burst.start) / 700) : 1;
        if (c.burstT >= 1) c.state.burst = null;
        return { sig: '', moving: !!c.state.burst };
      },
      // on the pile, under the falling piece
      pile: function (c) {
        if (!c.state.burst) return;
        var gone = c.state.burst.rows.filter(function (r) { return r >= c.HID; });
        if (!gone.length) return;
        if (c.burstT < 0.45 && !c.reduced) drawBombs(c, gone, c.burstT);
        else drawPuffs(c, gone, (c.burstT - 0.45) / 0.55);
      }
    }
  });
})();
