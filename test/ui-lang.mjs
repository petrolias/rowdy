// Every language: can be chosen, fits, and leads back to English. node test/ui-lang.mjs [shots folder]
import { chromium, open } from './ui-lib.mjs';
const shots = process.argv[2];
let good = 0, bad = 0;
const ok = (v, what) => { if (v) good++; else { bad++; console.log('FAIL', what); } };
const b = await chromium.launch();
for (const [w, h, touch] of [[390, 700, true], [1280, 800, false], [844, 390, true]]) {
  const { ctx, page, errs } = await open(b, w, h, { touch });
  const R = (f, a) => page.evaluate(f, a), tag = `${w}x${h} `;
  const codes = await R(() => RowdyLang.list().map(l => l.code));
  const english = await R(() => document.querySelector('#setup').innerText);
  for (const code of codes) {
    await page.locator('#setupLang').click();
    ok(await R(() => document.querySelector('.tongues button').textContent) === 'English', tag + code + ' English comes first');
    await page.locator(`[data-lang="${code}"]`).click();
    ok(await R(() => document.documentElement.lang) === code, tag + code + ' chosen');
    ok(await page.locator('#setupLang').isVisible(), tag + code + ' the language button stays');
    // nothing on the first page may stick out
    const out = await R(() => { document.querySelector('#more').open = true; const W = innerWidth, bad = [];
      if (document.documentElement.scrollWidth > W) bad.push('page wider than the screen');
      for (const e of document.querySelectorAll('#setup .seg span:not(.svg), #setup .btn, #setup legend, .easy > span, .mode small, .place span')) if (e.offsetWidth && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') bad.push(e.textContent.slice(0, 30));
      return bad; });
    ok(!out.length, tag + code + ' too long: ' + out.join(' | '));
    if (code !== 'en') {
      const left = await R(() => [...document.querySelectorAll('#setup legend, #setup .note, #play')].map(e => e.textContent.trim()).filter(t => t && /^[\x20-\x7e]+$/.test(t) && ['Play', 'Players', 'Boards', 'Lives at the start', 'Show what comes next'].includes(t)));
      ok(!left.length, tag + code + ' still English: ' + left);
      await R(k => { const r = window.__rowdy; r.manual(true); r.start({ players: 2, solo: true, kind: k, mode: 'junk' }); r.tick(2); document.querySelector('#bar .start').dispatchEvent(new MouseEvent('click', { detail: 0 })); r.tick(260); }, touch ? 'touch' : 'keys');
      const wide = () => R(() => [...document.querySelectorAll('#stage .ctl .lbl, #panel .btn, #stage .key + .what, #bar .btn')].filter(e => e.offsetWidth && (e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).display !== 'inline' || e.getBoundingClientRect().right > innerWidth + 1)).map(e => e.textContent.slice(0, 24)));
      let long = await wide();
      if (shots) await page.screenshot({ path: `${shots}/${code}-${w}.png` });
      await R(() => { window.__rowdy.tick(1); document.querySelector('#bar .pause-b').dispatchEvent(new MouseEvent('click', { detail: 0 })); });
      long = long.concat(await wide());
      ok(!long.length, tag + code + ' too long in play: ' + long.join(' | '));
      await R(() => { document.querySelector('#panel [data-act=quit]').click(); document.querySelector('#panel [data-act=yes]').click(); });
    }
  }
  await page.locator('#setupLang').click(); await page.locator('[data-lang=en]').click();
  await R(() => { document.querySelector('#more').open = false; });
  ok(await R(() => document.querySelector('legend').textContent) === 'Players' && english.includes('Players'), tag + 'back to English');
  if (codes.includes('ja')) { await page.locator('#setupLang').click(); await page.locator('[data-lang=ja]').click(); await page.reload(); ok(await R(() => document.documentElement.lang) === 'ja', tag + 'remembered'); }
  ok(!errs.length, tag + 'errors ' + errs.join(' / '));
  await ctx.close();
}
// the neighbours move: in the street, on their card, when chosen
{ const { page, ctx } = await open(b, 1280, 800);
  await page.locator('#facade .lodger').first().click(); ok(await page.locator('#facade .lodger.perform').count() === 1, 'the one tapped in the street moves');
  await page.waitForTimeout(1400); ok(await page.locator('#facade .perform').count() === 0, 'and settles');
  for (const id of await page.evaluate(() => RowdyCast.LIST.map(c => c.id))) {
    await page.locator('.who-card').first().click(); await page.locator(`.face-pick[data-id=${id}]`).click();
    const move = await page.evaluate(id => { const f = document.querySelector(`.face.perform[data-move=${id}] .fig`); return f ? getComputedStyle(f).animationName : ''; }, id);
    ok(/^mv-/.test(move), id + ' has a move ' + move);
    await page.locator(`.face-pick[data-id=${id}]`).click(); // the second tap skips the show
    ok(await page.locator('.card.picker').isHidden(), id + ' closes at once on a second tap');
    await page.waitForTimeout(60);
  }
  await page.locator('.who-card').first().click(); await page.locator('.face-pick[data-id=donut]').click(); await page.waitForTimeout(1500);
  ok(await page.locator('.card.picker').isHidden() && await page.locator('.p0 .who-name b').textContent() === 'Donut', 'the picker closes by itself');
  await ctx.close(); }
await b.close();
console.log(`${good} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
