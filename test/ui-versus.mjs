// the VS card: up after Start against a neighbour, gone by itself or with a key, and never alone
import { chromium, page_url, toCards } from './ui-lib.mjs';
const b = await chromium.launch();
let bad = 0;
const ok = (c, t) => { if (!c) { bad++; console.log('FAIL ' + t); } };
const page = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
page.on('pageerror', e => { bad++; console.log('FAIL ' + e.message); });
await page.addInitScript(() => { window.__ROWDY_TEST__ = true; window.__ROWDY_SKITS__ = true; });
await page.goto(page_url);
// the real way in, from Home to Start
const start = async c => {
  await page.goto(page_url);
  await page.waitForFunction(() => window.__rowdy);
  await toCards(page, c);
};
const card = page.locator('#skit .versus');
await start({ players: 2, game: 'coop', blocks: 'rowdy' });
ok(await page.locator('#skit .versus.team .vs-heart').count() === 1, 'no team card with a heart');
await start({ players: 2, game: 'battle', blocks: 'rowdy' });
ok(await card.count() === 1, 'no card against a neighbour');
ok(await page.locator('#skit .versus.team').count() === 0, 'a team card against a neighbour');
await card.waitFor({ state: 'detached', timeout: 4000 });
await start({ players: 2, game: 'battle', blocks: 'rowdy' });
await card.dispatchEvent('pointerdown');
ok(await card.count() === 0, 'a tap does not skip it');
await start({ players: 2, game: 'battle', blocks: 'rowdy' });
await page.keyboard.press('w');
await card.waitFor({ state: 'detached', timeout: 800 });
await page.evaluate(() => localStorage.setItem('rowdy.v1', JSON.stringify({ solo: true, cpu: 'none' })));
await start({ players: 1, blocks: 'rowdy' });
ok(await card.count() === 0, 'a card alone');
await b.close();
console.log(bad ? bad + ' FAILED' : 'versus: all ok');
process.exit(bad ? 1 : 0);
