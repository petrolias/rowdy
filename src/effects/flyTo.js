/* Fly to: a copy of one node flies in an arc into another and is gone. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('flyTo', {
    // from and to are nodes on the page; done is called when it lands (at once with reduced motion)
    start: function (from, to, done) {
      if (!from.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) { done(); return; }
      var a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), one = from.cloneNode(true);
      one.classList.add('fx-flying');
      one.style.cssText = 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px';
      document.body.appendChild(one);
      var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
      one.animate([{ transform: 'none' }, { transform: 'translate(' + dx / 2 + 'px,' + (dy / 2 - 70) + 'px) scale(.8) rotate(25deg)', offset: 0.5 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.2) rotate(360deg)' }], { duration: 800, easing: 'ease-in-out' })
        .onfinish = function () { one.remove(); done(); };
    }
  });
})();
