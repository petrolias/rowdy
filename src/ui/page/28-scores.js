/* Best scores: the five best games of each game type, kept in this browser only, and the sheet that shows them. */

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
    el('h2', '', card, 'Best scores').id = 'sheetTitle';
    var games = el('div', 'games', card);
    function scoreRows(part, list) {
      if (!list.length) { el('p', 'none', part, 'No scores yet. Play a game!'); return; }
      var rows = el('ol', '', part);
      list.forEach(function (r, i) {
        var row = el('li', '', rows);
        el('span', '', row, (i + 1) + '.');
        el('span', '', row).textContent = dayText(r.date);
        el('b', '', row, points(r.score));
      });
    }
    MODES.forEach(function (m) {
      var part = el('section', '', games);
      part.setAttribute('data-board', m.id);
      el('h3', '', part, m.name);
      if (!m.together) { scoreRows(part, readBoard(m.id)); return; }
      [1, 2, 3, 4].forEach(function (n) {
        var sub_ = el('div', '', part);
        sub_.setAttribute('data-board', scoreKey(m.id, n));
        var head = el('h4', '', sub_);
        for (var i = 0; i < n; i++) svg(head, Art.symbol(i, 14)).classList.add('badge');
        el('span', '', head, ' ' + n);
        ariaLabel(head, n === 1 ? '1 player' : n + ' players');
        scoreRows(sub_, readBoard(m.id, n));
      });
    });
    var done = button('btn ink wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    done.focus({ preventScroll: true });
    card.scrollTop = 0;
  }
