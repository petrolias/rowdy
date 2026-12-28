/* keys, focus, resizing */

  /* ================= keys and window events ================= */

  function onKey(e, down) {
    if (ui.screen === 'setup' || !session) return 'pass';
    var code = e.code;
    var panelOpen = ui.paused || ui.screen === 'matchEnd' || (layout && !layout.ok);
    if (code === 'Escape' || code === 'KeyP') {
      if (down && !e.repeat) {
        Sound.unlock();
        if (net && !ui.paused) { if (ui.screen !== 'matchEnd') goHome(); } // no pause when others play too
        else if (ui.paused) {
          if (ui.confirm) { ui.confirm = null; renderChrome(); }
          else resume();
        } else if (ui.screen !== 'ready' && ui.screen !== 'matchEnd') pause('user');
      }
      return 'eaten';
    }
    if (down) Sound.unlock();
    var onButton = document.activeElement && document.activeElement.tagName === 'BUTTON';
    var activates = code === 'Enter' || code === 'NumpadEnter' || code === 'Space';
    if (panelOpen) {
      if (ui.screen === 'matchEnd' && activates && ui.wall - ui.matchEndAt < 600) return 'eaten';
      return 'pass';
    }
    // someone tabbed to a button before the game: let Enter and Space work it
    if (ui.screen === 'ready' && onButton && activates) return 'pass';
    return undefined;
  }

  function wireWindow() {
    var stage = $('stage');
    // registered before any game listens, so the sheet always sees a key first
    window.addEventListener('keydown', sheetKeyDown, true);
    window.addEventListener('keyup', sheetKeyUp, true);
    $('sheet').addEventListener('pointerdown', function (e) { if (e.target === this) closeSheet(); });
    function block(e) { e.preventDefault(); }
    ['touchstart', 'touchmove'].forEach(function (t) { stage.addEventListener(t, block, { passive: false }); });
    ['gesturestart', 'dblclick', 'contextmenu', 'selectstart', 'dragstart'].forEach(function (t) { stage.addEventListener(t, block); });

    // a panel that says "click here" means anywhere on it
    $('veil').addEventListener('pointerup', function (e) {
      if (this.className === 'clickable' && !(e.target.closest && e.target.closest('button'))) {
        try { window.focus(); } catch (err) { /* not allowed */ }
        resume();
      }
    });
    onPress($('tooSmall').querySelector('button'), quit);
    $('hello').addEventListener('pointerdown', function (e) { e.preventDefault(); Sound.unlock(); endHello(); });

    window.addEventListener('blur', function () {
      swallowUp = null;
      cancelCapture('Nothing changed: the window lost the keyboard.');
      releaseEverything();
      if (session && session.settings.kind === 'keys') pause(ui.screen === 'ready' ? 'focus' : 'blur');
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelCapture(); releaseEverything(); pause('hidden'); if (!session && Music) Music.stop(); }
      else if (Sound.context()) Sound.unlock();
      if (session) renderMusic();
    });
    window.addEventListener('pagehide', function () { releaseEverything(); pause('hidden'); });
    window.addEventListener('resize', queueRelayout);
    window.addEventListener('orientationchange', queueRelayout);
    if (window.ResizeObserver) new window.ResizeObserver(queueRelayout).observe(stage);

    // first pointer anywhere tells us what people are holding
    window.addEventListener('pointerdown', function (e) {
      Sound.unlock();
      if (!chosen.kind && ui.screen === 'setup' && (e.pointerType === 'touch' || e.pointerType === 'mouse')) {
        var kind = e.pointerType === 'touch' ? 'touch' : 'keys';
        chosen.kind = true;
        var onKindControl = e.target.closest && e.target.closest('input[name="kind"], label');
        if (kind !== settings.kind && !onKindControl) { settings.kind = kind; renderSetup(); }
      }
    }, true);
    // phones only let sound start when a finger lifts or clicks, not when it lands
    ['keydown', 'pointerup', 'touchend', 'click'].forEach(function (t) { window.addEventListener(t, function () { Sound.unlock(); }, true); });

    var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    function applyMotion() {
      var on = !!(motion && motion.matches);
      Art.setReducedMotion(on);
      setClass(document.body, 'reduced', on);
    }
    if (motion) {
      if (motion.addEventListener) motion.addEventListener('change', applyMotion);
      else if (motion.addListener) motion.addListener(applyMotion);
    }
    applyMotion();
  }
