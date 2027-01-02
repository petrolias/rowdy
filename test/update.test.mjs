// The Android app's own updates (src/offline/update.js), with the phone's plugins played by this file.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const code = readFileSync(new URL('../src/offline/update.js', import.meta.url), 'utf8');
const page = v => `<!DOCTYPE html><html><script id="rowdy-update" data-version="${v}">x</script></html>\n`;

async function run({ mine = '1.0.0', native = true, site = {}, full = false, old = [] }) {
  const asked = [], written = {}, set = {}, gone = [];
  let group = null;
  const Plugins = {
    CapacitorHttp: { get: async ({ url }) => { const file = url.split('.dev/')[1]; asked.push(file); if (!(file in site)) throw new Error('offline'); return { status: 200, data: site[file] }; } },
    Filesystem: {
      writeFile: async o => { if (full) throw new Error('no room'); written[o.path] = o.data; },
      getUri: async o => ({ uri: 'file:///data/user%200/files/' + o.path }),
      readdir: async () => ({ files: old.map(name => ({ name })) }),
      rmdir: async o => { gone.push(o.path); },
    },
    Preferences: { configure: async o => { group = o.group; }, set: async o => { set[group + '.' + o.key] = o.value; } },
    WebView: { getServerBasePath: async () => ({ path: '/data/files/site/' + mine }) },
  };
  runInNewContext(code, { window: { Capacitor: { isNativePlatform: () => native, Plugins } }, document: { currentScript: { getAttribute: () => mine } } });
  await new Promise(r => setTimeout(r, 10));
  return { asked, written, set, gone };
}
const newer = { 'version.txt': '1.1.0\n', '': page('1.1.0') };

test('a new version on the site is kept for the next start, and older copies go', async () => {
  const r = await run({ site: newer, old: ['0.9.0', '1.0.0', '1.1.0'] });
  assert.equal(r.written['site/1.1.0/index.html'], page('1.1.0'));
  assert.deepEqual(r.set, { 'CapWebViewSettings.serverBasePath': '/data/user 0/files/site/1.1.0' });
  assert.deepEqual(r.gone, ['site/0.9.0']);
});
test('the same version downloads no page', async () => {
  const r = await run({ site: { 'version.txt': '1.0.0\n' } });
  assert.deepEqual(r.asked, ['version.txt']);
});
test('no network, half a page, a page without updates or a full phone change nothing', async () => {
  for (const o of [{}, { site: { ...newer, '': page('1.1.0').slice(0, -20) } }, { site: { ...newer, '': '<html>sign in</html>' } }, { site: newer, full: true }])
    assert.deepEqual((await run(o)).set, {});
});
test('a browser asks for nothing', async () => {
  assert.deepEqual((await run({ native: false, site: newer })).asked, []);
});
