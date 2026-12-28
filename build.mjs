// Joins src/ into one page: node build.mjs [target]  ->  build/index.html, or build/<target>/index.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { scripts, page, styles, platforms } from './src/files.mjs';
import numbers from './src/balance/read.js';
// NO_MINIFY=1 node build.mjs keeps the readable source for debugging
const minify = !process.env.NO_MINIFY;
// Whitespace and syntax only: names are kept, so the page reads the same to tests and to the globals.
const squeezeJs = code => minify ? transformSync(code, { minifyWhitespace: true, minifySyntax: true, legalComments: 'none' }).code : code;
const squeezeCss = code => minify ? transformSync(code, { loader: 'css', minify: true, legalComments: 'none' }).code : code;
const read = f => readFileSync(new URL('src/' + f, import.meta.url), 'utf8');
const target = process.argv[2] || process.env.TARGET || 'web';
if (!platforms.includes(`platforms/${target}.js`)) throw new Error('unknown target: ' + target);
(0, eval)(read(`platforms/${target}.js`));
const platform = globalThis.RowdyPlatform;
let html = read('shell.html');
const css = squeezeCss(styles.map(read).join('\n'));
// JSON files are data: each goes into the page as the value of one global. Only balance.json has comments.
const data = { 'balance/balance.json': ['RowdyBalance', numbers.parse], 'blocks/blocks.json': ['RowdyBlocks', JSON.parse] };
const wrap = (name, s) => {
  if (/<\/script/i.test(s)) throw new Error(name + ' contains a closing script tag');
  if (data[name]) s = `globalThis.${data[name][0]} = ${JSON.stringify(data[name][1](s))};`;
  return `/* ---------- ${name} ---------- */\n${squeezeJs(s)}`;
};
const js = [...scripts.map(f => f === 'platforms/web.js' ? `platforms/${target}.js` : f).map(f => wrap(f, read(f))),
  wrap('ui/page', `(function () {\n  'use strict';\n${page.map(f => `\n/* ${f} */\n` + read(f)).join('')}})();`)].join('\n');
for (const mark of ['/*STYLE*/', '/*SCRIPT*/']) if (html.split(mark).length !== 2) throw new Error('shell.html needs exactly one ' + mark);
html = html.replace('/*STYLE*/', () => css).replace('/*SCRIPT*/', () => js);
// version and maker, as written in package.json
const about = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'));
// a build of any branch but main says which one it is
const branch = process.env.WORKERS_CI_BRANCH;
const version = about.version + (branch && branch !== 'main' ? ` (${branch.replace(/[^\w./-]/g, '')})` : '');
html = html.replace('<!--VERSION-->', () => version).replace('<!--AUTHOR-->', () => about.author);
if (/tetri[s]/i.test(html)) throw new Error('forbidden word in the page');
const out = new URL(target === 'web' ? 'build/' : `build/${target}/`, import.meta.url);
mkdirSync(out, { recursive: true });
writeFileSync(new URL('index.html', out), html);
console.log(target, (html.length / 1024).toFixed(0) + ' KB');
