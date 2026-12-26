// Joins src/ into one page: node build.mjs  ->  build/index.html
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { transformSync } from 'esbuild';
// NO_MINIFY=1 node build.mjs keeps the readable source for debugging
const minify = !process.env.NO_MINIFY;
// Whitespace and syntax only: names are kept, so the page reads the same to tests and to the globals.
const squeezeJs = code => minify ? transformSync(code, { minifyWhitespace: true, minifySyntax: true, legalComments: 'none' }).code : code;
const squeezeCss = code => minify ? transformSync(code, { loader: 'css', minify: true, legalComments: 'none' }).code : code;
const read = f => readFileSync(new URL('src/' + f, import.meta.url), 'utf8');
let html = read('shell.html');
const css = squeezeCss((existsSync(new URL('src/fonts.css', import.meta.url)) ? read('fonts.css') + '\n' : '') + read('style.css'));
// cast and scenes are left out until they exist
const optional = ['cast.js', 'scenes.js'];
// each extra place is one file; the number in front of its name is its order
const places = readdirSync(new URL('src/places/', import.meta.url)).filter(f => f.endsWith('.js')).sort().map(f => 'places/' + f);
const langs = readdirSync(new URL('src/lang/', import.meta.url)).filter(f => f.endsWith('.js')).sort().map(f => 'lang/' + f);
const js = ['lang.js', ...langs, 'balance.js', 'engine.js', 'cast.js', 'scenes.js', ...places, 'art.js', 'sound.js', 'input.js', 'bot.js', 'ui.js']
  .filter(f => !optional.includes(f) || existsSync(new URL('src/' + f, import.meta.url))).map(f => {
  const s = read(f);
  if (/<\/script/i.test(s)) throw new Error(f + ' contains a closing script tag');
  return `/* ---------- ${f} ---------- */\n${squeezeJs(s)}`;
}).join('\n');
for (const mark of ['/*STYLE*/', '/*SCRIPT*/']) if (html.split(mark).length !== 2) throw new Error('shell.html needs exactly one ' + mark);
html = html.replace('/*STYLE*/', () => css).replace('/*SCRIPT*/', () => js);
// version and maker, as written in package.json
const about = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'));
// a build of any branch but main says which one it is
const branch = process.env.VERCEL_GIT_COMMIT_REF;
const version = about.version + (branch && branch !== 'main' ? ` (${branch.replace(/[^\w./-]/g, '')})` : '');
html = html.replace('<!--VERSION-->', () => version).replace('<!--AUTHOR-->', () => about.author);
// visit counts, only on the hosted build: every other build makes no request at all
if (process.env.VERCEL) {
  const va = '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script>' +
    '<script defer src="/_vercel/insights/script.js" data-disable-auto-track="1"></script>\n';
  html = html.replace('</head>', () => va + '</head>');
}
if (/tetris/i.test(html)) throw new Error('forbidden word in the page');
mkdirSync(new URL('build/', import.meta.url), { recursive: true });
writeFileSync(new URL('build/index.html', import.meta.url), html);
console.log('build/index.html', (html.length / 1024).toFixed(0) + ' KB');
