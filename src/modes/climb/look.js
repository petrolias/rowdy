/* Step Up on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  Looks.add('mode', 'climb', {
    rule: 'Fill rows and climb.',
    shortRule: 'Fill rows and climb.',
    picture: function (H) {
      var doll = H.doll, brick = H.brick, id = H.brickIds, INK = Looks.pen.INK;
      var star = '<path d="M134 6L139 17L151 18L142 26L145 38L134 31L123 38L126 26L117 18L129 17Z" fill="#FFDD55" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
      var stairs = '';
      [1, 2, 3, 4].forEach(function (high, at) {
        for (var i = 0; i < high; i++) stairs += brick(id[at % 4], 54 + at * 22, 79 - i * 12, 8, true);
      });
      return H.street('#9BDCEB', '#7FD0E0') + star + stairs + doll(0, 64, 8, 40, 'happy');
    },
    // it never kept scores the old way
    oldScores: {}
  });
})();
