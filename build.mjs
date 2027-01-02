// Joins src/ into one page: node build.mjs [target]  ->  build/index.html, or build/<target>/index.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { scripts, page, styles, platforms, worker, updater, modules } from './src/files.mjs';
import { checkHome } from './tools/check-home.mjs';
import numbers from './src/balance/read.js';
// NO_MINIFY=1 node build.mjs keeps the readable source for debugging
const minify = !process.env.NO_MINIFY;
// Local names are renamed too; top-level names are kept, for the globals (docs/tech/INFRASTRUCTURE.md).
const squeezeJs = code => minify ? transformSync(code, { minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: true, legalComments: 'none' }).code : code;
const squeezeCss = code => minify ? transformSync(code, { loader: 'css', minify: true, legalComments: 'none' }).code : code;
const read = f => readFileSync(new URL('src/' + f, import.meta.url), 'utf8');
const target = process.argv[2] || process.env.TARGET || 'web';
if (!platforms.includes(`platforms/${target}.js`)) throw new Error('unknown target: ' + target);
(0, eval)(read(`platforms/${target}.js`));
const platform = globalThis.RowdyPlatform;
let html = read('shell.html');
const css = squeezeCss(styles.map(read).join('\n'));
// JSON files are data: each goes into the page as the value of one global. balance.json and home.json have comments.
const global = (name, parse) => s => `globalThis.${name} = ${JSON.stringify(parse(s))};`;
const data = { 'balance/balance.json': global('RowdyBalance', numbers.parse), 'blocks/blocks.json': global('RowdyBlocks', JSON.parse), 'ui/cards/cards.json': global('RowdyCards', JSON.parse),
  'ui/home/home.json': global('RowdyHome', s => checkHome(numbers.parse(s))) };
// the settings of a module: modules/<name>/<file>.json, one entry of RowdyConfig
for (const m of modules.filter(m => m.config)) data[m.dir + '/' + m.config] = s => `(globalThis.RowdyConfig = globalThis.RowdyConfig || {})[${JSON.stringify(m.dir.split('/')[1])}] = ${JSON.stringify(JSON.parse(s))};`;
// words.json of a skill, mode or mechanic: its lines go into the language packs
const words = s => `(function (all) { for (var code in all) RowdyLang.more(code, all[code]); })(${JSON.stringify(JSON.parse(s))});`;
const wrap = (name, s) => {
  if (/<\/script/i.test(s)) throw new Error(name + ' contains a closing script tag');
  if (data[name]) s = data[name](s);
  else if (name.endsWith('/words.json')) s = words(s);
  return `/* ---------- ${name} ---------- */\n${squeezeJs(s)}`;
};
// the app's id, as the Android project names it: the page makes its store address from it
const { appId } = JSON.parse(readFileSync(new URL('platforms-extra/android/capacitor.config.json', import.meta.url), 'utf8'));
const js = [`globalThis.RowdyAppId = ${JSON.stringify(appId)};`, ...scripts.map(f => f === 'platforms/web.js' ? `platforms/${target}.js` : f).map(f => wrap(f, read(f))),
  wrap('ui', `(function () {\n  'use strict';\n${page.map(f => `\n/* ${f} */\n` + read(f)).join('')}})();`)].join('\n');
for (const mark of ['/*STYLE*/', '/*SCRIPT*/']) if (html.split(mark).length !== 2) throw new Error('shell.html needs exactly one ' + mark);
html = html.replace('/*STYLE*/', () => css).replace('/*SCRIPT*/', () => js);
// version and maker, as written in package.json
const about = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'));
// a build of any branch but main says which one it is
const branch = process.env.WORKERS_CI_BRANCH;
const version = about.version + (branch && branch !== 'main' ? ` (${branch.replace(/[^\w./-]/g, '')})` : '');
// the Android app's updates, in a script of its own; the site also says its version in a small file, asked first
html = html.replace('<!--UPDATE-->', () => platform.offline ? `<script id="rowdy-update" data-version="${about.version}">\n${wrap(updater, read(updater))}\n</script>` : '');
html = html.replace('<!--VERSION-->', () => version).replace('<!--AUTHOR-->', () => about.author);
if (/tetri[s]/i.test(html)) throw new Error('forbidden word in the page');
const out = new URL(target === 'web' ? 'build/' : `build/${target}/`, import.meta.url);
mkdirSync(out, { recursive: true });
writeFileSync(new URL('index.html', out), html);
if (platform.offline) {
  writeFileSync(new URL('sw.js', out), squeezeJs(read(worker)));
  writeFileSync(new URL('version.txt', out), about.version + '\n');
}
console.log(target, (html.length / 1024).toFixed(0) + ' KB');
