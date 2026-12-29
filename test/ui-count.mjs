// Usage counts: a normal build makes no request at all; a VERCEL build reports four bare paths. node test/ui-count.mjs
import { execFileSync } from 'node:child_process';
import { chromium, root, page_url, toCards, pastCards } from './ui-lib.mjs';
const build = (vercel) => {
  const env = { ...process.env };
  delete env.VERCEL;
  if (vercel) env.VERCEL = '1';
  execFileSync('node', [root + 'build.mjs'], { env });
};
let fails = 0, passes = 0;
const ok = (c, msg) => { if (c) passes++; else { fails++; console.log('FAIL', msg); } };
const b = await chromium.launch();

async function session() {
  const ctx = await b.newContext({ viewport: { width: 1000, height: 700 } });
  const page = await ctx.newPage();
  const requests = [], errs = [], calls = [];
  await pastCards(page);
  page.on('request', (r) => { if (!r.url().startsWith('data:') && r.url() !== page_url) requests.push(r.url()); });
  page.on('pageerror', (e) => errs.push(e.message));
  await page.exposeFunction('__va', (...a) => calls.push(a));
  await page.addInitScript(() => { window.va = (...a) => window.__va(...a); });
  await page.addInitScript(() => localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, players: 2, solo: false, seen: ['battle'] })));
  await page.goto(page_url);
  await toCards(page, { blocks: 'bricks' });
  await page.locator('.card.skills [data-act=close]').click(); // the skills, explained once
  await page.locator('#bar .start').waitFor();
  await page.waitForTimeout(3200); // the welcome
  await page.keyboard.press('KeyW'); await page.keyboard.press('ArrowUp');
  await page.waitForTimeout(3200);
  // seat 1 slams until it tops out, which ends a one-round match
  for (let i = 0; i < 80 && !(await page.locator('.card.match').count()); i++) {
    await page.keyboard.press('Enter'); await page.waitForTimeout(200);
  }
  ok(await page.locator('.card.match').count() === 1, 'match ends');
  await page.waitForTimeout(700);
  await page.locator('[data-act=rematch]').click();
  await page.waitForTimeout(200);
  await ctx.close();
  return { requests, errs, calls };
}

build(false);
let r = await session();
ok(!r.requests.length, 'normal build made requests: ' + r.requests);
ok(!r.errs.length, 'errors ' + r.errs);
build(true);
r = await session();
const paths = r.calls.map((c) => c[0] === 'pageview' && c[1].path === c[1].route && Object.keys(c[1]).length === 2 ? c[1].path : 'BAD ' + JSON.stringify(c));
ok(JSON.stringify(paths) === JSON.stringify(['/', '/play/battle/2-players-keys', '/finished/battle', '/rematch']), 'paths ' + JSON.stringify(paths));
ok(r.requests.every((u) => u.endsWith('/_vercel/insights/script.js')), 'only the insights script: ' + r.requests);
console.log('requests in the VERCEL build:', r.requests);
build(false);
await b.close();
console.log(`${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
