/* Bubbles: soap bubbles drift up and pop. Decoration: it takes no press. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('bubbles', {
    // howMany pieces from the middle of el; nothing with reduced motion
    burst: function (el, howMany) {
      if (!el || !el.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      for (var i = 0; i < howMany; i++) {
        var one = document.body.appendChild(document.createElement('i'));
        one.className = 'fx-bubbles';
        one.setAttribute('aria-hidden', 'true');
        one.style.cssText = 'left:' + x + 'px;top:' + y + 'px';
        var drift = ((i * 47) % 160) - 80, rise = 80 + (i * 29) % 130, size = 10 + (i * 7) % 18;
        one.style.width = one.style.height = size + 'px';
        one.animate([{ transform: 'scale(.3)' }, { transform: 'translate(' + drift / 2 + 'px,' + -rise / 2 + 'px)', offset: 0.5 }, { transform: 'translate(' + drift + 'px,' + -rise + 'px) scale(1.4)', opacity: 0 }], { duration: 1400, easing: 'ease-out', fill: 'backwards' }).onfinish = one.remove.bind(one);
      }
    }
  });
})();
