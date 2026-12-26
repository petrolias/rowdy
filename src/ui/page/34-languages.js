/* choosing a language */

  /* ---------- languages ---------- */

  // English is always first and always spelled English, so there is a way back from any language
  function openLanguages(opener) {
    openSheet({ type: 'languages', opener: opener });
    var card = $('sheetCard'), here = null;
    card.textContent = '';
    card.className = 'card languages';
    var h = el('h2', '', card, 'Language');
    h.id = 'sheetTitle';
    if (Lang.current() !== 'en') h.textContent += ' / Language';
    var grid = el('div', 'tongues', card);
    Lang.list().forEach(function (l) {
      var b = button('btn' + (l.code === Lang.current() ? ' ink' : ''), grid);
      b.textContent = l.name;
      b.lang = l.code;
      b.setAttribute('data-lang', l.code);
      if (l.code === Lang.current()) { b.setAttribute('aria-pressed', 'true'); here = b; }
      b.addEventListener('click', function () {
        settings.lang = l.code;
        saveSettings();
        speak();
        closeSheet();
      });
    });
    var done = button('btn wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    (here || done).focus();
  }

  function speak() {
    Lang.set(settings.lang || Lang.guess(navigator.languages || [navigator.language]));
    relang();
    var name = Lang.list().filter(function (l) { return l.code === Lang.current(); })[0];
    var b = $('setupLang'), text = b.querySelector('.tongue');
    text.textContent = name ? name.name : 'English';
    b.setAttribute('aria-label', 'Language: ' + text.textContent);
  }
