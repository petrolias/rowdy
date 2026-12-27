// Every target has the same names as the web, and builds with what it says.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { platforms } from '../src/files.mjs';

const root = new URL('../', import.meta.url);
const load = f => { (0, eval)(readFileSync(new URL('src/' + f, root), 'utf8')); return globalThis.RowdyPlatform; };

test('every target: the same names, its own name, and a page that builds', () => {
  const shape = Object.keys(load('platforms/web.js'));
  for (const f of platforms) {
    const p = load(f), name = f.slice('platforms/'.length, -3);
    assert.deepEqual(Object.keys(p), shape, f);
    assert.equal(p.name, name);
    if (name === 'web') continue;
    execFileSync(process.execPath, ['build.mjs', name], { cwd: root, env: { ...process.env, VERCEL: '1' } });
    const html = readFileSync(new URL(`build/${name}/index.html`, root), 'utf8');
    assert.equal(html.includes('/_vercel/insights'), p.counts, name + ' counting script');
    assert.ok(html.includes("name: \"" + name) || html.includes('name:"' + name) || html.includes("name:'" + name), name + ' is inside the page');
  }
});
