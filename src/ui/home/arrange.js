/* Home laid out as home.json says: which layout fits the screen, what stands in each row, which row is a carousel */

  /* ================= the rows of Home ================= */

  var HOME_IDS = { playAgain: 'playAgain', solo: 'waySolo', cpu: 'wayCpu', party: 'wayParty', link: 'openFriends',
    tutorial: 'openHow', scores: 'openScores', settings: 'openSettings', info: 'openInfo' };
  var SMALL = ['tutorial', 'scores', 'settings', 'info'];
  var homeNow = ''; // what was laid out last, so that nothing moves without a reason

  function within(range, n) { return !range || ((range[0] === null || n >= range[0]) && (range[1] === null || n <= range[1])); }
  function homeLayout() {
    var w = window.innerWidth, h = window.innerHeight;
    return RowdyHome.layouts.filter(function (l) { return within(l.width, w) && within(l.height, h); })[0];
  }
  function homePart(name) {
    if (name === 'title') return document.querySelector('#home .brick-title');
    if (name === 'street') return $('facade');
    return HOME_IDS[name] ? $(HOME_IDS[name]) : document.querySelector('#home [data-home="' + name.replace('module:', '') + '"]');
  }

  function arrangeHome() {
    var home = $('home'), layout = homeLayout(), listed = [];
    var rows = layout.rows.map(function (row) {
      var names = Array.isArray(row) ? row : row.carousel;
      listed = listed.concat(names);
      return { names: names, carousel: !Array.isArray(row), spec: row,
        parts: names.map(homePart).filter(function (p) { return !!p; }) };
    });
    // the card of a module that the layout does not name: a row of its own, above the small buttons
    var others = Array.prototype.filter.call(home.querySelectorAll('[data-home]'), function (p) { return listed.indexOf('module:' + p.getAttribute('data-home')) < 0; });
    if (others.length) rows.splice(rows.length - 1, 0, { names: [''], parts: others });
    var now = layout.name + rows.map(function (r) { return r.parts.map(function (p) { return p.id + (p.hidden ? '-' : ''); }).join(); }).join(';');
    if (now === homeNow) return;
    homeNow = now;
    var old = home.querySelectorAll('.row');
    Array.prototype.forEach.call(home.querySelectorAll('.turns'), function (p) {
      p.classList.remove('turns');
      p.removeAttribute('style');
      p.removeAttribute('data-middle');
      p.tabIndex = 0;
    });
    rows.forEach(function (r) {
      // alone in its row: the title, the street and Play again as a wide button
      if (r.names[0] === 'title' || r.names[0] === 'street' || (r.names[0] === 'playAgain' && r.names.length === 1 && !r.carousel)) {
        if (r.parts[0]) { r.parts[0].classList.remove('ascard', 'off'); home.appendChild(r.parts[0]); }
        return;
      }
      var box = el('div', 'row ' + (SMALL.indexOf(r.names[0]) >= 0 ? 'homerow' : r.carousel ? 'trio' : 'ways'), home);
      r.parts.forEach(function (p) {
        if (p.id === 'playAgain') { p.classList.add('ascard'); p.classList.remove('off'); }
        box.appendChild(p);
      });
      var shown = r.parts.filter(function (p) { return !p.hidden; });
      box.hidden = !shown.length;
      box.setAttribute('data-n', shown.length);
      box.style.setProperty('--n', shown.length);
      if (r.carousel && shown.length) {
        var start = homePart(r.spec.start);
        if (shown.indexOf(start) < 0) start = shown.indexOf($('waySolo')) >= 0 ? $('waySolo') : shown[0];
        carouselRow(box, shown, r.spec, start.id);
      }
    });
    // a layout may leave Play again out altogether
    if (listed.indexOf('playAgain') < 0) { $('playAgain').classList.add('off'); home.appendChild($('playAgain')); }
    Array.prototype.forEach.call(old, function (e) { e.remove(); });
  }

  // the carousel of the choice cards, carrying the buttons of Home: arrows, dots, the neighbours behind the middle one
  function carouselRow(box, cards, row, at) {
    var old = box.querySelector('.carousel'), held = box.contains(document.activeElement);
    RowdyCarousel(box, {
      name: 'home', items: cards.map(function (c) { return { id: c.id, el: c }; }), at: at, look: RowdyCards.styles[row.style || 'depth'],
      motion: RowdyCards.motion, width: 190, arrows: row.arrows !== false, dots: row.dots !== false,
      labels: { prev: Lang.tr('Back'), next: Lang.tr('Next') },
      move: function (id) { carouselRow(box, cards, row, id); }, tap: function () {}
    });
    if (old) old.remove();
    if (held) box.querySelector('[data-middle]').focus({ preventScroll: true });
  }

  // Home is shown again: every carousel starts where home.json says
  function restartHome() { homeNow = ''; }
