// The rules of the GitHub actions that publish or deploy, checked from the workflow files.
// The rules are written in docs/agents/deploy.md, section "Rules for the GitHub actions".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../.github/workflows/', import.meta.url);
const read = name => readFileSync(new URL(name, dir), 'utf8');
const files = readdirSync(dir).filter(name => name.endsWith('.yml'));
const pushLines = text => text.split('\n').filter(line => /\bgit push\b/.test(line));

test('the beta action writes only to the two beta branches', () => {
  const text = read('beta-publish.yml');
  assert.match(text, /options: \[beta, beta-tassosk\]/);
  const pushes = pushLines(text);
  assert.equal(pushes.length, 1);
  assert.match(pushes[0], /refs\/heads\/\$TARGET"?$/);
});

test('the beta action refuses main', () => {
  assert.match(read('beta-publish.yml'), /"\$BRANCH" = main/);
});

test('the rollback action pushes nothing and deploys only version tags on main', () => {
  const text = read('rollback.yml');
  assert.equal(pushLines(text).length, 0);
  assert.match(text, /\^v\[0-9\]\+\\\.\[0-9\]\+\\\.\[0-9\]\+\$/);
  assert.match(text, /merge-base --is-ancestor "refs\/tags\/\$TAG" origin\/main/);
  assert.match(text, /wrangler deploy/);
});

test('the Android release action runs by hand or after a release, builds only the signed bundle, and uploads nothing', () => {
  const text = read('android-release.yml');
  assert.match(text, /^on:\n  workflow_dispatch:\n  workflow_call:/m);
  assert.doesNotMatch(text, /^  (push|pull_request|schedule):/m);
  assert.match(text, /bundleRelease/);
  assert.doesNotMatch(text, /assemble(Debug|Release)/);
  assert.equal(pushLines(text).length, 0);
  assert.doesNotMatch(text, /gh release|fastlane|publishReleaseBundle|google-play|play-publisher/i);
  for (const secret of ['ANDROID_UPLOAD_KEYSTORE_BASE64', 'ANDROID_UPLOAD_KEYSTORE_PASSWORD',
    'ANDROID_UPLOAD_KEY_ALIAS', 'ANDROID_UPLOAD_KEY_PASSWORD']) {
    assert.match(text, new RegExp(`secrets\\.${secret}\\b`), secret);
  }
  // the version code comes from the version, and an input never reaches a command directly
  assert.match(text, /tools\/version-code\.mjs/);
  assert.doesNotMatch(text, /run:[^\n]*\$\{\{ inputs\./);
});

test('a release builds the Android bundle of its own tag', () => {
  const text = read('check.yml');
  assert.match(text, /uses: \.\/\.github\/workflows\/android-release\.yml/);
  assert.match(text, /ref: v\$\{\{ needs\.release\.outputs\.version \}\}/);
  assert.match(text, /echo "version=\$version" >> "\$GITHUB_OUTPUT"/);
});

test('only the release robot in check.yml pushes to main, and it never forces', () => {
  for (const name of files) {
    const text = read(name);
    for (const line of pushLines(text)) {
      if (/HEAD:main\b|refs\/heads\/main\b|\s:main\b/.test(line)) {
        assert.equal(name, 'check.yml', `${name} pushes to main: ${line.trim()}`);
        assert.doesNotMatch(line, /--force|-f\b/, `${name} force-pushes main`);
      }
    }
  }
});

test('no workflow deletes a branch or a tag', () => {
  for (const name of files) {
    assert.doesNotMatch(read(name), /git push[^\n]*--delete|git push[^\n]*\s:refs\//, name);
  }
});

test('the rules are written in the deploy document', () => {
  const doc = readFileSync(new URL('../docs/agents/deploy.md', import.meta.url), 'utf8');
  assert.match(doc, /## Rules for the GitHub actions/);
});

test('the screen tests run only when the UI changes', () => {
  assert.match(read('check.yml'), /tools\/screens-needed\.mjs/);
});

test('a draft runs no screen tests, and they run when it is marked ready', () => {
  const text = read('check.yml');
  assert.match(text, /types: \[[^\]]*ready_for_review/);
  assert.match(text, /!github\.event\.pull_request\.draft/);
});

test('main does not test again the tree a pull request tested, and tests any other before the release', () => {
  const text = read('check.yml');
  assert.match(text, /actions\/artifacts\?name=tested-\$tree/);
  assert.match(text, /name: tested-\$\{\{ steps\.tree\.outputs\.tree \}\}/);
  assert.match(text, /needs\.check\.result == 'success' && needs\.screens\.result == 'success'/);
  assert.match(text, /needs\.seen\.outputs\.tested != 'true'/);
  assert.match(text, /release:\n    needs: \[check, screens\]/);
});
