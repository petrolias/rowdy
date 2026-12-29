/* the passport: a stamp for every country a game was finished in, kept in this browser only */

  /* ================= the passport ================= */

  var PASSPORT = 'rowdy.passport';

  // the countries are the places of the group that is listed by letter
  function countries() {
    var groups = ((Scenes && Scenes.GROUPS) || []).filter(function (g) { return g.abc; }).map(function (g) { return g.id; });
    var list = PLACES.filter(function (s) { return groups.indexOf(s.group) >= 0; });
    return list.sort(function (a, b) { return Lang.tr(a.name).localeCompare(Lang.tr(b.name), Lang.current()); });
  }

  function readStamps() {
    var list = readStored(PASSPORT);
    return Array.isArray(list) ? list : [];
  }

  // called when a game is finished
  function stampPlace(id) {
    var list = readStamps();
    if (list.indexOf(id) >= 0 || !countries().some(function (s) { return s.id === id; })) return;
    list.push(id);
    try { window.localStorage.setItem(PASSPORT, JSON.stringify(list)); } catch (e) { /* storage is not available here */ }
  }

  function openPassport(opener) {
    openSheet({ type: 'passport', opener: opener });
    var card = $('sheetCard'), stamps = readStamps(), all = countries();
    card.textContent = '';
    card.className = 'card passport';
    el('h2', '', card, 'Passport').id = 'sheetTitle';
    var count = el('p', 'howmany', card);
    count.textContent = all.filter(function (s) { return stamps.indexOf(s.id) >= 0; }).length + ' / ' + all.length;
    var grid = el('ul', 'stamps', card);
    all.forEach(function (s) {
      var on = stamps.indexOf(s.id) >= 0;
      var item = el('li', on ? 'stamped' : '', grid);
      el('span', 'art', item).innerHTML = Scenes.picture(s.id);
      el('b', '', item, s.name);
    });
    var done = button('btn ink wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    done.focus({ preventScroll: true });
    card.scrollTop = 0;
  }
