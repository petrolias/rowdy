/* the sheet that lies over everything */

  /* ================= the sheet: character picker and keys ================= */

  var sheet = null;          // {type, opener, seat, count, wait:{set, action}|null, note, swallow}

  function openSheet(data) {
    // a sheet opened from Settings or How to play leads back to it
    var from = sheet && sheet.type, under = sheet && sheet.back; // under: where the parent itself leads back to
    if (from === 'settings' && data.type !== 'settings') data.back = function () { openSettings(data.type); };
    if (from === 'controls' && data.type !== 'controls') data.back = function () { openControls(data.type, under); };
    if (from === 'how' && data.type === 'tutorial') data.back = function () { openHow(null); };
    sheet = data;
    show($('sheet'), true);
    $('setup').inert = true;
    $('stage').inert = true;
  }

  // the one button on the top right corner of a card, half outside it: an X when it closes the card, an arrow when it
  // the title of a sheet; cls 'sr': only a screen reader meets it
  function sheetTitle(card, text, cls) {
    var h = el('h2', cls, card, text);
    h.id = 'sheetTitle';
    return h;
  }

  // goes back a step. It lies beside the card, not in it, so the card can scroll and nothing cuts it. The sheet's title,
  // if it is given, moves into a head that stays while the card scrolls
  var xWatch = null;
  function dropX(card) {
    var old = card.parentNode.querySelector(':scope > .close-x');
    if (old) old.remove();
    var note = card.parentNode.querySelector(':scope > .sheet-note');
    if (note) note.remove();
    var letters = card.parentNode.querySelector(':scope > .abc');
    if (letters) letters.remove();
    card.classList.remove('lettered');
    if (xWatch) xWatch.disconnect();
  }

  function closeX(card, title, back) {
    dropX(card);
    if (title) {
      var head = el('div', 'sheet-head');
      card.insertBefore(head, card.firstChild);
      head.appendChild(title);
    }
    var x = button('btn icon close-x', card.parentNode);
    x.setAttribute('data-act', 'close');
    var returns = back || (sheet && sheet.back);
    svg(x, icon(returns ? 'left' : 'close', 22));
    ariaLabel(x, returns ? 'Back' : 'Close');
    x.addEventListener('click', back || closeSheet);
    xWatch = new ResizeObserver(function () {
      x.style.left = card.offsetLeft + card.offsetWidth - 38 + 'px';
      x.style.top = card.offsetTop - 24 + 'px';
      // a module's note, in the middle of the top edge, as high as the X
      var note = card.parentNode.querySelector(':scope > .sheet-note');
      if (note) { note.style.left = card.offsetLeft + card.offsetWidth / 2 + 'px'; note.style.top = card.offsetTop + 'px'; }
    });
    xWatch.observe(card);
    xWatch.observe(card.parentNode); // the card moves when the window changes, even if it keeps its size
    return x;
  }

  function closeSheet() {
    if (!sheet) return;
    var was = sheet;
    sheet = null;
    show($('sheet'), false);
    dropX($('sheetCard'));
    $('sheetCard').textContent = '';
    $('setup').inert = false;
    $('stage').inert = false;
    if (was.type === 'friends' && net && !net.playing) leaveNet();
    if (session) {
      rebind();
      if (was.type === 'pads') relayout();
      if (was.back) { was.back(); return; }
      var again = $('panel').querySelector('[data-act=' + was.type + ']');
      if (again) again.focus();
    } else {
      renderSetup();
      if (was.back) { was.back(); return; }
      var back = was.type === 'picker' ? $('seats').querySelector('[data-seat="' + was.seat + '"]') : was.opener;
      if (back) back.focus();
    }
  }
