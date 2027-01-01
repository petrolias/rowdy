/* which tune plays when: the chosen theme on the menus, the theme of the match in the match, quicker as the levels go up */

  var Music = window.RowdyMusic;

  function tuneOf(id) { return Scenes && Scenes.tune ? Scenes.tune(id) : null; }

  // called whenever the screen, the pause or the settings change
  function renderMusic() {
    if (!Music) return;
    var play = settings.music && !settings.muted;
    Music.setOn(play);
    if (!play) return;
    var place = session ? session.place : currentPlace();
    if (session && ui.screen === 'matchEnd') { Music.stop(1.5); return; }
    var level = session && session.match ? session.match.level || 0 : 0;
    Music.speed(1 + Math.min(level, 12) * 0.02);
    Music.hold(document.hidden || (!!session && ui.paused));
    Music.play(place, tuneOf(place));
  }

  function toggleMusic() {
    settings.music = !settings.music;
    saveSettings();
    Sound.unlock();
    renderMusic();
  }
