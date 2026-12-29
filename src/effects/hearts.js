/* Hearts: hearts float up. Decoration: it takes no press. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('hearts', {
    // howMany pieces from the middle of el; nothing with reduced motion
    burst: function (el, howMany) {
      if (!el || !el.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      for (var i = 0; i < howMany; i++) {
        var one = document.body.appendChild(document.createElement('i'));
        one.className = 'fx-hearts';
        one.setAttribute('aria-hidden', 'true');
        one.style.cssText = 'left:' + x + 'px;top:' + y + 'px';
        var side = ((i * 53) % 140) - 70, up = 90 + (i * 31) % 90;
        one.animate([{ transform: 'scale(.3)' }, { transform: 'translate(' + side / 2 + 'px,' + -up / 2 + 'px) scale(1.2)', offset: 0.5 }, { transform: 'translate(' + side + 'px,' + -up + 'px) scale(.8)', opacity: 0 }], { duration: 1200, easing: 'ease-out', fill: 'backwards' }).onfinish = one.remove.bind(one);
      }
    }
  });
})();
