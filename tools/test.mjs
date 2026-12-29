// npm test. The branch demo builds without tests: it is main, which ran them, and it is only for trying (FLAGS.md).
import { execSync } from 'node:child_process';
if (process.env.WORKERS_CI_BRANCH === 'demo') console.log('demo: no tests');
else {
  try { execSync('node tools/guard.mjs && node --test --test-reporter=dot test/*.test.mjs', { stdio: 'inherit', env: { ...process.env, FUZZ: '5' } }); }
  catch (e) { process.exit(e.status || 1); }
}
