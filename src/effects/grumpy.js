/* Grumpy: the neighbour who just got junk pops up big over their window and huffs. Decoration: it takes no press. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('grumpy', {
    // over: the window; face: the frowning portrait. Nothing with reduced motion
    show: function (over, face) {
      if (!document.body.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var at = over.getBoundingClientRect(), wide = at.width * 0.55;
      var one = document.body.appendChild(document.createElement('div'));
      one.className = 'fx-grumpy';
      one.setAttribute('aria-hidden', 'true');
      one.style.cssText = 'left:' + (at.left + (at.width - wide) / 2) + 'px;top:' + (at.top + at.height * 0.28) + 'px;width:' + wide + 'px';
      one.innerHTML = face + '<i></i><i></i>';
      one.animate([
        { transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.1) rotate(-6deg)', opacity: 1, offset: 0.2 },
        { transform: 'scale(1) rotate(6deg)', offset: 0.4 }, { transform: 'rotate(-5deg)', offset: 0.55 },
        { transform: 'rotate(4deg)', opacity: 1, offset: 0.8 }, { transform: 'scale(.4)', opacity: 0 }
      ], { duration: 1100, easing: 'ease-out' }).onfinish = one.remove.bind(one);
    }
  });
})();
