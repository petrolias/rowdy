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

test('demo is only moved forward to main', () => {
  const moves = files.flatMap(name => pushLines(read(name)).filter(line => /refs\/heads\/demo\b|:demo\b/.test(line)).map(line => [name, line]));
  assert.equal(moves.length, 1);
  assert.equal(moves[0][0], 'check.yml');
  assert.doesNotMatch(moves[0][1], /--force|-f\b|\+\$/);
});
