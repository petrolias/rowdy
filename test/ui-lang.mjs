// Every language: can be chosen, fits, and leads back to English. node test/ui-lang.mjs [shots folder]
import { chromium, open, choose, pickWay, page_url } from './ui-lib.mjs';
const shots = process.argv[2];
let good = 0, bad = 0;
const ok = (v, what) => { if (v) good++; else { bad++; console.log('FAIL', what); } };
const b = await chromium.launch();
await Promise.all([[390, 700, true], [1280, 800, false], [844, 390, true]].map(async ([w, h, touch]) => {
  const { ctx, page, errs } = await open(b, w, h, { touch });
  const R = (f, a) => page.evaluate(f, a), tag = `${w}x${h} `;
  const codes = await R(() => RowdyLang.list().map(l => l.code));
  const english = await R(() => document.querySelector('#setup').innerText);
  const pickLanguage = async (code) => { await page.locator('#openSettings').click(); await page.locator('#sheetCard [data-act=languages]').click(); await page.locator(`[data-lang="${code}"]`).click(); await page.locator('#sheet [data-act=close]').click(); };
  // every view before a match: nothing may stick out
  const views = () => R(() => { const root = document.querySelector('#sheet:not([hidden]) .card') || document.querySelector('#setup'), W = innerWidth, bad = [];
    if (root.scrollWidth > root.clientWidth + 1) bad.push('wider than the screen');
    // a card at the side of a carousel is cut at the edge on purpose; its name must still fit the card
    const aside = e => !!e.closest('.carousel .pick[aria-pressed=false], .carousel .pick.holds:has(> [aria-pressed=false])');
    for (const e of root.querySelectorAll('.btn, .btn.tile b, .easy > span, .pick b, h3, .how-line, .note, p, h1, h2')) if (!e.classList.contains('sr') && e.offsetWidth && (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' || !aside(e) && e.getBoundingClientRect().right > W + 1)) bad.push(e.textContent.slice(0, 30));
    return bad; });
  for (const code of codes) {
    await page.locator('#openSettings').click(); await page.locator('#sheetCard [data-act=languages]').click();
    ok(await R(() => document.querySelector('.tongues button').textContent) === 'English', tag + code + ' English comes first');
    await page.locator(`[data-lang="${code}"]`).click();
    ok(await R(() => document.documentElement.lang) === code, tag + code + ' chosen');
    let out = await views();
    await page.locator('#sheet [data-act=close]').click();
    out = out.concat(await views());
    await page.click('#openInfo'); out = out.concat(await views()); await page.keyboard.press('Escape');
    await page.click('#openHow'); out = out.concat(await views()); await page.click('[data-how=boomerang]'); out = out.concat(await views()); await page.keyboard.press('Escape');
    await pickWay(page, '#wayCpu'); out = out.concat(await views()); await page.click('#next'); out = out.concat(await views());
    await page.click('.pick[data-place=city]'); await page.click('#next'); out = out.concat(await views()); await choose(page, 'game', 'battle', 'click'); out = out.concat(await views());
    await page.click('#back'); await page.click('#back'); await page.click('#back');
    ok(!out.length, tag + code + ' too long: ' + out.join(' | '));
    if (code !== 'en') {
      const left = await R(() => [...document.querySelectorAll('#home .way b')].map(e => e.textContent.trim()).filter(t => t === 'Vs Computer'));
      ok(!left.length, tag + code + ' still English: ' + left);
      await R(k => { const r = window.__rowdy; r.manual(true); r.start({ players: 2, solo: true, kind: k, mode: 'battle' }); r.tick(2); document.querySelector('#bar .start').dispatchEvent(new MouseEvent('click', { detail: 0 })); r.tick(260); }, touch ? 'touch' : 'keys');
      const wide = () => R(() => [...document.querySelectorAll('#stage .ctl .lbl, #panel .btn, #stage .key + .what, #bar .btn')].filter(e => e.offsetWidth && (e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).display !== 'inline' || e.getBoundingClientRect().right > innerWidth + 1)).map(e => e.textContent.slice(0, 24)));
      let long = await wide();
      if (shots) await page.screenshot({ path: `${shots}/${code}-${w}.png` });
      await R(() => { window.__rowdy.tick(1); document.querySelector('#bar .pause-b').dispatchEvent(new MouseEvent('click', { detail: 0 })); });
      long = long.concat(await wide());
      ok(!long.length, tag + code + ' too long in play: ' + long.join(' | '));
      await R(() => { document.querySelector('#panel [data-act=quit]').click(); document.querySelector('#panel [data-act=yes]').click(); });
    }
  }
  await pickLanguage('en');
  ok(await R(() => document.querySelector('#waySolo').getAttribute('aria-label')) === 'Solo', tag + 'back to English');
  if (codes.includes('ja')) { await pickLanguage('ja'); await page.reload(); ok(await R(() => document.documentElement.lang) === 'ja', tag + 'remembered'); }
  ok(!errs.length, tag + 'errors ' + errs.join(' / '));
  await ctx.close();
}));
// the neighbours move: in the street, on their card, when chosen
{ const { page, ctx } = await open(b, 1280, 1100, { url: page_url + '?demoAllOpen=true' }); // tall: the street is on Home; no friend locked
  await page.locator('#facade .lodger').first().click(); ok(await page.locator('#facade .lodger.perform').count() === 1, 'the one tapped in the street moves');
  await page.waitForTimeout(1400); ok(await page.locator('#facade .perform').count() === 0, 'and settles');
  await pickWay(page, '#wayCpu');
  for (const id of await page.evaluate(() => RowdyCast.LIST.map(c => c.id))) {
    await page.locator('.who-card').first().click(); await page.locator(`.face-pick[data-id=${id}]`).click();
    const move = await page.evaluate(id => { const f = document.querySelector(`.face-pick[data-id=${id}] .face.perform[data-move] .fig, .face.perform[data-move=${id}] .fig`); return f ? getComputedStyle(f).animationName : ''; }, id);
    ok(/^m[vx]-/.test(move), id + ' has a move ' + move);
    await page.locator(`.face-pick[data-id=${id}]`).click(); // the second tap skips the show
    ok(await page.locator('.card.picker').isHidden(), id + ' closes at once on a second tap');
    await page.waitForTimeout(60);
  }
  await page.locator('.who-card').first().click(); await page.locator('.face-pick[data-id=donut]').click(); await page.waitForTimeout(1500);
  ok(await page.locator('.card.picker').isHidden() && await page.locator('.p0 .who-name b').textContent() === 'Donut', 'the picker closes by itself');
  await ctx.close(); }
await b.close();
console.log(`${good} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
