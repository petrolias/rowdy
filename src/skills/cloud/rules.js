/* Cloud: a cloud hides part of their window for a short time. The drawing does the hiding. */
RowdySkills.add('cloud', { order: 3, keys: ['seconds'] }, function (K, id) {
  'use strict';
  return {
    name: 'Cloud',
    lasting: true,
    use: function (match, player, from, events) { K.startEffect(match, player, id, from, K.common.skills[id].seconds, events); },
    // how much worse the computer judges while it cannot see well
    wobble: function (level) { return level.wobble + 2; }
  };
});
