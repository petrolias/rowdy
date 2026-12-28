// Runs the slow cases of one test file side by side, each in its own thread, so a full run is short.
// Same cases, same seeds, same checks as one after the other. A test file must hold nothing but these cases.
import { test } from 'node:test';
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';

let free = availableParallelism();
const waiting = [];
async function thread(url, at) {
  if (free) free--; else await new Promise(go => waiting.push(go));
  try {
    return await new Promise((done, fail) => {
      const w = new Worker(new URL(url), { workerData: at });
      w.once('message', done); w.once('error', fail);
      w.once('exit', code => fail(new Error('a test thread stopped with code ' + code)));
    });
  } finally { const next = waiting.shift(); if (next) next(); else free++; }
}

// url: import.meta.url of the test file. run(case) returns what `gather` needs from it.
export function sideBySide(url, cases, name, run, gather = () => {}) {
  if (!isMainThread) { parentPort.postMessage(run(cases[workerData])); return; }
  cases.forEach((c, at) => {
    const result = thread(url, at);
    result.catch(() => {}); // the test below reports it
    test(name(c), async () => gather(await result));
  });
}
