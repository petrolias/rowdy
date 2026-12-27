/* Info: what the game is, who made it, what it keeps, and the neighbours perform when tapped */

  /* ================= info ================= */

  function openInfo(opener) {
    openSheet({ type: 'info', opener: opener });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card info';
    el('h2', '', card, 'Rowdy Bricks').id = 'sheetTitle';
    el('p', '', card, 'A falling block game for one to four neighbours on one device.');
    var cast = el('div', 'troupe live', card);
    (Cast ? pickOrder() : []).forEach(function (c) {
      var b = button('performer', cast);
      b.setAttribute('data-id', c.id);
      ariaLabel(b, c.name);
      var face = el('span', 'face', b);
      face.innerHTML = Cast.portrait(c.id, 'idle');
      b.addEventListener('click', function () {
        if (face.classList.contains('perform')) return;
        Sound.unlock(); Sound.play('ready');
        perform(face, c.id, function () {
          face.classList.remove('perform');
          face.removeAttribute('data-move');
          face.innerHTML = Cast.portrait(c.id, 'idle');
        });
      });
    });
    el('p', '', card, 'Made by ' + $('author').textContent);
    el('p', '', card, 'Version ' + $('version').textContent).id = 'about';
    el('p', '', card, 'All pictures and music were made for this game.');
    el('p', 'note', card, 'Fonts: Gasoek One and Atkinson Hyperlegible, SIL Open Font License.');
    el('p', 'note', card, 'No names and no accounts. Your settings stay on this device. The public website counts visits and games, without knowing who you are.');
    var done = button('btn ink wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    done.focus({ preventScroll: true });
    card.scrollTop = 0;
  }
