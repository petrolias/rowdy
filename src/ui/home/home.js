/* Home's pictures: the four ways to play, and the small pictures on the buttons under them */

  /* ================= pictures of Home ================= */

  var INK_LINE = 'stroke="' + RowdyInk + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  function homeSvg(box, inside) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + box + '" aria-hidden="true" focusable="false">' + inside + '</svg>'; }
  function shape(d, fill) { return '<path d="' + d + '" fill="' + fill + '" ' + INK_LINE + '/>'; }

  var HOME_PICS = {
    tutorial: shape('M12 20v13q12 9 24 0V20', '#7EE0C0') + shape('M3 17 24 7l21 10-21 10z', '#4F7FD6') + shape('M42 19v13', 'none') +
      '<circle cx="42" cy="36" r="4" fill="#FFD93D" ' + INK_LINE + '/>',
    trophy: shape('M14 13H6q0 11 11 12M34 13h8q0 11-11 12', 'none') + shape('M13 7h22v13a11 11 0 0 1-22 0z', '#FFD93D') +
      shape('M21 31h6v8h-6z', '#FFD93D') + shape('M14 39h20v5H14z', '#FF9D86'),
    wrench: shape('M30 5a12 12 0 0 0-11 17L6 35a5 5 0 0 0 7 7l13-13a12 12 0 0 0 17-14l-8 8-7-2-2-7 8-8q-2-1-4-1z', '#9FC4E8') +
      '<circle cx="11" cy="37" r="2" fill="' + RowdyInk + '"/>',
    info: shape('M24 5C12 5 4 12 4 21q0 7 7 12l-2 10 11-6h4c12 0 20-7 20-16S36 5 24 5z', '#F78FC4') +
      '<path d="M24 20v9" stroke="' + RowdyInk + '" stroke-width="5.5" stroke-linecap="round"/><circle cx="24" cy="13" r="3.5" fill="' + RowdyInk + '"/>'
  };
  var ROBOT = shape('M40 17V9', 'none') + '<circle cx="40" cy="8" r="5" fill="#FFD93D" ' + INK_LINE + '/>' +
    '<rect x="9" y="17" width="62" height="54" rx="14" fill="#9FC4E8" ' + INK_LINE + '/><rect x="18" y="27" width="44" height="28" rx="8" fill="' + RowdyInk + '"/>' +
    '<circle cx="31" cy="39" r="5" fill="#7EE0C0"/><circle cx="49" cy="39" r="5" fill="#7EE0C0"/>' + shape('M30 63h20', 'none');
  var PLAY = '<circle cx="24" cy="24" r="21" fill="#FF7A5C" ' + INK_LINE + '/><path d="M18 14v20l17-10z" fill="#fff" ' + INK_LINE + '/>';
  var WAVES = '<path d="M5 12q19-16 38 0M13 20q11-9 22 0" fill="none" ' + INK_LINE + '/><circle cx="24" cy="26" r="3.5" fill="' + RowdyInk + '"/>';

  function drawHomePictures() {
    var marks = document.querySelectorAll('#home [data-pic]');
    for (var i = 0; i < marks.length; i++) marks[i].innerHTML = homeSvg('0 0 48 48', HOME_PICS[marks[i].getAttribute('data-pic')]);
  }

  // the last match, on a button of its own: its character and place, the game and who plays
  function drawAgain() {
    var last = settings.last, card = $('playAgain');
    var ok = !!last && Engine.MODES.indexOf(last.mode) >= 0 && validTheme(last.theme) && validCast(last.cast);
    show(card, ok);
    if (!ok) return;
    var alone = last.solo && last.cpu === 'none';
    var who_ = Cast ? Cast.portrait(last.cast[0], 'idle') : Art.symbol(0, 40);
    var where = Scenes ? Scenes.picture(last.theme === 'tour' ? PLACES[1].id : last.theme) : '';
    card.querySelector('.pics').innerHTML = '<span class="head">' + who_ + '</span><span class="where">' + where + '</span>';
    card.querySelector('.go').innerHTML = homeSvg('0 0 48 48', PLAY);
    var game = card.querySelector('.game');
    show(game, !alone); // one person alone has one game: "Solo" says it
    words(game, gameOf(last.mode).name);
    words(card.querySelector('.way-name'), alone ? 'Solo' : last.solo ? 'Vs Computer' : 'Party Play');
  }

  // drawn again when somebody changes their character
  function drawWays() {
    var sitter = document.querySelector('#home .brick-title .sit');
    if (sitter && Cast) sitter.innerHTML = Cast.portrait('yiayia', 'happy');
    function art(id, html) { $(id).querySelector('.art').innerHTML = html; }
    art('waySolo', head(0) + '<span class="go">' + homeSvg('0 0 48 48', PLAY) + '</span>'); // no word on this card: the button says "play"
    art('wayCpu', head(0) + '<em>VS</em><span class="head">' + homeSvg('0 0 80 80', ROBOT) + '</span>');
    art('wayParty', head(0) + head(1) + head(2) + head(3));
    art('openFriends', '<span class="waves">' + homeSvg('0 0 48 30', WAVES) + '</span>' + head(1) + head(2));
  }
