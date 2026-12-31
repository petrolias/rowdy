/* The album's own drawings that belong to no book: the button on Home. Each book draws its own cover. */
(function () {
  'use strict';
  var INK = 'style="stroke:var(--bottle)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  function face(x, y, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="38" height="38" rx="12" fill="' + fill + '" ' + INK + '/>' +
      '<circle cx="' + (x + 13) + '" cy="' + (y + 15) + '" r="3.5" style="fill:var(--bottle)"/><circle cx="' + (x + 25) + '" cy="' + (y + 15) + '" r="3.5" style="fill:var(--bottle)"/>' +
      '<path d="M' + (x + 11) + ' ' + (y + 25) + 'q8 8 16 0" fill="none" ' + INK + '/>';
  }
  var covers = {
    passport: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      '<rect x="15" y="6" width="50" height="68" rx="8" fill="#2F8F74" ' + INK + '/>' +
      '<circle cx="40" cy="34" r="15" fill="#FFD93D" ' + INK + '/>' +
      '<path d="M25 34h30M40 19q-14 15 0 30M40 19q14 15 0 30" fill="none" ' + INK + '/>' +
      '<path d="M28 62h24" fill="none" stroke="#FFD93D" stroke-width="5" stroke-linecap="round"/></svg>',
    paw: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      '<path d="M40 38c12 0 24 16 19 26-4 8-12 2-19 2s-15 6-19-2c-5-10 7-26 19-26z" fill="#FF9D86" ' + INK + '/>' +
      '<circle cx="16" cy="36" r="8" fill="#FFD93D" ' + INK + '/><circle cx="29" cy="18" r="8" fill="#FFD93D" ' + INK + '/>' +
      '<circle cx="51" cy="18" r="8" fill="#FFD93D" ' + INK + '/><circle cx="64" cy="36" r="8" fill="#FFD93D" ' + INK + '/></svg>',
    faces: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      face(8, 14, '#9FC4E8') + face(34, 30, '#F78FC4') + '</svg>'
  };
  globalThis.RowdyAlbumArt = {
    // a book of album.json names one of these
    covers: covers,
    // a star that twinkles on the last frame
    spark: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z" fill="#FFFFFF" style="stroke:var(--bottle)" stroke-width="2" stroke-linejoin="round"/></svg>',
    // the inside of a 48 x 48 picture: an open book with a star sticker
    button: '<path d="M24 13Q14 7 4 10v29q10-3 20 3z" fill="#7EE0C0" ' + INK + '/><path d="M24 13q10-6 20-3v29q-10-3-20 3z" fill="#FFFFFF" ' + INK + '/>' +
      '<path d="M34 16l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8-5.3-2.8-5.3 2.8 1.1-5.8-4.3-4.1 5.9-.8z" fill="#FFD93D" style="stroke:var(--bottle)" stroke-width="2.5" stroke-linejoin="round"/>'
  };
})();
