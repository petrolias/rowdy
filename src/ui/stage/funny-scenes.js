/* the winner and the loser meet in the middle */

  /* ---------- funny scenes ---------- */

  var SKITS = [['bed', 'Bonk!', 1900], ['kick', 'Off you go!', 1600], ['pot', 'Plop!', 1900], ['balloon', 'Pffft!', 1950]];

  // the winner does something silly to the loser in the middle of the screen, and the game waits
  function playSkit(winner, loser) {
    if (!settings.skits || !Cast || !session || winner === null || loser === null || winner === loser) return;
    var pick = SKITS[session.skits++ % SKITS.length], box = $('skit'), cast = session.settings.cast;
    function body(p, cls, was, now) {
      return '<div class="doll ' + cls + '">' + Cast.whole(cast[p], was, 'class="was"') + Cast.whole(cast[p], now, 'class="now"') + '</div>';
    }
    var back = Scenes ? '<div class="skit-back">' + Scenes.backdrop(session.place) + '</div>' : '';
    box.innerHTML = back + '<div class="scene ' + pick[0] + (calm() ? ' still' : '') + '"><b class="shout">' + Lang.tr(pick[1]) + '</b>' +
      body(winner, 'hero', 'idle', 'happy') + body(loser, 'goof', 'idle', 'sad') + '<i class="prop"></i>' +
      '<svg class="pow" viewBox="-6 -6 112 112"><path d="M50 0L61 28L88 12L78 41L100 50L78 59L88 88L61 72L50 100L39 72L12 88L22 59L0 50L22 41L12 12L39 28Z"/></svg></div>';
    show(box, true);
    if (back && !calm()) { box.style.setProperty('--beat', beatOf(session.place)); dance(box.querySelector('.skit-back svg')); }
    session.skitUntil = ui.wall + pick[2];
    session.input.flush();
  }

  function stopSkit() {
    if (!session || !session.skitUntil) return;
    session.skitUntil = 0;
    show($('skit'), false);
    $('skit').textContent = '';
    session.input.flush();
    if (session.versus) { session.versus = false; if (!ui.paused) celebrate(); }
    if (ui.screen === 'matchEnd') { ui.matchEndAt = ui.wall; renderChrome(); }
  }

  // who to thank for going out: the last one to attack, else somebody still in the game
  function culprit(p) {
    var by = session.lastHit[p], alive = session.match.players;
    if (by !== undefined && by !== p && alive[by].alive) return by;
    for (var k = 1; k < alive.length; k++) if (alive[(p + k) % alive.length].alive) return (p + k) % alive.length;
    return null;
  }
