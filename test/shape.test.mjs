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
    const d = one(f), folder = f.replace('/character.js', '');
    assert.match(f, new RegExp(`^characters/\\d{2,3}-${d.id}/character\\.js$`));
    assert.deepStrictEqual(readdirSync(new URL(folder + '/', src)).sort(), ['character.js', 'move.css'], folder);
    assert.ok(read(f).startsWith(`/* ${d.name}. `), f + ': the first line says the personality');
    character(d, f);
  }
});

test('every theme folder', () => {
  const { one, win } = load(), groups = win.RowdyScenes.GROUPS.map(g => g.id);
  const folders = readdirSync(new URL('themes/', src), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
  for (const folder of folders.filter(f => !f.startsWith('_'))) {
    assert.deepStrictEqual(readdirSync(new URL(`themes/${folder}/`, src)).sort(), ['music.js', 'theme.js', 'words.json'], folder);
    const d = one(`themes/${folder}/theme.js`);
    assert.match(folder, new RegExp(`^\\d{2,3}-${d.id}$`));
    theme(d, folder, groups);
    for (const w of Object.values(JSON.parse(read(`themes/${folder}/words.json`)))) assert.deepStrictEqual(Object.keys(w), [d.name], folder);
  }
});

test('the templates are complete and draw', () => {
  const { one, run, win } = load(), S = win.RowdyScenes, C = win.RowdyCast;
  character(one('characters/_template/character.js'), 'character template');
  theme(one('themes/_template/theme.js'), 'theme template', S.GROUPS.map(g => g.id));
  run('themes/_template/music.js');
  run('core/music.js');
  win.RowdyMusic.read(S.tune('myid')); // throws when the player could not read it
  for (const w of Object.values(JSON.parse(read('themes/_template/words.json')))) assert.deepStrictEqual(Object.keys(w), ['Name']);
  assert.match(read('characters/_template/move.css'), /\[data-move=myid\]/);
  for (const x of [C.portrait('myid', 'happy'), S.facade('myid', ['myid']), S.picture('myid'), S.backdrop('myid'),
    S.winner('myid', 'myid'), S.awning('myid', 'myid', 170, 30), S.pet('myid')]) assert.ok(!/NaN|undefined/.test(x));
});

// pieces turn but never flip, so a mirrored body does not count
// one exception, the owner's choice (issue #292): Clover is longer than its piece, so ZIG_S has no neighbour of its shape
// the pairs and the green long stair have none either (issue #296); Clover is the neighbour of the pink long stair
test('every piece has one brick neighbour of its shape', () => {
  const { run, win } = load(), bodies = [];
  win.RowdyBlocks = JSON.parse(read('blocks/blocks.json')); // the page has it as a global
  run('core/pieces.js');
  const turns = cells => [0, 1, 2, 3].map(() => {
    cells = cells.map(([x, y]) => [-y, x]);
    const left = Math.min(...cells.map(c => c[0])), top = Math.min(...cells.map(c => c[1]));
    return cells.map(([x, y]) => `${x - left},${y - top}`).sort().join(' ');
  });
  const add = win.RowdyCast.add;
  win.RowdyCast.add = make => add(K => {
    const drawn = [];
    const d = make({ ...K, body: (cells, ...rest) => { drawn.push(...cells); return K.body(cells, ...rest); } });
    if (d.group === 'brick') { d.figure('idle'); bodies.push({ id: d.id, shape: turns(drawn)[3] }); drawn.length = 0; }
    return d;
  });
  for (const f of characters.filter(f => !/\/_/.test(f))) run(f);
  const owners = win.RowdyCore.GAME.pieces.map(p => {
    const cells = p.shape.flatMap((row, y) => [...row].flatMap((v, x) => v === 'X' ? [[x, y]] : []));
    const found = bodies.filter(b => turns(cells).includes(b.shape));
    assert.strictEqual(found.length, ['ZIG_S', 'PAIR_S', 'PAIR_Z', 'STAIR_Z'].includes(p.name) ? 0 : 1, `${p.name}: ${found.length} characters have this shape`);
    return found.length ? found[0].id : undefined;
  });
  assert.deepStrictEqual(bodies.filter(b => !owners.includes(b.id)).map(b => b.id), [], 'no brick neighbour without a piece');
});
