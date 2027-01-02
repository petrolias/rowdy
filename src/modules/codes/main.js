/* The secret codes as a module (src/modules/README.md): a lock in Settings, where four faces switch demo flags on. */
(function () {
  'use strict';

  globalThis.RowdyModules.add('codes', function (app) {
    var Codes = globalThis.RowdyCodes, set = app.config, faces = app.faces;
    var typed = '', said = '';

    function draw(card) {
      card.textContent = '';
      card.className = 'card codes';
      app.closeX(card, app.sheetTitle(card, 'Secret codes'));
      app.codePad(card, typed, function (n) {
        typed += n;
        said = '';
        if (typed.length === Codes.LENGTH) done();
        draw(card);
      }, Codes.LENGTH);
      var line = app.el('p', 'note', card);
      line.setAttribute('role', 'status');
      if (said) app.setText(line, said);
    }

    function done() {
      var code = Codes.find(set, typed.split('').map(function (n) { return faces[n]; }));
      typed = '';
      if (!code) { said = 'Try again.'; return; }
      var on = Codes.use(Codes.read(app.storage), code);
      Codes.write(app.storage, on);
      app.setCodes(on);
      said = on.length ? 'The code works!' : 'All codes are off.';
      app.sound('win');
    }

    app.menuButton({ icon: 'lock', title: 'Codes', press: function (opener) {
      typed = '';
      said = '';
      draw(app.sheet(opener));
    } });

    app.setCodes(Codes.read(app.storage));
  });
})();
