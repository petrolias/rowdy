// Flags (src/flags.js): the value of the list, what the address says, and the switch.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';

createRequire(import.meta.url)('../src/flags.js');
const flags = globalThis.RowdyFlags, name = 'demoAlbumFull';

test('the list, the address and the switch', () => {
  assert.strictEqual(flags.get(name), false);
  globalThis.location = { search: '?demoAlbumFull=true' };
  assert.strictEqual(flags.get(name), true);
  assert.strictEqual(flags.get('demoAlbumHalf'), false);
  globalThis.location = { search: '?demoAlbumFull=nonsense' };
  assert.strictEqual(flags.get(name), false);
  globalThis.location = { search: '?demoAlbumFull=true' };
  flags.on = false;
  assert.strictEqual(flags.get(name), false);
  flags.on = true;
  delete globalThis.location;
});
