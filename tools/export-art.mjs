// Saves the drawings of the game as plain pictures, so the look is never lost: node tools/export-art.mjs -> art/
// The source of truth stays src/cast.js, src/scenes.js, src/places/ and src/art.js.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { runInThisContext } from 'node:vm';
const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8');
globalThis.window = globalThis;
for (const f of ['src/engine.js', 'src/cast.js', 'src/scenes.js', ...readdirSync(new URL('src/places/', root)).filter(f => f.endsWith('.js')).sort().map(f => 'src/places/' + f)]) runInThisContext(read(f), f);
const C = globalThis.RowdyCast, S = globalThis.RowdyScenes;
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
  save(`places/${p.id}-street.svg`, S.facade(p.id, ['moon', 'yeti', 'donut', 'zog']), 1440, 600);
  save(`places/${p.id}-backdrop.svg`, S.backdrop(p.id), 1200, 800);
  save(`places/${p.id}-picture.svg`, S.picture(p.id), 320, 192);
  save(`places/${p.id}-winner.svg`, S.winner(p.id, 'moon'), 320, 400);
}
writeFileSync(new URL('art/colours.json', root), JSON.stringify({
  characters: C.LIST.map(c => ({ id: c.id, name: c.name, color: c.color, light: c.light, ink: c.ink })),
  places: Object.fromEntries(S.LIST.map(p => [p.id, S.tokens(p.id)]))
}, null, 1));
console.log('art/ written:', C.LIST.length, 'characters,', S.LIST.length, 'places');
