/* Line party: paper bursts out of a window when rows are cleared, more for more rows; two add stars,
 * three hearts, four fireworks and the pet of the theme across.
 * Decoration: it takes no press. */
(function () {
  'use strict';
  var COLOURS = ['#FFD93D', '#F78FC4', '#7EE0C0', '#9FC4E8', '#FF9D86', '#B79CF0'];
  var BITS = [10, 22, 36, 64]; // for 1, 2, 3 and 4 rows or more

  function add(tag, cls, css) {
    var node = document.body.appendChild(document.createElement(tag));
    node.className = cls;
    node.setAttribute('aria-hidden', 'true');
    node.style.cssText = css;
    return node;
  }

  globalThis.RowdyFx.add('lineParty', {
    // over: the window; rows: how many were cleared; pet: the drawing that crosses. Nothing with reduced motion
    show: function (over, rows, pet) {
      if (!document.body.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var size = Math.max(1, Math.min(rows, BITS.length)), at = over.getBoundingClientRect();
      for (var i = 0; i < BITS[size - 1]; i++) {
        var from = at.left + at.width * (((i * 61.8) % 100) / 100), high = at.height * (0.15 + 0.1 * size) * (0.5 + ((i * 37) % 50) / 100);
        var side = ((i * 29) % 61) - 30, turn = (i % 2 ? 1 : -1) * (180 + (i * 47) % 270);
        var bit = add('i', 'fx-party' + (i % 3 ? '' : ' round'),
          'left:' + from + 'px;top:' + (at.bottom - 16) + 'px;background:' + COLOURS[i % COLOURS.length]);
        bit.animate([
          { transform: 'none', opacity: 1 },
          { transform: 'translate(' + side + 'px,' + -high + 'px) rotate(' + turn / 2 + 'deg)', opacity: 1, offset: 0.55, easing: 'ease-in' },
          { transform: 'translate(' + side * 1.6 + 'px,' + -high * 0.55 + 'px) rotate(' + turn + 'deg)', opacity: 0 }
        ], { duration: 600 + size * 100, delay: (i % 6) * 25, easing: 'ease-out', fill: 'backwards' }).onfinish = bit.remove.bind(bit);
      }
      // each size has its own shape on top of the paper
      var more = [null, ['stars', 10], ['hearts', 12], ['fireworks', 30]][size - 1];
      if (more) globalThis.RowdyFx.get(more[0]).burst(over, more[1]);
      if (size < BITS.length || !pet) return;
      var wide = at.width * 0.5;
      var one = add('div', 'fx-party-pet', 'left:' + at.left + 'px;top:' + (at.top + at.height * 0.3) + 'px;width:' + wide + 'px');
      one.innerHTML = pet;
      var path = [], span = at.width - wide;
      for (var s = 0; s <= 4; s++) {
        path.push({ transform: 'translate(' + span * s / 4 + 'px,' + (s % 2 ? -18 : 0) + 'px) rotate(' + (s % 2 ? -6 : 4) + 'deg)',
          opacity: s && s < 4 ? 1 : 0 });
      }
      one.animate(path, { duration: 1300, easing: 'ease-in-out' }).onfinish = one.remove.bind(one);
    }
  });
})();
