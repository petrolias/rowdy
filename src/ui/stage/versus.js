/* the VS card: before a match of neighbours against each other, they jump in big, each on their own colour */

  var VERSUS_MS = 1700;
  var BURST = 'M50 0L61 28L88 12L78 41L100 50L78 59L88 88L61 72L50 100L39 72L12 88L22 59L0 50L22 41L12 12L39 28Z';

  // true when the card is up: the countdown waits, and the confetti comes when it goes
  function playVersus() {
    var n = session.settings.players;
    if (!settings.skits || !Cast || n < 2 || gameOf(session.settings.mode).together) return false;
    var box = $('skit'), cast = session.settings.cast, sides = '';
    for (var p = 0; p < n; p++) {
      sides += '<div class="vs-side" style="--side:' + Cast.get(cast[p]).color + '"><div class="vs-in">' +
        Cast.whole(cast[p], 'happy') + '<b class="vs-name">' + who(p) + '</b></div></div>';
    }
    box.innerHTML = '<div class="versus n' + n + (calm() ? ' still' : '') + '">' + sides +
      '<div class="vs-burst"><svg viewBox="-6 -6 112 112"><path d="' + BURST + '"/></svg><b>VS</b></div></div>';
    box.firstChild.onpointerdown = function (e) { e.preventDefault(); stopSkit(); };
    show(box, true);
    session.versus = true;
    session.skitUntil = ui.wall + VERSUS_MS;
    session.input.flush();
    return true;
  }

  // a key, a button of a pad or a touch button skips it
  function versusSkipped() {
    var pressed = false;
    for (var p = 0; p < session.settings.players; p++) pressed = !!session.input.take(p).pressed || pressed;
    return pressed;
  }
