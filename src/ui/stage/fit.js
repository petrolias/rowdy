/* putting the solved layout on the screen */

  /* ================= layout on screen ================= */

  function safeArea() {
    var cs = window.getComputedStyle($('safe'));
    return {
      top: parseFloat(cs.paddingTop) || 0, right: parseFloat(cs.paddingRight) || 0,
      bottom: parseFloat(cs.paddingBottom) || 0, left: parseFloat(cs.paddingLeft) || 0
    };
  }

  function solve(args) { return args.me != null ? solveFriends(args) : args.together ? solveTogether(args) : solveLayout(args); }
  function fits(args) {
    if (args.me != null) {
      if (solveFriends(args).ok) return 'ok';
      return args.kind === 'touch' && solveFriends(Object.assign({}, args, { w: args.h, h: args.w })).ok ? 'rotate' : 'none';
    }
    if (!args.together) return fitState(args);
    if (solveTogether(args).ok) return 'ok';
    return args.kind === 'touch' && solveTogether(Object.assign({}, args, { w: args.h, h: args.w })).ok ? 'rotate' : 'none';
  }

  function relayout(first) {
    if (!session) return;
    var stage = $('stage'), s = session.settings;
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    var old = layout;
    layout = solve(fitArgs(w, h));
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var moved = !first && old && old.ok && (old.cell !== layout.cell || (old.w > old.h) !== (w > h) || old.arr !== layout.arr);

    place($('bar'), layout.bar);
    $('bar').className = (layout.barVertical ? 'vertical ' : '') + (layout.kind === 'keys' ? 'top' : 'strip');
    setClass($('mods'), 'small', !layout.ok);
    setClass($('bar'), 'away', !layout.ok);

    var shown = layout.ok;
    session.mods.forEach(function (mod, p) { show(mod.root, !net || layout.modules.some(function (m) { return m.p === p; })); });
    layout.modules.forEach(function (m) {
      var mod = session.mods[m.p], parts = m.parts;
      placeModule(mod, m);
      setClass(mod.root, 'mini', !!m.mini);
      setClass(mod.root, 'flip', m.flip && !session.settings.solo); // nobody sits behind the computer
      if (!shown || !parts) return;
      show(mod.nextCanvas, !!parts.next);
      place(mod.head, parts.head);
      // one or two players by touch: the column beside the board holds the same card, where it is high enough
      m.card = layout.kind === 'touch' && session.mods.length <= 2 && !together() && m.arr !== 'split' && m.arr !== 'under' &&
        parts.head.h >= 100 && parts.head.w < 140;
      setClass(mod.head, 'panel', !!m.panel || m.card);
      setClass(mod.head, 'slimcard', m.card);
      setClass(mod.root, 'with-rival', !!mod.rival && layout.arr === 'facing');
      placePlate(mod, m);
      show(mod.tally, !!parts.tally);
      if (parts.tally) {
        place(mod.tally, parts.tally);
        mod.stats.forEach(function (node) { mod.tally.appendChild(node); });
        setClass(mod.tally, 'slim', parts.tally.w < 60);
      } else for (var k = mod.stats.length - 1; k >= 0; k--) mod.r2.insertBefore(mod.stats[k], mod.r2.firstChild);
      if (mod.win) placeScreen(mod, parts, m.cell, dpr);
      if (mod.pocket) {
        show(mod.pocket, !!parts.pocket);
        if (parts.pocket) {
          place(mod.pocket, parts.pocket);
          setClass(mod.pocket, 'upright', parts.pocket.h > parts.pocket.w);
        }
      }
      // the next previews, on whole device pixels
      if (parts.next) {
        var nw = parts.next.w, nh = Math.min(parts.next.h, 56);
        place(mod.nextCanvas, rect(parts.next.x, parts.next.y, nw, nh));
        mod.nextArt.resize(nw, nh, dpr);
      }
      if (mod.hints && !m.mini) {
        show(mod.hints, !!parts.hints);
        setClass(mod.root, 'no-hints', !parts.hints);
        if (parts.hints) {
          place(mod.hints, parts.hints);
          setClass(mod.hints, 'oneline', parts.hints.h < 90);
        }
        labelKeys(mod);
      }
      if (mod.buttons.pad && !m.mini) {
        var split = m.arr === 'split';
        place(mod.buttons.pad, split ? rect(0, 0, m.w, m.h) : parts.pad);
        ['left', 'right'].forEach(function (name) {
          if (split) place(mod.buttons[name], parts[name]);
          else mod.buttons[name].style.cssText = '';
        });
        ['down', 'slam', 'turnl', 'turn'].forEach(function (name) {
          if (parts[name]) place(mod.buttons[name], parts[name]);
        });
      }
    });
    if (layout.shared && shown) {
      var shared = session.screens[0];
      placeModule(shared, Object.assign({ arr: 'together', cell: layout.cell }, layout.shared));
      placeScreen(shared, layout.shared.parts, layout.cell, dpr);
    }
    forgetDrawn();
    paintFloor(w, h);

    if (!fx) fx = Art.createFx($('fx'));
    fx.resize(w, h, dpr);
    fx.clear();
    session.flights = [];
    $('fx').style.width = w + 'px';
    $('fx').style.height = h + 'px';

    if (!layout.ok) {
      releaseEverything();
      if (ui.screen !== 'ready' && ui.screen !== 'matchEnd') uiPause('small');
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

  // the white card behind the head and the next pieces, where the two stand together
  function placePlate(mod, m) {
    var h = m.parts.head, n = m.parts.next;
    if (!mod.plate) { mod.plate = el('div', 'plate', mod.root); mod.root.insertBefore(mod.plate, mod.root.firstChild); }
    var beside = n && Math.abs(n.y - h.y) < 8 && Math.min(Math.abs(n.x - h.x - h.w), Math.abs(h.x - n.x - n.w)) < 10;
    var one = m.panel || m.card || beside;
    setClass(mod.root, 'carded', !one);
    setClass(mod.root, 'next-apart', !!m.card);
    show(mod.plate, !!one);
    if (!one) return;
    if (m.card) n = h; // the next pieces stand across the board
    var x = Math.min(h.x, n.x), y = Math.min(h.y, n.y);
    var right = Math.max(h.x + h.w, n.x + n.w), low = Math.max(h.y + h.h, n.y + n.h);
    var pad = m.panel ? 4 : 0;
    place(mod.plate, rect(x - pad, y - pad, right - x + 2 * pad, low - y + 2 * pad));
  }

  function placeModule(mod, m) {
    place(mod.root, m);
    ['keys', 'flank', 'under', 'split', 'together'].forEach(function (a) { setClass(mod.root, 'arr-' + a, m.arr === a); });
    mod.arr = m.arr;
    mod.cell = m.cell;
    setClass(mod.root, 'tiny-cell', m.cell < 14);
  }

  function placeScreen(mod, parts, size, dpr) {
    place(mod.awning, parts.awning);
    place(mod.win, parts.win);
    place(mod.sill, parts.sill);
    // whole device pixels per cell
    var cell = Math.max(1, Math.floor(size * dpr)) / dpr;
    mod.board.resize(cell, dpr);
    var cols = together() ? session.cols : COLS;
    mod.canvas.style.width = cols * cell + 'px';
    mod.canvas.style.height = ROWS * cell + 'px';
    mod.awnSize = { w: parts.awning.w, h: parts.awning.h };
    paintAwning(mod);
    var box = Math.max(8, Math.min(18, Math.floor((parts.awning.w - 30) / 9) - 2));
    mod.root.style.setProperty('--box', box + 'px');
    mod.root.style.setProperty('--cell', size + 'px');
    setClass(mod.root, 'thin-awning', parts.awning.w < 150);
    setClass(mod.root, 'tiny-awning', parts.awning.w < 122);
  }

  // when the windows leave a strip free under them, the theme's street and pet stand there
  function paintFloor(w, h) {
    var floor = $('backdrop').querySelector('.floor');
    if (floor) floor.remove();
    if (!layout.ok || !Scenes) return;
    var low = layout.modules.concat(layout.shared ? [layout.shared] : []).reduce(function (y, m) { return Math.max(y, m.y + m.h); }, 0);
    var free = h - low;
    if (free < 44) return;
    floor = el('div', 'floor', $('backdrop'));
    place(floor, rect(0, low, w, free));
    var pet = Scenes.pet(session.place);
    for (var i = 0, n = Math.min(5, Math.floor(w / 90)); i < n; i++) el('div', 'floorpet', floor).innerHTML = pet;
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
