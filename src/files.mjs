// Which files make the page, in the order they load. The build, the tests and the tools all read this list.
// A new character, theme, mode or language is picked up by itself: just add the file.
import { readdirSync } from 'node:fs';
const here = new URL('./', import.meta.url);
const all = (dir, ext = '.js') => readdirSync(new URL(dir + '/', here)).filter(f => f.endsWith(ext) && !f.startsWith('_')).sort().map(f => dir + '/' + f);

export const languages = ['core/lang.js', ...all('lang')];
export const rules = ['blocks/blocks.json', 'balance/balance.json', ...['pieces', 'board', 'junk', 'pocket', 'falling'].map(f => `core/${f}.js`),
  'skills/_list.js', ...all('skills'), 'modes/_list.js', 'modes/rivals.js', ...all('modes').filter(f => f !== 'modes/rivals.js'),
  'core/engine.js', 'computer/bot.js'];
export const characters = ['characters/_kit.js', ...all('characters')];
// every theme is a folder with the same two files
const folders = readdirSync(new URL('themes/', here), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => 'themes/' + d.name).sort();
export const themes = ['themes/_kit.js', 'themes/_country.js', ...folders.flatMap(d => [d + '/theme.js', d + '/music.js'])];
// the block cells on the canvas; piece.js first, the others use its kit
export const graphics = ['piece', 'face', 'junk', 'solid'].map(f => `graphics/blocks/${f}.js`);
export const drawings = [...characters, ...themes, ...graphics, 'drawing/art.js'];
// the target comes first; build.mjs swaps web.js for the one it is asked for
export const platforms = all('platforms');
export const scripts = ['platforms/web.js', ...languages, ...rules, ...drawings, 'core/sound.js', 'core/music.js', 'core/input.js', 'friends/link.js', 'ui/layout.js', 'ui/together-layout.js'];
// "With friends" (docs/agents/connect.md) lives in friends/; its two page files load before the start
const pages = all('ui/page'), last = pages.indexOf('ui/page/90-restore.js');
export const page = [...pages.slice(0, last), 'friends/sheet.js', 'friends/play.js', ...pages.slice(last)];      // joined into one function
export const styles = [...all('styles', '.css'), 'friends/friends.css'];
