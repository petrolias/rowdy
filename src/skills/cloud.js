/* Cloud: a cloud hides part of their window for a short time. The drawing does the hiding. */
RowdySkills.add('cloud', { order: 3, keys: ['seconds'] }, function (K) {
  'use strict';
  return {
    name: 'Cloud',
    use: function (match, player, from, events) { K.startEffect(match, player, 'cloud', from, K.common.skills.cloud.seconds, events); }
  };
});
