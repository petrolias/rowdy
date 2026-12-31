// Layout solver over many screens: every arrangement, 1-4 players, keys and touch. node test/ui-layout.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { solveLayout, fitState } = require('../src/ui/layout.js');
const { solveTogether } = require('../src/ui/together-layout.js');

const sizes = [[1280,720],[1440,900],[700,720],[1024,768],[768,1024],[820,1180],[450,880],[390,700],[390,600],[360,640],[844,340],[932,380],[667,320]];
const inside = (r, W, H) => r.x >= 0 && r.y >= 0 && r.x + r.w <= W && r.y + r.h <= H && r.w > 0 && r.h > 0;
const overlap = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
let fails = 0, n = 0, smallTargets = 0;
const bad = (msg) => { fails++; console.log('FAIL', msg); };
const BUTTONS = ['pad', 'left', 'right', 'down', 'slam', 'turnl', 'turn', 'pocket'];

console.log('size      kind  p  row        facing     grid       default');
for (const [w, h] of sizes) for (const kind of ['keys', 'touch']) for (const players of [1, 2, 3, 4]) {
  const cells = [];
  for (const arr of ['row', 'facing', 'grid', null]) for (const item of [true, false]) {
    const L = solveLayout({ w, h, players, kind, arr, item });
    const tag = `${w}x${h} ${kind} ${players}p ${arr || 'default'}${item ? '' : ' noitem'} -> ${L.arr} ${L.modules[0].arr} cell ${L.cell}`;
    n++;
    if (kind === 'touch' && L.ok) {
      const P = L.modules[0].parts, a = P.pad || P.left, r = P.pad || P.right;
      if (!(a.x + a.w <= P.turnl.x && (L.modules[0].arr === 'split' ? P.turnl.y < P.turn.y : P.turnl.x < P.turn.x) && P.down.x >= r.x + r.w)) bad(tag + ' arrows must be left, down and the turns right');
      for (const side of ['left', 'right']) for (const [near, top, mid, inL, inR] of [['item', 'slam', 'down', 'turnl', 'turn'], ['down', 'item', 'slam', 'turn', 'turnl'], ['turnl', 'turn', 'item', 'slam', 'down'], ['slam', 'turnl', 'turn', 'down', 'item']]) {
        const pad = { side, near, top, mid, inL, inR }, S = solveLayout({ w, h, players, kind, arr, item, pads: Array(4).fill(pad) });
        const t = `${tag} ${side}/${near}/${top}/${mid}/${inL}/${inR}`;
        if (S.cell !== L.cell || S.arr !== L.arr) bad(t + ' changes the blocks');
        S.modules.forEach((m) => {
          const parts = Object.entries(m.parts);
          for (const [name, r] of parts) {
            if (!inside(r, m.w, m.h)) bad(`${t} ${name} outside`);
            if (BUTTONS.includes(name) && (r.h < 44 || r.w < 40)) bad(`${t} ${name} small ${r.w}x${r.h}`);
          }
          parts.forEach(([a, r], j) => parts.slice(j + 1).forEach(([b, s]) => { if (overlap(r, s)) bad(`${t} ${a}/${b} overlap`); }));
          for (const b of ['down', 'slam', 'turnl', 'turn']) if (!m.parts[b]) bad(t + ' missing ' + b);
          if (item !== !!m.parts.pocket) bad(t + ' pocket');
          const A = m.parts[inL], B = m.parts[inR];
          if (A && B && (m.arr === 'split' ? B.y <= A.y : A.x >= B.x)) bad(t + ' inL must be left of inR (below, when stacked)');
          if (m.arr === 'split' && !item && !m.parts.tally) bad(t + ' no tally');
          const a = m.parts.pad || m.parts.left;
          if ((a.x + a.w / 2 < m.w / 2) !== (side === 'left')) bad(t + ' arrows on the wrong side');
        });
      }
    }
    if (item) cells.push(arr ? (L.ok && L.arr === arr ? `${L.cell} ${L.modules[0].arr}` : '-') : (L.ok ? `${L.arr} ${L.cell}` : fitState({ w, h, players, kind, item })));
    if (L.ok && L.cell < 10) bad(tag + ' ok with tiny cell');
    if (!L.ok) continue;
    if (!inside(L.bar, w, h)) bad(tag + ' bar outside');
    if (L.modules.length !== players) bad(tag + ' module count');
    L.modules.forEach((m, i) => {
      if (!inside(m, w, h)) bad(`${tag} module ${i} outside ${JSON.stringify([m.x, m.y, m.w, m.h])}`);
      // one person on a phone held sideways: the module takes the whole height and the pause strip sits in its corner
      const taken = Object.values(m.parts).map((r) => ({ ...r, x: m.x + r.x, y: m.y + r.y }));
      if ((players === 1 && kind === 'touch' ? taken : [m]).some((r) => overlap(r, L.bar))) bad(`${tag} module ${i} overlaps bar`);
      L.modules.slice(i + 1).forEach((o) => { if (overlap(m, o)) bad(tag + ' modules overlap'); });
      const parts = Object.entries(m.parts);
      for (const [name, r] of parts) if (!inside(r, m.w, m.h)) bad(`${tag} part ${name} outside module ${m.w}x${m.h} ${JSON.stringify(r)}`);
      parts.forEach(([a, r], j) => parts.slice(j + 1).forEach(([b, s]) => { if (overlap(r, s)) bad(`${tag} parts ${a}/${b} overlap`); }));
      if (kind === 'touch') {
        for (const b of BUTTONS) {
          const r = m.parts[b];
          if (!r) continue;
          const wmin = b === 'pad' ? 80 : 40;
          if (r.h < 40 || r.w < wmin) bad(`${tag} button ${b} small ${r.w}x${r.h}`);
          else if (r.h < 44) smallTargets++;
        }
        if (item && !m.parts.pocket) bad(tag + ' no pocket');
        if (!item && m.parts.pocket) bad(tag + ' pocket without skills');
        if (m.parts.pocket && (Math.max(m.parts.pocket.w, m.parts.pocket.h) < (kind === 'touch' ? 120 : 100) || Math.min(m.parts.pocket.w, m.parts.pocket.h) < (kind === 'touch' ? 40 : 30))) bad(tag + ' small pocket');
      }
    });
    const must = arr === null && ((kind === 'keys' && players === 4 && w === 1280) || (kind === 'touch' && players === 2 && w < 400) ||
      (kind === 'touch' && players === 4 && (w === 768 || w === 1024)));
    if (must && L.cell < 12) bad(tag + ' reference cell below 12');
  }
  console.log(`${w}x${h}`.padEnd(10) + kind.padEnd(6) + players + '  ' + cells.slice(0, 3).map((c) => c.padEnd(11)).join('') + cells[3]);
}
// saved pads of the old four-slot form become the default, keeping the side
const old = require('../src/ui/layout.js').cleanPad({ side: 'right', near: 'item', top: 'slam', mid: 'down', big: 'turn' });
if (JSON.stringify(old) !== JSON.stringify({ side: 'right', near: 'item', top: 'slam', mid: 'down', inL: 'turnl', inR: 'turn' })) bad('old pads ' + JSON.stringify(old));
// choosing 3 or 4 on a phone always has an answer
for (const [w, h] of [[390, 700], [390, 600], [360, 640]]) for (const players of [3, 4]) {
  const s = fitState({ w, h, players, kind: 'touch' });
  // 390x600 turned is too narrow unless the screen's long side is known to be longer than the upright window
  const long = fitState({ w, h, players, kind: 'touch', long: 844 });
  if (players === 3 && long === 'none') bad(`${w}x${h} 3 players: ${s} / ${long}`);
}
for (const [w, h, players] of [[844, 340, 3], [932, 380, 4], [844, 340, 4]]) if (fitState({ w, h, players, kind: 'touch' }) !== 'ok') bad(`${w}x${h} ${players}p must fit`);
// Together: one shared window, one module per player, for one to four people
for (const [w, h] of sizes) for (const kind of ['keys', 'touch']) for (let players = 1; players <= 4; players++) {
  const cols = [14, 14, 21, 28][players - 1];
  const L = solveTogether({ w, h, kind, players, cols, item: true });
  const tag = `together ${w}x${h} ${kind} ${players}p cell ${L.cell}`;
  n++;
  if (!L.ok) continue;
  if (L.modules.length !== players) bad(tag + ' module count');
  if (!inside(L.shared, w, h)) bad(tag + ' shared outside');
  L.modules.forEach((m, i) => {
    if (!inside(m, w, h)) bad(`${tag} module ${i} outside`);
    // one person on a phone held sideways has keys on both sides of the window: there the parts must miss it
    const taken = kind === 'touch' && players === 1 && w > h && h < 600 ? Object.values(m.parts).map((r) => ({ ...r, x: m.x + r.x, y: m.y + r.y })) : [m];
    if (taken.some((r) => overlap(r, L.shared))) bad(`${tag} module ${i} overlaps the shared window`);
    L.modules.slice(i + 1).forEach((o) => { if (overlap(m, o)) bad(tag + ' modules overlap'); });
    for (const [name, r] of Object.entries(m.parts)) {
      if (!inside(r, m.w, m.h)) bad(`${tag} part ${name} outside module`);
      if (kind === 'touch' && BUTTONS.includes(name) && (r.h < 40 || r.w < 36)) bad(`${tag} button ${name} small ${r.w}x${r.h}`);
    }
    if (!m.parts.pocket) bad(tag + ' no pocket');
    if (kind === 'touch') for (const b of ['pad', 'down', 'slam', 'turnl', 'turn']) if (!m.parts[b]) bad(tag + ' missing ' + b);
  });
}
for (const [w, h, kind, players] of [[390, 780, 'touch', 1], [390, 780, 'touch', 3], [390, 780, 'touch', 4],
  [844, 390, 'touch', 3], [844, 390, 'touch', 4], [1280, 720, 'keys', 1], [1280, 720, 'keys', 3], [1280, 720, 'keys', 4]]) {
  const L = solveTogether({ w, h, kind, players, cols: [14, 14, 21, 28][players - 1], item: true });
  if (!L.ok || L.cell < 10) bad(`together ${w}x${h} ${kind} ${players}p must fit, cell ${L.cell}`);
}
// one person on touch: the places of two people at one screen, the board as big as it gets, the others small
const one = [[390, 780], [411, 822], [390, 700], [390, 600], [360, 640], [844, 390], [667, 375], [844, 340], [667, 320], [568, 320],
  [800, 1232], [768, 1024], [1280, 752], [1024, 768]];
for (const [w, h] of one) for (const item of [true, false]) for (const rivals of [0, 1, 2, 3]) for (const side of ['left', 'right']) {
  const L = solveLayout({ w, h, players: 1, kind: 'touch', item, rivals, pads: [{ side, near: 'item', top: 'slam', mid: 'down', inL: 'turnl', inR: 'turn' }] });
  const m = L.modules[0], P = m.parts, tag = `one ${w}x${h} ${side} ${rivals} others${item ? '' : ' noitem'}`;
  n++;
  if (!L.ok) { bad(tag + ' does not fit'); continue; }
  const all = Object.entries(P).map(([a, r]) => [a, { ...r, x: m.x + r.x, y: m.y + r.y }]);
  L.rivals.forEach((r, i) => all.push(['other' + i, r]));
  all.push(['bar', L.bar]);
  if (L.rivals.length !== rivals) bad(tag + ' rivals');
  all.forEach(([a, r], j) => {
    if (!inside(r, w, h)) bad(`${tag} ${a} outside ${JSON.stringify(r)}`);
    if (BUTTONS.includes(a) && (r.h < 44 || r.w < 40)) bad(`${tag} ${a} small ${r.w}x${r.h}`);
    all.slice(j + 1).forEach(([b, s]) => { if (overlap(r, s)) bad(`${tag} ${a}/${b} overlap`); });
  });
  const c = (r) => m.x + r.x + r.w / 2;
  if ((c(P.pad) < w / 2) !== (side === 'left') || (c(P.next) < w / 2) === (side === 'left')) bad(tag + ' wrong sides');
  if (P.turnl.x >= P.turn.x) bad(tag + ' inL must be left of inR');
  if (Math.abs(c(P.win) - w / 2) > 1) bad(tag + ' board not in the middle');
  if (w > h && h < 600 && P.win.h < (h - 16) * 0.75) bad(tag + ' board does not take the height');
  L.rivals.forEach((r) => { if (r.y + r.h > m.y + P.next.y || Math.abs(r.x + r.w / 2 - c(P.next)) > m.w / 4) bad(tag + ' others not above the next pieces'); });
}
// one person with a keyboard: the window in the middle of the screen
for (const [w, h] of [[1280, 720], [1440, 900], [1024, 768]]) {
  const m = solveLayout({ w, h, players: 1, kind: 'keys' }).modules[0];
  n++;
  if (Math.abs(m.x + m.parts.win.x + m.parts.win.w / 2 - w / 2) > 1) bad(`keys ${w}x${h} board not in the middle`);
}
console.log(`${n} layouts, ${fails} failures, ${smallTargets} targets between 40 and 44px`);
process.exit(fails ? 1 : 0);
