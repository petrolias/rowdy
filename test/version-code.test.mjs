import { test } from 'node:test';
import assert from 'node:assert/strict';
import { versionCode } from '../tools/version-code.mjs';

test('the version code follows the version and always rises', () => {
  assert.equal(versionCode('4.49.0'), 4049000);
  assert.equal(versionCode('4.49.1'), 4049001);
  assert.ok(versionCode('4.50.0') > versionCode('4.49.999'));
  assert.ok(versionCode('5.0.0') > versionCode('4.999.999'));
});

test('no version code for a version that would break the order', () => {
  for (const bad of ['4.1000.0', '4.0.1000', '0.0.0', '2101.0.0', '4.49', 'v4.49.0']) {
    assert.throws(() => versionCode(bad), bad);
  }
});
