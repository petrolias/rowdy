// The skills: the help screen from Home, and the card the first time a skill is got.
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

  const start = () => page.evaluate(t => {
    __rowdy.manual(true);
    __rowdy.start({ players: 2, solo: false, kind: t ? 'touch' : 'keys', mode: 'battle', blocks: 'all', theme: 'city', rounds: 1 });
    document.querySelector('#bar .start').dispatchEvent(new MouseEvent('click', { detail: 0 }));
    __rowdy.tick(200);
  }, touch);
  await start();
  await win(page, 0, ['rush', 'cloud']);
  await useBomb(page);
  ok((await state(page)).paused && await page.locator('.card.skill').count() === 1, tag + ' a card comes up');
  const before = JSON.stringify((await state(page)).match);
  await page.evaluate(() => __rowdy.tick(20));
  await page.locator('.card.skill .btn').click(); // too soon: a tap meant for the game
  ok((await state(page)).paused, tag + ' an early tap changes nothing');
  await page.evaluate(() => __rowdy.tick(200));
  ok(JSON.stringify((await state(page)).match) === before, tag + ' the game waits');
  await page.waitForTimeout(700);
  await page.screenshot({ path: `/tmp/h/skills-card-${w}.png` });
  const first = await page.locator('.card.skill h2').textContent();
  await page.locator('.card.skill .btn').click();
  ok(await page.locator('.card.skill').count() === 1 && await page.locator('.card.skill h2').textContent() !== first, tag + ' then the second skill');
  await page.evaluate(() => __rowdy.tick(60));
  await page.locator('.card.skill .btn').click();
  ok(!(await state(page)).paused && (await state(page)).screen === 'countdown', tag + ' then it counts down again');
  await page.evaluate(() => __rowdy.tick(200));
  await win(page, 0, ['rush']);
  await useBomb(page);
  ok(!(await state(page)).paused, tag + ' a skill is explained once');
  // a later visit: hand the stored text over, a file:// page does not always keep it through a reload
  const stored = await page.evaluate(() => localStorage.getItem('rowdy.v1'));
  ok(['skill:rush', 'skill:cloud'].every(x => JSON.parse(stored).seen.includes(x)), tag + ' kept on the device ' + stored);
  await page.addInitScript(s => localStorage.setItem('rowdy.v1', s), stored);
  await page.reload(); await page.waitForTimeout(150);
  await start();
  await win(page, 0, ['cloud']);
  await useBomb(page);
  ok(!(await state(page)).paused, tag + ' still once after a reload');
  ok(errs.length === 0, `${tag}: no errors ${errs}`);
  await ctx.close();
}
await b.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
