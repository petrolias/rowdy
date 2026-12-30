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

  // the one button in the top right corner, in a head that stays while the sheet scrolls; the sheet's title, if it is
  // given, moves into that head. It is an X when it closes the card, and an arrow when it goes back a step
  function closeX(card, title, back) {
    var head = el('div', 'sheet-head');
    card.insertBefore(head, card.firstChild);
    if (title) head.appendChild(title);
    var x = button('btn icon close-x', head);
    x.setAttribute('data-act', 'close');
    var returns = back || (sheet && sheet.back);
    svg(x, icon(returns ? 'left' : 'close', 22));
    ariaLabel(x, returns ? 'Back' : 'Close');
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
