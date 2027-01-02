/* The album's own drawings that belong to no book: the button on Home. Each book draws its own cover. */
(function () {
  'use strict';
  var INK = 'style="stroke:var(--bottle)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  // the earth, and a plane that has flown round half of it
  var globe = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
    '<circle cx="36" cy="44" r="27" fill="#6EC1F2" ' + INK + '/>' +
    '<path d="M16 28q9-8 18-4t2 9q-9 2-8 9t-8 6q-8-8-4-20zM43 46q11-5 16 1-2 14-14 20-5-5-2-10t0-11z" fill="#6FD08C" ' + INK + '/>' +
    '<path d="M6 62Q2 14 52 10" fill="none" style="stroke:var(--bottle)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 7"/>' +
    '<path transform="translate(62 17) rotate(62) scale(.82)" d="M0-18q4 0 4 7v6l15 10v5l-15-5v9l5 4v4L0 20l-9 2v-4l5-4V5l-15 5V5L-4-5v-6q0-7 4-7z" fill="#FF9D86" ' + INK + '/></svg>';
  function who(item, n) { return item ? '<i class="who who' + n + '">' + item.art() + '</i>' : ''; }
  // a cover shows characters of the game: it is handed the book's own stickers and one friend, and names none itself
  var covers = {
    passport: function () { return globe; },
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
