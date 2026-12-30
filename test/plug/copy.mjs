// A copy of the game in a temporary folder, with something added or taken away the way a person would do it:
// through folders, blocks.json and balance.json only. test/plug.test.mjs and test/ui-plug.mjs use it.
import { cpSync, mkdtempSync, rmSync, readFileSync, writeFileSync, readdirSync, symlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import numbers from '../../src/balance/read.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const PARTS = ['platforms-extra/android/capacitor.config.json', 'src', 'test', 'tools', 'docs', 'art', 'server', '.claude/skills', '.github', '.githooks', 'build.mjs', 'package.json', 'wrangler.jsonc',
  'README.md', 'AGENTS.md', 'CLAUDE.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'LICENSE'];

export function copy() {
  const dir = mkdtempSync(join(tmpdir(), 'rowdy-plug-'));
  for (const part of PARTS) cpSync(join(root, part), join(dir, part), { recursive: true });
  symlinkSync(join(root, 'node_modules'), join(dir, 'node_modules'));
  const read = f => readFileSync(join(dir, f), 'utf8'), write = (f, text) => writeFileSync(join(dir, f), text);
  const json = (f, change) => { const data = numbers.parse(read(f)); change(data); write(f, JSON.stringify(data)); };
  const run = args => execFileSync('node', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return { dir, read, write, json, run, remove: () => rmSync(dir, { recursive: true, force: true }) };
}

// the same line in every language: what a words.json needs
const words = (game, lines) => JSON.stringify(Object.fromEntries(readdirSync(join(game.dir, 'src/lang')).filter(f => f.endsWith('.js'))
  .map(f => [f.slice(0, -3), Object.fromEntries(lines.map(l => [l, l]))])), null, 1);

// One new block, game type, skill, character and theme, all called "dummy..."
export function addDummies() {
  const game = copy(), folder = f => cpSync(join(game.dir, f[0]), join(game.dir, f[1]), { recursive: true });

  game.json('src/blocks/blocks.json', b => { b.dummyblock = { shape: ['EX', 'X.'], color: '#1188AA', eyes: 'white', mouth: 'smile', sleep: 'o' }; });

  folder(['src/themes/_template', 'src/themes/99-dummytheme']);
  for (const f of ['theme.js', 'music.js']) game.write(`src/themes/99-dummytheme/${f}`, game.read(`src/themes/99-dummytheme/${f}`).replaceAll('myid', 'dummytheme').replace("name: 'Name'", "name: 'Dummyland'"));
  game.write('src/themes/99-dummytheme/words.json', words(game, ['Dummyland']));

  folder(['src/characters/_template', 'src/characters/99-dummyhero']);
  for (const f of ['character.js', 'move.css']) game.write(`src/characters/99-dummyhero/${f}`, game.read(`src/characters/99-dummyhero/${f}`).replaceAll('myid', 'dummyhero').replace("name: 'Name'", "name: 'Dummy'"));

  folder(['src/skills/bomb', 'src/skills/dummyskill']);
  game.write('src/skills/dummyskill/rules.js', `RowdySkills.add('dummyskill', { order: 9, keys: ['points'] }, function (K, id) {
  'use strict';
  return {
    name: 'Dummy power',
    use: function (match, player, from, events) { K.addScore(match, player, K.common.skills[id].points); events.push({ type: id, p: player.id }); },
    bot: function () { return true; }
  };
});
`);
  game.write('src/skills/dummyskill/look.js', `RowdyLooks.add('skill', 'dummyskill', {
  line: 'It gives you points.',
  icon: [[RowdyLooks.pen.circ(12, 12, 9), '#FFC928', 2]],
  picture: function (H) { return H.doll(0, 2, 42, 52, 'happy'); }
});
`);
  game.write('src/skills/dummyskill/words.json', words(game, ['Dummy power', 'It gives you points.']));

  folder(['src/modes/battle', 'src/modes/dummymode']);
  game.write('src/modes/dummymode/rules.js', "RowdyModes.add('dummymode', { name: 'Dummy game' });\n");
  game.write('src/modes/dummymode/look.js', `RowdyLooks.add('mode', 'dummymode', {
  rule: 'A game to try things.',
  shortRule: 'A game to try things.',
  picture: function (H) { return H.doll(0, 2, 42, 52, 'happy'); }
});
`);
  game.write('src/modes/dummymode/words.json', words(game, ['Dummy game', 'A game to try things.']));

  game.json('src/balance/balance.json', b => {
    b.common.skills.dummyskill = { target: 'self', weight: 40, points: 7 };
    for (const set of Object.values(b.blockSets)) set.blocks.push('dummyblock');
    const like = b.gameTypes[0];
    b.gameTypes.push({ ...like, id: 'dummymode', description: 'A game to try things.', skills: { bricks: { dummyskill: {} }, rowdy: { dummyskill: {} } } });
  });
  // the house rules want every new key of balance.json explained next to it
  game.write('src/balance/README.md', game.read('src/balance/README.md') + '\n`dummyskill` gives `points`.\n');
  return game;
}

// The game without one skill and one game type
export function without(skill, mode) {
  const game = copy();
  rmSync(join(game.dir, 'src/skills', skill), { recursive: true });
  rmSync(join(game.dir, 'src/modes', mode), { recursive: true });
  game.json('src/balance/balance.json', b => {
    delete b.common.skills[skill];
    b.gameTypes = b.gameTypes.filter(g => g.id !== mode);
    for (const g of b.gameTypes) for (const set of Object.values(g.skills)) delete set[skill];
  });
  return game;
}
