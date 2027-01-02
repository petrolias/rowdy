/* the card before a match: the neighbours jump in big, against each other with VS, on one team with a heart */

  var VERSUS_MS = 1700;
  var HEART = 'M50 82C20 62 12 46 18 34C25 20 43 22 50 35C57 22 75 20 82 34C88 46 80 62 50 82Z';
  var BURST = 'M50 0L61 28L88 12L78 41L100 50L78 59L88 88L61 72L50 100L39 72L12 88L22 59L0 50L22 41L12 12L39 28Z';

  // true when the card is up: the countdown waits, and the confetti comes when it goes
  function playVersus(linked) {
    var n = session.settings.players;
    if (!settings.skits || !Cast || n < 2) return false;
    var team = gameOf(session.settings.mode).together, box = $('skit'), cast = session.settings.cast, sides = '';
    for (var p = 0; p < n; p++) {
      sides += '<div class="vs-side" style="--side:' + Cast.get(cast[p]).color + '"><div class="vs-in">' +
        Cast.whole(cast[p], 'happy') + '<b class="vs-name">' + who(p) + '</b></div></div>';
    }
    box.innerHTML = '<div class="versus n' + n + (team ? ' team' : '') + (calm() ? ' still' : '') + '">' + sides +
      '<div class="vs-burst"><svg viewBox="-6 -6 112 112"><path d="' + BURST + '"/>' + (team ? '<path class="vs-heart" d="' + HEART + '"/>' : '') + '</svg>' +
      (team ? '' : '<b>VS</b>') + '</div></div>';
    // on Link Play nobody skips: every device starts its countdown at the same time
    box.firstChild.onpointerdown = function (e) { e.preventDefault(); if (!linked) stopSkit(); };
    show(box, true);
    Sound.voice('announcer');
    session.versus = true;
    session.linked = !!linked;
    session.skitUntil = ui.wall + VERSUS_MS;
    session.input.flush();
    return true;
  }

  // a key, a button of a pad or a touch button skips it
  function versusSkipped() {
    if (session.linked) return false;
    var pressed = false;
    for (var p = 0; p < session.settings.players; p++) pressed = !!session.input.take(p).pressed || pressed;
    return pressed;
  }
