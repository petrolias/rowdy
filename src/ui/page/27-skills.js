/* The skills explained: a help screen from Home, and a card the first time a skill goes into a pocket.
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

  /* ---------- the first time ---------- */

  var SKILL_GUARD = 600; // ms: a tap or key meant for the game must not close the card unread

  function skillSeen(id) { return settings.seen.indexOf('skill:' + id) >= 0; }

  // player p got a skill. The computer needs no card
  function noteSkill(p, id) {
    if (TESTING && window.__ROWDY_HOWTO__ !== true) return;
    if ((session.settings.solo && p === 1) || skillSeen(id)) return;
    var waiting = session.newSkills || (session.newSkills = []);
    if (waiting.indexOf(id) < 0) waiting.push(id);
  }

  // puts the next card up and makes the game wait; false when there is none
  function showNewSkill() {
    var id = session.newSkills && session.newSkills.shift();
    if (!id) return false;
    session.skill = id;
    session.skillAt = ui.wall;
    settings.seen.push('skill:' + id);
    saveSettings();
    if (ui.paused) renderChrome(); else pause('skill');
    return true;
  }

  function skillPanel(panel) {
    panel.className = 'card skill';
    skillFace(panel, session.skill, 96, 'h2');
    panelButtons(panel, [{ label: 'Got it', act: 'resume', cls: 'ink', fn: resume }]);
    var done = panel.querySelector('button');
    setTimeout(function () { if (done.isConnected) done.focus({ preventScroll: true }); }, SKILL_GUARD);
    return panel.querySelector('h2');
  }
