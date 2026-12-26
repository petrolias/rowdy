// QA: every panel must fit (touch cannot scroll the stage), head parts must not collide with 5 rounds. node test/qa-panels.mjs
import { chromium, open } from './ui-lib.mjs';
const b = await chromium.launch();
let fails = 0, n = 0;
const sizes = [[1280,720],[1024,768],[768,1024],[820,1180],[390,700],[390,844],[360,640],[700,720],[844,340],[667,320]];
const check = (page) => page.evaluate(() => {
  const bad = [];
  const veil = document.querySelector('#veil'), p = document.querySelector('#panel');
  if (!veil.hidden) {
    if (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1) bad.push(`panel scrolls ${p.scrollHeight}/${p.clientHeight}`);
    for (const x of p.querySelectorAll('button')) { const r = x.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0 || r.height < 36) bad.push('button ' + x.textContent); }
  }
  // head items inside one module must not sit on each other
  if (veil.hidden) for (const m of document.querySelectorAll('.mod')) {
    const list = [...m.querySelectorAll('.head .badge, .head .name, .head .pots, .head .points, .head .lives, .head .tgt, .next')].filter((e) => e.getBoundingClientRect().width && !e.closest('.tgt .tgtsym'));
    const rs = list.map((e) => [e.getAttribute('class'), e.getBoundingClientRect()]);
    for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
      const a = rs[i][1], c = rs[j][1];
      const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
      if (ox > 2 && oy > 2) bad.push(`${m.className.match(/p\d/)[0]} ${rs[i][0]}/${rs[j][0]} ${ox.toFixed(0)}x${oy.toFixed(0)}`);
    }
    for (const t of m.querySelectorAll('.shutter:not(.up) .shutter-text')) if (t.scrollHeight > t.clientHeight + 1) bad.push('shutter text cut ' + t.scrollHeight + '/' + t.clientHeight);
  }
  return bad;
});
for (const [w,h] of sizes) for (const kind of ['keys','touch']) for (const players of [2,3,4]) {
  // crowds that do not fit are skipped below, once the page has said so
  for (const seating of (kind === 'touch' && players === 2 ? ['face','side'] : [null])) {
    const { ctx, page, errs } = await open(b, w, h, { touch: kind === 'touch' });
    const tag = `${w}x${h} ${kind} ${players} ${seating || ''}`;
    const report = async (stage) => { n++; const r = await check(page); if (r.length) { fails++; console.log('FAIL', tag, stage, r.slice(0, 4).join(' | ')); await page.screenshot({ path: `/tmp/qa/bad-${w}x${h}-${kind}${players}${seating || ''}-${stage}.png` }); } };
    await page.evaluate((s) => { const r = window.__rowdy; r.manual(true); r.start(s); }, { players, kind, arr: seating === 'face' ? 'facing' : seating === 'side' ? 'row' : null, mode: 'junk', rounds: 5, lives: 3 });
    if (!(await page.evaluate(() => window.__rowdy.layout().ok))) { await ctx.close(); continue; }
    await report('ready');
    await page.evaluate(() => document.querySelector('#bar .start').dispatchEvent(new MouseEvent('click', { detail: 0 })));
    await page.evaluate(() => window.__rowdy.tick(175));
    await page.waitForTimeout(350);
    await report('play');
    await page.keyboard.press('Escape'); await report('pause');
    if (await page.locator('[data-act=quit]').count()) { await page.locator('[data-act=quit]').click(); await report('confirm'); await page.locator('[data-act=no]').click(); }
    await page.locator('[data-act=resume]').click(); await page.evaluate(() => window.__rowdy.tick(175));
    // a drawn round, then a whole match
    const end = (win) => page.evaluate((v) => { const r = window.__rowdy, m = r.state().match; m.players.forEach((q, i) => { if (i !== v) { q.motion.doomed = true; q.lives = 0; } }); r.load(m); r.tick(1); }, win);
    await end(-1); await page.waitForTimeout(350); await report('draw');
    for (let i = 0; i < 5; i++) { await page.evaluate(() => window.__rowdy.tick(400)); await end(players - 1); }
    await page.waitForTimeout(350); await report('match');
    if (players === 4 || seating === 'face') await page.screenshot({ path: `/tmp/qa/match-${w}x${h}-${kind}${players}.png` });
    const s = await page.evaluate(() => window.__rowdy.state());
    if (s.screen !== 'matchEnd' || errs.length) { fails++; console.log('FAIL', tag, s.screen, s.wins, errs); }
    await ctx.close();
  }
}
await b.close();
console.log(n, 'screens checked,', fails, 'failures');
process.exit(fails ? 1 : 0);
