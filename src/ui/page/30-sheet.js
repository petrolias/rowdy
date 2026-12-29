/* the sheet that lies over everything */

  /* ================= the sheet: character picker and keys ================= */

  var sheet = null;          // {type, opener, seat, count, wait:{set, action}|null, note, swallow}

  function openSheet(data) {
    // a sheet opened from Settings or How to play leads back to it
    var from = sheet && sheet.type;
    if (from === 'settings' && data.type !== 'settings') data.back = function () { openSettings(data.type); };
    if (from === 'how' && data.type === 'tutorial') data.back = function () { openHow(null); };
    sheet = data;
    show($('sheet'), true);
    $('setup').inert = true;
    $('stage').inert = true;
  }

  // the one way to close: an X in the top right corner, in a head that stays while the sheet scrolls.
  // The sheet's title, if it is given, moves into that head. On a page inside a sheet, back takes the X one step back
  function closeX(card, title, back) {
    var head = el('div', 'sheet-head');
    card.insertBefore(head, card.firstChild);
    if (title) head.appendChild(title);
    var x = button('btn icon close-x', head);
    x.setAttribute('data-act', 'close');
    svg(x, icon('close', 22));
    ariaLabel(x, back ? 'Back' : 'Close');
    x.addEventListener('click', back || closeSheet);
    return x;
  }

  function closeSheet() {
    if (!sheet) return;
    var was = sheet;
    sheet = null;
    show($('sheet'), false);
    $('sheetCard').textContent = '';
    $('setup').inert = false;
    $('stage').inert = false;
    if (was.type === 'friends' && net && !net.playing) leaveNet();
    if (session) {
      rebind();
      if (was.type === 'pads') relayout();
      var again = $('panel').querySelector('[data-act=' + was.type + ']');
      if (again) again.focus();
    } else {
      renderSetup();
      if (was.back) { was.back(); return; }
      var back = was.type === 'picker' ? $('seats').querySelector('[data-seat="' + was.seat + '"]') : was.opener;
      if (back) back.focus();
    }
  }
