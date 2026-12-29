/* Confetti: paper rains from the top of the screen, swaying and turning as it falls. Decoration: it takes no press. */
(function () {
  'use strict';
  var COLOURS = ['#FFD93D', '#F78FC4', '#7EE0C0', '#9FC4E8', '#FF9D86', '#B79CF0'];
  var SHAPES = ['', ' round', ' ribbon'];

  globalThis.RowdyFx.add('confetti', {
    // howMany bits over the whole width; nothing with reduced motion
    rain: function (howMany) {
      if (!document.body.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var high = window.innerHeight + 40;
      for (var i = 0; i < howMany; i++) {
        var bit = document.body.appendChild(document.createElement('i'));
        bit.className = 'fx-confetti' + SHAPES[i % SHAPES.length];
        bit.setAttribute('aria-hidden', 'true');
        bit.style.cssText = 'left:' + ((i * 61.8) % 100) + 'vw;background:' + COLOURS[i % COLOURS.length];
        var sway = 18 + (i * 13) % 34, side = i % 2 ? sway : -sway, turn = (i % 3 ? 1 : -1) * (360 + (i * 47) % 360);
        var at = function (part, x) {
          return { transform: 'translate(' + x + 'px,' + high * part + 'px) rotate(' + turn * part + 'deg) rotateX(' + 900 * part + 'deg)', offset: part };
        };
        bit.animate([at(0, 0), at(0.25, side), at(0.5, -side / 2), at(0.75, side), at(1, 0)],
          { duration: 1900 + (i * 137) % 1300, delay: (i * 89) % 700, easing: 'linear', fill: 'backwards' }).onfinish = bit.remove.bind(bit);
      }
    }
  });
})();
