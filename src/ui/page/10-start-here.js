/* what everything below shares: the other modules, words, small helpers.
   All files in this folder are joined in order into ONE function (see build.mjs), so they see each other's names. */

  /* ================= the page ================= */

  var Layout = window.RowdyLayout, solveLayout = Layout.solveLayout, fitState = Layout.fitState, cleanPad = Layout.cleanPad, seats = Layout.seats,
    rect = Layout.rect, clamp = Layout.clamp, COLS = Layout.COLS, ROWS = Layout.ROWS, FRAME = Layout.FRAME, SLOTS = Layout.SLOTS;
  var Engine = window.RowdyEngine, Art = window.RowdyArt, Sound = window.RowdySound, Input = window.RowdyInput;
  var Cast = typeof window.RowdyCast === 'object' ? window.RowdyCast : null;
  var Scenes = typeof window.RowdyScenes === 'object' ? window.RowdyScenes : null;
  var ACT = Input.ACTION;
  var TESTING = window.__ROWDY_TEST__ === true;
  var errors = [];
  window.addEventListener('error', function (e) { errors.push(String(e.message)); });
  window.addEventListener('unhandledrejection', function (e) { errors.push(String(e.reason)); });

  // bare usage counts on the hosted build (build.mjs adds window.va there and nowhere else)
  function count(path) {
    try {
      if (!TESTING && window.va) window.va('pageview', { path: path, route: path });
    } catch (e) { /* counting is never worth an error */ }
  }

  var STORE = 'rowdy.v1';
  var STEP = 1000 / 60;
  var COUNT = [['3', 700], ['2', 700], ['1', 700], ['Shove!', 500]];
  var FLIGHT_MS = 450;
  var MODES = [
    { id: 'junk', name: 'Junk', rule: 'Rows you clear land next door as boxes.' },
    { id: 'pranks', name: 'Pranks', rule: 'One row speeds them up, two bring fog, three swap left and right, four send clunkers.' },
    { id: 'thief', name: 'Time thief', rule: 'Every row steals seconds from the richest clock. Run out and you’re out.' },
    { id: 'potato', name: 'Hot potato', rule: 'Clear a row to throw the potato next door before it blows.' }
  ];
  var GOODS = ['', 'cherry', 'tnt', 'umbrella', 'boomerang', 'heart'];
  var GOOD_NAMES = { cherry: 'Cherry', tnt: 'Dynamite', umbrella: 'Umbrella', boomerang: 'Boomerang', heart: 'Heart' };
  var BEST = 'rowdy.best';
  var PLACES = Scenes ? Scenes.LIST : [];
  var CAST_IDS = Cast ? Cast.LIST.map(function (c) { return c.id; }) : ['moon', 'bolt', 'clover', 'fish'];
  var ARR_NAMES = { row: 'side by side', facing: 'face to face', grid: 'in two rows' };
  var COUNT_WORDS = { 2: 'Two', 3: 'Three', 4: 'Four' };
  var CHERRIES = Engine.CHERRIES_PER_LIFE || 5;
  var PRANKS = { rush: 'Rush', fog: 'Fog', flip: 'Flipped', clunkers: 'Clunkers' };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) words(e, text);
    if (parent) parent.appendChild(e);
    return e;
  }
  function button(cls, parent, text) {
    var b = el('button', cls, parent, text);
    b.type = 'button';
    return b;
  }
  // svg strings from our own art file only
  function svg(parent, markup) {
    var s = el('span', 'svg', parent);
    s.innerHTML = markup;
    return s;
  }
  // every word on the page goes through here: the code speaks English, Lang turns it into the player's language
  var Lang = window.RowdyLang || { tr: function (t) { return t; }, current: function () { return 'en'; }, list: function () { return []; }, set: function () {}, guess: function () { return 'en'; } };
  function words(node, text) {
    node.textContent = Lang.tr(String(text));
    if (node.firstChild) node.firstChild.english = String(text);
  }
  function setText(node, text) { if (node.textContent !== Lang.tr(text)) words(node, text); }
  function ariaLabel(node, text) { node.englishLabel = text; node.setAttribute('aria-label', Lang.tr(text)); }
  function hoverText(node, text) { node.englishTitle = text; node.title = Lang.tr(text); }

  // remembers the English of what shell.html says, once, and says everything again in the chosen language
  function relang() {
    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), n;
    while ((n = walk.nextNode())) {
      if (n.nodeType === 3) {
        if (n.parentNode.nodeName === 'SCRIPT' || n.parentNode.nodeName === 'STYLE') continue;
        if (n.english === undefined && n.nodeValue.trim()) n.english = n.nodeValue;
        if (n.english !== undefined) n.nodeValue = Lang.tr(n.english);
      } else {
        if (n.englishLabel === undefined && n.hasAttribute('aria-label')) n.englishLabel = n.getAttribute('aria-label');
        if (n.englishLabel !== undefined) n.setAttribute('aria-label', Lang.tr(n.englishLabel));
        if (n.englishTitle !== undefined) hoverText(n, Lang.tr(n.englishTitle));
      }
    }
    document.documentElement.lang = Lang.current();
  }
  function setClass(node, name, on) { if (node.classList.contains(name) !== on) node.classList.toggle(name, on); }
  function show(node, on) { if (node.hidden === on) node.hidden = !on; }
  function place(node, r) {
    var s = node.style;
    s.left = r.x + 'px'; s.top = r.y + 'px'; s.width = r.w + 'px'; s.height = r.h + 'px';
  }
  function copy(v) { return v === undefined ? v : JSON.parse(JSON.stringify(v)); }
  function castOf() { return (session ? session.settings : settings).cast; }
  function who(p) { return Cast ? Cast.get(castOf()[p]).name : Art.PLAYERS[p].name; }
  function points(n) { return Math.floor(n || 0).toLocaleString('en-US'); }
  // icons that an older drawing file does not have yet come out empty, never as an error
  function icon(name, size) {
    try { return Art.icon(name, size) || ''; } catch (e) { return ''; }
  }
  function ordinal(n) { return n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'); }
