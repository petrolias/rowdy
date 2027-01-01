// The Android version code of a version: 4.49.0 is 4049000. Google Play takes only a whole
// number that rises with every upload, so minor and patch must stay below 1000.
//   node tools/version-code.mjs   prints the code of the version in package.json
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function versionCode(version) {
  const parts = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!parts) throw new Error(`Not a version: ${version}`);
  const [major, minor, patch] = parts.slice(1).map(Number);
  const code = major * 1000000 + minor * 1000 + patch;
  // 2100000000 is the highest code Google Play takes
  if (minor > 999 || patch > 999 || code < 1 || code > 2100000000) throw new Error(`No version code for ${version}`);
  return code;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  console.log(versionCode(pkg.version));
}
