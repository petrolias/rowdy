/* Confetti: a burst of paper from the middle of a node. Decoration: it takes no press. */
(function () {
  'use strict';
  var COLOURS = ['#FFD93D', '#F78FC4', '#7EE0C0', '#9FC4E8', '#FF9D86'];

  globalThis.RowdyFx.add('confetti', {
    // howMany bits from the middle of el; nothing with reduced motion
    burst: function (el, howMany) {
      if (!el || !el.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      for (var i = 0; i < howMany; i++) {
        var bit = document.body.appendChild(document.createElement('i'));
        bit.className = 'fx-confetti';
        bit.setAttribute('aria-hidden', 'true');
        bit.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:' + COLOURS[i % COLOURS.length];
        var turn = i * 2.4, far = 50 + (i * 37) % 100, dx = Math.cos(turn) * far, dy = Math.sin(turn) * far - 60;
        bit.animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(220deg)', offset: 0.45 },
          { transform: 'translate(' + dx * 1.2 + 'px,' + (dy + 190) + 'px) rotate(520deg)', opacity: 0 }],
          { duration: 1100, easing: 'ease-out' }).onfinish = bit.remove.bind(bit);
      }
    }
  });
})();
