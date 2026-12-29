// Plug and play in the browser (issue #81): the pages test/plug.test.mjs builds. The dummy things show and play;
// a removed skill and game type show nowhere, also on a device that had chosen that game. node test/ui-plug.mjs
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { chromium, open, toCards } from './ui-lib.mjs';
import { addDummies, without } from './plug/copy.mjs';

let pass = 0, fail = 0;
const ok = (v, what) => { if (v) pass++; else { fail++; console.log('FAIL', what); } };
const b = await chromium.launch();
const pageOf = async game => {
  game.run(['build.mjs']);
  const opened = await open(b, 1280, 720, { url: pathToFileURL(join(game.dir, 'build/index.html')).href });
  await opened.page.evaluate(() => window.__rowdy.manual(true));
  return opened;
};
const state = page => page.evaluate(() => window.__rowdy.state());
const tick = (page, n) => page.evaluate(n => window.__rowdy.tick(n), n);
const attributes = (page, name) => page.locator(`[${name}]`).evaluateAll((all, name) => all.map(e => e.getAttribute(name)), name);
const begin = async page => { // one tap or key starts the match
  await tick(page, 2);
  await page.keyboard.press('Slash');
  await page.keyboard.press('KeyW');
  await tick(page, 400);
};
const home = async page => {
  await page.locator('#bar .back').click();
  const yes = page.locator('#panel [data-act=yes]');
  if (await yes.isVisible()) await yes.click();
};
// every card of How to play opens, then the practice window runs
const howToPlay = async page => {
  await page.locator('#openHow').click();
  const cards = await attributes(page, 'data-how');
  for (const [at, id] of cards.entries()) { // by place: a game type and a skill may share a name
    await page.locator('[data-how]').nth(at).click();
    ok(await page.locator('.how-line').textContent(), 'How to play says something of ' + id);
    await page.locator('#howBack').click();
  }
  await page.locator('#openTutorial').click();
  await page.waitForTimeout(600);
  ok(await page.locator('.tutorial canvas').isVisible(), 'the practice window');
  const text = await page.locator('#sheetCard').evaluate(e => e.innerHTML);
  await page.locator('#sheetCard [data-act=close]').click();
  await page.keyboard.press('Escape');
  return { cards, practice: text };
};

{
  const game = addDummies(), { page, errs } = await pageOf(game);
  await page.locator('#wayCpu').click();
  await page.locator('[data-seat="0"]').click();
  await page.locator('[data-id="dummyhero"]').click();
  await page.waitForTimeout(900);
  ok((await state(page)).settings.cast[0] === 'dummyhero', 'the new character is chosen');
  await page.locator('#next').click();
  await page.locator('[data-tab="fun"]').click();
  await page.locator('[data-place="dummytheme"]').click();
  await page.locator('#next').click();
  await page.locator('[data-game="dummymode"]').click();
  await page.locator('[data-blocks="rowdy"]').click();
  await page.locator('#start').click();
  await begin(page);
  let s = await state(page);
  ok(s.screen === 'play' && s.match.mode === 'dummymode' && s.place === 'dummytheme', 'the new game in the new place ' + [s.screen, s.place]);
  // the computer holds the new skill and uses it; no new skill may be won meanwhile,
  // or the pocket can hold a fresh one again at the check (issue #145)
  await page.evaluate(() => {
    const r = window.__rowdy, m = r.state().match, cpu = m.players[1];
    m.skills = false;
    cpu.pocket = ['dummyskill'];
    cpu.goods = cpu.goods.map(() => 0);
    cpu.nextGoods = cpu.nextGoods.map(() => null);
    if (cpu.piece) cpu.piece.good = null;
    r.load(m);
  });
  await page.waitForTimeout(100);
  await page.evaluate(() => window.__rowdy.manual(true));
  if ((await state(page)).paused) await page.locator('#panel button').first().click();
  for (let waited = 0; waited < 600 && (await state(page)).match.players[1].pocket.includes('dummyskill'); waited += 10) await tick(page, 10);
  s = await state(page);
  ok(!s.match.players[1].pocket.includes('dummyskill') && s.match.players[1].score >= 7, 'the new skill is used ' + JSON.stringify([s.screen, s.match.players[1].pocket]));
  await home(page);
  const how = await howToPlay(page);
  ok(how.cards.includes('dummymode') && how.cards.includes('dummyskill'), 'How to play shows both');
  ok(!errs.length, 'errors ' + errs.join(' / '));
  game.remove();
}

{
  const game = without('bomb', 'battle'), { page, errs } = await pageOf(game);
  await page.evaluate(() => localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, mode: 'battle', seen: ['battle', 'skill:bomb'] })));
  await page.reload();
  await page.evaluate(() => window.__rowdy.manual(true));
  const how = await howToPlay(page);
  ok(how.cards.length > 4 && !how.cards.includes('battle') && !how.cards.includes('bomb'), 'How to play ' + how.cards);
  ok(!/bomb/i.test(how.practice), 'practice has no lesson of the removed skill');
  await page.locator('#openScores').click();
  ok(!/Battle/.test(await page.locator('#sheetCard').textContent()), 'no scores of the removed game');
  await page.keyboard.press('Escape');
  await toCards(page);
  await page.locator('[data-place="city"]').waitFor({ state: 'detached' }).catch(() => {});
  const games = await attributes(page, 'data-game');
  ok(games.length >= 2 && !games.includes('battle'), 'the games ' + games);
  for (const id of games) {
    await page.locator(`[data-game="${id}"]`).click();
    await page.locator('[data-blocks="bricks"]').click();
    await page.locator('#start').click();
    await begin(page);
    const s = await state(page);
    ok(s.match && s.match.mode === id && s.screen === 'play', id + ' plays ' + s.screen);
    await home(page);
    await toCards(page);
  }
  ok(!errs.length, 'errors ' + errs.join(' / '));
  game.remove();
}
await b.close();
console.log(`plug and play: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
