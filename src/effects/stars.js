/* Stars: little stars pop out and spin away. Decoration: it takes no press. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('stars', {
    // howMany pieces from the middle of el; nothing with reduced motion
    burst: function (el, howMany) {
      if (!el || !el.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      for (var i = 0; i < howMany; i++) {
        var one = document.body.appendChild(document.createElement('i'));
        one.className = 'fx-stars';
        one.setAttribute('aria-hidden', 'true');
        one.style.cssText = 'left:' + x + 'px;top:' + y + 'px';
        var turn = i * 2.4, far = 45 + (i * 37) % 90, dx = Math.cos(turn) * far, dy = Math.sin(turn) * far;
        one.animate([{ transform: 'scale(.2)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1.3) rotate(180deg)', offset: 0.6 }, { transform: 'translate(' + dx * 1.2 + 'px,' + dy * 1.2 + 'px) scale(0) rotate(300deg)' }], { duration: 900, easing: 'ease-out', fill: 'backwards' }).onfinish = one.remove.bind(one);
      }
    }
  });
})();
