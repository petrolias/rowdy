/* The album's own drawings that belong to no book: the button on Home. Each book draws its own cover. */
(function () {
  'use strict';
  var INK = 'stroke="#0E3B32" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  globalThis.RowdyAlbumArt = {
    // the inside of a 48 x 48 picture: an open book with a star sticker
    button: '<path d="M24 13Q14 7 4 10v29q10-3 20 3z" fill="#7EE0C0" ' + INK + '/><path d="M24 13q10-6 20-3v29q-10-3-20 3z" fill="#FFFFFF" ' + INK + '/>' +
      '<path d="M34 16l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8-5.3-2.8-5.3 2.8 1.1-5.8-4.3-4.1 5.9-.8z" fill="#FFD93D" stroke="#0E3B32" stroke-width="2.5" stroke-linejoin="round"/>'
  };
})();
