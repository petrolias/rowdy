/* Pop in: something lands big and settles. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('popIn', {
    // play it once on el (the look is in popIn.css)
    start: function (el) {
      el.classList.remove('fx-popIn');
      void el.offsetWidth; // start it again
      el.classList.add('fx-popIn');
    }
  });
})();
