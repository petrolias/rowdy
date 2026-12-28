// RELEASES.md: one row per release, newest first, written by tools/release.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addReleaseRow, releaseTime } from '../tools/release.mjs';

const table = '# Releases\n\n| Version | Released (UTC) | Tag | Pull request |\n|---|---|---|---|\n| 4.11.0 | 2026-12-28 21:46 | v4.11.0 | #92 old |\n';

test('a new release goes on top of the table', () => {
  const text = addReleaseRow(table, '4.12.0', '2026-12-29 10:05', '#103 feat: new');
  const rows = text.split('\n').filter(line => line.startsWith('| '));
  assert.equal(rows[0], '| Version | Released (UTC) | Tag | Pull request |');
  assert.equal(rows[1], '| 4.12.0 | 2026-12-29 10:05 | v4.12.0 | #103 feat: new |');
  assert.equal(rows[2], '| 4.11.0 | 2026-12-28 21:46 | v4.11.0 | #92 old |');
});

test('a version that is already in the log is refused', () => {
  assert.throws(() => addReleaseRow(table, '4.11.0', '2026-12-29 10:05', '#1 again'), /already has version 4.11.0/);
});

test('a pipe in the title does not break the table', () => {
  const text = addReleaseRow(table, '4.12.0', '2026-12-29 10:05', '#1 a | b');
  assert.ok(text.includes('| #1 a / b |'));
});

test('a file without a table is refused', () => {
  assert.throws(() => addReleaseRow('# Releases\n', '4.12.0', 'x', '#1 y'), /no table/);
});

test('the time is UTC, to the minute', () => {
  assert.equal(releaseTime(new Date('2026-12-28T22:26:49Z')), '2026-12-28 22:26');
});

test('the committed RELEASES.md has the table header', () => {
  const file = readFileSync(new URL('../RELEASES.md', import.meta.url), 'utf8');
  assert.ok(file.includes('|---|---|---|---|\n'));
});
