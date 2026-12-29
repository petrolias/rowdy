// Feature flags (src/flags.js): the value of players, of the demo build and of the address, and the switch.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';

createRequire(import.meta.url)('../src/flags.js');
const flags = globalThis.RowdyFlags, name = 'demoAlbumFill';

test('players, demo, address and the switch', () => {
  assert.strictEqual(flags.get(name), 'real');
  globalThis.RowdyDemoBuild = true;
  assert.strictEqual(flags.get(name), 'half');
  globalThis.location = { search: '?demoAlbumFill=full' };
  assert.strictEqual(flags.get(name), 'full');
  globalThis.location = { search: '?demoAlbumFill=nonsense' };
  assert.strictEqual(flags.get(name), 'half');
  globalThis.location = { search: '?demoAlbumFill=full' };
  flags.on = false;
  assert.strictEqual(flags.get(name), 'real');
  flags.on = true;
  delete globalThis.location;
  delete globalThis.RowdyDemoBuild;
});
