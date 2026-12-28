/* Battle: every row you clear falls on a rival, one for one. Skills: bomb, rush, cloud, press, boomerang. */
RowdyModes.add('battle', 1, function (K) {
  'use strict';
  return {
    name: 'Battle',
    onClears: function (match, clears, events) { K.sendRows(match, clears, events); }
  };
});
