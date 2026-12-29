// The sticker album in the page: the shelf, a finished game that wins stickers, and the books after it.
import { chromium, open } from './ui-lib.mjs';

let passed = 0, failed = 0;
const ok = (what, yes) => { if (yes) passed++; else { failed++; console.log('FAIL ' + what); } };
const browser = await chromium.launch();

const { ctx, page, errs } = await open(browser, 390, 780);
const openBook = async id => { await page.locator('#openAlbum').click(); await page.locator(`.album [data-book="${id}"]`).click(); };
const close = () => page.locator('#sheetCard .close-x').click();
const finish = () => page.evaluate(() => {
  const r = window.__rowdy; r.manual(true); r.tick(600);
  const m = r.state().match; m.players.forEach(p => { p.motion.doomed = true; }); r.load(m);
  for (let i = 0; i < 20000 && r.state().screen === 'play'; i++) r.tick(1);
});

await page.locator('#openAlbum').click();
ok('the album has three books', await page.locator('.album .book').count() === 3);
ok('all of them empty', (await page.locator('.album .book small').allTextContents()).every(t => t.startsWith('0 / ')));
await close();

// a game against the computer in a country
const country = await page.evaluate(() => RowdyScenes.LIST.find(s => s.group === 'countries').id);
await page.evaluate(id => localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, theme: id })), country);
await page.reload();
await page.locator('#quick').click();
await finish();
ok('new stickers drop in: the country and one friend', await page.locator('.album-won li').count() === 2);
if (process.env.SHOTS) { await page.waitForTimeout(900); await page.screenshot({ path: process.env.SHOTS + '/won.png' }); }
const have = await page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.album')).have);
ok('the computer collects nothing', have.friends.length === 1 && have.countries.join() === country && !have.pets.length);

await page.reload();
await openBook('countries');
ok('the stamp is in the book', await page.locator('.album li.stuck').count() === 1 && await page.locator('.album li.fresh').count() === 1);
await page.locator('.album .back').click();
await page.locator('.album [data-book="countries"]').click();
ok('and it is new only once', await page.locator('.album li.fresh').count() === 0);
await close();

// a game alone in another place collects too
await page.evaluate(() => { localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, theme: RowdyScenes.LIST.find(s => s.group !== 'countries').id, solo: true, cpu: 'none' })); });
await page.reload();
await page.locator('#quick').click();
await finish();
ok('a game alone wins the pet', await page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.album')).have.pets.length === 1));
await page.reload();
await openBook('pets');
ok('its pet is in the book', await page.locator('.album li.stuck').count() === 1);
// a preview build of the album shows it half full and saves nothing
await close();
const kept = await page.evaluate(() => localStorage.getItem('rowdy.album'));
await page.evaluate(() => { document.getElementById('version').textContent = '1.0.0 (feat/album/main)'; });
await openBook('pets');
ok('a preview is half full', await page.locator('.album li.stuck').count() > 10 && await page.locator('.album li.empty').count() > 10);
ok('and saves nothing', await page.evaluate(() => localStorage.getItem('rowdy.album')) === kept);
await close();
await page.reload();
await openBook('pets');
ok('no errors: ' + errs.join(' | '), !errs.length);
if (process.env.SHOTS) {
  await page.waitForTimeout(1600);
  await page.screenshot({ path: process.env.SHOTS + '/pets.png' });
  await page.locator('.album .back').click();
  await page.screenshot({ path: process.env.SHOTS + '/shelf.png' });
  await page.locator('.album [data-book="friends"]').click();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: process.env.SHOTS + '/friends.png' });
}
await ctx.close();

await browser.close();
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
