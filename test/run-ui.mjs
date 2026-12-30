// node test/run-ui.mjs: every browser test, a few at a time. Stops with an error if one of them fails.
// node test/run-ui.mjs 1/2: the first half only. GitHub runs the halves on two machines.
import { spawn } from 'node:child_process';
import { readdirSync, mkdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
const here = new URL('./', import.meta.url).pathname, skip = /ui-lib|ui-shots|run-ui|theme-shot|\.test\.mjs|board\.mjs/;
// qa-realtime times real matches, so the machine must be quiet
const ALONE = ['qa-realtime.mjs'];
// The tests mostly wait for the page, so more of them than there are cores is fine (GitHub gives us 2).
const AT_ONCE = Number(process.env.UI_JOBS) || Math.max(4, availableParallelism() - 1);
// the longest first, so that none of them is left running alone at the end
const LONG = ['qa-panels.mjs', 'ui-lang.mjs', 'ui-tour.mjs', 'qa-realtime.mjs', 'ui-welcome.mjs', 'ui-e2e.mjs'];
const rank = f => LONG.includes(f) ? LONG.indexOf(f) : LONG.length;
mkdirSync('/tmp/h', { recursive: true });
let bad = 0;
const run = f => new Promise(done => {
  const p = spawn('node', [here + f], { timeout: 900000 });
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
const all = readdirSync(here).filter(f => /^(ui|qa)-.*\.mjs$/.test(f) && !skip.test(f) && (!only.length || only.includes(f))).sort();
const [part, parts] = (process.argv[2] || '1/1').split('/').map(Number);
if (!(part >= 1 && part <= parts)) throw new Error('which part? e.g. node test/run-ui.mjs 1/2');
// dealt one by one, longest first, so every part gets its share of the long ones
const mine = [...all].sort((a, z) => rank(a) - rank(z)).filter((f, i) => i % parts === part - 1);
const queue = mine.filter(f => !ALONE.includes(f));
await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (queue.length) await run(queue.shift()); }));
for (const f of mine.filter(f => ALONE.includes(f))) await run(f);
process.exit(bad ? 1 : 0);
