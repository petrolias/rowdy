// Which files make the page, in the order they load. The build, the tests and the tools all read this list.
// A new character, theme, mode or language is picked up by itself: just add the file.
import { readdirSync } from 'node:fs';
const here = new URL('./', import.meta.url);
const all = (dir, ext = '.js') => readdirSync(new URL(dir + '/', here)).filter(f => f.endsWith(ext) && !f.startsWith('_')).sort().map(f => dir + '/' + f);

export const languages = ['core/lang.js', ...all('lang')];
export const rules = ['gameplay/balance.js', 'gameplay/modes/_list.js', ...['junk', 'pranks', 'thief', 'potato'].map(m => `gameplay/modes/${m}.js`), 'core/engine.js', 'gameplay/bot.js'];
export const characters = ['characters/_kit.js', ...all('characters')];
export const themes = ['themes/_kit.js', ...all('themes')];
export const drawings = [...characters, ...themes, 'drawing/art.js'];
export const scripts = [...languages, ...rules, ...drawings, 'core/sound.js', 'core/music.js', 'core/input.js', 'ui/layout.js'];
export const page = all('ui/page');      // joined into one function
export const styles = all('styles', '.css');
