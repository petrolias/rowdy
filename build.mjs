// Joins src/ into one page: node build.mjs [target]  ->  build/index.html, or build/<target>/index.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { scripts, page, styles, platforms } from './src/files.mjs';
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
const wrap = (name, s) => {
  if (/<\/script/i.test(s)) throw new Error(name + ' contains a closing script tag');
  // the numbers are data: they go into the page as the value of one global
  if (name.endsWith('.json')) s = `globalThis.RowdyBalance = ${JSON.stringify(JSON.parse(s))};`;
  return `/* ---------- ${name} ---------- */\n${squeezeJs(s)}`;
};
const js = [...scripts.map(f => f === 'platforms/web.js' ? `platforms/${target}.js` : f).map(f => wrap(f, read(f))),
  wrap('ui/page', `(function () {\n  'use strict';\n${page.map(f => `\n/* ${f} */\n` + read(f)).join('')}})();`)].join('\n');
for (const mark of ['/*STYLE*/', '/*SCRIPT*/']) if (html.split(mark).length !== 2) throw new Error('shell.html needs exactly one ' + mark);
html = html.replace('/*STYLE*/', () => css).replace('/*SCRIPT*/', () => js);
// version and maker, as written in package.json
const about = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'));
// a build of any branch but main says which one it is
const branch = process.env.VERCEL_GIT_COMMIT_REF;
const version = about.version + (branch && branch !== 'main' ? ` (${branch.replace(/[^\w./-]/g, '')})` : '');
html = html.replace('<!--VERSION-->', () => version).replace('<!--AUTHOR-->', () => about.author);
// visit counts, only on the hosted build: every other build makes no request at all
if (process.env.VERCEL && platform.counts) {
  const va = '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script>' +
    '<script defer src="/_vercel/insights/script.js" data-disable-auto-track="1"></script>\n';
  html = html.replace('</head>', () => va + '</head>');
}
if (/tetri[s]/i.test(html)) throw new Error('forbidden word in the page');
const out = new URL(target === 'web' ? 'build/' : `build/${target}/`, import.meta.url);
mkdirSync(out, { recursive: true });
writeFileSync(new URL('index.html', out), html);
console.log(target, (html.length / 1024).toFixed(0) + ' KB');
