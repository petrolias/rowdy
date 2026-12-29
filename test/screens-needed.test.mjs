// The screen tests run only when the UI changes (tools/screens-needed.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isUiPath, screensNeeded } from '../tools/screens-needed.mjs';

test('what the player sees or touches runs the screens', () => {
  for (const path of [
    'src/shell.html', 'src/files.mjs', 'src/ui/page/10-home.js', 'src/ui/layout.js',
    'src/styles/03-stage.css', 'src/drawing/art.js', 'src/graphics/blocks/piece.js',
    'src/effects/boardShake.css', 'src/friends/sheet.js', 'src/platforms/web.js',
    'src/characters/01-moon/character.js', 'src/characters/01-moon/move.css',
    'src/themes/01-city/theme.js', 'src/core/input.js', 'src/core/lang.js',
    'src/skills/boomerang/look.js', 'src/modes/solo/words.json',
    'build.mjs', 'package.json', '.github/workflows/check.yml',
    'tools/screens-needed.mjs', 'test/run-ui.mjs', 'test/ui-screens.mjs', 'test/qa-panels.mjs',
    'art/colours.json',
  ]) assert.equal(isUiPath(path), true, path);
});

test('words run the screens, because a long word can break a layout', () => {
  assert.equal(isUiPath('src/lang/el.js'), true);
  assert.equal(isUiPath('src/themes/01-city/words.json'), true);
});

test('rules, tools, documents and other tests skip the screens', () => {
  for (const path of [
    'docs/game/RULES.md', 'README.md', 'AGENTS.md',
    'src/core/engine.js', 'src/core/board.js', 'src/core/sound.js',
    'src/balance/balance.json', 'src/blocks/blocks.json', 'src/computer/bot.js',
    'src/skills/boomerang/rules.js', 'src/modes/_list.js', 'src/mechanics/sendJunk/rules.js',
    'tools/guard.mjs', 'tools/release.mjs', 'server/room.js', 'wrangler.jsonc',
    'test/guard.test.mjs', 'test/workflows.test.mjs', '.github/workflows/beta-publish.yml',
  ]) assert.equal(isUiPath(path), false, path);
});

test('a path we do not know runs the screens', () => {
  assert.equal(isUiPath('src/new-thing/thing.js'), true);
  assert.equal(isUiPath('brand-new-folder/file.txt'), true);
});

test('one UI file in the list is enough', () => {
  assert.equal(screensNeeded(['docs/game/RULES.md', 'src/core/engine.js']), false);
  assert.equal(screensNeeded(['src/core/engine.js', 'src/styles/01-base.css']), true);
  assert.equal(screensNeeded([]), false);
});
