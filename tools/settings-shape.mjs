// The keys src/balance/balance.json must have. tools/guard.mjs reports what is missing, unknown or unexplained.
const keys = names => Object.fromEntries(names.split(' ').map(k => [k, true]));
const SKILLS = keys('bomb rush cloud press boomerang clock');
const COMMON = {
  fall: keys('secondsPerRow levelTimeFactor secondsPerLevel fastestSecondsPerRow lockSeconds lockResetMoves'),
  easy: keys('fall lock attacks effects clock'),
  skillsPocket: keys('slots appearAfterPieces'),
  sameBricksForAll: true, junkMaxWidth: true, floorRiseSeconds: true,
  skills: { bomb: keys('target weight rows'), rush: keys('target weight seconds speed'), cloud: keys('target weight seconds'),
    press: keys('target weight seconds rows room'), boomerang: keys('target weight'), clock: keys('target weight seconds') },
  score: keys('rowPoints streakBonusPerClear streakBonusMax fullPocketSkillPoints rivalOutPoints winPoints')
};
const MECHANICS = {
  battle: { rowClear: { sendJunk: keys('junkRowsSent junkWarningSeconds junkDropAtOnce junkMaxQueued') } },
  clock: { rowClear: { cutTime: keys('rivalSecondsCut') }, ...keys('clockStartSeconds clockSafeSeconds clockDoubleSpeedAfter clockSpeedUpEverySeconds') },
  potato: { rowClear: { hotPotato: keys('rivalFuseSecondsCut') }, ...keys('potatoGapSeconds potatoFuseSeconds potatoMinFuseSeconds'),
    blast: keys('firstBlastRows extraRowsPerBlast maxRowsPerBlast') },
  coop: keys('coopColumns coopRowsPerLevel'),
  solo: keys('soloStars')
};
const LEVEL = keys('look press check wobble slip miss slam dream notice next hold greed');

// What is wrong with the settings, one line each. `notes` is the README that explains them.
export function checkSettings(settings, notes) {
  const wrong = [], names = new Set();
  function check(value, shape, path) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) { wrong.push(path + ' is missing'); return; }
    for (const k in shape) {
      const at = path ? path + '.' + k : k;
      names.add(k);
      if (value[k] === undefined) wrong.push(at + ' is missing');
      else if (shape[k] !== true) check(value[k], shape[k], at);
    }
    for (const k in value) if (!(k in shape)) wrong.push((path ? path + '.' : '') + k + ' is not a known key');
  }
  check(settings, { common: true, gameTypes: true, computer: true }, '');
  check(settings.common, COMMON, 'common');
  check(settings.computer, keys('easy normal hard expert'), 'computer');
  for (const level in settings.computer) check(settings.computer[level], LEVEL, 'computer.' + level);
  const types = Array.isArray(settings.gameTypes) ? settings.gameTypes : [];
  for (const name in MECHANICS) if (!types.some(t => t.name === name)) wrong.push('gameTypes.' + name + ' is missing');
  for (const type of types) {
    const at = 'gameTypes.' + type.name;
    if (!MECHANICS[type.name]) { wrong.push(at + ' is not a known game'); continue; }
    check(type, keys('name description players floorRises skills mechanics'), at);
    if (!String(type.description ?? '').trim()) wrong.push(at + '.description is empty: say in one line what the game is');
    if (type.floorRises !== null) check(type.floorRises, keys('floorRiseAfterSeconds'), at + '.floorRises');
    check(type.skills, keys('bricks rowdy'), at + '.skills');
    for (const blocks of ['bricks', 'rowdy']) {
      check(type.skills?.[blocks], SKILLS, `${at}.skills.${blocks}`);
      for (const [id, v] of Object.entries(type.skills?.[blocks] || {})) if (v !== null && JSON.stringify(v) !== '{}') wrong.push(`${at}.skills.${blocks}.${id} must be {} or null`);
    }
    check(type.mechanics, MECHANICS[type.name], at + '.mechanics');
  }
  for (const k of names) if (!new RegExp('`([\\w]+\\.)?' + k + '`').test(notes)) wrong.push(`src/balance/README.md does not explain "${k}"`);
  return wrong;
}
