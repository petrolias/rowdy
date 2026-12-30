// The theme says hello: the crossing pet, the welcome before a match, company in the window, and the music.
import { chromium, page_url, toCards } from './ui-lib.mjs';
let pass = 0, fail = 0;
const ok = (v, what) => { if (v) pass++; else { fail++; console.log('FAIL', what); } };
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(w, h, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!opts.touch, reducedMotion: opts.calm ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(), errs = [];
  page.on('console', m => { if (/error|warning/.test(m.type())) errs.push(m.text()); });
  page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(() => { window.__ROWDY_TEST__ = true; window.__ROWDY_HELLO__ = true; });
  await page.goto(page_url); await page.waitForTimeout(120);
  return { ctx, page, errs };
}
const shown = (page, id) => page.evaluate(i => !document.getElementById(i).hidden, id);
const tune = page => page.evaluate(() => RowdyMusic.now());

await Promise.all([[1280, 720, false], [390, 780, true], [844, 390, true]].map(async ([w, h, touch]) => {
  const { ctx, page, errs } = await open(w, h, { touch });
  const ids = await page.evaluate(() => RowdyScenes.LIST.map(s => s.id));
  await page.click('#wayCpu'); await page.click('#next');
  for (const id of ids) {
    const group = await page.evaluate(i => RowdyScenes.LIST.find(s => s.id === i).group, id);
    await page.click(`[data-tab="${group}"]`);
    await page.click(`.pick[data-place="${id}"]`);
    await page.waitForTimeout(60);
    const got = await page.evaluate(() => ({ pets: document.querySelectorAll('#parade .pet svg').length, wide: document.documentElement.scrollWidth <= innerWidth }));
    ok(await shown(page, 'parade') && got.pets === 1, `${w} ${id}: one pet crosses`);
    ok(got.wide, `${w} ${id}: the page does not get wider`);
    ok((await tune(page))?.id === id, `${w} ${id}: a taste of its tune`);
    await page.click('#back');
  }
  await page.waitForTimeout(2700);
  ok(!(await shown(page, 'parade')), `${w}: the pet leaves`);
  await page.click('#back'); await page.click('#back');
  // the welcome ends by itself, and nobody is ready because of it
  await toCards(page, { players: 2, blocks: 'bricks' }); await page.waitForTimeout(400);
  ok(await shown(page, 'hello'), `${w}: welcome is up`);
  ok(await page.evaluate(() => document.querySelectorAll('#hello .hello-crew .face').length === 2 && !!document.querySelector('#hello .hello-name').textContent), `${w}: name and players`);
  ok(await page.evaluate(() => { const r = document.querySelector('.hello-name').getBoundingClientRect(); return r.left >= -2 && r.right <= innerWidth + 2 && r.top >= -2; }), `${w}: the name fits`);
  await page.waitForTimeout(3200);
  ok(!(await shown(page, 'hello')), `${w}: welcome is over`);
  ok((await page.evaluate(() => __rowdy.state().screen)) === 'ready', `${w}: waiting for the players`);
  const c = await page.evaluate(() => [...document.querySelectorAll('.mod')].map(m => {
    const w = m.querySelector('.win').getBoundingClientRect(), k = m.querySelector('.company'), r = k.getBoundingClientRect(), s = m.querySelector('.shutter').getBoundingClientRect();
    return { in: r.left >= w.left - 4 && r.right <= w.right + 4 && r.bottom <= w.bottom + 4, clear: r.top >= s.bottom - 4 || getComputedStyle(k).display === 'none', who: !!k.querySelector('.w-who svg'), pet: !!k.querySelector('.w-pet svg') };
  }));
  ok(c.length === 2 && c.every(x => x.in && x.clear && x.who && x.pet), `${w}: company under the rules, inside the window ${JSON.stringify(c)}`);
  await page.screenshot({ path: `/tmp/h/welcome-${w}.png` });
  ok(errs.length === 0, `${w}: no errors ${errs}`);
  await ctx.close();
}));
{ // a key ends the welcome and does nothing else
  const { ctx, page, errs } = await open(1280, 720);
  await toCards(page, { players: 2, blocks: 'bricks' }); await page.waitForTimeout(500);
  await page.keyboard.press('KeyW'); await page.waitForTimeout(650);
  ok(!(await shown(page, 'hello')), 'a key ends the welcome');
  ok(!(await page.evaluate(() => document.querySelector('.p0 .shutter').classList.contains('ready'))), 'that key does not make anybody ready');
  await page.keyboard.press('KeyW'); await page.waitForTimeout(150);
  ok(await page.evaluate(() => document.querySelector('.p0 .shutter').classList.contains('ready') && document.querySelector('.p0 .company').classList.contains('yay')), 'ready: the pet jumps');
  await page.keyboard.press('ArrowUp');
  // a CSS transition hides them: wait for the end of it, however slow the machine is, but never into the match
  const left = await page.waitForFunction(() => __rowdy.state().screen !== 'play' && [...document.querySelectorAll('.company')].every(k => k.classList.contains('gone') && getComputedStyle(k).visibility === 'hidden'), null, { timeout: 3000 }).then(() => true, () => false);
  ok(left, 'the company leaves before the game starts');
  await page.waitForTimeout(3600);
  ok((await page.evaluate(() => __rowdy.state().screen)) === 'play', 'the game runs');
  const a = await tune(page); await page.waitForTimeout(700); const z = await tune(page);
  ok(a && z && z.step > a.step, 'music runs in the match');
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  const p1 = await tune(page); await page.waitForTimeout(500); const p2 = await tune(page);
  ok(p1.held && p2.step === p1.step, 'pause holds the music');
  ok(await page.evaluate(() => /Music: on/.test(document.querySelector('[data-act=music]').textContent)), 'music switch in the pause panel');
  await page.locator('[data-act=music]').click(); await page.waitForTimeout(100);
  ok((await tune(page)) === null && await page.evaluate(() => /Music: off/.test(document.querySelector('[data-act=music]').textContent)), 'music off');
  await page.locator('[data-act=music]').click(); await page.waitForTimeout(100);
  await page.locator('[data-act=resume]').click(); await page.waitForTimeout(300);
  ok((await tune(page)) && !(await tune(page)).held, 'music on again');
  await page.evaluate(() => { RowdySound.setMuted(true); });
  await page.keyboard.press('Escape'); await page.waitForTimeout(100);
  await page.locator('[data-act=quit]').click(); await page.locator('[data-act=yes]').click(); await page.waitForTimeout(100);
  ok((await tune(page)) === null, 'home is quiet');
  ok(await page.evaluate(() => JSON.parse(Object.values(localStorage).find(v => v.includes('"theme"'))).music === true), 'the choice is remembered');
  ok(errs.length === 0, 'no errors ' + errs);
  await ctx.close();
}
{ // people who ask for less motion
  const { ctx, page, errs } = await open(1280, 720, { calm: true });
  await toCards(page, { place: 'castle' }); await page.waitForTimeout(80);
  ok(!(await shown(page, 'parade')), 'calm: no crossing pet');
  await page.click('[data-game=battle]'); await page.click('[data-blocks=bricks]'); await page.waitForTimeout(300);
  const moving = await page.evaluate(() => document.getAnimations().filter(x => x.playState === 'running').map(x => x.effect.target.className.baseVal ?? x.effect.target.className));
  ok(moving.length === 0, 'calm: nothing moves in the welcome ' + moving);
  await page.waitForTimeout(1400);
  ok(!(await shown(page, 'hello')), 'calm: a short welcome'); ok(errs.length === 0, 'no errors ' + errs);
  await ctx.close();
}
console.log(`ui-welcome: ${pass} passed, ${fail} failed`);
await b.close(); process.exit(fail ? 1 : 0);
