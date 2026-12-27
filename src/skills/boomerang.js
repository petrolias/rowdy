/* Boomerang: works by itself. While it is in your pocket, the next thing sent at you flies back.
 * The flying back is in src/core/pocket.js (skills) and src/modes/potato.js (the potato). */
RowdySkills.add('boomerang', 5, function () {
  'use strict';
  return { name: 'Boomerang', on: 'guard', games: ['battle', 'clock', 'potato'] };
});
