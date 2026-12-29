// Checks the shape of a pull request against docs/WORKFLOW.md. GitHub gives HEAD, BASE and BODY.
import { execFileSync } from 'node:child_process';
import { badBranch, undocumented } from './checks.mjs';
const { HEAD = '', BASE = '', BODY = '', FROM = '' } = process.env, wrong = [];
// a big story has its own main, feat/<epic>/main: its sub-branches merge there, and it merges to main
const epic = /^feat\/([a-z0-9-]+)\/main$/.exec(BASE);
if (BASE !== 'main' && !(epic && HEAD.startsWith(`feat/${epic[1]}/`))) wrong.push(`"${BASE}" is not a branch to merge into: use main, or feat/<epic>/main from a branch of that epic`);
if (HEAD === 'main' || HEAD === 'beta' || HEAD.startsWith('beta-')) wrong.push(`"${HEAD}" is never merged: copy the work to a feature or fix branch`);
else if (badBranch(HEAD)) wrong.push(badBranch(HEAD));
if (!/#\d+/.test(BODY)) wrong.push('the description names no issue (Closes #12)');
if (/- \[ \]/.test(BODY)) wrong.push('the checklist is not finished');
if (FROM) {
  const changes = execFileSync('git', ['diff', '--name-status', `${FROM}...HEAD`], { encoding: 'utf8' }).split('\n').filter(Boolean);
  const what = undocumented(changes);
  if (what) wrong.push(what);
}
if (wrong.length) { console.error('This pull request breaks docs/WORKFLOW.md:\n- ' + wrong.join('\n- ')); process.exit(1); }
console.log('Pull request: fits the workflow.');
