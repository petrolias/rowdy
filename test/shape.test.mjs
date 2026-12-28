// Every character and theme file has the one fixed shape of src/README.md, and so do the templates.
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { characters, themes } from '../src/files.mjs';

const src = new URL('../src/', import.meta.url), read = f => readFileSync(new URL(f, src), 'utf8');
const CHARACTER = { id: 'string', name: 'string', group: 'string', color: 'string', light: 'string', ink: 'string', pattern: 'string', symbol: 'string', figure: 'function' };
const THEME = { id: 'string', name: 'string', group: 'string', tokens: 'object', look: 'object', pet: 'object',
  back: 'function', front: 'function', backdrop: 'function', picture: 'function', closed: 'function', winnerBack: 'function',
  winnerFront: 'function', junk: 'function', solid: 'function' };
const THEME_MAY = ['awningHeight', 'confetti', 'awningEdge', 'awningTop', 'awningDrop', 'sillTop', 'frame', 'tilt', 'emblemAt'];

// loads the kits, then each file alone, and keeps what its make(K) returns
function load() {
  const win = vm.createContext({}); win.window = win;
  const run = f => vm.runInContext(read(f), win, { filename: f });
  const made = [];
  for (const f of [...characters, ...themes]) if (/\/_/.test(f)) run(f);
  for (const list of ['RowdyCast', 'RowdyScenes']) {
    const add = win[list].add;
    win[list].add = make => add(K => { const d = make(K); made.push(d); return d; });
  }
  const one = f => { made.length = 0; run(f); assert.strictEqual(made.length, 1, f + ' adds one thing'); return made[0]; };
  return { one, run, win };
}

function shape(d, must, may, at) {
  for (const [key, type] of Object.entries(must)) {
    assert.strictEqual(typeof d[key], type, `${at}: ${key} must be a ${type}`);
    if (type === 'string') assert.ok(d[key].trim(), `${at}: ${key} is empty`);
  }
  assert.deepStrictEqual(Object.keys(d).filter(k => !(k in must) && !may.includes(k)), [], at + ': unknown keys');
}
function character(d, at) {
  shape(d, CHARACTER, [], at);
  assert.ok(['brick', 'other'].includes(d.group), at + ': group is brick or other');
}
function theme(d, at, groups) {
  shape(d, THEME, THEME_MAY, at);
  assert.ok(groups.includes(d.group), `${at}: group is one of ${groups}`);
}

test('every character file', () => {
  const { one } = load();
  for (const f of characters.filter(f => !/\/_/.test(f))) {
    const d = one(f);
    assert.match(f, new RegExp(`^characters/\\d\\d-${d.id}\\.js$`));
    assert.ok(read(f).startsWith(`/* ${d.name}. `), f + ': the first line says the personality');
    character(d, f);
  }
});

test('every theme folder', () => {
  const { one, win } = load(), groups = win.RowdyScenes.GROUPS.map(g => g.id);
  const folders = readdirSync(new URL('themes/', src), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
  for (const folder of folders) {
    assert.deepStrictEqual(readdirSync(new URL(`themes/${folder}/`, src)).sort(), ['music.js', 'theme.js'], folder);
    const d = one(`themes/${folder}/theme.js`);
    assert.match(folder, new RegExp(`^\\d\\d-${d.id}$`));
    theme(d, folder, groups);
  }
});

test('the templates are complete and draw', () => {
  const { one, run, win } = load(), S = win.RowdyScenes, C = win.RowdyCast;
  character(one('characters/_template.js.txt'), 'character template');
  theme(one('themes/_template.theme.txt'), 'theme template', S.GROUPS.map(g => g.id));
  run('themes/_template.music.txt');
  assert.ok(S.tune('myid'));
  for (const x of [C.portrait('myid', 'happy'), S.facade('myid', ['myid']), S.picture('myid'), S.backdrop('myid'),
    S.winner('myid', 'myid'), S.awning('myid', 'myid', 170, 30), S.pet('myid')]) assert.ok(!/NaN|undefined/.test(x));
});
