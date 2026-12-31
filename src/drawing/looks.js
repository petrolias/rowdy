/* What the screens show of each skill, mode and mechanic. The look.js in its folder adds it here:
 *   RowdyLooks.add('skill' | 'mode' | 'mechanic', id, look)   (the keys of a look: README.md in that folder)
 * The drawing, the sound and the screens only ask this list; none of them names one. */
(function () {
  'use strict';
  var INK = globalThis.RowdyInk, WHITE = '#FFFFFF';

  function circ(x, y, r) {
    return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + (r * 2) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-r * 2) + ' 0Z';
  }
  function box(x, y, w, h) { return 'M' + x + ' ' + y + 'H' + (x + w) + 'V' + (y + h) + 'H' + x + 'Z'; }

  var RowdyLooks = {
    skill: {}, mode: {}, mechanic: {},
    add: function (kind, id, look) { RowdyLooks[kind][id] = look; },
    // for the looks: the colours and shapes their icons are made of
    pen: { INK: INK, WHITE: WHITE, circ: circ, box: box },
    // the sound of that name, from whichever skill or mechanic has it
    sound: function (name) {
      var found = null;
      ['skill', 'mechanic'].forEach(function (kind) {
        Object.keys(RowdyLooks[kind]).forEach(function (id) {
          var sounds = RowdyLooks[kind][id].sounds;
          if (sounds && Object.prototype.hasOwnProperty.call(sounds, name)) found = sounds[name];
        });
      });
      return found;
    }
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdyLooks = RowdyLooks;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyLooks;
})();
