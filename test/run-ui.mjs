// node test/run-ui.mjs: every browser test, a few at a time. Stops with an error if one of them fails.
import { spawn } from 'node:child_process';
import { readdirSync, mkdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
const here = new URL('./', import.meta.url).pathname, skip = /ui-lib|ui-shots|run-ui|theme-shot|\.test\.mjs|board\.mjs/;
const ALONE = ['ui-count.mjs']; // it rebuilds the page the others are reading
const AT_ONCE = Number(process.env.UI_JOBS) || Math.max(1, availableParallelism() - 1);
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
const all = readdirSync(here).filter(f => /^(ui|qa)-.*\.mjs$/.test(f) && !skip.test(f)).sort();
const queue = all.filter(f => !ALONE.includes(f));
await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (queue.length) await run(queue.shift()); }));
for (const f of all.filter(f => ALONE.includes(f))) await run(f);
process.exit(bad ? 1 : 0);
