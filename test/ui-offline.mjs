// The passport is stamped by a finished game, and the page from a web address plays with no network.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { chromium, root, open } from './ui-lib.mjs';

let passed = 0, failed = 0;
const ok = (what, yes) => { if (yes) passed++; else { failed++; console.log('FAIL ' + what); } };
const browser = await chromium.launch();

// ---- the passport
{
  const { ctx, page, errs } = await open(browser, 390, 780);
  const stamps = () => page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.passport') || '[]'));
  await page.locator('#openPassport').click();
  ok('a new passport has countries and no stamp', await page.locator('.passport li').count() > 10 && await page.locator('.passport li.stamped').count() === 0);
  await page.locator('#sheetCard .btn').click();
  const country = await page.evaluate(() => RowdyScenes.LIST.find(s => s.group === 'countries').id);
  await page.evaluate(id => localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, theme: id })), country);
  await page.reload();
  await page.locator('#quick').click();
  await page.evaluate(() => {
    const r = window.__rowdy; r.manual(true); r.tick(600);
    const m = r.state().match; m.players.forEach(p => { p.motion.doomed = true; }); r.load(m);
    for (let i = 0; i < 20000 && r.state().screen === 'play'; i++) r.tick(1);
  });
  ok('a finished game stamps its country', (await stamps()).join() === country);
  await page.reload();
  await page.locator('#openPassport').click();
  ok('the stamp shows', await page.locator('.passport li.stamped').count() === 1);
  ok('no errors with the passport: ' + errs.join(' | '), !errs.length);
  await ctx.close();
}

// ---- playing offline
{
  let mark = 'first', up = true;
  const server = createServer((req, res) => {
    if (!up) return req.socket.destroy();
    const file = req.url === '/sw.js' ? 'sw.js' : req.url === '/' ? 'index.html' : null;
    if (!file) { res.writeHead(404); return res.end(); }
    let body = readFileSync(root + 'build/' + file, 'utf8');
    if (file === 'index.html') body = body.replace('<body>', `<body data-mark="${mark}">`);
    res.writeHead(200, { 'content-type': file === 'sw.js' ? 'text/javascript' : 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    res.end(body);
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const { ctx, page, errs } = await open(browser, 390, 780, { url });
  const shown = () => page.evaluate(() => document.body.dataset.mark);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  ok('no errors online: ' + errs.join(' | '), !errs.length);
  mark = 'second';
  await page.reload();
  ok('with a network the newest page wins', await shown() === 'second');
  up = false;
  await page.reload();
  ok('with no network the kept page opens', await shown() === 'second');
  await page.locator('#waySolo').click();
  ok('and it can be played from there', await page.locator('#next').isVisible() || await page.locator('#step').isVisible());
  await ctx.close();
  server.close();
}

await browser.close();
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
