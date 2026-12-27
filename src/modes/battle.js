/* Battle: every row you clear falls on a rival, one for one. Skills: bomb, rush, cloud, press, boomerang. */
RowdyModes.add('battle', 1, function (K) {
  'use strict';
  var B = K.B;

  return {
    name: 'Battle',
    squeezeAt: K.sec(B.junk.squeezeAfter),
    onClears: function (match, clears, events) { K.sendRows(match, clears, events); }
  };
});
