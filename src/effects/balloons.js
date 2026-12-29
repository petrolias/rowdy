/* Balloons: they rise from the bottom of the screen and are gone. Decoration: they take no press. */
(function () {
  'use strict';
  var COLOURS = ['#F78FC4', '#FFD93D', '#7EE0C0', '#9FC4E8', '#FF9D86'];

  globalThis.RowdyFx.add('balloons', {
    // howMany balloons across the screen; nothing with reduced motion
    rise: function (howMany) {
      if (!document.body.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      for (var i = 0; i < howMany; i++) {
        var one = document.body.appendChild(document.createElement('i'));
        one.className = 'fx-balloon';
        one.setAttribute('aria-hidden', 'true');
        one.style.cssText = 'left:' + ((i * 41 + 7) % 92) + 'vw;background:' + COLOURS[i % COLOURS.length];
        var sway = i % 2 ? 26 : -26, high = window.innerHeight + 140;
        one.animate([{ transform: 'none' }, { transform: 'translate(' + sway + 'px,' + -high / 2 + 'px) rotate(' + sway / 3 + 'deg)' },
          { transform: 'translate(0,' + -high + 'px)' }], { duration: 2600 + (i % 4) * 350, delay: (i % 5) * 90, easing: 'ease-in', fill: 'backwards' })
          .onfinish = one.remove.bind(one);
      }
    }
  });
})();
