/* which tune plays when: a taste when a theme is chosen, the whole tune in the match, quicker as the levels go up */

  var Music = window.RowdyMusic;

  function tuneOf(id) { return Scenes && Scenes.tune ? Scenes.tune(id) : null; }

  // called whenever the screen, the pause or the settings change
  function renderMusic() {
    if (!Music) return;
    var play = settings.music && !settings.muted;
    Music.setOn(play);
    if (!session || !play) { if (session) Music.stop(); return; }
    if (ui.screen === 'matchEnd') { Music.stop(1.5); return; }
    var level = session.match ? session.match.level || 0 : 0;
    Music.speed(1 + Math.min(level, 12) * 0.02);
    Music.hold(ui.paused || document.hidden);
    Music.play(session.place, tuneOf(session.place));
  }

  // on the first page: once round, then quiet again
  function tasteMusic(id) {
    if (!Music || session || !settings.music || settings.muted) return;
    Sound.unlock();
    Music.setOn(true); Music.hold(false); Music.speed(1);
    if (id === 'tour') Music.stop(); else Music.play(id, tuneOf(id), 1);
  }

  function toggleMusic() {
    settings.music = !settings.music;
    saveSettings();
    if (!session && settings.music) tasteMusic(currentPlace());
    else if (!session && Music) Music.stop();
    else renderMusic();
  }
