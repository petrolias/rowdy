// Plug and play (issue #81): a new block, game type, skill, character and theme come in through their folders,
// blocks.json and balance.json only, and a skill and a game type go out the same way. The copy keeps the house
// rules, builds and plays. test/ui-plug.mjs looks at the same two pages in a browser.
import { test } from 'node:test';
import assert from 'node:assert';
import { addDummies, without } from './plug/copy.mjs';

const check = game => {
  game.run(['tools/guard.mjs']);
  game.run(['build.mjs']);
  return JSON.parse(game.run(['test/plug/play.cjs']));
};

test('a dummy block, game type, skill, character and theme', () => {
  const game = addDummies();
  try {
    const { seen } = check(game), page = game.read('build/index.html');
    for (const set of ['bricks', 'rowdy']) {
      const match = seen['dummymode/' + set];
      assert.ok(match.blocks.includes('DUMMYBLOCK'), 'the block is dealt');
      assert.ok(match.events.includes('dummyskill'), 'the skill is won and used');
      assert.ok(match.events.includes('matchEnd'), 'the game ends');
    }
    for (const id of ['dummytheme', 'dummyhero']) assert.ok(page.includes(id), id + ' is in the page');
  } finally { game.remove(); }
});

test('the game without a skill and a game type', () => {
  const game = without('bomb', 'battle');
  try {
    const { modes, skills, seen } = check(game);
    assert.ok(!modes.includes('battle') && !skills.includes('bomb'));
    assert.ok(Object.values(seen).every(m => !m.events.includes('bomb')));
    assert.ok(!/RowdyModes\.add\(["']battle|RowdySkills\.add\(["']bomb/.test(game.read('build/index.html')));
  } finally { game.remove(); }
});
