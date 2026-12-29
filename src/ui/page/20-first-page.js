/* Home and the road into a match: which view is up, and what each button on them does */

  /* ================= home ================= */

  // -1 is Home; 0 to 3 are the cards: who, where, which game, which blocks
  var view = { step: -1, tab: null, key: '' };

  function ruleOf(mode) { return mode.rule; }
  function screenSize() { return { w: window.innerWidth, h: window.innerHeight }; }
  function longSide() { var sc = window.screen || {}; return Math.max(sc.width || 0, sc.height || 0); }
  function playersShown() { return settings.solo ? 1 : settings.players; }
  // one person with no computer chooses Alone or Together;
  // everybody else, also against the computer, gets the rival games and Together
  function oneNoCpu() { return settings.solo && settings.cpu === 'none'; }
  function gamesNow() {
    if (oneNoCpu()) return MODES.filter(function (m) { return m.alone || m.together; });
    return MODES.filter(function (m) { return !m.alone; });
  }


  function go(step) {
    view.step = step;
    view.tab = null;
    view.key = '';
    if (Music && step < 0) Music.stop();
    renderSetup();
    $('setup').scrollTop = 0;
    var mark = step < 0 ? $(wayButton()) : step === 0 ? $('next') : $('step').querySelector('.pick[aria-pressed=true]') || $('step').querySelector('.pick'); // a picture, never a number above it
    if (mark) mark.focus({ preventScroll: true });
  }

  // the new skills of the game are explained before it starts
  function beforeGame(then) {
    var fresh = newSkillsFor(settings.mode);
    if (fresh.length) explainSkills(fresh, then); else then();
  }

  // the card of Home that matches the last choices
  function wayNow() { return !settings.solo ? 'party' : settings.cpu === 'none' ? 'one' : 'cpu'; }
  function wayButton() { return { one: 'waySolo', cpu: 'wayCpu', party: 'wayParty' }[wayNow()]; }

  // a card of Home was tapped: it settles who plays, the four cards ask the rest
  function play(way) {
    Sound.unlock();
    Sound.play('ready');
    settings.solo = way !== 'party';
    if (way === 'one') {
      settings.cpu = 'none';
      if (!gamesNow().some(function (m) { return m.id === settings.mode; })) settings.mode = firstGame('alone');
    } else {
      if (way === 'cpu' && settings.cpu === 'none') settings.cpu = 'easy';
      if (way === 'cpu') settings.players = 2; // you and the computer
      if (way === 'party') settings.players = Math.max(2, settings.players);
      if (!gamesNow().some(function (m) { return m.id === settings.mode; })) settings.mode = firstGame('rivals');
    }
    saveSettings();
    go(0);
  }

  // the last card was tapped
  function playNow() {
    Sound.unlock();
    if (!gamesNow().some(function (m) { return m.id === settings.mode; })) settings.mode = firstGame(oneNoCpu() ? 'alone' : 'rivals');
    saveSettings();
    view.step = -1;
    view.key = '';
    beforeGame(startStage);
  }

  function buildSetup() {
    var icons = document.querySelectorAll('#setup [data-icon]');
    for (var i = 0; i < icons.length; i++) icons[i].innerHTML = icon(icons[i].getAttribute('data-icon'), 22);
    drawHomePictures();
    ['one', 'cpu', 'party'].forEach(function (way) {
      $({ one: 'waySolo', cpu: 'wayCpu', party: 'wayParty' }[way]).addEventListener('click', function () { if (ui.screen === 'setup') play(way); });
    });
    show($('openFriends'), canFriends());
    $('openFriends').addEventListener('click', function () { Sound.unlock(); openFriends(); });
    $('quick').addEventListener('click', function () { if (ui.screen === 'setup') playNow(); });
    $('back').addEventListener('click', function () { go(view.step - 1); });
    $('openHow').addEventListener('click', function () { Sound.unlock(); openHow(null, this); });
    $('openScores').addEventListener('click', function () { Sound.unlock(); openScores(this); });
    $('openPassport').addEventListener('click', function () { Sound.unlock(); openPassport(this); });
    $('openSettings').addEventListener('click', function () { Sound.unlock(); openSettings(); });
    $('openInfo').addEventListener('click', function () { Sound.unlock(); openInfo(this); });
    $('facade').addEventListener('click', wake);
    $('step').addEventListener('change', onSeatOption);
    // a held key must not run through every card
    $('setup').addEventListener('keydown', function (e) { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); });
    window.addEventListener('keydown', function (e) {
      if (e.code === 'Escape' && ui.screen === 'setup' && !sheet && view.step >= 0) { e.preventDefault(); go(view.step - 1); }
    });
    // the three icons of the top right corner
    svg($('setupHelp'), Art.icon('help', 24));
    show($('setupFull'), CAN_FULL);
    $('setupSound').addEventListener('click', function () { toggleSound(); });
    $('setupFull').addEventListener('click', toggleFull);
    $('setupHelp').addEventListener('click', function () { Sound.unlock(); openHow(null, this); });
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
      if (changed('ways', settings.cast.join())) drawWays();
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
