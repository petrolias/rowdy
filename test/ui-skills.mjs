// The skills: the help screen from Home, and the new skills explained before a game starts.
import { chromium, page_url, root } from './ui-lib.mjs';
let pass = 0, fail = 0;
const ok = (v, what) => { if (v) pass++; else { fail++; console.log('FAIL', what); } };
const b = await chromium.launch();
const state = page => page.evaluate(() => __rowdy.state());
// put skills into pockets the way the game does: rows with skills in them are cleared by a bomb
const win = (page, p, ids) => page.evaluate(([p, ids]) => {
  const m = __rowdy.state().match, q = m.players[p], W = RowdyEngine.W, y = RowdyEngine.H - 1;
  q.pocket = ['bomb'];
  for (let x = 0; x < W; x++) q.board[y * W + x] = RowdyEngine.CELL.JUNK;
  ids.forEach((id, x) => { q.goods[y * W + x] = id; });
  __rowdy.load(m);
  __rowdy.tick(1); // let go of the item key
  __rowdy.tick(1);
}, [p, ids]);
const useBomb = async page => {
  await page.locator('.mod.p0 .slot').first().dispatchEvent('pointerdown', { button: 0 });
  await page.evaluate(() => __rowdy.tick(2));
};

for (const [w, h, touch, lang] of [[390, 700, true, 'en'], [1280, 720, false, 'el'], [844, 390, true, 'de']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, deviceScaleFactor: touch ? 2 : 1 });
  const page = await ctx.newPage(), errs = [];
  page.on('console', m => { if (/error|warning/.test(m.type())) errs.push(m.text()); });
  page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(l => {
    window.__ROWDY_TEST__ = true; window.__ROWDY_HOWTO__ = true;
    if (!localStorage.getItem('rowdy.v1')) localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, lang: l }));
  }, lang);
  await page.goto(page_url); await page.waitForTimeout(150);
  const tag = `${w}x${h} ${lang}`;
  await page.screenshot({ path: `/tmp/h/skills-home-${w}.png` });
  await page.locator('#openSkills').click();
  ok(await page.locator('.card.skills li svg').count() === 6, tag + ' six pictures');
  ok(await page.evaluate(() => [...document.querySelectorAll('.card.skills li p')].every(p => p.textContent.trim())), tag + ' six sentences');
  ok(await page.evaluate(() => { const c = document.getElementById('sheetCard'); return c.scrollWidth <= c.clientWidth; }), tag + ' nothing cut at the sides');
  await page.screenshot({ path: `/tmp/h/skills-screen-${w}.png` });
  await page.keyboard.press('Escape');
  ok(await page.evaluate(() => document.getElementById('sheet').hidden), tag + ' the screen closes');

  // before the first battle game: the skills of battle are explained, then the game starts
  await page.evaluate(() => { __rowdy.manual(true); });
  await page.locator('#quick').click();
  await page.waitForTimeout(200);
  ok(await page.locator('#sheet').isVisible() && await page.locator('.card.skills li').count() === 5, tag + ' five skills of battle explained before the game');
  ok((await state(page)).screen === 'setup', tag + ' the game has not started yet');
  await page.screenshot({ path: `/tmp/h/skills-before-${w}.png` });
  await page.locator('.card.skills button').filter({ hasText: 'Got it' }).click();
  await page.evaluate(() => __rowdy.tick(5));
  ok((await state(page)).screen === 'countdown' || (await state(page)).screen === 'play', tag + ' then the game starts');
  await page.evaluate(() => __rowdy.tick(200));
  await win(page, 0, ['rush', 'cloud']);
  await useBomb(page);
  ok(!(await state(page)).paused && await page.locator('.card.skill').count() === 0, tag + ' no card in the middle of a game');
  await page.evaluate(() => __rowdy.tick(20));
  ok(!(await state(page)).paused, tag + ' the game keeps going');
  // a later game on the same device: nothing new to explain, so it starts at once
  const stored = await page.evaluate(() => localStorage.getItem('rowdy.v1'));
  ok(['skill:rush', 'skill:cloud', 'skill:bomb'].every(x => JSON.parse(stored).seen.includes(x)), tag + ' kept on the device');
  await page.addInitScript(s => localStorage.setItem('rowdy.v1', s), stored);
  await page.reload(); await page.waitForTimeout(150);
  await page.locator('#quick').click();
  await page.waitForTimeout(200);
  ok(await page.locator('#sheet').isHidden(), tag + ' no explanation a second time after a reload');
  ok(errs.length === 0, `${tag}: no errors ${errs}`);
  await ctx.close();
}
await b.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
