/* Hop: a jump with a squash, for something that is glad. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('hop', {
    // play it once on el (the look is in hop.css)
    start: function (el) {
      el.classList.remove('fx-hop');
      void el.offsetWidth; // start it again
      el.classList.add('fx-hop');
    }
  });
})();
