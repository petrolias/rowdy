/* Bomb on the screen: its icon, its picture, the burst on the window and the lesson in the practice window. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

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
    icon: [['M14 8Q14.5 3 19.5 4.5', null, 2.4], ['M8 7.5H14L15.5 10.5H6.5Z', '#14171A', 1.4], [D.circ(11, 15, 7.8), '#2B333A', 1.6],
      [D.circ(8.4, 12.4, 1.9), '#FFFFFF', 0], ['M19.5 1L20.8 3.4L23.5 3.4L21.8 5.4L23 8L20.2 7L18.4 9L18.4 6.2L16 5L18.8 4.2Z', '#FFC928', 1.2]],
    flat: 'fuse',
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, INK = D.INK, stack = H.stack;
      return moving('gone', stack) + moving('shake', '<circle cx="80" cy="42" r="14" fill="' + INK + '"/>' + line_('M88 32q4 -10 12 -8') + '<circle cx="102" cy="23" r="5" fill="#FFDD55" stroke="' + INK + '" stroke-width="2"/>');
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
