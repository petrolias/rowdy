// node test/run-ui.mjs: every browser test, one after the other. Stops with an error if one of them fails.
import { spawnSync } from 'node:child_process';
import { readdirSync, mkdirSync } from 'node:fs';
const here = new URL('./', import.meta.url).pathname, skip = /ui-lib|ui-shots|run-ui|theme-shot|\.test\.mjs|board\.mjs/;
mkdirSync('/tmp/h', { recursive: true });
let bad = 0;
for (const f of readdirSync(here).filter(f => /^(ui|qa)-.*\.mjs$/.test(f) && !skip.test(f)).sort()) {
  const r = spawnSync('node', [here + f], { encoding: 'utf8', timeout: 600000 }), out = (r.stdout + r.stderr).trim().split('\n');
  if (r.status !== 0) { bad++; console.log(`FAILED ${f}\n  ` + out.filter(l => /FAIL|rror/.test(l)).concat(out.slice(-2)).slice(0, 20).join('\n  ')); }
  else console.log(`ok     ${f}: ${out.at(-1).slice(0, 120)}`);
}
process.exit(bad ? 1 : 0);
