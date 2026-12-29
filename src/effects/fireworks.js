/* Fireworks: three rings of sparks, one after the other. Decoration: it takes no press. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('fireworks', {
    // howMany pieces from the middle of el; nothing with reduced motion
    burst: function (el, howMany) {
      if (!el || !el.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      for (var i = 0; i < howMany; i++) {
        var one = document.body.appendChild(document.createElement('i'));
        one.className = 'fx-fireworks';
        one.setAttribute('aria-hidden', 'true');
        one.style.cssText = 'left:' + x + 'px;top:' + y + 'px';
        var shot = i % 3, turn = i * 2.4, far = 70 + shot * 25, dx = Math.cos(turn) * far, dy = Math.sin(turn) * far;
        one.style.left = x + (shot - 1) * 90 + 'px';
        one.style.top = y - (shot === 1 ? 60 : 0) + 'px';
        one.style.background = ['#FFD93D', '#F78FC4', '#7EE0C0'][shot];
        one.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: 0.6 }, { transform: 'translate(' + dx + 'px,' + (dy + 60) + 'px) scale(.3)', opacity: 0 }], { duration: 1000, delay: shot * 350, easing: 'ease-out', fill: 'backwards' }).onfinish = one.remove.bind(one);
      }
    }
  });
})();
