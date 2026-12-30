// The key screens, for looking at. node test/ui-shots.mjs -> shots/v2-ui-*.png
import { chromium, open, root, page_url } from './ui-lib.mjs';
const b = await chromium.launch();
const shot = async (page, name, o = {}) => { await page.waitForTimeout(350); await page.screenshot({ path: `${root}shots/v2-ui-${name}.png`, ...o }); };
const scene = (page, settings, play = true) => page.evaluate(([s, go]) => {
  const r = window.__rowdy; r.manual(true); r.start(s);
  if (!go) return;
  document.querySelector('#bar .start').dispatchEvent(new MouseEvent('click', { detail: 0 }));
  r.tick(175);
  for (let i = 0; i < 4; i++) {
    for (let p = 0; p < s.players; p++) {
      const m = r.state().match, q = m.players[p];
      if (q.piece) q.piece.x = [1, 6, 3, 7, 0][(i + p) % 5];
      r.load(m);
    }
    r.tick(40);
    const m = r.state().match;
    m.players.forEach((q) => { if (q.piece) q.piece.y = 17; }); r.load(m); r.tick(70);
  }
  const m = r.state().match;
  m.players.forEach((q, i) => { q.score = 99999 - i * 1234; q.pocket = i % 2 ? [] : ['bomb', 'cloud']; q.queue = [{ rows: 3, from: (i + 1) % s.players, ready: m.tick + 9999, hole: 2 }]; });
  r.load(m); r.tick(2);
}, [settings, play]);

{
  const { ctx, page } = await open(b, 1280, 720);
  await shot(page, 'setup-1280x720');
  await page.locator('#openSettings').click();
  await shot(page, 'setup-more-1280x720');
  await page.locator('#sheetCard [data-act=close]').click();
  await page.locator('#wayParty').click();
  await page.locator('[data-players="4"]').click();
  await page.locator('.who-card[data-seat="0"]').click();
  await page.locator('.card.picker').waitFor();
  await shot(page, 'picker-1280x720');
  await ctx.close();
}
{
  const { ctx, page } = await open(b, 390, 700, { touch: true, dpr: 2 });
  await shot(page, 'setup-390x700');
  await page.locator('#openSettings').tap();
  await shot(page, 'setup-full-390');
  await page.locator('#sheetCard [data-act=controls]').tap();
  await page.locator('#sheetCard [data-kind=keys]').tap();
  await page.locator('#sheetCard [data-act=keys]').tap();
  await shot(page, 'keys-390x700');
  await page.goto(page_url);
  await page.locator('#wayParty').tap();
  await page.locator('[data-players="3"]').tap();
  await page.locator('.who-card[data-seat="2"]').tap();
  await page.locator('.card.picker').waitFor();
  await shot(page, 'picker-390x700');
  await ctx.close();
}
for (const place of ['city', 'beach', 'xmas', 'haunted', 'space']) {
  for (const [w, h, kind] of [[390, 700, 'touch'], [1280, 720, 'keys']]) {
    const { ctx, page, errs } = await open(b, w, h, { touch: kind === 'touch', dpr: kind === 'touch' ? 2 : 1 });
    await scene(page, { players: 2, kind, theme: place, mode: 'battle', rounds: 3, cast: ['yiayia', 'kiki', 'yeti', 'donut'] });
    await shot(page, `${place}-${w}x${h}`);
    if (errs.length) console.log(errs);
    await ctx.close();
  }
}
for (const [w, h, players, kind, mode, name] of [[844, 340, 3, 'touch', 'battle', 'three-844x340'], [932, 380, 4, 'touch', 'battle', 'four-932x380'],
  [667, 320, 3, 'touch', 'clock', 'three-667x320'], [768, 1024, 4, 'touch', 'potato', 'four-768x1024'], [1280, 720, 4, 'keys', 'battle', 'four-keys-1280x720']]) {
  const { ctx, page, errs } = await open(b, w, h, { touch: kind === 'touch', dpr: 2 });
  await scene(page, { players, kind, mode, theme: mode === 'clock' ? 'haunted' : 'city' });
  await shot(page, name);
  if (errs.length) console.log(errs);
  await ctx.close();
}
for (const [w, h, place] of [[390, 700, 'xmas'], [844, 340, 'city']]) {
  const { ctx, page } = await open(b, w, h, { touch: true, dpr: 2 });
  await scene(page, { players: 2, kind: 'touch', theme: place, mode: 'battle', rounds: 1 }, false);
  await shot(page, `ready-${w}x${h}`);
  await page.evaluate(() => { const r = window.__rowdy; document.querySelector('#bar .start').dispatchEvent(new MouseEvent('click', { detail: 0 })); r.tick(175); const m = r.state().match; m.players[0].motion.doomed = true; m.players[1].score = 12345; r.load(m); r.tick(2); });
  await shot(page, `end-${w}x${h}`);
  await ctx.close();
}
await b.close();
