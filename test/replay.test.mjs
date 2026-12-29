// Golden replay: the matches in replay/golden.json must go exactly as when they were recorded, so a refactor
// cannot change the rules unnoticed. What is compared is in replay/record.mjs.
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { isMainThread } from 'node:worker_threads';
import { sideBySide } from './pool.mjs';
import { E, load, replay, resume, WANTED } from './replay/record.mjs';

const golden = JSON.parse(readFileSync(new URL('replay/golden.json', import.meta.url), 'utf8'));
const byName = Object.fromEntries(golden.cases.map(c => [c.name, c]));
const jobs = [...golden.cases.map(c => ({ name: c.name })), ...golden.saved.map(s => ({ name: s.from, saved: s }))];
const seen = new Set();
const same = (now, then) => {
  const at = then.hashes.findIndex((h, i) => h !== now.hashes[i]);
  assert.strictEqual(at, -1, `the match differs at hash ${at + 1} of ${then.hashes.length}`);
  for (const k of ['ticks', 'hashes', 'end', 'events']) assert.deepStrictEqual(now[k], then[k], k);
};

sideBySide(import.meta.url, jobs, j => (j.saved ? 'saved game goes on: ' : 'replay ') + j.name, j => {
  try {
    if (j.saved) { same(resume(j.saved, byName[j.name]), j.saved); return {}; }
    const now = replay(byName[j.name]);
    same(now, byName[j.name]);
    assert.strictEqual(now.bot, null, 'the computer presses something else');
    return { got: now.got };
  } catch (e) { return { wrong: e.message }; }
}, r => {
  assert.ok(!r.wrong, r.wrong);
  (r.got || []).forEach(g => seen.add(g));
});
// the saved matches of golden.json still have the values from before the block sets had ids
if (isMainThread) test('a match saved before the block sets had ids loads', () => {
  for (const s of golden.legacy) {
    const [first, second] = E.BLOCK_SETS.map(set => set.id), match = load(s.match);
    assert.strictEqual(match.blocks, s.match.blocks === 'plain' ? first : second);
    assert.ok(match.players.every(p => p.motion.set === match.blocks && !('plain' in p.motion)));
  }
});
if (isMainThread) test('the replays show everything that must stay', () => {
  assert.deepStrictEqual(WANTED.filter(w => !seen.has(w)), []);
});
