// The screens of a match: pocket, going out, winner, Together, sound, turning the phone. node test/ui-match.mjs
import { chromium, open } from './ui-lib.mjs';
const b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
let fails = 0, passes = 0;
const ok = (c, msg) => { if (c) passes++; else { fails++; console.log('FAIL', msg); } };
const R = (p, fn, arg) => p.evaluate(fn, arg);
const st = (p) => R(p, () => window.__rowdy.state());
const shots = process.env.SHOTS;
const shot = async (page, name) => { if (shots) await page.waitForTimeout(450); if (shots) await page.screenshot({ path: `${shots}/${name}.png` }); };

async function play(page, settings) {
  await R(page, (s) => { const r = window.__rowdy; r.manual(true); r.start(s); }, settings);
  await R(page, () => { window.__rowdy.tick(1); });
  await page.locator('#bar .start').click();
  await R(page, () => window.__rowdy.tick(175));
  ok((await st(page)).screen === 'play', 'reaches play ' + JSON.stringify(settings));
}
const give = (page, fn) => page.evaluate(`(() => { const r = window.__rowdy, m = r.state().match; (${fn})(m); r.load(m); r.tick(1); })()`);
const noErr = async (page, errs, tag) => {
  const e = await R(page, () => window.__rowdy.errors);
  ok(!e.length && !errs.length, `${tag}: errors ${JSON.stringify(e)} ${JSON.stringify(errs)}`);
};
// everything a finger needs is on the screen and big enough
const targets = (page) => R(page, () => [...document.querySelectorAll('#mods .ctl, #mods .slot, #bar button')].filter((n) => n.offsetParent).map((n) => {
  const r = n.getBoundingClientRect();
  return { c: n.className, w: r.width, h: r.height, out: r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 };
}));

const SIZES = [[390, 780], [844, 390], [1280, 720]];
for (const [w, h] of SIZES) for (const mode of ['battle', 'coop']) {
  const tag = `${w}x${h} ${mode}`;
  const { ctx, page, errs } = await open(b, w, h, { touch: true });
  await play(page, { kind: 'touch', players: 2, solo: false, mode, theme: 'aquarium', rounds: 3, blocks: 'rowdy' });
  let t = await targets(page);
  ok(t.filter((x) => x.c.includes('slot')).length === 6, tag + ' six pocket places');
  ok(t.every((x) => !x.out), tag + ' buttons on screen ' + JSON.stringify(t.filter((x) => x.out)));
  ok(t.every((x) => x.w >= 43.5 && x.h >= 43.5), tag + ' big enough ' + JSON.stringify(t.filter((x) => x.w < 43.5 || x.h < 43.5)));
  await R(page, () => window.__rowdy.tick(40));
  await give(page, (m) => {
    const f = m.shared || m.players[0];
    if (m.shared) m.shared.pocket = ['bomb']; else { m.players[0].pocket = ['bomb', 'cloud', 'press']; m.players[1].pocket = ['rush', 'boomerang']; }
    const cols = m.shared ? m.shared.cols : 9;
    for (let y = 17; y < 21; y++) for (let x = 0; x < cols - 1; x++) { f.board[y * cols + x] = 1 + (x + y) % 12; f.links[y * cols + x] = 0; }
    if (!m.shared) f.goods[20 * cols] = 'bomb'; f.boardRev++;
  });
  await R(page, () => window.__rowdy.tick(2));
  await shot(page, `${mode}-${w}`);
  if (mode === 'battle') {
    // a tap uses that slot: the cloud lands on the other one
    await page.locator('#mods .p0 .slot').nth(1).tap();
    await R(page, () => window.__rowdy.tick(2));
    let s = await st(page);
    ok(s.match.players[0].pocket.join() === 'bomb,press' && !!s.match.players[1].effects.cloud || s.match.players[1].pocket.length === 1, tag + ' tap uses the slot ' + JSON.stringify(s.match.players[0].pocket));
    await page.locator('#mods .p0 .slot').nth(1).tap();
    await R(page, () => window.__rowdy.tick(70));
    await shot(page, `effects-${w}`);
    // a full window puts that player out, and the other one wins
    await give(page, (m) => { const f = m.players[1]; m.players[0].effects.press = m.players[0].effects.cloud = null; for (let i = 0; i < f.board.length; i++) f.board[i] = i % 9 ? 3 : 0; f.boardRev++; });
    await R(page, () => window.__rowdy.tick(120));
    ok((await st(page)).match.players[1].alive === false, tag + ' a full window puts a player out');
    s = await st(page);
    ok(s.screen === 'roundEnd' || s.screen === 'matchEnd', tag + ' round ends ' + s.screen);
    ok((await page.locator('#mods .shutter-text').first().textContent()).includes('Winner:'), tag + ' says Winner');
    ok(await page.locator('#mods .podium').count() > 0, tag + ' the winner is drawn');
    await page.waitForTimeout(400);
    await shot(page, `winner-${w}`);
    await R(page, () => window.__rowdy.tick(400));
    ok((await st(page)).screen === 'countdown' || (await st(page)).screen === 'play', tag + ' next round starts');
    ok((await page.locator('#mods .count').first().textContent()) !== '', tag + ' counts in');
  } else {
    ok(await page.locator('#mods canvas.board').count() === 1, tag + ' one window');
    ok((await st(page)).match.shared.cols === 14, tag + ' 14 wide');
    await page.locator('#mods .p1 .slot').first().tap();
    await R(page, () => window.__rowdy.tick(20));
    ok((await st(page)).match.shared.pocket.length === 0, tag + ' either player uses the shared pocket');
    await give(page, (m) => { m.match = 0; for (let i = 0; i < m.shared.board.length; i++) m.shared.board[i] = i % 14 ? 3 : 0; m.shared.boardRev++; });
    await R(page, () => window.__rowdy.tick(300));
    const s = await st(page);
    ok(s.screen === 'matchEnd', tag + ' ends ' + s.screen);
    ok((await page.locator('#panel h2').textContent()).startsWith('Level '), tag + ' shows the level');
    ok((await page.locator('#panel').textContent()).includes('Best score'), tag + ' shows the best score');
    await page.waitForTimeout(400);
    await shot(page, `coop-end-${w}`);
  }
  await noErr(page, errs, tag);
  await ctx.close();
}

/* ---- one game is one run: when both go out together it ends too, with the score kept ---- */
for (const [w, h] of SIZES) {
  const { ctx, page, errs } = await open(b, w, h, { touch: true }), tag = `${w}x${h} draw`;
  await play(page, { kind: 'touch', players: 2, solo: false, mode: 'battle', theme: 'city', rounds: 1 });
  await give(page, (m) => { m.players.forEach((q) => { q.score = 1234; q.motion.doomed = true; }); });
  await R(page, () => window.__rowdy.tick(400));
  ok((await st(page)).screen === 'matchEnd', tag + ' ends');
  ok((await page.locator('#panel h2').textContent()).startsWith('Nobody wins'), tag + ' says nobody wins');
  ok((await page.locator('#panel').textContent()).includes('1,234'), tag + ' keeps the score');
  ok(await page.locator('#panel [data-act=rematch]').isVisible() && await page.locator('#panel [data-act=setup]').isVisible(), tag + ' rematch and home');
  await shot(page, `draw-${w}`);
  await page.locator('#panel [data-act=rematch]').tap();
  ok((await st(page)).match.players.every((q) => q.score === 0) && (await st(page)).scores.every((n) => n === 0), tag + ' a new count from zero');
  await noErr(page, errs, tag);
  await ctx.close();
}

/* ---- sound on a phone: the first tap starts it, pause, another tab and a second match keep it ---- */
{
  const { ctx, page, errs } = await open(b, 390, 780, { touch: true });
  const run = () => R(page, async () => {
    await new Promise((r) => setTimeout(r, 500));
    const a = window.RowdyMusic.now();
    await new Promise((r) => setTimeout(r, 700));
    const z = window.RowdyMusic.now();
    return { state: window.RowdySound.context() && window.RowdySound.context().state, moved: !!a && !!z && z.step > a.step };
  });
  await R(page, () => { window.__rowdy.manual(true); window.__rowdy.start({ kind: 'touch', players: 2, mode: 'battle', theme: 'xmas', music: true, muted: false }); });
  await page.locator('#bar .start').tap();
  let s = await run();
  ok(s.state === 'running' && s.moved, 'music after the first tap ' + JSON.stringify(s));
  await R(page, () => window.__rowdy.tick(175));
  await page.locator('#bar .pause-b').tap();
  await page.locator('#panel [data-act=resume]').tap();
  s = await run();
  ok(s.moved, 'music after pause ' + JSON.stringify(s));
  await R(page, () => window.RowdySound.context().suspend());
  await page.touchscreen.tap(5, 5);
  s = await run();
  ok(s.state === 'running' && s.moved, 'music after the browser stopped it ' + JSON.stringify(s));
  await R(page, () => window.__rowdy.start({ kind: 'touch', players: 2, mode: 'coop', theme: 'xmas' }));
  s = await run();
  ok(s.moved, 'music in the second match ' + JSON.stringify(s));
  await noErr(page, errs, 'sound');
  await ctx.close();
}

/* ---- four players, two fingers at once, the phone turned, a reload ---- */
{
  const { ctx, page, errs } = await open(b, 1280, 720, { touch: true });
  await play(page, { kind: 'touch', players: 4, mode: 'battle', theme: 'castle' });
  const s0 = await st(page);
  await R(page, () => {
    for (const p of [0, 1]) document.querySelector('.mod.p' + p + ' .ctl.down-b').dispatchEvent(new PointerEvent('pointerdown', { pointerId: 10 + p, bubbles: true }));
  });
  ok((await R(page, () => window.__rowdy.held())).slice(0, 2).every((m) => m === 4), 'two fingers held at once');
  await R(page, () => window.__rowdy.tick(2));
  await shot(page, 'four-1280');
  await page.setViewportSize({ width: 720, height: 1280 });
  await page.waitForTimeout(400);
  ok((await st(page)).paused, 'turning the screen pauses');
  ok((await R(page, () => window.__rowdy.held())).every((m) => m === 0), 'and lets go of every button');
  await R(page, () => window.__rowdy.load(window.__rowdy.state().match));
  ok((await st(page)).match.tick >= s0.match.tick, 'a saved match loads again');
  await noErr(page, errs, 'four');
  await ctx.close();
}

console.log(`ui-match: ${passes} passed, ${fails} failed`);
await b.close();
process.exit(fails ? 1 : 0);
