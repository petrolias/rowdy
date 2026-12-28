/* Cloud: a cloud hides part of their window for a short time. The drawing does the hiding. */
RowdySkills.add('cloud', 3, function (K) {
  'use strict';
  return {
    name: 'Cloud',
    use: function (match, player, from, events) { K.startEffect(match, player, 'cloud', from, K.common.skills.cloud.seconds, events); }
  };
});
