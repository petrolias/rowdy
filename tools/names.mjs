// Finds names nobody defines, and screen files that need a file loaded after them. tools/guard.mjs runs both.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { scripts, page } from '../src/files.mjs';

const root = fileURLToPath(new URL('../src/', import.meta.url));
const PAGE = 'ui/screens-joined.js';
// TypeScript's codes for "there is no such name"; its other complaints need type notes we do not write
const NO_NAME = [2304, 2552, 2662, 2663, 18004];

// `sources` is a list of [name, code]: plain scripts that share one global scope, as in the page
function load(sources) {
  const files = new Map(sources.map(([name, code]) => ['/' + name, code]));
  const options = { allowJs: true, checkJs: true, noEmit: true, target: ts.ScriptTarget.ES2022, lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'], types: [] };
  const host = ts.createCompilerHost(options), fromDisk = { file: host.getSourceFile, has: host.fileExists, text: host.readFile };
  host.getSourceFile = (name, ...rest) => files.has(name) ? ts.createSourceFile(name, files.get(name), options.target, true) : fromDisk.file.call(host, name, ...rest);
  host.fileExists = name => files.has(name) || fromDisk.has.call(host, name);
  host.readFile = name => files.get(name) ?? fromDisk.text.call(host, name);
  return ts.createProgram([...files.keys()], options, host);
}

// The screen files are one function in the page. `parts` is [name, code] in load order.
function join(parts) {
  let code = '(function () {\n';
  const at = [];
  for (const [name, part] of parts) { at.push([code.length, name]); code += part + '\n'; }
  const fileAt = pos => at.filter(a => a[0] <= pos).pop()?.[1];
  return { code: code + '})();\n', fileAt };
}

// -> ["<file>:<line>: <what TypeScript says>"]
export function unknownNames(sources, parts = []) {
  const joined = join(parts), program = load([...sources, ...(parts.length ? [[PAGE, joined.code]] : [])]);
  return program.getSourceFiles().flatMap(sf => program.getSemanticDiagnostics(sf))
    .filter(d => NO_NAME.includes(d.code))
    .map(d => {
      const line = d.file.getLineAndCharacterOfPosition(d.start).line;
      let file = d.file.fileName.slice(1), at = line + 1;
      if (file === PAGE) {
        file = joined.fileAt(d.start);
        const start = parts.findIndex(p => p[0] === file);
        at = line - parts.slice(0, start).reduce((n, p) => n + p[1].split('\n').length, 1) + 1;
      }
      return `${file}:${at}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`;
    });
}

// Every "a uses a name of b" where b loads after a: without these there can be no circle of files. -> ["a > b"]
export function backward(parts) {
  const joined = join(parts), program = load([[PAGE, joined.code]]), checker = program.getTypeChecker();
  const source = program.getSourceFile('/' + PAGE), order = parts.map(p => p[0]), found = new Set();
  const outer = source.statements[0].expression.expression.expression; // (function () { ... })()
  const shared = declaration => ts.findAncestor(declaration.parent, ts.isFunctionLike) === outer;
  const walk = node => {
    if (ts.isIdentifier(node)) {
      const symbol = ts.isShorthandPropertyAssignment(node.parent) && node.parent.name === node
        ? checker.getShorthandAssignmentValueSymbol(node.parent) : checker.getSymbolAtLocation(node);
      const made = symbol?.valueDeclaration;
      // only the names every screen file sees: those made directly in the one function
      if (made && made.getSourceFile() === source && shared(made)) {
        const user = joined.fileAt(node.getStart()), owner = joined.fileAt(made.getStart());
        if (order.indexOf(owner) > order.indexOf(user)) found.add(`${user} > ${owner}`);
      }
    }
    ts.forEachChild(node, walk);
  };
  walk(source);
  return [...found].sort();
}

// the repository: what the guard asks
const read = name => readFileSync(root + name, 'utf8');
export const realParts = () => page.map(f => [f, read(f)]);
export const realSources = () => [...scripts.filter(f => f.endsWith('.js')).map(f => [f, read(f)]),
  ['globals.d.ts', readFileSync(new URL('globals.d.ts', import.meta.url), 'utf8')]];
