/* Boomerang: works by itself. While it is in your pocket, the next thing sent at you flies back.
 * The flying back is in src/core/pocket.js (skills) and src/mechanics/hotPotato.js (the potato). */
RowdySkills.add('boomerang', { order: 5, keys: [] }, function () {
  'use strict';
  return { name: 'Boomerang' };
});
