// The house rules that need only text to decide. tools/guard.mjs runs them on the repository, test/guard.test.mjs on bad examples.

// Branch names of docs/WORKFLOW.md
export function badBranch(name) {
  if (/^main$|^beta(-[a-z0-9-]+)?$|^(feature|fix)\/\d+-[a-z0-9-]+$|^claude\/[a-z0-9-]+$/.test(name)) return null;
  return `the branch "${name}" is not named beta, beta-<username>, feature/<issue>-<name>, fix/<issue>-<name> or claude/<name>`;
}

// Every registration call lives in the folder of its kind
const HOMES = [['RowdyCast.add(', 'src/characters/'], ['RowdyScenes.add(', 'src/themes/'], ['RowdyScenes.addTune(', 'src/themes/'],
  ['RowdySkills.add(', 'src/skills/'], ['RowdyMechanics.add(', 'src/mechanics/']];
export function misplaced(file, code) {
  const wrong = HOMES.filter(([call, home]) => code.includes(call) && !file.startsWith(home)).map(([call, home]) => `calls ${call}…): move it to ${home}`);
  if (file.startsWith('src/characters/') && !/^src\/characters\/(\d\d-[a-z]+\.js|_kit\.js|_template\.js\.txt)$/.test(file)) wrong.push('only <nn>-<id>.js files belong in src/characters/');
  return wrong;
}

// src/blocks/blocks.json: codes are the positions of the keys, and 20 and up are solid rows and junk
const BLOCK_KEYS = 'color,eyes,mouth,shape,sleep';
export function badBlocks(blocks) {
  const wrong = [], names = Object.keys(blocks);
  if (names.length >= 20) wrong.push('at most 19 blocks: codes 20 and up are solid rows and junk');
  for (const name of names) {
    const b = blocks[name], no = what => wrong.push(`${name}: ${what}`);
    if (Object.keys(b).sort().join() !== BLOCK_KEYS) { no('has exactly the keys ' + BLOCK_KEYS); continue; }
    const rows = b.shape;
    if (!Array.isArray(rows) || rows.some(r => !/^[.XE]+$/.test(r) || r.length !== rows.length)) no('shape is a square grid of . X E');
    else if (rows.join('').split('E').length !== 2) no('shape has exactly one E, the cell of the face');
    if (!/^#[0-9A-F]{6}$/i.test(b.color)) no('color is #RRGGBB');
    for (const [key, allowed] of [['eyes', ['white', 'ink']], ['mouth', ['smile', 'frown']], ['sleep', ['o', 'flat', 'wave', 'frown', 'smile']]]) {
      if (!allowed.includes(b[key])) no(`${key} is one of ${allowed.join(', ')}`);
    }
  }
  return wrong;
}

export const CHARACTER_GROUPS = ['brick', 'other'];
export function badGroup(group, allowed) {
  return allowed.includes(group) ? null : `has group "${group}": use one of ${allowed.join(', ')}`;
}

// English everywhere but the translations: the line numbers that hold Greek letters
export function greekLines(file, text) {
  if (file.startsWith('src/lang/') || !/\.(js|mjs|css|html|md)$/.test(file)) return [];
  return text.split('\n').flatMap((line, i) => /[\u0370-\u03FF]/.test(line) ? [i + 1] : []);
}

// A structural change (AGENTS.md) comes with its documents. `changes` are lines of `git diff --name-status`.
const CONTRACTS = /^(src\/files\.mjs|build\.mjs)$/;
const CONTENT = /^src\/(themes|characters|lang)\/|\.md$/;
export function undocumented(changes) {
  const rows = changes.map(line => line.split('\t'));
  if (rows.some(([, ...paths]) => paths.some(p => p.endsWith('.md')))) return null;
  const structural = rows.flatMap(([how, ...paths]) => paths.filter(p =>
    CONTRACTS.test(p) || (how[0] !== 'M' && p.startsWith('src/') && !CONTENT.test(p))));
  return structural.length ? `a structural change without any document: ${structural.join(', ')}` : null;
}

// Links of a Markdown file that point to nothing. `exists` takes a path from the root of the repository.
export function brokenLinks(file, text, exists) {
  const prose = text.replace(/```[\s\S]*?```|`[^`\n]*`/g, '');
  const links = [...prose.matchAll(/\]\(\s*<?([^)\s>]+)|\b(?:src|href)="([^"]+)"/g)].map(m => m[1] || m[2]);
  return links.filter(link => {
    if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(link)) return false;
    const path = decodeURIComponent(link.split(/[#?]/)[0]);
    const at = new URL(path.startsWith('/') ? '.' + path : path, 'file:///' + file).pathname.slice(1);
    return !exists(at);
  });
}

// A drawing has to be well-formed SVG: shown as an image (on the canvas, or a saved file) one mistake hides all of it.
export function badSvg(markup) {
  const open = [], text = s => /<|&(?!(amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)/i.test(s);
  const parts = markup.replace(/<!--[\s\S]*?-->/g, '').split(/(<\/?[A-Za-z][\w:-]*(?:\s+[\w:.-]+="[^"<]*"|\s+[\w:.-]+='[^'<]*')*\s*\/?>)/);
  for (let i = 0; i < parts.length; i++) {
    if (text(parts[i].replace(i % 2 ? /^</ : '', ''))) return 'broken markup near "' + parts[i].slice(0, 60) + '"';
    if (!(i % 2)) continue;
    const [, end, name] = parts[i].match(/^<(\/?)([\w:-]+)/), seen = new Set();
    for (const [, key] of parts[i].matchAll(/\s([\w:.-]+)=(?:"[^"]*"|'[^']*')/g)) {
      if (seen.has(key)) return `<${name}> has "${key}" twice`;
      seen.add(key);
    }
    if (end) { if (open.pop() !== name) return `</${name}> closes nothing`; }
    else if (!parts[i].endsWith('/>')) open.push(name);
  }
  return open.length ? `<${open.pop()}> is never closed` : null;
}
