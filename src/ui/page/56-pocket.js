/* the pocket: three big places for skills. A tap uses one; on keys and controllers the item key uses the marked one */

  var SKILL_WORDS = { bomb: 'Bomb', rush: 'Rush', cloud: 'Cloud', press: 'Press', boomerang: 'Boomerang', clock: 'Clock' };
  var MARK_HOLD = 18; // ticks of holding the item key before the mark moves on

  function pocketOf(p) {
    var m = session.match;
    if (!m) return [];
    return m.shared ? m.shared.pocket : m.players[p].pocket;
  }

  function buildPocket(mod) {
    var box = mod.pocket = el('div', 'pocket', mod.root);
    mod.slots = Array.apply(null, Array(RowdyBalance.common.skillsPocket.slots)).map(function (_, i) {
      var b = button('slot', box);
      b.tabIndex = -1;
      function tap(e) {
        if (!session || ui.paused || ui.screen !== 'play') return;
        if (session.settings.solo && mod.p === 1) return;
        e.preventDefault();
        Sound.unlock();
        session.tap[mod.p] = i;
      }
      b.addEventListener('pointerdown', function (e) { if (!e.button) tap(e); });
      b.addEventListener('click', function (e) { if (e.detail === 0) tap(e); });
      return b;
    });
  }

  function keyUseOf(p) {
    return session.keyUse[p] || (session.keyUse[p] = { t: 0, moved: false, mark: 0, shown: false });
  }

  // one tick of one person: which slot (if any) they use now
  function pocketInput(p, input) {
    var k = keyUseOf(p), n = Math.max(1, pocketOf(p).length), use = null;
    if (k.mark >= n) k.mark = 0;
    if (input.held & ACT.USE) {
      if (++k.t >= MARK_HOLD) {
        k.t = 0;
        k.moved = k.shown = true;
        k.mark = (k.mark + 1) % n;
        Sound.play('tick');
      }
    } else {
      if ((k.t || (input.pressed & ACT.USE)) && !k.moved) use = k.mark;
      k.t = 0;
      k.moved = false;
    }
    if (typeof session.tap[p] === 'number') use = session.tap[p];
    session.tap[p] = null;
    input.use = use;
  }

  function renderPocket(mod) {
    if (!mod.pocket) return;
    var items = pocketOf(mod.p), k = keyUseOf(mod.p);
    var mark = session.settings.kind === 'keys' || k.shown ? Math.min(k.mark, Math.max(0, items.length - 1)) : -1;
    var key = items.join(',') + '|' + mark;
    if (mod.cache.pocket === key) return;
    mod.cache.pocket = key;
    mod.slots.forEach(function (b, i) {
      var id = items[i];
      if (b.getAttribute('data-skill') !== (id || '')) {
        b.setAttribute('data-skill', id || '');
        b.innerHTML = id ? Art.skill(id, 32) : '';
        ariaLabel(b, id ? who(mod.p) + ' use ' + SKILL_WORDS[id].toLowerCase() : who(mod.p) + ' empty pocket');
      }
      setClass(b, 'empty', !id);
      setClass(b, 'marked', i === mark && !!id);
    });
  }
