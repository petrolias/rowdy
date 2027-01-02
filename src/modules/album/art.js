/* The album's own drawings that belong to no book: the button on Home. Each book draws its own cover. */
(function () {
  'use strict';
  var INK = 'style="stroke:var(--bottle)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  var globe = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
    '<circle cx="34" cy="38" r="30" fill="#9FC4E8" ' + INK + '/>' +
    '<path d="M12 22q12-6 20 4t-8 14q-10 2-6 16M52 14q-10 8 0 14t12 6" fill="none" ' + INK + '/>' +
    '<path d="M54 18l9-2 11-11q5-2 3 3l-9 13 1 11-5 3-5-10-8 3-3-4z" fill="#FF9D86" ' + INK + '/></svg>';
  function who(item, n) { return item ? '<i class="who who' + n + '">' + item.art() + '</i>' : ''; }
  // a cover shows characters of the game: it is handed the book's own stickers and one friend, and names none itself
  var covers = {
    passport: function (items, friend) { return globe + who(friend, 0); },
    paw: function (items) { return who(items[0], 1); },
    faces: function (items) { return who(items[0], 2) + who(items[1], 3); }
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
