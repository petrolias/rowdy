/* The small parts that more than one screen shows: the row of page dots, and the back and next arrows. */
(function () {
  'use strict';

  globalThis.RowdyParts = {
    // fills box with n dots, the at-th one filled
    dots: function (box, n, at) {
      box.classList.add('spots');
      box.textContent = '';
      for (var i = 0; i < n; i++) box.appendChild(document.createElement('i')).className = i === at ? 'on' : '';
      return box;
    },
    // a button with the drawn arrow; dir: 'left' or 'right'. The caller names it and says what it does
    arrow: function (parent, dir, cls) {
      var b = parent.appendChild(document.createElement('button'));
      b.type = 'button';
      b.className = cls;
      b.innerHTML = globalThis.RowdyArt.icon(dir, 26);
      return b;
    }
  };
})();
