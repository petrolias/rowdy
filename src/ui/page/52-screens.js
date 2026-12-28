/* which screen is up: ready, countdown, play, round end, match end; shutters, panel, bar */

  /* ================= the one place that changes screens ================= */

  var GAME_NAMES = { solo: 'Alone', battle: 'Battle', clock: 'Beat the clock', potato: 'Hot potato', coop: 'Together' };
  var GAME_RULES = {
    battle: 'Clear rows to send them next door.', clock: 'Clear rows to take their time.',
    potato: 'Clear a row to throw the potato next door.', solo: 'Fill rows for points.', coop: 'Fill rows together.'
  };

  // Hot potato says where the potato goes, which the block set decides
  function gameRule(s) { return s.mode === 'potato' && blockSet(s.blocks).potatoTo === 'anyone' ? 'Clear a row: the potato flies to anyone.' : GAME_RULES[s.mode]; }

  function setScreen(name) {
    ui.screen = name;
    ui.acc = 0;
    ui.phaseT = 0;
    $('stage').setAttribute('data-screen', name);
    renderChrome();
  }

  function releaseEverything() {
    if (!session) return;
    session.input.releaseAll();
    session.mods.forEach(function (mod) { (mod.resets || []).forEach(function (f) { f(); }); });
  }

  function startCountdown() {
    show($('toast'), false);
    releaseEverything();
    ui.countStep = 0;
    setScreen('countdown');
    blurFocus();
    Sound.play('tick');
  }

  function startPlay() {
    session.input.flush();         // a Turn tapped before the start must not turn the first piece
    setScreen('play');
    blurFocus();
  }

  function pause(reason) {
    if (!session || ui.screen === 'setup') return;
    if (ui.screen === 'matchEnd') return;
    if (ui.screen === 'ready' && reason !== 'focus') { releaseEverything(); return; }
    if (ui.paused || (net && reason !== 'user')) return; // the others do not stop
    ui.paused = true;
    ui.pauseReason = reason;
    ui.confirm = null;
    releaseEverything();
    blurFocus();
    renderChrome();
  }

  function resume() {
    if (!ui.paused || !session) return;
    if (layout && !layout.ok) return;
    ui.paused = false;
    ui.confirm = null;
    releaseEverything();
    blurFocus();
    if (!net && (ui.screen === 'play' || ui.screen === 'countdown')) startCountdown();
    else renderChrome();
  }

  function endRound() {
    var m = session.match;
    releaseEverything();
    if (m.shared || m.mode === 'solo') { // nobody to beat: a score and the best one
      var reached = (m.shared ? m.score : m.players[0].score) || 0;
      var key = scoreKey(m.mode, m.players.length);
      session.top = recordScore(key, m.shared ? { score: reached } : { score: reached, level: m.level + 1, who: session.settings.cast[0] });
      if (reached > session.best) { session.best = reached; writeBest(key, reached); }
      ui.matchEndAt = ui.wall;
      count('/finished/' + m.mode);
      setScreen('matchEnd');
      say(m.shared ? 'Level ' + (m.level + 1) : 'Score ' + points(reached), true);
      Sound.play('win');
      return;
    }
    if (m.winner !== null) session.wins[m.winner]++;
    m.players.forEach(function (pl, p) { session.scores[p] += pl.score || 0; });
    var top = Math.max.apply(null, session.settings.solo ? [session.scores[0]] : session.scores);
    // one game is one run: a draw ends it too, unless several rounds are played
    var champion = session.settings.rounds === 1 || (m.winner !== null && session.wins[m.winner] >= session.settings.rounds);
    if (champion) session.top = recordScore(session.settings.mode, { score: top });
    if (top > session.best) { session.best = top; writeBest(session.settings.mode, top); }
    winSkit();
    if (champion) {
      ui.matchEndAt = ui.wall;
      count('/finished/' + session.settings.mode);
      setScreen('matchEnd');
      say(m.winner === null ? 'Nobody wins this round' : 'Winner: ' + who(m.winner), true);
      if (m.winner !== null) cheer(m.winner);
    } else {
      setScreen('roundEnd');
      say(m.winner === null ? 'Nobody wins this round' : 'Winner: ' + who(m.winner), true);
      if (m.winner !== null) cheer(m.winner);
    }
    Sound.play('win');
  }

  // the one who went out last meets the winner
  function winSkit() {
    var m = session.match, loser = null;
    m.players.forEach(function (pl, p) { if (p !== m.winner && (loser === null || pl.place < m.players[loser].place)) loser = p; });
    playSkit(m.winner, loser);
  }

  function rematch() {
    if (ui.screen !== 'matchEnd' || session.skitUntil || ui.wall - ui.matchEndAt < 600) return;
    count('/rematch');
    restartMatch();
  }

  /* ---------- shutters, panel, bar ---------- */

  function shutterLines(mod, cls, lines) {
    var key = cls + '|' + lines.join('|');
    if (mod.cache.shutter !== key) {
      mod.cache.shutter = key;
      mod.shutter.className = 'shutter ' + cls;
      if (lines.length) {
        mod.shutterText.textContent = '';
        lines.forEach(function (line, i) {
          var more = Array.isArray(line);
          el(i === 0 ? 'strong' : 'span', 'line' + i + (more ? ' ' + line[0] : ''), mod.shutterText, more ? line[1] : line);
        });
      }
    }
  }

  // the winner, dancing in the theme's own window
  function podium(parent, p) {
    var box = el('div', 'podium', parent);
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = Art.tenant(p);
    var pic = box.querySelector('svg');
    if (pic && !calm()) window.requestAnimationFrame(function () { if (pic.isConnected) dance(pic); });
    return box;
  }

  function renderShutters() {
    var m = session.match, s = session.settings;
    session.screens.forEach(function (mod) {
      var p = mod.p, pl = m.players[p], shared = !!m.shared;
      var verb = s.kind === 'touch' ? 'Tap' : 'Press';
      if (ui.paused && ui.screen !== 'ready') shutterLines(mod, 'full', ['Paused']);
      else if (ui.screen === 'ready') {
        var lines = [GAME_NAMES[s.mode], gameRule(s)];
        (shared ? m.players.map(function (pl) { return pl.id; }) : [p]).forEach(function (i) {
          var text = s.solo && i === 1 ? 'Computer' : session.ready[i] ? 'Ready' : verb + ' Turn when you’re ready';
          lines.push(['go p' + i, shared ? who(i) + ': ' + text : text]);
        });
        shutterLines(mod, ((shared ? session.ready.every(Boolean) : session.ready[p]) ? 'half ready' : 'half'), lines);
      } else if (ui.screen === 'roundEnd') {
        var left = Math.max(1, Math.ceil((3000 - ui.phaseT) / 1000));
        shutterLines(mod, 'full result', [m.winner === null ? 'Nobody wins this round' : 'Winner: ' + who(m.winner), 'Next round in ' + left]);
        if (m.winner !== null && !mod.shutter.querySelector('.podium')) podium(mod.shutter, m.winner);
      } else if (ui.screen === 'matchEnd') {
        if (shared) shutterLines(mod, 'full result', ['Level ' + (m.level + 1)]);
        else if (m.mode === 'solo') shutterLines(mod, 'full result', ['Score ' + points(pl.score)]);
        else shutterLines(mod, 'full result', [m.winner === null ? 'Nobody wins this round' : 'Winner: ' + who(m.winner), m.winner === p ? 'That’s you!' : 'Good game']);
      } else if (!pl.alive) {
        shutterLines(mod, 'full out', ['Out', pl.place ? ordinal(pl.place) + ' place' : '']);
      } else shutterLines(mod, 'up', []);
      if (ui.screen !== 'roundEnd') {
        var old = mod.shutter.querySelector('.podium');
        if (old) old.remove();
      }
      setClass(mod.root, 'is-out', !pl.alive && ui.screen === 'play');
    });
    renderWaiting();
  }

  function renderBar() {
    var ready = ui.screen === 'ready';
    show(session.backButton, ui.screen !== 'matchEnd');
    setClass(session.backButton, 'icon', !ready);
    show(session.startButton, ready);
    show(session.pauseButton, !net && !ready && ui.screen !== 'matchEnd');
    if (session.fullButton) show(session.fullButton, !(layout && layout.kind === 'touch' && (ready || layout.barVertical)));
    setClass(session.startButton, 'waiting', ready);
  }

  function panelButtons(panel, list) {
    var row = el('div', 'actions', panel);
    list.forEach(function (it) {
      var b = button('btn ' + (it.cls || ''), row, it.label);
      b.setAttribute('data-act', it.act);
      onPress(b, it.fn);
    });
  }

  var panelKey = '';

  function renderPanel() {
    var veil = $('veil'), panel = $('panel');
    var small = !!(layout && !layout.ok);
    var key = '';
    if (!small && ui.screen === 'matchEnd' && !session.skitUntil) key = 'match|' + session.match.winner + '|' + session.wins.join(',');
    else if (!small && ui.paused) key = 'pause|' + ui.pauseReason + '|' + ui.confirm + '|' + ui.screen + '|' + settings.ghost + settings.music;
    if (small) renderSmall();
    show($('tooSmall'), small);
    show(veil, !!key);
    if (key === panelKey) return;
    panelKey = key;
    panel.textContent = '';
    panel.className = 'card';
    veil.className = '';
    if (!key) return;
    var title;
    if (ui.screen === 'matchEnd') {
      var m = session.match, w = m.winner;
      // face to face: keep it short, so both players can read their own shutter above and below it
      panel.className = 'card match' + (w === null ? '' : ' p' + w) + (layout && layout.seating === 'face' ? ' faceoff' : '');
      var top = session.top || { list: [], at: -1 };
      var newBest = function () { if (top.at >= 0) el('p', 'newbest', panel, 'New best!'); };
      if (m.mode === 'solo') {
        title = el('h2', 'big', panel, 'Score ' + points(m.players[0].score));
        newBest();
        if (!top.list.length) podium(panel, 0);
        var got = RowdyBalance.gameTypes.filter(function (g) { return g.id === 'solo'; })[0].stars.filter(function (s) { return session.match.players[0].score >= s; }).length;
        el('p', 'stars', panel, '★★★'.slice(0, got) + '☆☆☆'.slice(got));
        var table = el('ol', 'top', panel);
        top.list.forEach(function (r, i) {
          var row = el('li', i === top.at ? 'mine' : '', table);
          el('span', '', row, (i + 1) + '.');
          el('b', '', row, CAST_IDS.indexOf(r.who) < 0 ? '' : Cast ? Cast.get(r.who).name : r.who);
          el('span', '', row, r.level ? 'Level ' + r.level : '');
          el('b', '', row, points(r.score));
        });
      } else if (m.shared) {
        title = el('h2', 'big', panel, 'Level ' + (m.level + 1));
        var both = el('div', 'duo n' + m.players.length, panel);
        m.players.forEach(function (pl) { podium(both, pl.id); });
        el('p', 'best now', panel, 'Score ' + points(m.score));
        el('p', 'best', panel, 'Best score ' + points(session.best));
        newBest();
      } else {
        title = el('h2', 'big', panel, w === null ? 'Nobody wins this round' : 'Winner: ' + who(w));
        if (w !== null) podium(panel, w);
        var score = el('div', 'score', panel);
        session.wins.forEach(function (n, p) {
          var row = el('div', 'row p' + p, score);
          svg(row, Art.symbol(p, 18)).classList.add('badge');
          el('b', '', row, who(p));
          var pots = el('span', 'pots', row);
          for (var i = 0; i < session.settings.rounds; i++) svg(pots, Art.icon(i < n ? 'bloom' : 'pot', 17));
          ariaLabel(pots, n + ' rounds won');
          el('span', 'points', row, points(session.scores[p]));
        });
        el('p', 'best', panel, 'Best on this device: ' + points(session.best));
        newBest();
      }
      var after = [{ label: 'Home', act: 'setup', fn: function () { if (ui.wall - ui.matchEndAt >= 600) quit(); } }];
      if (!isGuest()) after.unshift({ label: 'Rematch', act: 'rematch', cls: 'ink', fn: rematch });
      panelButtons(panel, after);
    } else if (ui.confirm) {
      var restart = ui.confirm === 'restart';
      title = el('h2', '', panel, (restart ? 'Restart this match?' : 'Leave this match?'));
      el('p', '', panel, 'Round wins will be lost.');
      panelButtons(panel, [
        { label: restart ? 'Restart match' : 'Go home', act: 'yes', cls: 'ink', fn: restart ? restartMatch : quit },
        { label: 'Keep playing', act: 'no', fn: function () {
          var play = ui.backToPlay;
          ui.confirm = null; ui.backToPlay = false;
          if (play) resume(); else renderChrome();
        } }]);
    } else if (ui.pauseReason === 'focus' || ui.pauseReason === 'blur') {
      var atStart = ui.screen === 'ready';
      panel.className = 'card focus';
      veil.className = 'clickable';
      title = el('h2', '', panel, atStart ? 'Click here to use the keyboard' : 'Paused. Click here to carry on.');
      var acts = [{ label: atStart ? 'Use the keyboard' : 'Carry on', act: 'resume', cls: 'ink', fn: resume }];
      if (!atStart) acts.push({ label: 'Home', act: 'quit', fn: function () { ui.confirm = 'quit'; ui.backToPlay = false; renderChrome(); } });
      panelButtons(panel, acts);
    } else {
      title = el('h2', '', panel, 'Paused');
      var list = [{ label: 'Resume', act: 'resume', cls: 'ink', fn: resume },
        { label: 'Restart match', act: 'restart', fn: function () { ui.confirm = 'restart'; ui.backToPlay = false; renderChrome(); } },
        { label: 'Home', act: 'quit', fn: function () { ui.confirm = 'quit'; ui.backToPlay = false; renderChrome(); } },
        { label: 'Landing shadow: ' + (settings.ghost ? 'on' : 'off'), act: 'ghost', cls: 'small', fn: toggleGhost },
        { label: 'Music: ' + (settings.music ? 'on' : 'off'), act: 'music', cls: 'small', fn: toggleMusic }];
      list.push({ label: 'Controllers', act: 'controllers', cls: 'small', fn: function () { openControllers(null); } });
      if (session.settings.kind === 'keys') list.push({ label: 'Keys', act: 'keys', cls: 'small', fn: function () { openKeysSheet(null); } });
      else list.push({ label: 'Buttons', act: 'pads', cls: 'small', fn: function () { openPadsSheet(null); } });
      panelButtons(panel, list);
    }
    title.id = 'panelTitle';
  }

  function toggleGhost() {
    settings.ghost = !settings.ghost;
    saveSettings();
    forgetDrawn();
    renderChrome();
    render(performance.now());
    var b = $('panel').querySelector('[data-act=ghost]');
    if (b) b.focus();
  }

  function fitArgs(w, h) {
    var s = session.settings;
    return { w: w, h: h, players: s.players, kind: s.kind, arr: s.arr, safe: safeArea(), item: skillsOn(s), long: longSide(), pads: settings.pads,
      together: together(), cols: session.cols, me: net ? net.me : null };
  }

  function renderSmall() {
    var w = layout.w, h = layout.h, n = session.settings.players;
    var turn = fits(fitArgs(w, h)) === 'rotate';
    show($('turnPic'), turn);
    setText($('smallText'), turn ? 'Turn your phone ' + (h >= w ? 'sideways' : 'upright') :
      together() ? 'This needs a bigger screen.' :
      n > 2 ? COUNT_WORDS[n] + ' boards need a bigger screen. Use a tablet or a computer.' : 'Make this window bigger or turn the screen.');
  }

  // worked out from layout positions, so a shutter that is still sliding does not matter
  function clearUnderPanel() {
    var open = !$('veil').hidden;
    var pr = open ? $('panel').getBoundingClientRect() : null;
    session.screens.forEach(function (mod) {
      var text = mod.shutterText, hidden = false;
      if (open && layout) {
        var wr = mod.win.getBoundingClientRect(), flip = mod.root.classList.contains('flip');
        var y = text.offsetTop + FRAME, h = text.offsetHeight;
        var top = flip ? wr.bottom - y - h : wr.top + y;
        hidden = h > 0 && wr.left < pr.right && wr.right > pr.left && top < pr.bottom + 8 && top + h > pr.top;
      }
      var want = hidden ? 'hidden' : '';
      if (text.style.visibility !== want) text.style.visibility = want;
    });
  }

  function renderChrome() {
    if (!session || !session.match) return;
    renderBar();
    renderShutters();
    renderPanel();
    session.screens.forEach(function (mod) {
      show(mod.count, ui.screen === 'countdown' && !ui.paused);
      if (ui.screen === 'countdown') setText(mod.count, COUNT[ui.countStep][0]);
      setClass(mod.count, 'word', ui.screen === 'countdown' && ui.countStep === 3);
    });
    setClass($('stage'), 'is-paused', ui.paused);
    clearUnderPanel();
    renderMusic();
  }
