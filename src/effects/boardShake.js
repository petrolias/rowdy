/* Board shake: the window of a player shakes from side to side when a rival takes seconds or rows from it. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('boardShake', {
    // shake the window el for ms milliseconds, then let it rest (the look is in boardShake.css)
    start: function (el, ms) {
      el.classList.remove('hurt');
      void el.offsetWidth; // start the shake again
      el.classList.add('hurt');
      setTimeout(function () { el.classList.remove('hurt'); }, ms);
    }
  });
})();
