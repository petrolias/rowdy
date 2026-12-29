/* The album's own drawings: the button on Home, the open book of a cover, the gift before a game. */
(function () {
  'use strict';
  var INK = 'stroke="#0E3B32" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  globalThis.RowdyAlbumArt = {
    // the inside of a 48 x 48 picture: an open book with a star sticker
    button: '<path d="M24 13Q14 7 4 10v29q10-3 20 3z" fill="#7EE0C0" ' + INK + '/><path d="M24 13q10-6 20-3v29q-10-3-20 3z" fill="#FFFFFF" ' + INK + '/>' +
      '<path d="M34 16l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8-5.3-2.8-5.3 2.8 1.1-5.8-4.3-4.1 5.9-.8z" fill="#FFD93D" stroke="#0E3B32" stroke-width="2.5" stroke-linejoin="round"/>',
    // the pages somebody peeks out of
    openBook: function (tint) {
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 36" aria-hidden="true" focusable="false">' +
        '<path d="M4 6q18-8 36 3q18-11 36-3v27q-18-8-36 1q-18-9-36-1z" fill="' + tint + '" ' + INK + '/><path d="M40 9v25" fill="none" ' + INK + '/></svg>';
    },
    gift: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M7 21h34v22H7z" fill="#FF9D86" ' + INK + '/>' +
      '<path d="M4 13h40v9H4z" fill="#FFD93D" ' + INK + '/><path d="M24 13v30M24 13q-13 0-11-7t11 7q9-14 11-7t-11 7" fill="none" ' + INK + '/></svg>'
  };
})();
