/* Alone and in a team: the sill shows how far the next level is, and the mascot of the place pops up when it comes. */

  function buildLevelBar(mod) {
    var bar = el('div', 'lvbar', mod.sill);
    bar.setAttribute('aria-hidden', 'true');
    var pop = el('div', 'lvpop', mod.win);
    pop.setAttribute('aria-hidden', 'true');
    return { fill: el('i', 'fill', bar), pet: el('span', 'lvpet', bar), pop: pop, popPet: el('span', 'lvpet', pop), popNum: el('b', '', pop) };
  }

  // the level comes with time (timedLevels, else common.fall.secondsPerLevel) or with rows (rowLevels)
  function renderLevelBar(mod) {
    var m = session.match;
    if (!gameOf(m.mode).alone && !m.shared) return;
    var bar = mod.levelBar || (mod.levelBar = buildLevelBar(mod)), c = mod.cache;
    var timed = m.timedLevel, since = timed ? timed.since : 0;
    var ticks = timed ? timed.ticks : window.RowdyBalance.common.fall.secondsPerLevel * Engine.TICK_HZ;
    // with time the bar empties; where the rows raise the level it fills, one step a row
    var left = m.levelByRows ? ((m.shared ? m.rows : m.players[0].stats.lines) % m.levelByRows) / m.levelByRows : Math.round(1000 * (1 - ((m.tick - since) % ticks) / ticks)) / 1000;
    if (c.lvLeft !== left) {
      c.lvLeft = left;
      bar.fill.style.width = left * 100 + '%';
      bar.pet.style.left = left * 100 + '%';
    }
    if (c.lvPlace !== session.place) {
      c.lvPlace = session.place;
      bar.pet.innerHTML = bar.popPet.innerHTML = Scenes ? Scenes.pet(session.place) : '';
    }
    if (c.lvLevel !== undefined && m.level > c.lvLevel) {
      bar.popNum.textContent = String(m.level + 1);
      bar.pop.classList.remove('up');
      void bar.pop.offsetWidth; // the animation starts again
      bar.pop.classList.add('up');
    }
    c.lvLevel = m.level;
  }
