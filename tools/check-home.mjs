// What src/ui/home/home.json may say. The build stops on anything else; test/home.test.mjs checks the same.
const ALONE = ['title', 'street'];
const CARDS = ['solo', 'cpu', 'party', 'link'];
const BUTTONS = ['tutorial', 'scores', 'settings', 'info'];
const STYLES = ['depth', 'edges', 'deck']; // as in src/ui/cards/cards.json

// "module:<folder>" is the card of a module (src/modules/): it may be off or gone, so any folder name passes here
const isCard = n => CARDS.includes(n) || n === 'playAgain' || /^module:[a-z0-9-]+$/.test(n);

export function checkHome(home) {
  const fail = (layout, why) => { throw new Error(`home.json, layout "${layout}": ${why}`); };
  if (!Array.isArray(home.layouts) || !home.layouts.length) throw new Error('home.json needs a list of layouts');
  home.layouts.forEach((l, i) => {
    for (const side of ['width', 'height']) {
      if (l[side] && !(Array.isArray(l[side]) && l[side].length === 2)) fail(l.name, `"${side}" is [from, to]; null for no limit`);
    }
    if ((i === home.layouts.length - 1) === !!(l.width || l.height)) fail(l.name, 'the last layout, and only the last, has no width or height');
    const seen = [];
    for (const row of l.rows || []) {
      const names = Array.isArray(row) ? row : row.carousel;
      if (!Array.isArray(names) || !names.length) fail(l.name, 'a row is a list of names, or { "carousel": [names] }');
      for (const n of names) {
        if (!ALONE.includes(n) && !isCard(n) && !BUTTONS.includes(n)) fail(l.name, `"${n}" is not a name it knows`);
        if (seen.includes(n)) fail(l.name, `"${n}" is there twice`);
        seen.push(n);
      }
      if (!Array.isArray(row)) {
        if (!names.every(isCard)) fail(l.name, 'a carousel holds only cards');
        if (row.start && !names.includes(row.start)) fail(l.name, `"start" is not in the carousel`);
        if (row.style && !STYLES.includes(row.style)) fail(l.name, `"style" is one of ${STYLES.join(', ')}`);
      } else if (names.some(n => ALONE.includes(n)) ? names.length > 1 : !(names.every(isCard) || names.every(n => BUTTONS.includes(n)))) {
        fail(l.name, `${ALONE.join(', ')} stand alone; cards and small buttons do not share a row`);
      }
    }
    // playAgain and a module's card may be left out (a module's card then stands in a row of its own)
    for (const n of [...ALONE, ...CARDS, ...BUTTONS]) if (!seen.includes(n)) fail(l.name, `"${n}" is missing`);
  });
  return home;
}
