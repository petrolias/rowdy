/* The skills explained: the new skills of a game, shown before it starts.
   The names and sentences are the ones of How to play, so a skill is explained in one way only. */

  /* ================= skills ================= */

  // the picture, the name and the sentence of one skill
  function skillFace(parent, id, size, title) {
    svg(parent, Art.skill(id, size)).classList.add('skill-pic');
    el(title, '', parent, skillOf(id).name);
    el('p', '', parent, Looks.skill[id].line);
  }

  /* ---------- before the first game with a skill ---------- */

  function skillSeen(id) { return settings.seen.indexOf('skill:' + id) >= 0; }

  // the skills the game type uses that this device has not explained yet
  function newSkillsFor(mode) {
    if (TESTING && window.__ROWDY_HOWTO__ !== true) return []; // tests that are not about this go straight on
    var used = gameOf(mode).skills;
    return SKILLS.map(function (s) { return s.id; }).filter(function (id) {
      return Object.keys(used).some(function (set) { return used[set].indexOf(id) >= 0; }) && !skillSeen(id);
    });
  }

  // shows the new skills before a game starts; the game starts when the player says Got it
  function explainSkills(ids, then) {
    openSheet({ type: 'skills', opener: null });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card skills';
    var title = el('h2', '', card, 'Skills');
    title.id = 'sheetTitle';
    closeX(card, title); // leaves without starting the game, like Escape
    var list = el('ul', '', card);
    ids.forEach(function (id) { skillFace(el('li', '', list), id, 56, 'h3'); });
    var ok = button('btn ink wide', card, 'Got it');
    ok.addEventListener('click', function () {
      ids.forEach(function (id) { settings.seen.push('skill:' + id); });
      saveSettings();
      closeSheet();
      then();
    });
    ok.focus({ preventScroll: true });
    card.scrollTop = 0;
  }
