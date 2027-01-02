// What tools/guard.mjs checks of the codes: three faces that can be tapped, no code twice, only demo flags.
export default function check({ read, no }) {
  const at = 'src/modules/codes/codes.json', set = JSON.parse(read(at));
  const faces = JSON.parse(read('src/ui/base/face-code.js').match(/var FACES = (\[[^\]]*\])/)[1].replace(/'/g, '"'));
  const flags = read('src/flags.js'), seen = new Set();
  for (const c of set.codes) {
    if (c.faces.length !== 3 || !c.faces.every(f => faces.includes(f))) no(at, 'a code is three of the faces that can be tapped: ' + c.faces);
    if (seen.has(c.faces.join())) no(at, 'a code is there once: ' + c.faces);
    seen.add(c.faces.join());
    for (const f of c.flags) if (!f.startsWith('demo') || !flags.includes(f + ':')) no(at, 'a code switches only demo flags: ' + f);
  }
}
