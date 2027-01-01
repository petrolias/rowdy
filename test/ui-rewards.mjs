// Hidden worlds and mascots in the page: what is locked, the star a game gives, opening a world, a mascot joining.
import { chromium, open, page_url, pickWay, startSaved } from './ui-lib.mjs';

let passed = 0, failed = 0;
const ok = (what, yes) => { if (yes) passed++; else { failed++; console.log('FAIL ' + what); } };
const browser = await chromium.launch();
const finish = page => page.evaluate(() => {
  const r = window.__rowdy; r.manual(true); r.tick(600);
  const m = r.state().match; m.players.forEach(p => { p.motion.doomed = true; }); m.tick = 60 * 120; r.load(m);
  for (let i = 0; i < 20000 && r.state().screen === 'play'; i++) r.tick(1);
});
const toPlaces = async page => {
  await pickWay(page, '#waySolo');
  if (await page.locator('#next').isVisible()) await page.locator('#next').click();
};
const shot = async (page, name) => { if (process.env.SHOTS) { await page.waitForTimeout(500); await page.screenshot({ path: process.env.SHOTS + '/' + name + '.png' }); } };

// a new player: locked worlds with their price, a card that says what is missing
{
  const { ctx, page, errs } = await open(browser, 390, 780);
  ok('the stars are on the button that plays', (await page.locator('#waySolo .play-badge').textContent()) === '0');
  await toPlaces(page);
  await page.locator('[data-tab="fun"]').click();
  ok('some worlds of Fun are locked', await page.locator('.places .pick.locked').count() === 4);
  await shot(page, 'places');
  await page.locator('.places [data-place="poop"]').click();
  ok('a locked world says the stars missing', /: 10$/.test(await page.locator('.rewards-card .line').textContent()));
  await shot(page, 'locked-card');
  await page.locator('.rewards-card .btn').click();
  await page.locator('[data-tab="countries"]').click();
  ok('Greece is open, Japan is not', await page.locator('.places [data-place="greece"].locked').count() === 0 && await page.locator('.places [data-place="japan"].locked').count() === 1);
  ok('no errors: ' + errs.join(' | '), !errs.length);
  await ctx.close();
}

// stars enough: the world opens, is paid and stays open
{
  const { ctx, page, errs } = await open(browser, 390, 780);
  await page.evaluate(() => localStorage.setItem('rowdy.rewards', JSON.stringify({ stars: 12, open: [], plays: {} })));
  await page.reload();
  await toPlaces(page);
  await page.locator('[data-tab="fun"]').click();
  await page.locator('.places [data-place="poop"]').click();
  await page.locator('.rewards-card .btn.ink').click();
  await shot(page, 'opened');
  await page.locator('.rewards-card .btn').click();
  ok('it is open and two stars are left', await page.locator('.places [data-place="poop"].locked').count() === 0 && (await page.locator('.top-note').textContent()) === '2');
  await page.reload();
  ok('and stays so', await page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.rewards')).open.join()) === 'poop');
  ok('no errors opening: ' + errs.join(' | '), !errs.length);
  await ctx.close();
}

// a character of the second group is bought with 5 stars
{
  const { ctx, page, errs } = await open(browser, 390, 780);
  await page.evaluate(() => localStorage.setItem('rowdy.rewards', JSON.stringify({ stars: 5, open: [], friends: [], plays: {} })));
  await page.reload();
  await pickWay(page, '#waySolo');
  await page.locator('.who-card').first().click();
  await page.locator('.face-pick[data-id="yiayia"]').waitFor();
  ok('the first group is open, the second is locked', await page.locator('.face-pick[data-id="moon"].locked').count() === 0 && await page.locator('.face-pick[data-id="yiayia"].locked').count() === 1);
  await shot(page, 'friends');
  await page.locator('.face-pick[data-id="yiayia"]').click();
  await page.locator('.rewards-card .btn.ink').click();
  await page.locator('.rewards-card .btn').click();
  await page.locator('.face-pick[data-id="yiayia"]:not(.locked)').waitFor();
  ok('bought: open, and no stars left', await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('rowdy.rewards')); return s.stars === 0 && s.friends.join() === 'yiayia'; }));
  ok('no errors buying: ' + errs.join(' | '), !errs.length);
  await ctx.close();
}

// the fifth game in a world brings its mascot
{
  const { ctx, page, errs } = await open(browser, 390, 780);
  await page.evaluate(() => {
    localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, theme: 'city', solo: true, cpu: 'none' }));
    localStorage.setItem('rowdy.rewards', JSON.stringify({ stars: 0, open: [], plays: { city: 4 } }));
  });
  await page.reload();
  await pickWay(page, '#waySolo');
  await page.locator('.who-card').first().click();
  await page.locator('.face-pick[data-id="pet-city"]').waitFor();
  ok('the mascot is a shadow', await page.locator('.face-pick[data-id="pet-city"].locked').count() === 1);
  await page.locator('.face-pick[data-id="pet-city"]').click();
  ok('it says how many games are left', /: 1$/.test(await page.locator('.rewards-card .line').textContent()));
  await shot(page, 'mascot-card');
  await page.reload();
  await startSaved(page);
  await finish(page);
  await page.locator('.result-note').waitFor();
  ok('a star and the mascot after the game', (await page.locator('.result-note .stars-held').textContent()) === '1' && await page.locator('.result-note .joined').count() === 1);
  await shot(page, 'joined');
  await page.reload();
  await pickWay(page, '#waySolo');
  await page.locator('.who-card').first().click();
  ok('now it is one of the characters', await page.locator('.face-pick[data-id="pet-city"].locked').count() === 0);
  await page.locator('.face-pick[data-id="pet-city"]').click();
  await page.locator('.card.picker').waitFor({ state: 'hidden' });
  await shot(page, 'chosen');
  await page.reload();
  await startSaved(page);
  await finish(page);
  ok('and plays a game', await page.evaluate(() => window.__rowdy.state().settings.cast[0]) === 'pet-city');
  ok('no errors with the mascot: ' + errs.join(' | '), !errs.length);
  await ctx.close();
}

// the flags: all open, and a made-up new player or pile of stars that saves nothing
for (const [asked, locked, stars] of [['?demoAllOpen=true', false, null], ['?featureHiddenWorlds=false', false, null], ['?demoAllHidden=true', true, '0'], ['?demoStars=true', true, '30']]) {
  const { ctx, page, errs } = await open(browser, 390, 780, { url: page_url + asked });
  ok(asked + ' stars', stars === null ? await page.locator('#waySolo .play-badge').count() === 0 : (await page.locator('#waySolo .play-badge').textContent()) === stars);
  await toPlaces(page);
  await page.locator('[data-tab="fun"]').click();
  ok(asked + ' locks', (await page.locator('.places .pick.locked').count() > 0) === locked);
  ok(asked + ' saves nothing: ' + errs.join(' | '), !errs.length && await page.evaluate(() => localStorage.getItem('rowdy.rewards')) === null);
  await ctx.close();
}

await browser.close();
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
