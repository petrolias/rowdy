/* The skills explained: a help screen from Home, and the new skills of a game shown before it starts.
   The names and sentences are the ones of How to play, so a skill is explained in one way only. */

  /* ================= skills ================= */

  function skillText(id) { return HOW_SKILLS.filter(function (s) { return s[0] === id; })[0]; }

  // the picture, the name and the sentence of one skill
  function skillFace(parent, id, size, title) {
    var s = skillText(id);
    svg(parent, Art.skill(id, size)).classList.add('skill-pic');
    el(title, '', parent, s[1]);
    el('p', '', parent, s[2]);
  }

  function openSkills(opener) {
    openSheet({ type: 'skills', opener: opener });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card skills';
    el('h2', '', card, 'Skills').id = 'sheetTitle';
    var list = el('ul', '', card);
    HOW_SKILLS.forEach(function (s) { skillFace(el('li', '', list), s[0], 56, 'h3'); });
    var done = button('btn ink wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    done.focus({ preventScroll: true });
    card.scrollTop = 0;
  }

  /* ---------- before the first game with a skill ---------- */

  function skillSeen(id) { return settings.seen.indexOf('skill:' + id) >= 0; }

  // the skills the game type uses that this device has not explained yet
  function newSkillsFor(mode) {
    if (TESTING && window.__ROWDY_HOWTO__ !== true) return []; // tests that are not about this go straight on
    var g = RowdyBalance.gameTypes.filter(function (x) { return x.name === mode; })[0];
    if (!g || !g.skills) return [];
    return HOW_SKILLS.map(function (s) { return s[0]; }).filter(function (id) {
      var used = (g.skills.bricks || {})[id] != null || (g.skills.rowdy || {})[id] != null;
      return used && !skillSeen(id);
    });
  }

  // shows the new skills before a game starts; the game starts when the player says Got it
  function explainSkills(ids, then) {
    openSheet({ type: 'skills', opener: null });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card skills';
    el('h2', '', card, 'Skills').id = 'sheetTitle';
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
