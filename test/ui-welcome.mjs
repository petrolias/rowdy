// The theme's pet and the start: the crossing pet, the confetti before a match, company in a waiting window, and the music.
// node test/ui-welcome.mjs: all of it. With 1280, 390, 844 or match: that part only (run-ui.mjs runs them side by side).
import { chromium, page_url, toCards, choose, pickWay } from './ui-lib.mjs';
let pass = 0, fail = 0;
const ok = (v, what) => { if (v) pass++; else { fail++; console.log('FAIL', what); } };
const only = process.argv[2], wanted = part => !only || only === String(part);
if (only && !['1280', '390', '844', 'match'].includes(only)) throw new Error('which part? 1280, 390, 844 or match');
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(w, h, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!opts.touch, reducedMotion: opts.calm ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(), errs = [];
  page.on('console', m => { if (/error|warning/.test(m.type())) errs.push(m.text()); });
  page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(() => { window.__ROWDY_TEST__ = true; });
  await page.goto(page_url + (opts.open ? '?demoAllOpen=true' : '')); await page.waitForTimeout(120);
  return { ctx, page, errs };
}
const shown = (page, id) => page.evaluate(i => !document.getElementById(i).hidden, id);
const tune = page => page.evaluate(() => RowdyMusic.now());

for (const [w, h, touch] of [[1280, 720, false], [390, 780, true], [844, 390, true]].filter(([w]) => wanted(w))) {
  const { ctx, page, errs } = await open(w, h, { touch, open: true }); // every place is visited here: none locked
  const ids = await page.evaluate(() => RowdyScenes.LIST.map(s => s.id));
  await pickWay(page, '#wayCpu'); await page.click('#next');
  for (const id of ids) {
    const group = await page.evaluate(i => RowdyScenes.LIST.find(s => s.id === i).group, id);
    await page.click(`[data-tab="${group}"]`);
    await page.click(`.pick[data-place="${id}"]`);
    await page.waitForTimeout(60);
    const got = await page.evaluate(() => ({ pets: document.querySelectorAll('#parade .pet svg').length, wide: document.documentElement.scrollWidth <= innerWidth }));
    ok(await shown(page, 'parade') && got.pets === 1, `${w} ${id}: one pet crosses`);
    ok(got.wide, `${w} ${id}: the page does not get wider`);
    ok((await tune(page))?.id === id, `${w} ${id}: a taste of its tune`);
  }
  await page.waitForTimeout(2700);
  ok(!(await shown(page, 'parade')), `${w}: the pet leaves`);
  await page.click('#back'); await page.click('#back');
  // Start: confetti, then the countdown; no ready window and no welcome
  await toCards(page, { players: 2, blocks: 'bricks' }); await page.waitForTimeout(150);
  const start = await page.evaluate(() => ({ screen: __rowdy.state().screen, bits: document.querySelectorAll('.fx-confetti').length, hello: !!document.getElementById('hello'),
    count: [...document.querySelectorAll('.count')].some(e => e.offsetParent) }));
  ok(start.screen === 'countdown' && start.bits > 0 && !start.hello && !start.count, `${w}: confetti before the 3 ${JSON.stringify(start)}`);
  // the window that waits for its players is the one a reload of a match shows
  await page.evaluate(() => __rowdy.start()); await page.waitForTimeout(600);
  const c = await page.evaluate(() => [...document.querySelectorAll('.mod')].map(m => {
    const w = m.querySelector('.win').getBoundingClientRect(), k = m.querySelector('.company'), r = k.getBoundingClientRect(), s = m.querySelector('.shutter').getBoundingClientRect();
    return { in: r.left >= w.left - 4 && r.right <= w.right + 4 && r.bottom <= w.bottom + 4, clear: r.top >= s.bottom - 4 || getComputedStyle(k).display === 'none', who: !!k.querySelector('.w-who svg'), pet: !!k.querySelector('.w-pet svg') };
  }));
  ok(c.length === 2 && c.every(x => x.in && x.clear && x.who && x.pet), `${w}: company under the rules, inside the window ${JSON.stringify(c)}`);
  await page.screenshot({ path: `/tmp/h/welcome-${w}.png` });
  ok(errs.length === 0, `${w}: no errors ${errs}`);
  await ctx.close();
}
if (wanted('match')) { // getting ready, the match and its music
  const { ctx, page, errs } = await open(1280, 720);
  await toCards(page, { players: 2, blocks: 'bricks' }); await page.evaluate(() => __rowdy.start()); await page.waitForTimeout(500);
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
  const musicOn = () => page.locator('#panel [data-act=music]').getAttribute('aria-pressed');
  ok(await musicOn() === 'true', 'music switch in the pause panel');
  await page.locator('[data-act=music]').click(); await page.waitForTimeout(100);
  ok((await tune(page)) === null && await musicOn() === 'false', 'music off');
  await page.locator('[data-act=music]').click(); await page.waitForTimeout(100);
  await page.locator('[data-act=resume]').click(); await page.waitForTimeout(300);
  ok((await tune(page)) && !(await tune(page)).held, 'music on again');
  await page.keyboard.press('Escape'); await page.waitForTimeout(100);
  await page.locator('[data-act=quit]').click(); await page.locator('[data-act=yes]').click(); await page.waitForTimeout(100);
  await page.reload(); await page.waitForFunction(() => window.RowdyMusic); await page.mouse.click(5, 5);
  const home = await tune(page); await page.waitForTimeout(700);
  const later = await tune(page), theme = await page.evaluate(() => JSON.parse(Object.values(localStorage).find(v => v.includes('"theme"'))).theme);
  ok(home && later && home.id === theme && later.step > home.step, 'home plays the chosen theme ' + JSON.stringify([home, later, theme]));
  await page.click('#openSettings'); await page.click('#sheetCard [data-act=sound]'); await page.waitForTimeout(100);
  ok((await tune(page)) === null, 'sound off: home is quiet');
  ok(await page.evaluate(() => JSON.parse(Object.values(localStorage).find(v => v.includes('"theme"'))).music === true), 'the choice is remembered');
  ok(errs.length === 0, 'no errors ' + errs);
  await ctx.close();
}
if (wanted('match')) { // people who ask for less motion
  const { ctx, page, errs } = await open(1280, 720, { calm: true, open: true }); // castle is a hidden world
  await toCards(page, { place: 'castle' }); await page.waitForTimeout(80);
  ok(!(await shown(page, 'parade')), 'calm: no crossing pet');
  await choose(page, 'game', 'battle', 'click'); await page.click('#start'); await page.waitForTimeout(150);
  ok(await page.evaluate(() => !document.querySelector('.fx-confetti') && [...document.querySelectorAll('.count')].some(e => e.offsetParent)), 'calm: no confetti, the 3 at once');
  await page.waitForTimeout(150);
  const moving = await page.evaluate(() => document.getAnimations().filter(x => x.playState === 'running').map(x => x.effect.target.className.baseVal ?? x.effect.target.className));
  ok(moving.length === 0, 'calm: nothing moves at the start ' + moving);
  ok(errs.length === 0, 'no errors ' + errs);
  await ctx.close();
}
console.log(`ui-welcome: ${pass} passed, ${fail} failed`);
await b.close(); process.exit(fail ? 1 : 0);
