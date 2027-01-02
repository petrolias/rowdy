// node tools/guard.mjs: the house rules a machine can check. Runs before every commit, on GitHub and before every Cloudflare build.
// The rules in words are in docs/agents/. Add a rule here as soon as somebody has to repeat it.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInThisContext } from 'node:vm';
import { scripts, page, styles, modules, characters, themes, graphics, languages, rules, platforms, words, looks, worker, updater } from '../src/files.mjs';
import numbers from '../src/balance/read.js';
import { checkSettings } from './settings-shape.mjs';
import { unknownNames, backward, realParts, realSources } from './names.mjs';
import { badBranch, misplaced, badGroup, greekLines, brokenLinks, badSvg, badBlocks, badFolder, badShape, badWords, badContent, badThemeWords, badMoves, ownIds, unnamedFolders, badOrder, writesState, CHARACTER_GROUPS } from './checks.mjs';

const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8'), wrong = [];
const no = (file, what) => wrong.push(`${file}: ${what}`);
const walk = dir => readdirSync(new URL(dir + '/', root), { withFileTypes: true }).flatMap(e => e.name === 'worktrees' ? [] : e.isDirectory() ? walk(dir + '/' + e.name) : [dir + '/' + e.name]);
const code = walk('src'), notes = [...walk('docs'), ...walk('.claude/skills'), ...['README.md', 'AGENTS.md', 'CLAUDE.md', 'CHANGELOG.md', 'src/README.md'].filter(f => existsSync(new URL(f, root)))];

// 1. Words that must not appear anywhere: other people's names
const FORBIDDEN = [/tetri[s]/i, /tetrimin[o]/i, /super\s?-?hero(?!\w*\.)/i];
const rest = [...['test', 'tools', 'art', '.github'].flatMap(walk), 'build.mjs', 'package.json'];
for (const f of new Set([...code, ...notes, ...rest])) {
  const text = read(f);
  for (const w of FORBIDDEN) if (w.test(text)) no(f, 'a forbidden word: ' + text.match(w)[0]);
  if (/['"`>][^'"`<]*\bclassic\b/i.test(text) && f.startsWith('src/')) no(f, 'the word "classic" is not used in the game');
}

// 2. One subject, one folder. Rules never know about the screen; drawings never know about the match.
const strip = s => s.replace(/\/\*[\s\S]*?\*\/|(^|[^:])\/\/[^\n]*/g, '$1');
for (const f of rules) if (/\b(document|window\.(?!Rowdy)|RowdyUI|RowdyArt|RowdyScenes|RowdySound)\b/.test(strip(read('src/' + f)))) no('src/' + f, 'the rules may not touch the page, the drawings or the sound');
for (const f of rules) if (/Math\.random|Date\.now/.test(strip(read('src/' + f)))) no('src/' + f, 'the rules must give the same game every time: use the seeded numbers');
for (const f of graphics) if (/\b(localStorage|RowdyEngine|RowdyUI)\b/.test(strip(read('src/' + f)))) no('src/' + f, 'a drawing may not touch the page or the match');
for (const f of [...characters, ...themes]) if (/\b(document|localStorage|RowdyEngine|RowdyUI)\b/.test(strip(read('src/' + f)))) no('src/' + f, 'a drawing may not touch the page or the match');
// A module (src/modules/) sees the game only through the app it is handed, and its logic files never touch the page
const inModules = walk('src/modules').filter(f => f.endsWith('.js'));
for (const f of inModules) if (/\bRowdy(Engine|UI|Art|Scenes|Cast|Sound|Fx)\b/.test(strip(read(f)))) no(f, 'a module reaches the game only through its app');
for (const m of modules) for (const f of m.logic || []) if (/\b(document|window|localStorage)\b/.test(strip(read(`src/${m.dir}/${f}`)))) no(`src/${m.dir}/${f}`, 'the logic of a module may not touch the page');
const listed = new Set([...scripts, ...platforms, ...page.map(f => f), ...styles, worker, updater].map(f => 'src/' + f));
const off = readdirSync(new URL('src/modules/', root), { withFileTypes: true }).filter(e => e.isDirectory() && !modules.some(m => m.dir === 'modules/' + e.name)).map(e => `src/modules/${e.name}/`);
for (const f of code) if (/\.(js|css)$/.test(f) && !listed.has(f) && !off.some(d => f.startsWith(d)) && !f.includes('/_template/') && f !== 'src/balance/read.js') no(f, 'is in no list in src/files.mjs, so it never loads');
for (const f of code) {
  const lines = read(f).split('\n').length, big = /fonts|shell/.test(f);
  if (!big && lines > 420) no(f, lines + ' lines: split it, so it can be changed without reading everything');
}

// Every kind of element keeps its folder shape, and a file is named after what it adds (src/README.md)
const added = (f, call) => (read(f).match(new RegExp(call + "\\('([\\w-]+)'")) || [])[1];
const foldersOf = kind => readdirSync(new URL(`src/${kind}/`, root), { withFileTypes: true }).filter(e => e.isDirectory() && !e.name.startsWith('_')).map(e => e.name);
const filesIn = dir => walk(dir).map(f => f.slice(dir.length + 1)).sort();
for (const name of foldersOf('themes')) {
  const dir = 'src/themes/' + name, id = name.replace(/^\d+-/, ''), bad = badContent('themes', name, filesIn(dir));
  if (bad) no(dir, bad);
  else if (added(dir + '/music.js', 'addTune') !== id || !new RegExp(`\\bid: '${id}'`).test(read(dir + '/theme.js'))) no(dir, `theme.js and music.js must use the id "${id}"`);
}
const keyframes = f => [...read(f).matchAll(/@keyframes ([\w-]+)/g)].map(m => m[1]);
for (const name of foldersOf('characters')) {
  const dir = 'src/characters/' + name, id = name.replace(/^\d+-/, ''), bad = badContent('characters', name, filesIn(dir));
  if (bad) { no(dir, bad); continue; }
  if (!new RegExp(`\\bid: '${id}'`).test(read(dir + '/character.js'))) no(dir, `character.js must use the id "${id}"`);
  const others = styles.filter(f => 'src/' + f !== dir + '/move.css').flatMap(f => keyframes('src/' + f));
  for (const what of badMoves(id, read(dir + '/move.css'), others)) no(dir + '/move.css', what);
}
for (const [kind, call, look] of [['skills', 'RowdySkills.add', 'skill'], ['modes', 'RowdyModes.add', 'mode'], ['mechanics', 'RowdyMechanics.add', 'mechanic']]) {
  for (const e of readdirSync(new URL(`src/${kind}/`, root), { withFileTypes: true })) {
    if (e.name.startsWith('_') || e.name === 'README.md') continue;
    const path = `src/${kind}/${e.name}`, files = e.isDirectory() ? walk(path).map(f => f.slice(path.length + 1)).sort() : null;
    const bad = badFolder(kind, path, files);
    if (bad) no(path, bad);
    else if (!files) { if (added(path, call) + '.js' !== e.name) no(path, 'is named after the id it adds with ' + call); }
    else if (added(path + '/rules.js', call) !== e.name || !read(path + '/look.js').includes(`RowdyLooks.add('${look}', '${e.name}'`) && !read(path + '/look.js').includes(`Looks.add('${look}', '${e.name}'`)) no(path, `rules.js and look.js add the id "${e.name}"`);
  }
}
for (const f of code) if (f.endsWith('.js') || f.endsWith('.txt')) for (const what of misplaced(f, strip(read(f)))) no(f, what);

// Core and screens know no id (issue #81): the ids are the keys of blocks.json and the names in the three folders
const ids = [...Object.keys(JSON.parse(read('src/blocks/blocks.json'))),
  ...['skills', 'modes', 'mechanics'].flatMap(kind => readdirSync(new URL(`src/${kind}/`, root)).filter(n => !n.startsWith('_') && n !== 'README.md').map(n => n.replace(/\.js$/, '')))];
for (const f of code) if (/^src\/(core|drawing|graphics|ui|computer|friends|modules)\/.*\.js$/.test(f)) for (const id of ownIds(f, read(f), ids)) no(f, `writes the id "${id}": ask what exists and what it needs`);
const srcFolders = readdirSync(new URL('src/', root), { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
for (const name of unnamedFolders(read('README.md'), srcFolders)) no('README.md', `does not name the folder src/${name}/`);

// 3. Nothing from other sites, nothing about the player leaves the device
for (const f of code) if (f.endsWith('.js') || f.endsWith('.css') || f.endsWith('.html')) {
  let text = strip(read(f)).replace(/http:\/\/www\.w3\.org\/\S+/g, '');
  // friends/link.js may also write, as text for the code a friend scans, the game's own two addresses: its site (the app) and its Google Play page
  if (f === 'src/friends/link.js') for (const address of ["'https://' + APP_RELAY + '/'", "'https://play.google.com/store/apps/details?id=' + window.RowdyAppId"]) text = text.replace(address, '');
  // friends/link.js alone may open a WebSocket: to the address the page itself came from, and in the Android app to the one game relay (APP_RELAY)
  const own = f === 'src/friends/link.js' && read(f).includes("'//' + location.host + '/together'") && read(f).includes("var APP_RELAY = 'rowdy-bricks.petroliaschristopher.workers.dev';");
  // offline/update.js may name the game's own site, and only that: the Android app gets its new page there
  if (f === 'src/' + updater) text = text.replace("var SITE = 'https://rowdy-bricks.petroliaschristopher.workers.dev/';", '');
  // offline/sw.js alone may fetch, and only the page it was installed for
  const home = f === 'src/' + worker && read(f).includes('url.origin !== home.origin');
  if (/https?:\/\//.test(text) || (/\bfetch\(/.test(text) && !home) || /XMLHttpRequest|sendBeacon/.test(text) || (/WebSocket/.test(text) && !own)) no(f, 'talks to another site');
}

// 4. The look: flat paint and thick outlines (docs/game/AESTHETICS.md)
for (const f of [...characters, ...themes]) {
  const text = strip(read('src/' + f)), bad = text.match(/<(linearGradient|radialGradient|filter|image|text)\b|\bblur\(|\sid="/);
  if (bad) no('src/' + f, 'flat posters only, no ' + bad[0].trim());
}

// 5. Every theme and every character is complete
globalThis.window = globalThis;
const raw = { theme: [], character: [] };
const keep = (kind, list, key) => { const add = list[key]; list[key] = make => add(K => { const d = make(K); raw[kind].push(d); return d; }); };
for (const f of [...languages, 'core/music.js', ...characters, ...themes]) {
  runInThisContext(read('src/' + f), { filename: f });
  if (f === 'themes/_kit.js') keep('theme', globalThis.RowdyScenes, 'add');
  if (f === 'characters/_kit.js') keep('character', globalThis.RowdyCast, 'add');
}
if (raw.theme.length !== globalThis.RowdyScenes.LIST.length || raw.character.length !== globalThis.RowdyCast.LIST.length) no('tools/guard.mjs', 'did not see every theme and character');
const NEEDS = {
  theme: 'id name group tokens look pet back front backdrop picture closed winnerBack winnerFront junk solid',
  character: 'id name group color light ink pattern symbol figure'
};
for (const kind in NEEDS) for (const d of raw[kind]) for (const k of NEEDS[kind].split(' ')) if (d[k] === undefined) no(kind + ' ' + d.id, 'has no "' + k + '"');
const S = globalThis.RowdyScenes, Cast = globalThis.RowdyCast, Music = globalThis.RowdyMusic;
const GROUPS = { theme: S.GROUPS.map(g => g.id), character: CHARACTER_GROUPS };
for (const kind in GROUPS) for (const d of raw[kind]) { const what = badGroup(d.group, GROUPS[kind]); if (what) no(kind + ' ' + d.id, what); }
const light = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const seen = new Set();
const wellFormed = (at, what, x) => { const bad = badSvg(x); if (bad) no(at, what + ': ' + bad); };
for (const s of S.LIST) {
  const at = 'theme ' + s.id, t = S.tokens(s.id);
  if (seen.has(s.id)) no(at, 'is there twice'); seen.add(s.id);
  for (const [ink, paper] of [['wallInk', 'wall'], ['buttonInk', 'button'], ['chosenInk', 'chosen']]) if (contrast(t[ink], t[paper]) < 4.5) no(at, `${ink} on ${paper} is hard to read (${contrast(t[ink], t[paper]).toFixed(1)}, needs 4.5)`);
  for (const b of ['boardA', 'boardB']) if (light(t[b]) < 0.55) no(at, b + ' must stay pale, the bricks lie on it');
  if (!S.pet(s.id)) no(at, 'has no pet'); if (!/^(fly|swim|drive|float|hop|fall)$/.test(S.petMove(s.id))) no(at, 'its pet does not know how to move');
  if (!S.tune(s.id)) no(at, 'has no music'); else try { Music.read(S.tune(s.id)); } catch (e) { no(at, 'music: ' + e.message); }
  const drawings = { picture: S.picture(s.id), backdrop: S.backdrop(s.id), porch: S.porch(s.id), window: S.facade(s.id, ['moon', 'volta', 'donut']),
    winner: S.winner(s.id, 'moon'), awning: S.awning(s.id, 'moon', 200, 40), pet: S.pet(s.id) };
  for (const [part, x] of Object.entries(drawings)) { if (/NaN|undefined/.test(x)) no(at, part + ' has a broken number'); wellFormed(at, part, x); }
}
for (const c of Cast.LIST) for (const mood of ['idle', 'happy', 'sad']) {
  if (/NaN|undefined/.test(Cast.figure(c.id, mood)) || Cast.figure(c.id, mood).length < 200) no('character ' + c.id, 'the drawing for "' + mood + '" is broken');
  wellFormed('character ' + c.id, mood, Cast.portrait(c.id, mood)); wellFormed('character ' + c.id, mood + ' figure', Cast.figure(c.id, mood));
}

// 6. Every word is in every language
const keys = JSON.parse(read('src/lang/keys.json'));
for (const set of Object.values(numbers.load().blockSets)) if (!keys.includes(set.name)) no('src/lang/keys.json', `"${set.name}" is not translated yet`);
for (const w of (S.GROUPS || []).map(g => g.name)) if (!keys.includes(w)) no('src/lang/keys.json', `"${w}" is not translated yet`);

// 7. The numbers parse, have every key and no other, and each key is explained next to them
let settings = null;
try { settings = numbers.parse(read('src/balance/balance.json')); } catch (e) { no('src/balance/balance.json', 'does not parse: ' + e.message); }
if (settings) for (const what of checkSettings(settings, read('src/balance/README.md'))) no('src/balance/balance.json', what);

// every skill, mode and mechanic has the keys of its kind, and what it says is in every language
const need = createRequire(import.meta.url);
const Looks = need('../src/drawing/looks.js');
for (const f of looks.slice(1)) runInThisContext(read('src/' + f), { filename: f });
const lines = words.filter(f => existsSync(new URL('src/' + f, root)));
const byFile = {};
for (const f of lines) try { byFile['src/' + f] = JSON.parse(read('src/' + f)); } catch (e) { no('src/' + f, 'does not parse: ' + e.message); }
const codes = languages.slice(1).map(f => f.slice('lang/'.length, -'.js'.length));
for (const what of badWords(codes, keys, byFile)) no('words', what);
for (const f of themes.filter(f => f.endsWith('/theme.js'))) {
  const name = S.LIST.find(s => f.endsWith(`-${s.id}/theme.js`))?.name, file = 'src/' + f.replace('theme.js', 'words.json');
  const bad = name && byFile[file] && badThemeWords(name, byFile[file]);
  if (bad) no(file, bad);
}
const known = new Set([...keys, ...Object.values(byFile).flatMap(w => Object.values(w).flatMap(Object.keys))]);
const said = (at, w) => { if (w !== undefined && !known.has(w)) no(at, `"${w}" is not translated yet`); };
if (settings) {
  const K = { common: settings.common, gameTypes: {}, H: 0, sec: s => s * 60, randomInt: () => 0 };
  const skills = need('../src/skills/_list.js').list, modes = need('../src/modes/_list.js').list, mechanics = need('../src/mechanics/_list.js').list;
  for (const file of skills) {
    const at = 'src/skills/' + file.id, skill = file.make(K), look = Looks.skill[file.id];
    for (const what of [...badShape('skill rules', skill), ...badShape('skill look', look),
      ...(look?.board ? badShape('skill board', look.board) : []), ...(look?.lesson ? badShape('skill lesson', look.lesson) : [])]) no(at, what);
    said(at, skill.name); said(at, look?.line); said(at, look?.lesson?.words);
  }
  for (const [id, mode] of Object.entries(modes)) {
    const at = 'src/modes/' + id, look = Looks.mode[id];
    for (const what of [...badShape('mode rules', mode), ...badShape('mode look', look)]) no(at, what);
    said(at, mode.name); said(at, look?.rule); said(at, look?.more);
    if (typeof look?.shortRule === 'string') said(at, look.shortRule);
    else for (const set of Object.values(settings.blockSets)) said(at, look?.shortRule?.(set));
  }
  const numbersOf = id => settings.gameTypes.map(t => t.mechanics[id]).find(Boolean) || {};
  for (const [id, file] of Object.entries(mechanics)) {
    const at = 'src/mechanics/' + id, look = Looks.mechanic[id];
    for (const what of [...badShape('mechanic rules', file.make(K, numbersOf(id))), ...(look ? badShape('mechanic look', look) : [])]) no(at, what);
    said(at, look?.label);
    for (const label of Object.values(look?.choices || {})) said(at, label);
  }
}

// each module checks its own settings
for (const m of modules.filter(m => m.check)) {
  const { default: check } = await import(new URL(`src/${m.dir}/${m.check}`, root));
  check({ read, no, said, S, settings, exists: f => existsSync(new URL(f, root)) });
}

// every flag (src/flags.js) is feature... or demo..., true or false, in FLAGS.md, and says which files ask for it
{
  await import(new URL('src/flags.js', root));
  const flags = globalThis.RowdyFlags.list;
  const asking = walk('src').filter(f => f.endsWith('.js') && f !== 'src/flags.js').map(f => [f.slice(4), [...strip(read(f)).matchAll(/(?:\bflag|RowdyFlags\.get)\(\s*'(\w+)'/g)].map(m => m[1])]);
  for (const [file, names] of asking) for (const name of names) if (!flags[name]) no('src/' + file, `asks for the flag ${name}, which src/flags.js does not have`);
  for (const [name, f] of Object.entries(flags)) {
    const at = 'src/flags.js: ' + name, files = asking.filter(([, names]) => names.includes(name)).map(([file]) => file);
    if (!/^(feature|demo)[A-Z]/.test(name)) no(at, 'the name of a flag starts with feature or demo');
    if (typeof f.value !== 'boolean' || !f.about) no(at, 'needs about, and value true or false');
    if (name.startsWith('demo') && f.value !== false) no(at, 'a demo flag is false in the list');
    if (!files.length) no(at, 'nobody asks for it: take it out');
    else if (String([...(f.usedIn || [])].sort()) !== String(files.sort())) no(at, 'usedIn should be: ' + files.join(', '));
    if (!read('docs/tech/FLAGS.md').includes('`' + name + '`')) no('docs/tech/FLAGS.md', 'has no row for the flag ' + name);
  }
}

// the blocks have their keys, one face cell each, and codes below the solid and junk cells
try { for (const what of badBlocks(JSON.parse(read('src/blocks/blocks.json')))) no('src/blocks/blocks.json', what); } catch (e) { no('src/blocks/blocks.json', 'does not parse: ' + e.message); }

// Every name is defined somewhere, and the screen files do not lean on later ones more than they did
for (const what of unknownNames(realSources(), realParts())) no('src', what);
for (const what of badOrder(backward(realParts()), JSON.parse(read('tools/backward.json')))) no('tools/backward.json', what);

for (const f of page) for (const field of writesState('src/' + f, read('src/' + f))) no('src/' + f, `writes ui.${field}: ask ui/base/state.js`);

// 8. English everywhere but src/lang, and every link in a Markdown file leads somewhere
const all = readdirSync(root, { withFileTypes: true }).filter(e => !['node_modules', '.git', 'build', '.wrangler'].includes(e.name))
  .flatMap(e => e.isDirectory() ? walk(e.name) : [e.name]).filter(f => !f.includes('node_modules/'));
for (const f of all) if (/\.(js|mjs|css|html|md)$/.test(f)) {
  const text = read(f);
  for (const line of greekLines(f, text)) no(f + ':' + line, 'Greek letters: write English, or move the words to src/lang/');
  if (f.endsWith('.md')) for (const link of brokenLinks(f, text, at => existsSync(new URL(at, root)))) no(f, 'links to a file that is not there: ' + link);
}
// On a GitHub pull request the branch has a name to check
if (process.env.GITHUB_HEAD_REF && badBranch(process.env.GITHUB_HEAD_REF)) no('branch', badBranch(process.env.GITHUB_HEAD_REF));

// 9. The version is written down
const version = JSON.parse(read('package.json')).version;
if (!read('CHANGELOG.md').includes('## ' + version)) no('CHANGELOG.md', 'says nothing about version ' + version);
if (walk('.').some(f => /\.bundle$/.test(f) && !f.includes('node_modules'))) no('.', 'the old-versions bundle must not go to GitHub');

if (wrong.length) { console.error('The house rules are broken in ' + wrong.length + (wrong.length === 1 ? ' place:\n- ' : ' places:\n- ') + wrong.join('\n- ')); process.exit(1); }
console.log(`House rules: all good (${S.LIST.length} themes, ${Cast.LIST.length} characters, ${keys.length} lines shared, in ${languages.length - 1} languages).`);
