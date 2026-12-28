/* Boomerang: works by itself. While it is in your pocket, the next thing sent at you flies back.
 * Its target is "guard" in balance.json; src/core/pocket.js does the flying back. */
RowdySkills.add('boomerang', { order: 5, keys: [] }, function () {
  'use strict';
  return { name: 'Boomerang' };
});
