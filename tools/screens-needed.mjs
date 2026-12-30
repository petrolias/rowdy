// Do the screen tests need to run for these changed files?
// They are the slow part of a pull request check, so they run only when a
// file can change what the player sees or touches. Words count: a long
// translation can break a layout. A path we do not know counts as UI,
// so the screens run when in doubt. The check job always runs.
//
// Some changes need only a few of them: translations, the server, one screen test.
//
// In the workflow: git diff --name-only BASE...HEAD | node tools/screens-needed.mjs
// It prints ui=true or ui=false, and only=<test files> (empty: all of them), for $GITHUB_OUTPUT.

const UI = [
  /^\.github\/workflows\/check\.yml$/,
  /^build\.mjs$/,
  /^package(-lock)?\.json$/,
  /^tools\/screens-needed\.mjs$/,
  /^art\//,
  /^src\/(shell\.html|files\.mjs)$/,
  /^src\/(ui|styles|drawing|graphics|effects|friends|platforms|characters|themes|lang)\//,
  /^src\/core\/(input|lang)\.js$/,
  /^src\/(skills|modes|mechanics)\/[^/]+\/(look\.js|words\.json)$/,
  /^src\/themes\/[^/]+\/words\.json$/,
  /^test\/(run-ui|ui-[^/]+|qa-[^/]+)\.mjs$/,
];

// Files that cannot change a screen: documents, game rules, tools, the
// server, and the tests that are not screen tests.
const NOT_UI = [
  /\.md$/,
  /^docs\//,
  /^\.claude\//,
  /^\.githooks\//,
  /^\.github\/workflows\/(?!check\.yml$)/,
  /^wrangler\.jsonc$/,
  /^\.gitignore$/,
  /^platforms-extra\//,
  /^tools\//,
  /^src\/(balance|blocks|computer)\//,
  /^src\/core\/(board|engine|falling|junk|mechanics|pieces|pocket|sound|music)\.js$/,
  /^src\/(skills|modes|mechanics)\/(_list\.js|[^/]+\/rules\.js)$/,
  /^test\//,
];

export const isUiPath = path =>
  UI.some(rule => rule.test(path)) || !NOT_UI.some(rule => rule.test(path));

export const screensNeeded = paths => paths.some(isUiPath);

// The paths that need only some of the tests. Anything else needs all of them.
const SOME = [
  // translations, not English: the tests that choose another language
  [/^src\/lang\/(?!en\.)[^/]+\.js$/, () => ['ui-lang.mjs', 'ui-screens.mjs', 'ui-skills.mjs']],
  [/^server\//, () => ['ui-friends.mjs']],
  // a screen test itself; the shared ones (ui-lib, run-ui) are not here
  [/^test\/(?!ui-lib\.)((?:ui|qa)-[^/]+\.mjs)$/, match => [match[1]]],
];

// The test files to run for these changed files; empty means all of them.
export function screensToRun(paths) {
  const only = new Set();
  for (const path of paths.filter(isUiPath)) {
    const rule = SOME.find(([pattern]) => pattern.test(path));
    if (!rule) return [];
    for (const test of rule[1](path.match(rule[0]))) only.add(test);
  }
  return [...only].sort();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let text = '';
  process.stdin.setEncoding('utf8');
  for await (const chunk of process.stdin) text += chunk;
  const paths = text.split('\n').map(line => line.trim()).filter(Boolean);
  console.log(`ui=${screensNeeded(paths)}`);
  console.log(`only=${screensToRun(paths).join(' ')}`);
}
