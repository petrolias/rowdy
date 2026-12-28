// The version robot: which number rises, what the changelog says, and what counts as documents only.
import { test } from 'node:test';
import assert from 'node:assert';
import { addChangelogEntry, bumpVersion, isDocsOnly, playerChanges, setVersion } from '../tools/release.mjs';

test('feat: raises the middle number, anything else the last one', () => {
  assert.strictEqual(bumpVersion('4.6.0', 'feat: a new character'), '4.7.0');
  assert.strictEqual(bumpVersion('4.6.0', 'fix: a crash'), '4.6.1');
  assert.strictEqual(bumpVersion('4.6.9', 'feat: a new character'), '4.7.0');
  assert.throws(() => bumpVersion('4.6', 'fix: a crash'), /MAJOR\.MINOR\.PATCH/);
});

test('documents only means Markdown and docs/', () => {
  assert.strictEqual(isDocsOnly(['README.md', 'docs/WORKFLOW.md']), true);
  assert.strictEqual(isDocsOnly(['docs/WORKFLOW.md', 'src/ui/home.js']), false);
  assert.strictEqual(isDocsOnly([]), false);
});

test('the changelog entry comes from What changes for the player', () => {
  const body = [
    'Closes #53',
    '',
    '**What changes for the player**',
    '- A new character, Klak.',
    '- Diva is now Rita',
    '  and chooses again.',
    '',
    '**How it was checked**',
    'npm test',
    '',
    '- [x] `npm test` passes',
  ].join('\n');
  assert.deepStrictEqual(playerChanges(body, 'feat: Klak'), [
    'A new character, Klak.',
    'Diva is now Rita and chooses again.',
  ]);
  assert.deepStrictEqual(playerChanges('', 'fix: the clock stops'), ['The clock stops.']);
});

test('the new entry goes above the old versions', () => {
  const changelog = '# What has been built\n\nIntro.\n\n## 4.6.0\n- Klak is new.\n';
  assert.strictEqual(
    addChangelogEntry(changelog, '4.6.1', ['The clock stops.']),
    '# What has been built\n\nIntro.\n\n## 4.6.1\n- The clock stops.\n\n## 4.6.0\n- Klak is new.\n',
  );
  assert.throws(() => addChangelogEntry(changelog, '4.6.0', ['Again.']), /already has/);
});

test('package.json and package-lock.json get the same version', () => {
  assert.strictEqual(JSON.parse(setVersion('{"version":"4.6.0"}', '4.6.1')).version, '4.6.1');
  const lock = JSON.parse(setVersion('{"version":"4.6.0","packages":{"":{"version":"4.6.0"}}}', '4.6.1'));
  assert.deepStrictEqual([lock.version, lock.packages[''].version], ['4.6.1', '4.6.1']);
});
