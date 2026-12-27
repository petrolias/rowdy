/* the touch buttons of one player */

  function buildControls(mod) {
    var root = mod.root, p = mod.p;
    function ctl(cls, parent, name, label) {
      var b = button('ctl ' + cls, parent);
      b.tabIndex = -1;
      ariaLabel(b, who(p) + ' ' + label.toLowerCase());
      if (name) svg(b, Art.icon(name, 34));
      return b;
    }
    var pad = el('div', 'pad', root);
    mod.buttons.pad = pad;
    mod.buttons.left = ctl('left', pad, 'left', 'Left');
    mod.buttons.right = ctl('right', pad, 'right', 'Right');
    mod.buttons.down = ctl('down-b', root, 'down', 'Down');
    mod.buttons.slam = ctl('slam', root, 'slam', 'Slam');
    mod.buttons.turnl = ctl('turnl', root, 'turnl', 'Turn left');
    mod.buttons.turn = ctl('turn', root, 'turn', 'Turn right');
    el('span', 'lbl', mod.buttons.slam, 'Slam');
    el('span', 'lbl', mod.buttons.turnl, 'Turn');
    el('span', 'lbl', mod.buttons.turn, 'Turn');
    el('span', 'lbl', mod.buttons.down, 'Down');
    // the pad is one piece so a finger can slide across it; on narrow boards Left and Right stand apart
    hold(pad, p, null, mod, false);
    hold(mod.buttons.left, p, ACT.LEFT, mod, true);
    hold(mod.buttons.right, p, ACT.RIGHT, mod, true);
    hold(mod.buttons.down, p, ACT.SOFT, mod);
    hold(mod.buttons.slam, p, ACT.SLAM, mod);
    hold(mod.buttons.turn, p, ACT.TURN, mod);
    hold(mod.buttons.turnl, p, ACT.TURNL, mod);
  }

  // press and hold, one source per finger
  function hold(node, p, action, mod, onlySplit) {
    var fingers = new Map();     // pointerId -> {action, shown}

    function paint() {
      if (action !== null) { setClass(node, 'down', fingers.size > 0); return; }
      var left = false, right = false;
      fingers.forEach(function (f) { if (f.action === ACT.LEFT) left = true; else right = true; });
      setClass(mod.buttons.left, 'down', left);
      setClass(mod.buttons.right, 'down', right);
    }
    // how far the finger is past the middle of the pad, towards the module's own right
    function sideOffset(x) {
      var l = mod.buttons.left.getBoundingClientRect(), r = mod.buttons.right.getBoundingClientRect();
      var cl = l.left + l.width / 2, cr = r.left + r.width / 2;
      return (x - (cl + cr) / 2) * (cr >= cl ? 1 : -1);
    }
    function end(e) {
      if (!fingers.has(e.pointerId)) return;
      fingers.delete(e.pointerId);
      if (session) session.input.release('ptr:' + e.pointerId);
      paint();
    }
    node.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || !session || ui.paused) return;
      if (onlySplit !== undefined && onlySplit !== (mod.arr === 'split')) return;
      e.preventDefault();
      Sound.unlock();
      try { node.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone */ }
      var a = action !== null ? action : (sideOffset(e.clientX) < 0 ? ACT.LEFT : ACT.RIGHT);
      fingers.set(e.pointerId, { action: a });
      session.input.press(p, a, 'ptr:' + e.pointerId);
      paint();
    });
    if (action === null) {
      node.addEventListener('pointermove', function (e) {
        var f = fingers.get(e.pointerId);
        if (!f || !session) return;
        var off = sideOffset(e.clientX);
        var want = f.action === ACT.LEFT && off > 6 ? ACT.RIGHT : f.action === ACT.RIGHT && off < -6 ? ACT.LEFT : f.action;
        if (want === f.action) return;
        f.action = want;
        session.input.release('ptr:' + e.pointerId);
        session.input.press(p, want, 'ptr:' + e.pointerId);
        paint();
      });
    }
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
    node.addEventListener('lostpointercapture', end);
    mod.resets.push(function () { fingers.clear(); paint(); });
  }
