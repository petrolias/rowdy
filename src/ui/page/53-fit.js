/* putting the solved layout on the screen */

  /* ================= layout on screen ================= */

  function safeArea() {
    var cs = window.getComputedStyle($('safe'));
    return {
      top: parseFloat(cs.paddingTop) || 0, right: parseFloat(cs.paddingRight) || 0,
      bottom: parseFloat(cs.paddingBottom) || 0, left: parseFloat(cs.paddingLeft) || 0
    };
  }

  function relayout(first) {
    if (!session) return;
    var stage = $('stage'), s = session.settings;
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    var old = layout;
    layout = solveLayout(fitArgs(w, h));
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var moved = !first && old && old.ok && (old.cell !== layout.cell || (old.w > old.h) !== (w > h) || old.arr !== layout.arr);

    place($('bar'), layout.bar);
    $('bar').className = (layout.barVertical ? 'vertical ' : '') + (layout.kind === 'keys' ? 'top' : 'strip');
    setClass($('mods'), 'small', !layout.ok);
    setClass($('bar'), 'away', !layout.ok);

    layout.modules.forEach(function (m) {
      var mod = session.mods[m.p], parts = m.parts;
      place(mod.root, m);
      setClass(mod.root, 'flip', m.flip && !session.settings.solo); // nobody sits behind the computer
      ['keys', 'flank', 'under', 'split'].forEach(function (a) { setClass(mod.root, 'arr-' + a, m.arr === a); });
      mod.arr = m.arr;
      mod.cell = m.cell;
      setClass(mod.root, 'tiny-cell', m.cell < 14);
      if (!layout.ok || !parts) return;
      show(mod.nextCanvas, !!parts.next);
      place(mod.head, parts.head);
      show(mod.tally, !!parts.tally);
      if (parts.tally) {
        place(mod.tally, parts.tally);
        mod.stats.forEach(function (node) { mod.tally.appendChild(node); });
        setClass(mod.tally, 'slim', parts.tally.w < 60);
      } else for (var k = mod.stats.length - 1; k >= 0; k--) mod.r2.insertBefore(mod.stats[k], mod.r2.firstChild);
      place(mod.awning, parts.awning);
      place(mod.win, parts.win);
      place(mod.sill, parts.sill);
      // the next previews, on whole device pixels
      var nw = parts.next.w, nh = Math.min(parts.next.h, 56);
      place(mod.nextCanvas, rect(parts.next.x, parts.next.y, nw, nh));
      mod.nextArt.resize(nw, nh, dpr);
      // whole device pixels per cell
      var cell = Math.max(1, Math.floor(m.cell * dpr)) / dpr;
      mod.board.resize(cell, dpr);
      mod.canvas.style.width = COLS * cell + 'px';
      mod.canvas.style.height = ROWS * cell + 'px';
      mod.awnSize = { w: parts.awning.w, h: parts.awning.h };
      paintAwning(mod);
      var box = Math.max(8, Math.min(18, Math.floor((parts.awning.w - 30) / 9) - 2));
      mod.root.style.setProperty('--box', box + 'px');
      mod.root.style.setProperty('--cell', m.cell + 'px');
      setClass(mod.root, 'thin-awning', parts.awning.w < 150);
      setClass(mod.root, 'tiny-awning', parts.awning.w < 122);
      if (mod.hints) {
        show(mod.hints, !!parts.hints);
        setClass(mod.root, 'no-hints', !parts.hints);
        if (parts.hints) {
          place(mod.hints, parts.hints);
          setClass(mod.hints, 'oneline', parts.hints.h < 90);
          setClass(mod.hints, 'narrow', parts.hints.w < 260);
        }
        labelKeys(mod);
      }
      if (mod.buttons.pad) {
        var split = m.arr === 'split';
        place(mod.buttons.pad, split ? rect(0, 0, m.w, m.h) : parts.pad);
        ['left', 'right'].forEach(function (name) {
          if (split) place(mod.buttons[name], parts[name]);
          else mod.buttons[name].style.cssText = '';
        });
        ['down', 'slam', 'turnl', 'turn', 'item'].forEach(function (name) {
          if (mod.buttons[name] && parts[name]) place(mod.buttons[name], parts[name]);
        });
      }
      mod.cache = {};
      mod.dirty = true;
    });

    if (!fx) fx = Art.createFx($('fx'));
    fx.resize(w, h, dpr);
    fx.clear();
    session.flights = [];
    $('fx').style.width = w + 'px';
    $('fx').style.height = h + 'px';

    if (!layout.ok) {
      releaseEverything();
      if (ui.screen !== 'ready' && ui.screen !== 'matchEnd') { ui.paused = true; ui.pauseReason = 'small'; ui.confirm = null; }
    } else if (moved && (ui.screen === 'play' || ui.screen === 'countdown')) {
      pause('moved');
    }
    panelKey = '';
    renderChrome();
    render(performance.now());
    if (layout.ok && layout.fallback && ui.screen === 'ready') {
      setText($('toast'), 'No room for boards ' + ARR_NAMES[layout.wanted] + ' here: they will be ' + ARR_NAMES[layout.arr] + '.');
      show($('toast'), true);
      session.toastUntil = ui.wall + 5000;
    } else show($('toast'), false);
  }

  var resizeTimer = null;
  function queueRelayout() {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      resizeTimer = null;
      if (session) {
        var st = $('stage');
        var cur = layout;
        if (!cur || cur.w !== st.clientWidth || cur.h !== st.clientHeight) relayout(false);
      } else renderSetup();
    }, 150);
  }
