// The sticker album in the page: the shelf, a finished game that wins stickers, and the books after it.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium, open, root, startSaved, pickWay } from './ui-lib.mjs';
import { addDummies } from './plug/copy.mjs';

let passed = 0, failed = 0;
const ok = (what, yes) => { if (yes) passed++; else { failed++; console.log('FAIL ' + what); } };
const browser = await chromium.launch();

const { ctx, page, errs } = await open(browser, 390, 780, { keepCards: true });
const openBook = async id => { await page.locator('#openAlbum').click(); await page.locator(`.album [data-book="${id}"]`).click(); };
// out of the album: inside a book the X only goes back to the books
const close = async () => {
  const x = page.locator('#sheet .close-x');
  for (let i = 0; i < 2 && await x.isVisible(); i++) await x.click();
};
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
// every sticker one game short of being won
const almost = () => page.evaluate(() => {
  const all = (list, n) => Object.fromEntries(list.map(x => [x.id, n]));
  localStorage.setItem('rowdy.album', JSON.stringify({ games: { countries: all(RowdyScenes.LIST, 4), pets: all(RowdyScenes.LIST, 4), friends: all(RowdyCast.LIST || [], 4) } }));
});
await page.reload();
await startSaved(page);
await finish();
await page.locator('.album-card').waitFor();
ok('a first game says how far the sticker is', await page.locator('.album-card .closer li').count() === 2 &&
  /: 4$/.test(await page.locator('.album-card .closer .need').first().textContent()));
if (process.env.SHOTS) { await page.waitForTimeout(600); await page.screenshot({ path: process.env.SHOTS + '/closer.png' }); }
await page.locator('.album-card .btn').click();
await almost();
await page.reload();
await startSaved(page);
await finish();
await page.locator('.album-card').waitFor();
ok('a card says what was won and why', await page.locator('.album-card .album-goal b').textContent() === '5' && /\S/.test(await page.locator('.album-card .line').textContent()));
if (process.env.SHOTS) { await page.waitForTimeout(1300); await page.screenshot({ path: process.env.SHOTS + '/won.png' }); }
await page.locator('.album-card .btn').click();
ok('then the friend, on a card of its own', await page.locator('.album-card .album-goal').count() === 1);
await page.locator('.album-card .btn').click();
if (process.env.SHOTS) { await page.waitForTimeout(400); await page.screenshot({ path: process.env.SHOTS + '/fly.png' }); }
ok('and the cards are gone', await page.locator('.album-card').count() === 0);
const have = await page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.album')).have);
ok('the computer collects nothing', have.friends.length === 1 && have.countries.join() === country && !have.pets.length);

await page.reload();
await openBook('countries');
ok('the stamp is in the book', await page.locator('.album li.stuck').count() === 1 && await page.locator('.album li.fresh').count() === 1);
await page.locator('.abc span', { hasText: /^N$/ }).click();
ok('a letter at the side jumps to its first country', await page.evaluate(() => {
  const li = [...document.querySelectorAll('.stickers li')].find(x => x.querySelector('b').textContent.startsWith('N')), top = li.getBoundingClientRect().top;
  return top >= document.querySelector('.sheet-head').getBoundingClientRect().bottom - 1 && top < innerHeight / 2 && li.getBoundingClientRect().right <= document.querySelector('.abc').getBoundingClientRect().left;
}));
if (process.env.SHOTS) { await page.waitForTimeout(400); await page.screenshot({ path: process.env.SHOTS + '/letters.png' }); }
await page.locator('#sheet .close-x').click();
ok('the letters go with the book', await page.locator('.abc').count() === 0);
await page.locator('.album [data-book="countries"]').click();
ok('and it is new only once', await page.locator('.album li.fresh').count() === 0);
await close();

// a game alone in another place collects too
await page.evaluate(() => { localStorage.setItem('rowdy.v1', JSON.stringify({ v: 3, theme: RowdyScenes.LIST.find(s => s.group !== 'countries').id, solo: true, cpu: 'none' })); });
await almost();
await page.reload();
await startSaved(page);
await finish();
ok('a game alone wins the pet', await page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.album')).have.pets.length === 1));
await page.reload();
await openBook('pets');
ok('its pet is in the book', await page.locator('.album li.stuck').count() === 1);
// a shadow answers, a sticker you have opens big
const shadow = page.locator('.album li.empty').first(), before = await shadow.locator('b').textContent();
await shadow.locator('.tap').click();
ok('a shadow opens a card that says how to win it', await page.locator('.album-card .big.missing svg').count() === 1 &&
  /: \d+$/.test(await page.locator('.album-card .need').textContent()) && await page.locator('.album-card .album-goal .ring').count() === 1);
ok('and nothing is written under the shadow', await shadow.locator('b').textContent() === before && await shadow.locator('.need').count() === 0);
if (process.env.SHOTS) { await page.waitForTimeout(600); await page.screenshot({ path: process.env.SHOTS + '/missing.png' }); }
await page.mouse.click(8, 400);
await page.locator('.album li.stuck .tap').first().click();
ok('a sticker you have opens big', await page.locator('.album-card .big svg').count() === 1);
ok('with no button to see', await page.locator('.album-card .btn').evaluate(e => e.offsetWidth <= 1));
ok('and its card has its full height', await page.locator('.album-card .album-box').evaluate(e => e.offsetHeight > 250));
if (process.env.SHOTS) { await page.waitForTimeout(1300); await page.screenshot({ path: process.env.SHOTS + '/big.png' }); }
await page.mouse.click(8, 400);
ok('a tap beside the card closes it', await page.locator('.album-card').count() === 0);
await close();

// during a game the pet walks as rows are cleared, and at the end of the road it is won at once
await almost();
await page.reload();
await startSaved(page);
await page.evaluate(() => { const r = window.__rowdy; r.manual(true); r.tick(600); });
ok('there is a road to the sticker', await page.locator('.album-road').count() === 1);
if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/road.png' });
for (let n = 0; n < 12 && !(await page.locator('.album-road .said').count()); n++) {
  await page.evaluate(() => {
    const r = window.__rowdy, m = r.state().match, p = m.players[0];
    // three full rows but for one cell each, and pieces until something clears
    const W = window.RowdyEngine.W, H = window.RowdyEngine.H;
    for (let y = H - 3; y < H; y++) for (let x = 0; x < W; x++) p.board[y * W + x] = window.RowdyEngine.CELL.JUNK;
    p.board[(H - 3) * W] = 0;
    r.load(m);
    for (let i = 0; i < 900; i++) r.tick(1);
  });
}
const road = await page.locator('.album-road .said').count();
ok('the pet is won on the road, before the game ends', road === 1 && await page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.album')).have.pets.length === 1) && await page.evaluate(() => window.__rowdy.state().screen === 'play'));
if (process.env.SHOTS) { await page.waitForTimeout(1300); await page.screenshot({ path: process.env.SHOTS + '/won-road.png' }); }
await page.reload();
await openBook('pets');

await ctx.close();

// the demo flags of the album: the address turns them on, and a made-up album saves nothing
for (const [asked, least, most] of [['', 0, 0], ['?demoAlbumHalf=true', 10, 20], ['?demoAlbumFull=true', 'all', 'all'], ['?demoAlbumEmpty=true', 0, 0]]) {
  const { ctx, page, errs } = await open(browser, 390, 780, { url: pathToFileURL(join(root, 'build/index.html')).href + asked, keepCards: true });
  await page.locator('#openAlbum').click();
  await page.locator('.album [data-book="pets"]').click();
  const n = await page.locator('.album li.stuck').count();
  // a full album holds the pet of every place that is not a country, however many there are
  const all = await page.evaluate(() => RowdyScenes.LIST.filter(s => s.group !== 'countries').length);
  ok((asked || 'no flag') + ' has ' + n + ' stickers', least === 'all' ? n === all : n >= least && n <= most);
  ok('nothing is saved: ' + errs.join(' | '), !errs.length && await page.evaluate(() => localStorage.getItem('rowdy.album')) === null);
  await ctx.close();
}

// the frames: a full made-up album wears all of them
{
  const { ctx, page, errs } = await open(browser, 390, 780, { url: pathToFileURL(join(root, 'build/index.html')).href + '?demoAlbumFull=true', keepCards: true });
  await page.locator('#openAlbum').click();
  await page.locator('.album [data-book="pets"]').click();
  for (const f of ['gold', 'rainbow', 'sparkle']) ok('there is a ' + f + ' frame', await page.locator('.album li.stuck .art.lv-' + f).count() > 0);
  if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/frames.png' });
  await page.locator('.album li.stuck .tap').nth(1).click();
  ok('a card says what the next frame needs', /: 15$/.test(await page.locator('.album-card .need').textContent()));
  if (process.env.SHOTS) { await page.waitForTimeout(700); await page.screenshot({ path: process.env.SHOTS + '/card-gold.png' }); }
  await page.mouse.click(8, 400);
  await page.locator('.album li.stuck .tap').nth(3).click();
  if (process.env.SHOTS) { await page.waitForTimeout(700); await page.screenshot({ path: process.env.SHOTS + '/card-sparkle.png' }); }
  // the twinkle is held at its widest
  await page.addStyleTag({ content: '.sparks > i { animation: none !important; transform: scale(1.15) rotate(20deg); }' });
  ok('a sparkle card has nothing to scroll', await page.locator('.album-card .popbox').evaluate(b => b.scrollWidth <= b.clientWidth && b.scrollHeight <= b.clientHeight && !!b.querySelector('.lv-sparkle')));
  ok('no errors with the frames: ' + errs.join(' | '), !errs.length);
  await ctx.close();
}

// where a theme is chosen, a won one wears a check mark, the others an empty frame
{
  const { ctx, page, errs } = await open(browser, 390, 780, { url: pathToFileURL(join(root, 'build/index.html')).href + '?demoAlbumHalf=true', keepCards: true });
  await pickWay(page, '#waySolo');
  if (await page.locator('#next').isVisible()) await page.locator('#next').click();
  await page.locator('[data-tab="animals"], [data-tab]').first().click();
  const marked = await page.locator('.places [data-place].album-has').count(), all = await page.locator('.places [data-place]').count();
  ok('some themes are checked, not all: ' + marked + ' of ' + all, marked > 0 && marked < all - 1);
  const missing = await page.locator('.places [data-place].album-missing').count();
  const tour = await page.locator('.places [data-place="tour"]').count();
  ok('every other theme has the frame, Surprise none: ' + missing, marked + missing === all - tour &&
    await page.locator('.places [data-place="tour"].album-missing').count() === 0 &&
    await page.locator('.places .album-has.album-missing').count() === 0);
  if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/checks.png' });
  ok('no errors with the checks: ' + errs.join(' | '), !errs.length);
  await ctx.close();
}

// a new theme is in the album by itself: the copy adds one through its folder, and the album is not touched
{
  const game = addDummies();
  game.run(['build.mjs']);
  const { ctx, page, errs } = await open(browser, 390, 780, { url: pathToFileURL(join(game.dir, 'build/index.html')).href, keepCards: true });
  await page.locator('#openAlbum').click();
  await page.locator('.album [data-book="pets"]').click();
  const themes = await page.evaluate(() => RowdyScenes.LIST.filter(s => s.group !== 'countries').length);
  ok('a new theme has its pet in the album', await page.locator('.album .stickers li').count() === themes &&
    (await page.locator('.album .stickers li b').allTextContents()).includes('Dummyland'));
  ok('no errors with a new theme: ' + errs.join(' | '), !errs.length);
  await ctx.close();
  game.remove();
}

await browser.close();
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
