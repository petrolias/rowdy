// Phones on one Wi-Fi: three separate devices start a game by its pictures and play it, and their windows stay the same.
// The relay is the real server/hub.mjs; the browser's WebSocket is wired straight to it.
import { readFileSync, mkdirSync } from 'node:fs';
import { chromium, root, pastCards, choose } from './ui-lib.mjs';
import { createHub } from '../server/hub.mjs';

const hub = createHub(), sent = [], html = readFileSync(root + 'build/index.html', 'utf8');
let bad = 0, checks = 0;
const ok = (yes, what) => { checks++; if (!yes) { bad++; console.log('FAIL ' + what); } };
mkdirSync('/tmp/h', { recursive: true });
const browser = await chromium.launch();

// skits: the funny scenes and the card before a match, left out unless a check looks at them
async function device(w, h, touch, skits) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
  const page = await ctx.newPage(), errs = [];
  await pastCards(page);
  page.on('pageerror', e => errs.push(e.message));
  await page.route('http://rowdy.test/**', r => r.fulfill({ contentType: 'text/html', body: html }));
  await page.routeWebSocket(/\/together$/, ws => {
    const line = hub.connect('1.2.3.4', t => ws.send(t));
    ws.onMessage(m => { sent.push(String(m)); line.message(m); });
    ws.onClose(() => line.close());
  });
  await page.addInitScript(on => { window.__ROWDY_TEST__ = true; window.__ROWDY_SKITS__ = on; }, !!skits);
  await page.goto('http://rowdy.test/');
  return { ctx, page, errs };
}
const state = d => d.page.evaluate(() => window.__rowdy.state());
const wait = (d, fn, arg) => d.page.waitForFunction(fn, arg, { timeout: 20000 });

for (const game of ['battle', 'coop']) {
  sent.length = 0;
  const a = await device(390, 780, true, true), b = await device(844, 390, true, true), c = await device(1280, 720, false, true);
  await a.page.locator('#openFriends').tap();
  const code_ = () => a.page.locator('.home-code').getAttribute('data-url');
  ok(await code_() === 'http://rowdy.test/', game + ': the code holds the address of the site');
  await a.page.locator('[data-place=store]').tap();
  ok(/play\.google\.com\/store\/apps\/details\?id=app\.rowdy\.game$/.test(await code_()), game + ': or the app’s page in the store');
  await a.page.locator('[data-act=host]').tap();
  const code = await a.page.locator('.code.big').getAttribute('data-code');
  // one finds it in the list, the other taps the three pictures
  await b.page.locator('#openFriends').tap();
  await b.page.locator('[data-act=join]').tap();
  await b.page.locator(`[data-room="${code}"]`).tap();
  await c.page.locator('#openFriends').click();
  await c.page.locator('[data-act=join]').click();
  for (const n of code) await c.page.locator(`[data-face="${n}"]`).click();
  await wait(a, () => document.querySelectorAll('.crowd .face').length === 3);
  ok(!await a.page.locator('.card.friends .games').count(), game + ': the card with the code shows no choices');
  await a.page.locator('[data-act=next]').tap();
  await a.page.locator('[data-act=code]').tap();
  ok(await a.page.locator('.code.big').getAttribute('data-code') === code, game + ': the arrow goes back to the code');
  await a.page.locator('[data-act=next]').tap();
  ok(!await a.page.locator('[data-act=go]').count(), game + ': no start button under the cards');
  await a.page.screenshot({ path: `/tmp/h/friends-lobby-${game}.png` });
  await choose(a.page, 'game', game, 'tap');
  for (const d of [a, b, c]) await wait(d, () => document.querySelector('#skit .versus'));
  for (const d of [a, b, c]) ok(await d.page.locator('#skit .versus.team').count() === (game === 'coop' ? 1 : 0), game + ': every device shows its card');
  for (const d of [a, b, c]) await wait(d, () => window.__rowdy.state().screen === 'play');

  // each one moves their own piece, and everybody sees it
  const x = async (d, p) => (await state(d)).match.players[p].piece?.x;
  const before = await x(a, 1);
  await b.page.evaluate(() => { const e = document.querySelector('.mod.p1 .pad'); e.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 7, clientX: 0, clientY: e.getBoundingClientRect().top + 5, bubbles: true })); });
  await b.page.waitForTimeout(150);
  await b.page.evaluate(() => document.querySelector('.mod.p1 .pad').dispatchEvent(new PointerEvent('pointerup', { pointerId: 7, bubbles: true })));
  await a.page.waitForTimeout(400);
  ok(await x(a, 1) < before, game + ': a guest’s press moves their piece on the starter’s device');
  for (const d of [a, b, c]) await d.page.keyboard.press('ArrowDown');
  await a.page.waitForTimeout(2500);
  await a.page.screenshot({ path: `/tmp/h/friends-a-${game}.png` });
  await b.page.screenshot({ path: `/tmp/h/friends-b-${game}.png` });
  await c.page.screenshot({ path: `/tmp/h/friends-c-${game}.png` });

  // a device that differs gets the starter's match again; until then nobody needed it
  const asked = () => sent.filter(t => t.includes('"k":"off"')).length;
  ok(!asked(), game + ': nobody was off');
  await c.page.evaluate(() => { const m = window.__rowdy.state().match; m.players[0].stats.sent += 7; window.__rowdy.load(m); });
  await wait(c, () => window.__rowdy.state().match.players[0].stats.sent === 0);
  ok(asked() === 1, game + ': the device that was off asked once, and got the match back');
  await a.page.waitForTimeout(1500);
  ok(asked() === 1, game + ': and then it matched again');

  // the starter stands still: the others reach the same tick and the same match
  await a.page.evaluate(() => window.__rowdy.manual(true));
  await a.page.waitForTimeout(600);

  const main = await state(a);
  for (const d of [b, c]) {
    const tick = main.match.tick;
    await wait(d, t => window.__rowdy.state().match.tick >= t - 2, tick);
    const other = await state(d);
    const same = await d.page.evaluate(([m, n]) => m.tick !== n.tick || RowdyEngine.hash(m) === RowdyEngine.hash(n), [main.match, other.match]);
    ok(main.match.tick - other.match.tick <= 2 && same, `${game}: same match at tick ${main.match.tick} / ${other.match.tick}`);
  }

  // the starter leaves: the others are told and go home
  await a.page.locator('.btn.back').tap();
  await a.page.locator('[data-act=yes]').tap();
  await wait(a, () => window.__rowdy.state().screen === 'setup');
  await a.ctx.close();
  for (const d of [b, c]) {
    await wait(d, () => window.__rowdy.state().screen === 'setup');
    ok(await d.page.locator('.card.friends .note').count() === 1, game + ': told that the game has ended');
  }
  for (const d of [b, c]) ok(!d.errs.length, game + ': no errors ' + d.errs.join(' | '));
  await b.ctx.close(); await c.ctx.close();
}
// whole match: rounds follow each other, it ends for both, and the starter deals a rematch
{
  const a = await device(1280, 720, false), b = await device(1280, 720, false);
  await a.page.locator('#openFriends').click();
  await a.page.locator('[data-act=host]').click();
  const code = await a.page.locator('.code.big').getAttribute('data-code');
  await b.page.locator('#openFriends').click();
  await b.page.locator('[data-act=join]').click();
  await b.page.locator(`[data-room="${code}"]`).click();
  await wait(a, () => document.querySelectorAll('.crowd .face').length === 2);
  await a.page.locator('[data-act=next]').click();
  await choose(a.page, 'game', 'battle', 'click');
  // the guest slams everything down until the match is over
  for (let i = 0; i < 1500 && (await state(a)).screen !== 'matchEnd'; i++) {
    await b.page.keyboard.press('Enter');
    await b.page.waitForTimeout(60);
  }
  await wait(b, () => window.__rowdy.state().screen === 'matchEnd');
  const [x, y] = [await state(a), await state(b)];
  ok(x.wins.join() === '3,0' && y.wins.join() === '3,0', `both count the same rounds: ${x.wins} / ${y.wins}`);
  ok(x.scores.join() === y.scores.join(), 'both count the same score');
  ok(await b.page.locator('[data-act=rematch]').count() === 0, 'a guest has no Rematch button');
  await a.page.waitForTimeout(800);
  await a.page.locator('[data-act=rematch]').click();
  for (const d of [a, b]) await wait(d, () => window.__rowdy.state().screen === 'play' && window.__rowdy.state().wins.join() === '0,0');
  ok(true, 'rematch starts on both');
  ok(!a.errs.length && !b.errs.length, 'no errors ' + [...a.errs, ...b.errs].join(' | '));
  await a.ctx.close(); await b.ctx.close();
}
await browser.close();
console.log(`friends: ${checks} checks, ${bad} failed`);
process.exit(bad ? 1 : 0);
