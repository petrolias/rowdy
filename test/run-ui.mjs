// node test/run-ui.mjs: every browser test, a few at a time. Stops with an error if one of them fails.
// node test/run-ui.mjs 1/4: the first of four parts only. GitHub runs the parts on four machines.
import { spawn } from 'node:child_process';
import { readdirSync, mkdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
const here = new URL('./', import.meta.url).pathname, skip = /ui-lib|ui-shots|run-ui|theme-shot|\.test\.mjs|board\.mjs/;
// qa-realtime times real matches, so the machine must be quiet
const ALONE = ['qa-realtime.mjs'];
// The tests mostly wait for the page, so more of them than there are cores is fine (GitHub gives us 2).
const AT_ONCE = Number(process.env.UI_JOBS) || Math.max(4, availableParallelism() - 1);
// About how many seconds each takes, so the parts get an equal share. A file not named here counts as 20.
// qa-realtime runs alone while the other places wait, so it counts for more than its own seconds.
const COST = { 'qa-realtime.mjs': 150, 'ui-welcome.mjs 1280': 40, 'ui-welcome.mjs 390': 40, 'ui-welcome.mjs 844': 40, 'ui-welcome.mjs match': 15, 'ui-lang.mjs': 65, 'qa-panels.mjs': 60, 'ui-e2e.mjs': 55, 'ui-screens.mjs': 45,
  'ui-friends.mjs': 40, 'qa-nasty.mjs': 35, 'ui-album.mjs': 20, 'ui-rewards.mjs': 15, 'ui-pads.mjs': 20, 'ui-match.mjs': 15, 'ui-solo.mjs': 15, 'ui-tour.mjs': 12,
  'ui-plug.mjs': 10, 'qa-shots.mjs': 10, 'ui-skills.mjs': 6, 'ui-offline.mjs': 2, 'ui-layout.mjs': 1 };
const cost = f => COST[f] ?? 20;
// a long test that can run in parts: each part is its own job, with the part as its argument
const SPLIT = { 'ui-welcome.mjs': ['1280', '390', '844', 'match'] };
mkdirSync('/tmp/h', { recursive: true });
let bad = 0;
const run = f => new Promise(done => {
  const [file, ...args] = f.split(' ');
  const p = spawn('node', [here + file, ...args], { timeout: 900000 });
  let text = '';
  p.stdout.on('data', d => { text += d; });
  p.stderr.on('data', d => { text += d; });
  p.on('close', code => {
    const out = text.trim().split('\n');
    if (code !== 0) { bad++; console.log(`FAILED ${f}\n  ` + out.filter(l => /FAIL|rror/.test(l)).concat(out.slice(-2)).slice(0, 20).join('\n  ')); }
    else console.log(`ok     ${f}: ${out.at(-1).slice(0, 120)}`);
    done();
  });
});
// UI_ONLY names the test files to run (tools/screens-needed.mjs); without it, all of them
const only = (process.env.UI_ONLY || '').split(' ').filter(Boolean);
const all = readdirSync(here).filter(f => /^(ui|qa)-.*\.mjs$/.test(f) && !skip.test(f) && (!only.length || only.includes(f))).sort()
  .flatMap(f => SPLIT[f] ? SPLIT[f].map(part => `${f} ${part}`) : [f]);
const [part, parts] = (process.argv[2] || '1/1').split('/').map(Number);
if (!(part >= 1 && part <= parts)) throw new Error('which part? e.g. node test/run-ui.mjs 1/4');
// each one, longest first, goes to the part that has the least so far
const load = Array(parts).fill(0), deal = new Map();
for (const f of [...all].sort((a, z) => cost(z) - cost(a))) { const p = load.indexOf(Math.min(...load)); load[p] += cost(f); deal.set(f, p); }
const mine = [...deal.keys()].filter(f => deal.get(f) === part - 1);
const queue = mine.filter(f => !ALONE.includes(f));
await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (queue.length) await run(queue.shift()); }));
for (const f of mine.filter(f => ALONE.includes(f))) await run(f);
process.exit(bad ? 1 : 0);
