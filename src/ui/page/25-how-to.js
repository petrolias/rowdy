/* How to play: one page with a picture of every game and every skill; each opens its card, a moving picture and one short sentence */

  /* ================= how to play ================= */

  function howCards() {
    return MODES.map(function (m) { return { id: m.id, name: m.name, line: m.rule, more: m.more, picture: function () { return gamePicture(m.id); } }; })
      .concat(SKILLS.map(function (s) {
        return { id: s.id, name: s.name, line: Looks.skill[s.id].line, skill: true, picture: function () { return skillPicture(s.id); } };
      }));
  }

  function howFace(card, c) {
    var pic = el('div', 'how-pic live', card);
    pic.innerHTML = c.picture();
    var title = el('h2', '', card);
    title.id = 'sheetTitle';
    if (c.skill) svg(title, icon(c.id, 28));
    el('span', '', title, c.name);
    el('p', 'how-line', card, c.line);
    if (c.more) el('p', 'how-more', card, c.more);
  }

  // at: the number of a card, or null for the page with all of them
  function openHow(at, opener) {
    openSheet({ type: 'how', opener: opener || $('openHow'), at: at });
    if (at === null) renderHowAll(0); else renderHow();
  }

  function renderHowAll(focusAt) {
    var card = $('sheetCard'), tiles = [];
    sheet.at = null;
    card.textContent = '';
    card.className = 'card how-all';
    var title = el('h2', '', card, 'Tutorial');
    title.id = 'sheetTitle';
    closeX(card, title);
    var games = el('div', 'how-tiles', card);
    if (SKILLS.length) el('h3', '', card, 'Skills');
    var skills = el('div', 'how-tiles', card);
    howCards().forEach(function (c, i) {
      var b = button('pick', c.skill ? skills : games);
      b.setAttribute('data-how', c.id);
      el('span', 'pic', b).innerHTML = c.skill ? Art.skill(c.id, 48) : c.picture();
      el('b', '', b, c.name);
      b.addEventListener('click', function () { sheet.at = i; renderHow(); });
      tiles.push(b);
    });
    var row = el('div', 'actions row', card);
    var practice = button('btn', row, 'Try it');
    practice.id = 'openTutorial';
    practice.addEventListener('click', function () { openTutorial(practice); });
    card.scrollTop = 0;
    tiles[focusAt].focus({ preventScroll: focusAt === 0 });
  }

  function renderHow(focusAt) {
    var card = $('sheetCard'), list = howCards(), at = sheet.at;
    card.textContent = '';
    card.className = 'card how';
    howFace(card, list[at]);
    var x = closeX(card);
    var turn = el('div', 'how-turn', card);
    function arrow(cls, name, by) {
      var b = button('btn icon ' + cls, turn);
      svg(b, icon(cls, 26));
      ariaLabel(b, name);
      b.disabled = at + by < 0 || at + by >= list.length;
      b.addEventListener('click', function () { turnHow(by); });
      return b;
    }
    var prev = arrow('left', 'Previous', -1);
    var dots = el('span', 'how-dots', turn);
    list.forEach(function (c, i) { el('i', i === at ? 'on' : '', dots); });
    var next = arrow('right', 'Next', 1);
    var row = el('div', 'actions row', card);
    var all = button('btn', row, 'Back');
    all.id = 'howBack';
    all.addEventListener('click', function () { renderHowAll(at); });
    var f = focusAt === 'left' ? prev : focusAt === 'right' ? next : null;
    (f && !f.disabled ? f : next.disabled ? x : next).focus({ preventScroll: true });
  }

  function turnHow(by) {
    var to = sheet.at + by;
    if (to < 0 || to >= howCards().length) return;
    sheet.at = to;
    renderHow(by < 0 ? 'left' : 'right');
  }

  // the first time a game is chosen; then: what closing it leads on to
  function openHowCard(mode, then) {
    openSheet({ type: 'howcard', opener: $('step').querySelector('.pick[aria-pressed=true]') || $('step').querySelector('.pick') });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card how';
    howFace(card, howCards().filter(function (c) { return c.id === mode; })[0]);
    var x = closeX(card);
    x.addEventListener('click', function () { // after closeSheet: on, or back to the game that was chosen
      if (then) { then(); return; }
      var b = $('step').querySelector('[aria-pressed=true]') || $('step').querySelector('.pick');
      if (b) b.focus({ preventScroll: true });
    });
    x.focus({ preventScroll: true });
  }

  // registered before the sheet's own key listener, which stops every key from going further
  window.addEventListener('keydown', function (e) {
    if (!sheet || sheet.type !== 'how' || sheet.at === null || (e.code !== 'ArrowLeft' && e.code !== 'ArrowRight')) return;
    e.preventDefault();
    turnHow(e.code === 'ArrowLeft' ? -1 : 1);
  }, true);
