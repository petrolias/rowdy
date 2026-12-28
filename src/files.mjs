// Which files make the page, in the order they load. The build, the tests and the tools all read this list.
// A new character, theme, skill, mode, mechanic or language is picked up by itself: just add the file or folder.
import { existsSync, readdirSync } from 'node:fs';
const here = new URL('./', import.meta.url);
const all = (dir, ext = '.js') => readdirSync(new URL(dir + '/', here)).filter(f => f.endsWith(ext) && !f.startsWith('_')).sort().map(f => dir + '/' + f);
const dirs = dir => readdirSync(new URL(dir + '/', here), { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('_')).map(d => dir + '/' + d.name).sort();
// a skill or mode is a folder with rules.js, look.js and words.json; so is a mechanic that shows something
const elements = ['skills', 'modes', 'mechanics'].flatMap(dirs);
const rulesOf = kind => dirs(kind).map(d => d + '/rules.js');

export const languages = ['core/lang.js', ...all('lang')];
// the words of one element, all languages in one file; they go on top of the packs
export const words = elements.map(d => d + '/words.json');
export const rules = ['blocks/blocks.json', 'balance/balance.json', ...['pieces', 'board', 'junk', 'pocket', 'falling'].map(f => `core/${f}.js`),
  'skills/_list.js', ...rulesOf('skills'), 'modes/_list.js', ...rulesOf('modes'),
  'mechanics/_list.js', ...all('mechanics'), ...rulesOf('mechanics'), 'core/mechanics.js', 'core/engine.js', 'computer/bot.js'];
export const characters = ['characters/_kit.js', ...all('characters')];
// every theme is a folder with the same two files
const folders = readdirSync(new URL('themes/', here), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => 'themes/' + d.name).sort();
export const themes = ['themes/_kit.js', 'themes/_country.js', ...folders.flatMap(d => [d + '/theme.js', d + '/music.js'])];
// the block cells on the canvas; piece.js first, the others use its kit
export const graphics = ['piece', 'face', 'junk', 'solid'].map(f => `graphics/blocks/${f}.js`);
export const drawings = [...characters, ...themes, ...graphics, 'drawing/art.js'];
// what the screens show of each skill, mode and mechanic
export const looks = ['drawing/looks.js', ...elements.filter(d => existsSync(new URL(d + '/look.js', here))).map(d => d + '/look.js')];
// the target comes first; build.mjs swaps web.js for the one it is asked for
export const platforms = all('platforms');
export const scripts = ['platforms/web.js', ...languages, ...words, ...rules, ...drawings, ...looks, 'core/sound.js', 'core/music.js', 'core/input.js', 'friends/link.js', 'ui/layout.js', 'ui/together-layout.js'];
// "With friends" (docs/agents/connect.md) lives in friends/; its two page files load before the start
const pages = all('ui/page'), last = pages.indexOf('ui/page/90-restore.js');
export const page = [...pages.slice(0, last), 'friends/sheet.js', 'friends/play.js', ...pages.slice(last)];      // joined into one function
export const styles = [...all('styles', '.css'), 'friends/friends.css'];
