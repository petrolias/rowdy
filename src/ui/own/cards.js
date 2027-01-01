/* the cards of "Which blocks?": the game's sets, the player's own and one that makes a new set */

  /* ================= which blocks ================= */

  // ?set=... in the address: the set is kept with the player's own and chosen
  function ownFromAddress() {
    var def = null;
    try { def = Own.decode(new URLSearchParams(window.location.search).get('set'), readyShapes()); } catch (e) { return; }
    if (!def) return;
    var list = ownSets();
    if (placeOfSet(list, def) < 0) {
      if (list.length >= Own.SETS) return; // no place is free
      keepSets(list.concat([def]));
      def = keptSet(def) || def;
    }
    ownUse(def);
    settings.blocks = 'own';
    settings.own = def;
  }

  whichBlocks = function (box, redraw) {
    // in Link Play the one who starts only picks: the editor is not opened from there
    var online = !!sheet && sheet.type === 'friends';
    var mine = ownSets(), full = mine.length >= Own.SETS;
    if (full) newSetAt = false;
    var at = newSetAt ? 'new' : settings.blocks;
    if (!newSetAt && settings.blocks === 'own') at = 'mine' + Math.max(0, placeOfSet(mine, settings.own));
    var items = Engine.BLOCK_SETS.map(function (set) { return { id: set.id, picture: blocksPicture(set.id), label: set.name }; })
      .concat(mine.map(function (def, i) { return { id: 'mine' + i, picture: setPicture(def), label: nameOf(def, i) }; }))
      .concat(online || full ? [] : [{ id: 'new', picture: '<span class="setpic plus">+</span>', label: 'New set', noWord: true }]);
    function choose(id) {
      Sound.play('tick');
      newSetAt = id === 'new';
      if (id.indexOf('mine') === 0) {
        settings.blocks = 'own';
        settings.own = ownUse(mine[Number(id.slice(4))]);
      } else if (id !== 'new') settings.blocks = id;
      saveSettings();
      redraw();
    }
    // a tap on the chosen card opens it, to see what is inside
    choiceCards(box, 'blocks', 'blockpicks', 'data-blocks', items, at, choose, function (id) {
      if (online || (id !== 'new' && id !== at)) { choose(id); return; }
      Sound.play('tick');
      var i = id.indexOf('mine') === 0 ? Number(id.slice(4)) : -1;
      openSets(box, id === 'new' ? { place: -1, def: { blocks: [] } } : i >= 0 ? { place: i, def: mine[i] } : { ready: id }, redraw);
    });
  };
