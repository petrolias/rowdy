/* a code of three characters: how it is shown and how it is tapped. Link Play and the secret codes use this one.
 * A code in this app is always faces of characters, never numbers or letters. A code is a text of three places in FACES. */

  /* ================= codes of faces ================= */

  var FACES = ['moon', 'volta', 'clover', 'fish', 'robo', 'octi', 'donut', 'yeti'];

  function facePicture(id) { return Cast ? Cast.portrait(id, 'idle') : ''; }

  // three pictures
  function codeRow(parent, code) {
    var row = el('span', 'code', parent);
    code.split('').forEach(function (n) { el('span', 'face', row).innerHTML = facePicture(FACES[n]); });
    return row;
  }
  function codeWords(code) { return code.split('').map(function (n) { return Cast ? Cast.get(FACES[n]).name : n; }).join(', '); }

  // three empty places and the eight faces under them. typed: what was tapped so far; press(number) on a tap
  function codePad(parent, typed, press) {
    var taps = el('div', 'code taps', parent);
    for (var i = 0; i < 3; i++) el('span', 'face', taps).innerHTML = i < typed.length ? facePicture(FACES[typed[i]]) : '';
    var keys = el('div', 'faces eight', parent);
    FACES.forEach(function (id, n) {
      var b = button('face-pick', keys);
      b.setAttribute('data-face', n);
      ariaLabel(b, Cast ? Cast.get(id).name : id);
      el('span', 'face', b).innerHTML = facePicture(id);
      b.addEventListener('click', function () { Sound.unlock(); Sound.play('tick'); press(n); });
    });
  }
