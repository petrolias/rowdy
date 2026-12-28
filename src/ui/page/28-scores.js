/* Best scores: the five best games of each game type, kept in this browser only, and the sheet that shows them. */

  /* ================= the lists ================= */

  var BOARD = 'rowdy.board';

  function readStored(key) {
    try { return JSON.parse(window.localStorage.getItem(key)); } catch (e) { return null; }
  }

  // Together keeps one list for each number of people; the old shared list belongs to two players
  function scoreKey(mode, players) { return mode === 'coop' ? 'coop' + players : mode; }

  // best first. A device that played before the lists keeps its old scores, without a date
  function readBoard(mode) {
    var all = readStored(BOARD), list = all && all[mode];
    if (!Array.isArray(list) && mode === 'coop2' && all) list = all.coop;
    if (!Array.isArray(list)) {
      list = mode === 'solo' ? readStored('rowdy.scores') : null;
      if (!Array.isArray(list)) list = [{ score: readBest(mode === 'coop2' ? 'coop' : mode) }];
    }
    return list.filter(function (r) { return r && typeof r.score === 'number' && r.score > 0; }).slice(0, 5);
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  // the list to show, and where this game landed in it (-1: not in it). Call it before writeBest
  function recordScore(mode, row) {
    var list = readBoard(mode);
    if (row.score > 0) {
      row.date = today();
      list.push(row);
      list.sort(function (a, b) { return b.score - a.score; });
      list = list.slice(0, 5);
      var all = readStored(BOARD);
      if (!all || typeof all !== 'object') all = {};
      all[mode] = list;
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
      if (m.id !== 'coop') { scoreRows(part, readBoard(m.id)); return; }
      [1, 2, 3, 4].forEach(function (n) {
        var sub_ = el('div', '', part);
        sub_.setAttribute('data-board', 'coop' + n);
        var head = el('h4', '', sub_);
        for (var i = 0; i < n; i++) svg(head, Art.symbol(i, 14)).classList.add('badge');
        el('span', '', head, ' ' + n);
        ariaLabel(head, n === 1 ? '1 player' : n + ' players');
        scoreRows(sub_, readBoard('coop' + n));
      });
    });
    var done = button('btn ink wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    done.focus({ preventScroll: true });
    card.scrollTop = 0;
  }
