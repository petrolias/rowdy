// Checks the shape of a pull request against docs/WORKFLOW.md. GitHub gives HEAD, BASE and BODY.
const { HEAD = '', BASE = '', BODY = '' } = process.env, wrong = [];
const allowed = { develop: /^(feature|hotfix|release)\/.+|^main$/, main: /^(release|hotfix)\/.+/ };
if (!allowed[BASE]) wrong.push(`"${BASE}" is not a branch to merge into: use develop, or main for a release or hotfix`);
else if (!allowed[BASE].test(HEAD)) wrong.push(`"${HEAD}" may not go into ${BASE}`);
if (/^(feature|hotfix|release)\//.test(HEAD) && !/^((feature|hotfix)\/\d+-[a-z0-9-]+|release\/\d+\.\d+\.\d+)$/.test(HEAD))
  wrong.push(`"${HEAD}" is not named feature/<issue>-<name>, hotfix/<issue>-<name> or release/<version>`);
if (/^(feature|hotfix)\//.test(HEAD) && !/#\d+/.test(BODY)) wrong.push('the description names no issue (Closes #12)');
if (/- \[ \]/.test(BODY)) wrong.push('the checklist is not finished');
if (wrong.length) { console.error('This pull request breaks docs/WORKFLOW.md:\n- ' + wrong.join('\n- ')); process.exit(1); }
console.log('Pull request: fits the workflow.');
