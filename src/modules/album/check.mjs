// What tools/guard.mjs checks of the album's settings: they name things that exist, in words that are translated.
export default function check({ read, no, said, exists, S, settings }) {
  const at = 'src/modules/album/album.json', album = JSON.parse(read(at));
  for (const b of album.books) {
    const book = at + ': book ' + b.id;
    if (!['places', 'friends'].includes(b.from)) no(book, 'from is places or friends');
    if (!(b.from === 'friends' ? ['figure'] : ['picture', 'pet']).includes(b.art)) no(book, 'art is figure for friends, picture or pet for places');
    for (const w of [b.title, b.why, b.how]) said(book, w);
    if (b.effect && !exists(`src/effects/${b.effect}.js`)) no(book, 'there is no effect ' + b.effect);
  }
  const known = { place: S.LIST.map(s => s.id), group: S.GROUPS.map(g => g.id), mode: (settings?.gameTypes || []).map(t => t.id) };
  for (const r of [...album.win, ...album.special]) for (const [k, v] of Object.entries(r.when || {})) for (const x of [v].flat()) {
    if (!known[k]?.includes(x)) no(at, `when.${k}: there is no "${x}"`);
  }
  for (const r of album.win) for (const k of Object.keys(r.then)) if (!['finish', 'onlyWinner', 'rows'].includes(k)) no(at, 'a win rule does not know ' + k);
}
