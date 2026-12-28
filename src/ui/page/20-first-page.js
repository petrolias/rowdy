/* Home and the road into a match: which view is up, and what each button on them does */

  /* ================= home ================= */

  // -1 is Home; 0 to 3 are the cards: who, where, which game, which blocks
  var view = { step: -1, tab: null, key: '' };

  function ruleOf(mode) { return mode.rule; }
  function screenSize() { return { w: window.innerWidth, h: window.innerHeight }; }
  function longSide() { var sc = window.screen || {}; return Math.max(sc.width || 0, sc.height || 0); }
  function playersShown() { return settings.solo ? 1 : settings.players; }
  // one person with no computer chooses Alone or Together; against the computer, the rival games;
  // two to four people get the rival games and Together
  function oneNoCpu() { return settings.solo && settings.cpu === 'none'; }
  function gamesNow() {
    if (oneNoCpu()) return MODES.filter(function (m) { return m.id === 'solo' || m.id === 'coop'; });
    if (settings.solo) return MODES.filter(function (m) { return m.id !== 'solo' && m.id !== 'coop'; });
    return MODES.filter(function (m) { return m.id !== 'solo'; });
  }


  function go(step) {
    view.step = step;
    view.tab = null;
    view.key = '';
    if (Music && step < 0) Music.stop();
    renderSetup();
    $('setup').scrollTop = 0;
    var mark = step < 0 ? $('play') : step === 0 ? $('next') : $('step').querySelector('[aria-pressed=true]:not([role=tab])') || $('step').querySelector('.pick');
    if (mark) mark.focus({ preventScroll: true });
  }

  // the new skills of the game are explained before it starts
  function beforeGame(then) {
    var fresh = newSkillsFor(settings.mode);
    if (fresh.length) explainSkills(fresh, then); else then();
  }

  function play() {
    Sound.unlock();
    Sound.play('ready');
    go(0);
  }

  // the last card was tapped
  function playNow() {
    Sound.unlock();
    if (!gamesNow().some(function (m) { return m.id === settings.mode; })) settings.mode = oneNoCpu() ? 'solo' : 'battle';
    saveSettings();
    view.step = -1;
    view.key = '';
    beforeGame(startStage);
  }

  function buildSetup() {
    var icons = document.querySelectorAll('#setup [data-icon]');
    for (var i = 0; i < icons.length; i++) icons[i].innerHTML = icon(icons[i].getAttribute('data-icon'), 22);
    $('play').addEventListener('click', function () { if (ui.screen === 'setup') play(); });
    show($('openFriends'), canFriends());
    $('openFriends').addEventListener('click', function () { Sound.unlock(); openFriends(); });
    $('quick').addEventListener('click', function () { if (ui.screen === 'setup') playNow(); });
    $('back').addEventListener('click', function () { go(view.step - 1); });
    $('openHow').addEventListener('click', function () { Sound.unlock(); openHow(null, this); });
    $('openScores').addEventListener('click', function () { Sound.unlock(); openScores(this); });
    $('openSettings').addEventListener('click', function () { Sound.unlock(); openSettings(); });
    $('openInfo').addEventListener('click', function () { Sound.unlock(); openInfo(this); });
    $('facade').addEventListener('click', wake);
    $('step').addEventListener('change', onSeatOption);
    // a held key must not run through every card
    $('setup').addEventListener('keydown', function (e) { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); });
    window.addEventListener('keydown', function (e) {
      if (e.code === 'Escape' && ui.screen === 'setup' && !sheet && view.step >= 0) { e.preventDefault(); go(view.step - 1); }
    });
    document.addEventListener('fullscreenchange', renderTools);
  }

  // called whenever something on Home or on the cards may have changed
  function renderSetup() {
    applyLook();
    var home = view.step < 0;
    show($('home'), home);
    show($('cards'), !home);
    if (home) {
      var look = shownPlace + '|' + shownCast + '|' + settings.players;
      if (changed('facade', look)) $('facade').innerHTML = Art.facade(settings.players);
    } else renderCard();
    renderPadNote();
    renderTools();
  }

  var setupKey = {};
  function changed(name, key) {
    if (setupKey[name] === key) return false;
    setupKey[name] = key;
    return true;
  }
