/* Best scores: the five best games of each game type, kept in this browser only, the sheet that shows them and their prizes. */

  /* ================= the lists ================= */

  var BOARD = 'rowdy.board';

  function readStored(key) {
    try { return JSON.parse(window.localStorage.getItem(key)); } catch (e) { return null; }
  }

  // A shared window keeps one list for each number of people
  function scoreKey(mode, players) { return gameOf(mode).together ? mode + players : mode; }
  function peopleOf(s) { return s.solo ? 1 : s.players; } // the computer is not one of them

  // best first. A device that played before the lists keeps its old scores, without a date:
  // oldScores of the mode says where they were (see its look.js)
  function readBoard(mode, players) {
    var all = readStored(BOARD), key = scoreKey(mode, players), list = all && all[key], old = gameOf(mode).oldScores;
    var was = old.players && old.players === players; // the old list had no number: it is this one
    if (!Array.isArray(list) && was && all) list = all[mode];
    if (!Array.isArray(list)) {
      list = old.list ? readStored(old.list) : null;
      if (!Array.isArray(list)) list = [{ score: readBest(was ? mode : key) }];
    }
    return list.filter(function (r) { return r && typeof r.score === 'number' && r.score > 0; }).slice(0, 5);
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  // the list to show, and where this game landed in it (-1: not in it). Call it before writeBest
  function recordScore(mode, players, row) {
    var list = readBoard(mode, players), key = scoreKey(mode, players);
    if (row.score > 0) {
      row.date = today();
      list.push(row);
      list.sort(function (a, b) { return b.score - a.score; });
      list = list.slice(0, 5);
      var all = readStored(BOARD);
      if (!all || typeof all !== 'object') all = {};
      all[key] = list;
      try { window.localStorage.setItem(BOARD, JSON.stringify(all)); } catch (e) { /* storage is not available here */ }
    }
    return { list: list, at: list.indexOf(row) };
  }

  /* ================= the prizes ================= */

  // 1 to 3: a gold, silver or bronze cup. 4 and 5: a medal. 0: the cup that still waits
  function prize(place) {
    var line = ' stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    var path = function (d, fill) { return '<path d="' + d + '" fill="' + fill + '"' + line + '/>'; };
    var number = function (y) {
      return place ? '<text x="24" y="' + y + '" text-anchor="middle" font-size="15" style="font-family:var(--display)" fill="var(--ink)">' + place + '</text>' : '';
    };
    var body;
    if (place < 4) {
      var c = [['#FFFFFF', '#D5DEDB'], ['#FFD93D', '#E8B321'], ['#DCE6EA', '#AFC0C8'], ['#F0A868', '#CC8246']][place];
      body = path('M13 11H5q0 13 12 14M35 11h8q0 13-12 14', 'none') + path('M21 29h6v9h-6z', c[1]) + path('M14 38h20v7H14z', c[0]) +
        path('M12 5h24v13a12 12 0 0 1-24 0z', c[0]) + '<path d="M31.5 8v10a8 8 0 0 1-4 7" fill="none" stroke="' + c[1] + '" stroke-width="4" stroke-linecap="round"/>' +
        number(21);
    } else {
      body = path('M14 3h9l5 17-9 3z', '#F78FC4') + path('M34 3h-9l-5 17 9 3z', '#9FC4E8') +
        '<circle cx="24" cy="31" r="13" fill="#7EE0C0"' + line + '/>' + number(36);
    }
    return '<svg viewBox="0 0 48 48" aria-hidden="true">' + body + '</svg>';
  }

  /* ================= the sheet ================= */

  function dayText(date) {
    var p = /^(\d{4})-(\d\d)-(\d\d)$/.exec(date || '');
    if (!p) return '';
    return new Date(+p[1], p[2] - 1, +p[3]).toLocaleDateString(Lang.current(), { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function openScores(opener) {
    openSheet({ type: 'scores', opener: opener });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card scores';
    var title = sheetTitle(card, 'Best scores');
    var x = closeX(card, title);
    var games = el('div', 'games', card), waiting = [];
    // one game: its prize, who played it (happy), the points, and the stars, level and day it has
    function scoreRows(part, list, stars) {
      var rows = el('ol', '', part);
      list.forEach(function (r, i) {
        var row = el('li', i ? '' : 'first', rows);
        var who = [].concat(r.who || []).filter(function (id) { return CAST_IDS.indexOf(id) >= 0; });
        var cup = prize(i + 1), faces;
        if (!i && !who.length) svg(row, cup).classList.add('prize'); // a score from before: nobody is known
        else {
          if (i) svg(row, cup).classList.add('prize');
          faces = el('span', 'faces-of n' + who.length, row);
          who.forEach(function (id) { el('span', 'face', faces).innerHTML = Cast.portrait(id, i ? 'idle' : 'happy'); });
          if (!i) svg(faces, cup).classList.add('prize');
        }
        var what = el('span', 'what', row);
        el('b', '', what, points(r.score));
        if (stars && !i) {
          var got = stars.filter(function (at) { return r.score >= at; }).length;
          el('span', 'got', what).textContent = '★★★'.slice(0, got) + '☆☆☆'.slice(got);
        }
        var when = el('span', 'when', what);
        if (r.level) el('span', '', when, 'Level ' + r.level);
        el('span', 'day', when).textContent = dayText(r.date);
      });
    }
    function none(part) {
      part.classList.add('empty');
      svg(part, prize(0)).classList.add('prize');
      el('p', 'none', part, 'No scores yet. Play a game!');
    }
    MODES.forEach(function (m) {
      var part = el('section', '', games);
      part.setAttribute('data-board', m.id);
      el('h3', '', part, m.name);
      var lists = (m.together ? [1, 2, 3, 4] : [0]).map(function (n) {
        return { people: n, list: readBoard(m.id, n || undefined) };
      }).filter(function (b) { return b.list.length; });
      if (!lists.length) { none(part); waiting.push(part); return; }
      lists.forEach(function (b) {
        var n = b.people;
        if (!n) { scoreRows(part, b.list, gameOf(m.id).stars); return; }
        var sub_ = el('div', '', part);
        sub_.setAttribute('data-board', scoreKey(m.id, n));
        var head = el('h4', '', sub_);
        for (var i = 0; i < n; i++) svg(head, Art.symbol(i, 14)).classList.add('badge');
        el('span', '', head, ' ' + n);
        ariaLabel(head, n === 1 ? '1 player' : n + ' players');
        scoreRows(sub_, b.list, gameOf(m.id).stars);
      });
    });
    waiting.forEach(function (part) { games.appendChild(part); }); // the games with scores come first
    x.focus({ preventScroll: true });
    card.scrollTop = 0;
  }
