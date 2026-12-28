import { chromium, open, toCards } from './ui-lib.mjs';
const b = await chromium.launch();
const { page } = await open(b, 1280, 720);
await toCards(page, { players: 2, game: 'battle', blocks: 'bricks' });
await page.locator('#bar .start').click();
await page.evaluate(() => window.__rowdy.tick(200));
console.log(await page.evaluate(() => [...document.querySelectorAll('.head')].map(h => [h.className, h.clientWidth, h.clientHeight, h.scrollWidth, h.scrollHeight, h.parentNode.className, h.innerText.replace(/\n/g,' '), [...h.querySelectorAll('.r1,.r2')].map(r => [r.clientWidth, r.scrollWidth])])));
await b.close();
