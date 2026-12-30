/* Rowdy - art. Noisy neighbours: flat poster shapes, bottle-ink outlines, light from the top left.
   No gradients, no blur, no glow. See docs/game/AESTHETICS.md.
   This file is the one way in for the screens (RowdyArt); the work is in the files beside it. */
(function () {
  'use strict';

  var K = globalThis.RowdyArtKit;

  var RowdyArt = {
    PLAYERS: K.PLAYERS,
    PALETTE: K.PALETTE,
    setReducedMotion: K.setReducedMotion,
    setTheme: K.setTheme,
    setCast: K.setCast,
    symbol: K.symbol,
    icon: K.icon,
    skill: K.skill,
    setLevel: K.setLevel,
    version: K.version,
    facade: K.facade,
    tenant: K.tenant,
    awning: K.awning,
    createBoard: K.createBoard,
    createNext: K.createNext,
    createFx: K.createFx
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdyArt = RowdyArt;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyArt;
})();
