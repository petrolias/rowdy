/* choosing keys */

  var KEY_WORDS = {
    Space: 'Space', Enter: 'Enter', NumpadEnter: 'Num Enter', Slash: '/', Backslash: '\\', Period: '.', Comma: ',', Semicolon: ';',
    Quote: '\'', BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Backquote: '`', Backspace: 'Bksp', ShiftLeft: 'L Shift',
    ShiftRight: 'R Shift', ArrowLeft: 'Left arrow', ArrowRight: 'Right arrow', ArrowUp: 'Up arrow', ArrowDown: 'Down arrow'
  };
  var ACTION_WORDS = { LEFT: 'Left', RIGHT: 'Right', SOFT: 'Down', SLAM: 'Slam', TURNL: 'Turn left', TURN: 'Turn right', USE: 'Use item' };
  var ACTION_ORDER = ['TURNL', 'TURN', 'SLAM', 'USE', 'LEFT', 'SOFT', 'RIGHT'];

  function keySets() { return settings.keys || Input.copySets(); }

  function openKeysSheet(opener) {
    openSheet({ type: 'keys', opener: opener, count: session ? session.settings.players : settings.players, wait: null, note: '' });
    renderKeys('TURN');
  }

  function renderKeys(focusAt) {
    var card = $('sheetCard'), sets = keySets(), top = card.scrollTop;
    card.textContent = '';
    card.className = 'card keys';
    el('h2', '', card, 'Keys').id = 'sheetTitle';
    var note = el('p', 'keys-note', card, sheet.note || 'Click an action, then press the key you want for it.');
    note.setAttribute('role', 'status');
    var blocks = el('div', 'blocks', card);
    var focus = null;
    Input.setNames(sheet.count).forEach(function (set, p) {
      var block = el('div', 'block p' + p, blocks);
      var h = el('h3', '', block);
      svg(h, Art.symbol(p, 18)).classList.add('badge');
      el('span', '', h, who(p));
      var grid = el('div', 'keygrid', block);
      ACTION_ORDER.forEach(function (action) {
        var waiting = sheet.wait && sheet.wait.set === set && sheet.wait.action === action;
        var b = button('bind' + (waiting ? ' waiting' : ''), grid);
        b.setAttribute('data-set', set);
        b.setAttribute('data-bind', action);
        el('small', '', b, ACTION_WORDS[action]);
        el('b', '', b, waiting ? 'Press a key' : keyLabel(sets[set][action]));
        b.addEventListener('click', function () {
          sheet.wait = { set: set, action: action };
          sheet.note = 'Press the new key for ' + who(p) + ': ' + ACTION_WORDS[action] + '. Escape cancels.';
          renderKeys();
        });
        if (waiting || (!focus && focusAt === action) || (focusAt === set + action)) focus = b;
      });
    });
    var row = el('div', 'actions row', card);
    var reset = button('btn', row, 'Reset keys');
    reset.setAttribute('data-act', 'resetKeys');
    reset.addEventListener('click', function () {
      settings.keys = null;
      if (session) session.settings.keys = null;
      sheet.wait = null;
      sheet.note = 'The keys are back to how they were.';
      saveSettings();
      renderKeys();
    });
    var done = button('btn ink', row, 'Done');
    done.setAttribute('data-act', 'keysDone');
    done.addEventListener('click', closeSheet);
    card.scrollTop = top;
    (focus || done).focus({ preventScroll: !!sheet.wait });
  }
