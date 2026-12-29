/* Wiggle: a shake of the head, for something that is not there yet. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('wiggle', {
    // play it once on el (the look is in wiggle.css)
    start: function (el) {
      el.classList.remove('fx-wiggle');
      void el.offsetWidth; // start it again
      el.classList.add('fx-wiggle');
    }
  });
})();
