/* Shared board on the screen: the name of the one window and the faster levels. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  Looks.add('mechanic', 'sharedBoard', {
    label: 'The window you share',
    events: {
      // where the level comes with time: the bricks change colour as with the rows
      levelUp: function (ev, a) {
        a.Art.setLevel(ev.level);
        a.forgetDrawn();
      },
      coopLevel: function (ev, a) {
        a.Art.setLevel(ev.level);
        a.forgetDrawn();
        a.renderMusic();
        a.faster();
        a.Sound.play('levelUp');
        a.say('Faster! Level ' + (ev.level + 1) + '.');
        a.cheer(0);
      }
    }
  });
})();
