/* start */

  /* ================= start ================= */

  function start(data) {
    var waiting = $('loading'); // the empty shapes of Home: gone before anything is measured
    if (waiting) waiting.remove();
    loadSettings();
    ownFromAddress();
    if (!chosen.kind) {
      settings.kind = window.matchMedia && window.matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys';
    }
    if (!chosen.rounds) settings.rounds = settings.players === 2 ? 3 : 2;
    applyLook();
    window.RowdyModules.start(moduleApp);
    Sound.setMuted(settings.muted);
    buildSetup();
    speak();
    wireWindow();
    renderSetup();
    readLayoutMap();
    if (TESTING) { installTestHook(); settings.skits = window.__ROWDY_SKITS__ === true; }
    // keep a copy for playing offline; a plain file has no worker to run
    if (RowdyPlatform.offline && navigator.serviceWorker && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(function () { /* the game works without it */ });
    }
    restore(data);
    renderMusic(); // the menus have the tune of the chosen theme, from the first tap on
    window.requestAnimationFrame(frame);
  }

  try {
    var hot = window.claude && window.claude.hot;
    if (hot && hot.snapshot) hot.snapshot(snapshot);
    if (hot && hot.ready) hot.ready(start);
    else start((hot && hot.data) || {});
  } catch (e) {
    errors.push(String(e && e.message));
    throw e;
  }
