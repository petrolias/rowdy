// Saves the drawings of the game as plain pictures, so the look is never lost: node tools/export-art.mjs -> art/
// The source of truth stays src/characters/, src/themes/, src/blocks/, src/graphics/, src/drawing/art.js
// and the look.js of skills, modes and mechanics.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { characters, themes } from '../src/files.mjs';
import { runInThisContext } from 'node:vm';
const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8');
globalThis.window = globalThis;
for (const f of [...characters, ...themes]) runInThisContext(read('src/' + f), f);
const C = globalThis.RowdyCast, S = globalThis.RowdyScenes;
// which folder draws each theme
const folders = new Map(themes.filter(f => f.endsWith('/theme.js')).map(f => [/id:\s*'([^']+)'/.exec(read('src/' + f))?.[1], f.replace('/theme.js', '')]));
rmSync(new URL('art/', root), { recursive: true, force: true });
const save = (path, svg, w, h) => {
  mkdirSync(new URL('art/' + path.replace(/[^/]*$/, ''), root), { recursive: true });
  if (!/xmlns=/.test(svg)) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  writeFileSync(new URL('art/' + path, root), svg.replace(/width="100%"/, `width="${w}"`).replace(/height="100%"/, `height="${h}"`));
};
for (const c of C.LIST) for (const mood of ['idle', 'happy', 'sad']) {
  save(`characters/${c.id}-${mood}.svg`, C.portrait(c.id, mood), 240, 240);
  save(`characters/plain/${c.id}-${mood}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 132 132" width="264" height="264">${C.figure(c.id, mood)}</svg>`);
}
for (const p of S.LIST) {
  save(`places/${p.id}-street.svg`, S.facade(p.id, ['moon', 'yeti', 'donut', 'zumzo']), 1440, 600);
  save(`places/${p.id}-backdrop.svg`, S.backdrop(p.id), 1200, 800);
  save(`places/${p.id}-picture.svg`, S.picture(p.id), 320, 192);
  save(`places/${p.id}-winner.svg`, S.winner(p.id, 'moon'), 320, 400);
  save(`places/${p.id}-pet.svg`, S.pet(p.id), 140, 120);
}
// art/README.md: a gallery to browse on GitHub
const img = (src, w, alt) => `<img src="${src}" width="${w}" alt="${alt}">`;
const gallery = ['# Assets of Rowdy Bricks', '',
  'All drawings and tunes are our own and are written as code. This page is made by `node tools/export-art.mjs`; do not edit it by hand.', '',
  '## Characters', '', '| Character | Waiting | Happy | Sad |', '|---|---|---|---|',
  ...C.LIST.map(c => `| ${c.name} | ${['idle', 'happy', 'sad'].map(m => img(`characters/${c.id}-${m}.svg`, 90, `${c.name}, ${m}`)).join(' | ')} |`)];
for (const g of S.GROUPS) {
  gallery.push('', `## Themes: ${g.name}`, '', '| Theme | Card | Pet | Winner | More |', '|---|---|---|---|---|');
  for (const p of S.LIST.filter(p => p.group === g.id)) {
    const folder = folders.get(p.id);
    gallery.push(`| ${p.name} | ${img(`places/${p.id}-picture.svg`, 200, p.name)} | ${img(`places/${p.id}-pet.svg`, 80, `pet of ${p.name}`)} | ${img(`places/${p.id}-winner.svg`, 80, `winner scene of ${p.name}`)} | [backdrop](places/${p.id}-backdrop.svg), [window](places/${p.id}-street.svg), [drawing code](../src/${folder}/theme.js), [tune](../src/${folder}/music.js) |`);
  }
}
gallery.push('', '## Sounds and colours', '',
  '- Sound effects are made by code in [sound.js](../src/core/sound.js); tunes are played by [music.js](../src/core/music.js).',
  '- Colours of every character and theme: [colours.json](colours.json). Blocks: [blocks.json](../src/blocks/blocks.json), painted by [graphics](../src/graphics/blocks/piece.js). Icons: [art.js](../src/drawing/art.js).', '');
writeFileSync(new URL('art/README.md', root), gallery.join('\n'));
writeFileSync(new URL('art/colours.json', root), JSON.stringify({
  characters: C.LIST.map(c => ({ id: c.id, name: c.name, color: c.color, light: c.light, ink: c.ink })),
  places: Object.fromEntries(S.LIST.map(p => [p.id, S.tokens(p.id)]))
}, null, 1));
console.log('art/ written:', C.LIST.length, 'characters,', S.LIST.length, 'places');
