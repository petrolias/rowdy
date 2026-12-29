// Modules (src/modules/): the game builds without one, when it is off or its folder is gone.
import { test } from 'node:test';
import assert from 'node:assert';
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { copy } from './plug/copy.mjs';

const built = game => { game.run(['build.mjs']); return game.read('build/index.html'); };

test('a module that is off, or gone, is not in the page', () => {
  const game = copy();
  try {
    assert.ok(built(game).includes('RowdyAlbum'));
    game.write('src/modules/album/module.json', game.read('src/modules/album/module.json').replace('"enabled": true', '"enabled": false'));
    assert.ok(!built(game).includes('RowdyAlbum'), 'off');
    rmSync(join(game.dir, 'src/modules/album'), { recursive: true });
    assert.ok(!built(game).includes('RowdyAlbum'), 'gone');
  } finally { game.remove(); }
});
