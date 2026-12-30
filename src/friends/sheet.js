/* phones on one Wi-Fi: the sheet where a game is started or joined, with pictures and no typing */

  /* ================= with friends ================= */

  // the eight pictures that name a game; their places must match server/hub.mjs
  var FACES = ['moon', 'volta', 'clover', 'fish', 'robo', 'octi', 'donut', 'yeti'];
  var net = null; // {line, view, seat, code, seats, list, tapped, note, playing, ...}

  function canFriends() { return !!(RowdyPlatform.together && window.RowdyLink && window.RowdyLink.possible()); }

  function hello_(t, more) {
    return Object.assign({ t: t, v: $('version').textContent, who: settings.cast[0] }, more);
  }

  function openFriends(note) {
    openSheet({ type: 'friends', opener: $('openFriends') });
    $('sheetCard').className = 'card friends';
    net = { line: null, view: note ? 'lost' : 'choose', seat: 0, code: '', seats: [], list: [], tapped: '', note: note || '', playing: false };
    drawFriends();
  }

  function connect(first) {
    var mine = net;
    mine.line = window.RowdyLink.open(function (m) { if (net === mine) heard(m); }, function () {
      if (net === mine) netLost('No connection. Check the Wi-Fi.');
    });
    mine.line.send(first);
  }

  function leaveNet() {
    if (!net) return;
    var line = net.line;
    net = null;
    if (line) line.close();
  }

  function netLost(note) {
    var playing = net.playing;
    leaveNet();
    if (playing) { quit(); openFriends(note); return; }
    openFriends(note);
  }

  function heard(m) {
    if (m.t === 'rooms') { net.list = m.list; if (net.view === 'join') drawFriends(); }
    else if (m.t === 'room') { net.seat = m.seat; net.code = m.code; net.view = m.seat ? 'wait' : 'host'; net.note = ''; drawFriends(); }
    else if (m.t === 'peers') { net.seats = m.seats; if (net.playing) seatsChanged(); else drawFriends(); }
    else if (m.t === 'no') {
      net.note = m.why === 'full' ? 'That game is full.' : m.why === 'old' ? 'Reload the page first.' : 'No game with these pictures.';
      net.view = 'join'; drawFriends();
    } else if (m.t === 'gone') netLost('The game has ended.');
    else if (m.t === 'all') netRound(m.d);
    else if (m.t === 'up') netInput(m.seat, m.d);
  }

  function facePicture(id) { return Cast ? Cast.portrait(id, 'idle') : ''; }

  // three pictures: the name of one game
  function codeRow(parent, code) {
    var row = el('span', 'code', parent);
    code.split('').forEach(function (n) { el('span', 'face', row).innerHTML = facePicture(FACES[n]); });
    return row;
  }
  function codeWords(code) { return code.split('').map(function (n) { return Cast ? Cast.get(FACES[n]).name : n; }).join(', '); }

  // who is in: the faces the players will be
  function castNow() {
    var seats = [], cast = [];
    net.seats.forEach(function (s, i) {
      if (!s) return;
      var want = CAST_IDS.indexOf(s.who) >= 0 && cast.indexOf(s.who) < 0 ? s.who : CAST_IDS.filter(function (id) { return cast.indexOf(id) < 0; })[0];
      seats.push(i);
      cast.push(want);
    });
    var n = seats.length;
    CAST_IDS.forEach(function (id) { if (cast.length < 4 && cast.indexOf(id) < 0) cast.push(id); });
    return { seats: seats, cast: cast, n: n };
  }

  function crowd(parent) {
    var row = el('div', 'crowd', parent), now = castNow();
    for (var i = 0; i < now.n; i++) el('span', 'face' + (now.seats[i] === net.seat ? ' me' : ''), row).innerHTML = facePicture(now.cast[i]);
  }

  // for a friend who has not got the game yet: its address as a code, with our own character in the middle
  function homeCode(parent) {
    var text = window.RowdyLink.home(), markup = text && qrMarkup(text);
    if (!markup) return;
    var box = el('div', 'home-code', parent);
    box.setAttribute('data-url', text);
    box.setAttribute('role', 'img');
    ariaLabel(box, text);
    box.innerHTML = markup;
    el('span', 'face', box).innerHTML = facePicture(settings.cast[0]);
  }

  function drawFriends() {
    if (!sheet || sheet.type !== 'friends') return;
    var card = $('sheetCard'), top = card.scrollTop;
    card.textContent = '';
    var title = el('h2', '', card, 'Link Play');
    title.id = 'sheetTitle';
    closeX(card, title);
    if (net.note) el('p', 'note', card, net.note).setAttribute('role', 'status');
    function big(label, cls, act, fn) {
      var b = button('btn wide ' + cls, card, label);
      b.setAttribute('data-act', act);
      b.addEventListener('click', function () { Sound.unlock(); Sound.play('ready'); fn(); });
      return b;
    }
    if (net.view === 'choose') {
      big('Start a game', 'ink', 'host', function () { net.view = 'calling'; connect(hello_('host')); drawFriends(); });
      homeCode(card);
      big('Join a game', '', 'join', function () { net.view = 'join'; net.note = ''; connect(hello_('look')); drawFriends(); });
    } else if (net.view === 'host') {
      el('p', '', card, 'Your friends tap these pictures.');
      var code = codeRow(card, net.code);
      code.classList.add('big');
      code.setAttribute('data-code', net.code);
      code.setAttribute('role', 'img');
      ariaLabel(code, codeWords(net.code));
      crowd(card);
      var list = MODES.filter(function (m) { return !m.alone; });
      if (!list.some(function (m) { return m.id === settings.mode; })) settings.mode = settings.rival;
      matchPicks(card, list, drawFriends, function (id) { settings.mode = id; saveSettings(); drawFriends(); });
      var go_ = big('Start now', 'ink', 'go', startFriends);
      go_.disabled = castNow().n < 2;
    } else if (net.view === 'wait') {
      codeRow(card, net.code);
      crowd(card);
      el('p', '', card, 'Wait for the start.');
    } else if (net.view === 'join') {
      if (!net.list.length) el('p', '', card, 'Looking for games…');
      net.list.forEach(function (room) {
        var b = button('btn wide room', card);
        b.setAttribute('data-room', room.code);
        ariaLabel(b, codeWords(room.code));
        codeRow(b, room.code);
        el('b', '', b, room.n + '/4');
        b.addEventListener('click', function () { Sound.unlock(); net.line.send(hello_('join', { code: room.code })); });
      });
      el('p', '', card, 'Or tap the three pictures.');
      var taps = el('div', 'code taps', card);
      for (var i = 0; i < 3; i++) el('span', 'face', taps).innerHTML = i < net.tapped.length ? facePicture(FACES[net.tapped[i]]) : '';
      var keys = el('div', 'faces eight', card);
      FACES.forEach(function (id, n) {
        var b = button('face-pick', keys);
        b.setAttribute('data-face', n);
        ariaLabel(b, Cast ? Cast.get(id).name : id);
        el('span', 'face', b).innerHTML = facePicture(id);
        b.addEventListener('click', function () {
          Sound.unlock(); Sound.play('tick');
          net.tapped += n;
          if (net.tapped.length === 3) { net.line.send(hello_('join', { code: net.tapped })); net.tapped = ''; }
          net.note = '';
          drawFriends();
        });
      });
    }
    card.scrollTop = top;
  }
