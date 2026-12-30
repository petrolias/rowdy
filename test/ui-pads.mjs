// Game controllers (a mocked navigator.getGamepads), the left-handed choice and the funny scenes. node test/ui-pads.mjs
import { chromium, open, inControls } from './ui-lib.mjs';
import { toCards } from './ui-lib.mjs';
let bad = 0, good = 0;
const ok = (v, what) => { if (v) good++; else { bad++; console.log('FAIL', what); } };
const b = await chromium.launch();

const MOCK = () => {
  const make = (i) => ({ index: i, connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) });
  window.__pads = [];
  navigator.getGamepads = () => window.__pads.slice();
  window.__plug = (...ids) => { window.__pads = ids.map((i) => window.__pads.find((p) => p.index === i) || make(i)); };
  window.__btn = (i, n, on) => { window.__pads.find((p) => p.index === i).buttons[n] = { pressed: on, value: on ? 1 : 0 }; };
  window.__axis = (i, n, v) => { window.__pads.find((p) => p.index === i).axes[n] = v; };
};

const home = async (page) => { await page.locator('#bar .back').click(); if (await page.locator('#panel [data-act=yes]').isVisible()) await page.locator('#panel [data-act=yes]').click(); };

async function fresh(w, h, opts = {}, skits = false) {
  const o = await open(b, w, h, opts), p = o.page;
  await p.addInitScript(MOCK);
  if (skits) await p.addInitScript(() => { window.__ROWDY_SKITS__ = true; });
  await p.reload(); await p.waitForTimeout(150);
  p.setDefaultTimeout(5000);
  o.st = () => p.evaluate(() => window.__rowdy.state());
  o.held = () => p.evaluate(() => window.__rowdy.held());
  o.tick = (n) => p.evaluate((n) => window.__rowdy.tick(n), n);
  o.frames = () => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
  o.plug = async (...ids) => { await p.evaluate((ids) => window.__plug(...ids), ids); await o.frames(); };
  o.btn = async (i, n, on) => { await p.evaluate((a) => window.__btn(...a), [i, n, on]); await o.frames(); };
  o.tap = async (i, n) => { await o.btn(i, n, true); await o.btn(i, n, false); };
  o.axis = async (i, n, v) => { await p.evaluate((a) => window.__axis(...a), [i, n, v]); await o.frames(); };
  o.start = async (s) => { await p.evaluate((s) => { window.__rowdy.manual(true); window.__rowdy.start(s); }, s); await o.frames(); };
  o.playing = async (s) => { await o.start(s); await o.tap(0, 0); await o.tap(1, 0); await o.tick(200); };
  o.xs = async () => (await o.st()).match.players.map((q) => q.piece && q.piece.x);
  return o;
}
const KEYS = { players: 2, solo: false, kind: 'keys', mode: 'battle' };

/* ---------- controllers ---------- */
{
  const o = await fresh(1280, 800), { page, errs } = o;
  await o.plug(0, 1);
  await page.locator('#openSettings').click(); await page.locator('#sheetCard [data-act=controls]').click();
  await page.locator('#sheetCard [data-act=controllers]').click();
  ok(!(await page.locator('#sheetCard .padpick').allTextContents()).join().includes('not connected'), 'both controllers are seen');
  for (let n = 0; n < 3; n++) await page.locator('#sheetCard [data-act=close]').click();
  await page.locator('#openSettings').blur();
  await page.locator('#wayParty').click(); await page.locator('[data-players="2"]').click(); await page.locator('#back').click();
  await page.evaluate(() => window.__rowdy.manual(true));
  for (let i = 0; i < 4; i++) await o.tap(0, 9);
  ok((await o.st()).screen === 'countdown', 'Start walks the cards and begins: ' + (await o.st()).screen);
  await o.start(KEYS); // the window that waits for its players, as a reload of a match shows it
  await o.tap(0, 0); await o.tick(5);
  ok((await o.st()).screen === 'ready', 'one Turn is not enough for two players');
  await o.tap(1, 0); await o.tick(5);
  ok((await o.st()).screen === 'countdown', 'Turn makes a player ready');
  await o.tick(200);
  ok((await o.st()).screen === 'play', 'play begins');

  let a = await o.xs();
  await o.btn(0, 14, true); await o.tick(1); await o.btn(0, 14, false); await o.tick(1);
  let c = await o.xs();
  ok(c[0] === a[0] - 1 && c[1] === a[1], 'controller 1 moves only player 1 ' + [a, c]);
  await o.btn(1, 15, true); await o.tick(1); await o.btn(1, 15, false); await o.tick(1);
  a = await o.xs();
  ok(a[1] === c[1] + 1 && a[0] === c[0], 'controller 2 moves only player 2 ' + [c, a]);
  await o.axis(0, 0, 0.9); await o.axis(1, 0, -0.9);
  ok((await o.held()).every((m) => m), 'both sticks held');
  await o.tick(1); await o.axis(0, 0, 0); await o.axis(1, 0, 0); await o.tick(1);
  c = await o.xs();
  ok(c[0] === a[0] + 1 && c[1] === a[1] - 1, 'left stick ' + [a, c]);
  ok((await o.held()).every((m) => !m), 'stick let go');

  await o.btn(0, 14, true);
  await o.tap(1, 9);
  ok((await o.st()).paused, 'Start pauses');
  ok((await o.held()).every((m) => !m), 'nothing held after pause');
  await o.btn(0, 14, false);
  await o.tap(1, 9);
  ok(!(await o.st()).paused, 'Start resumes');
  await o.tick(200);

  // unplugging in play
  await o.btn(0, 14, true); await o.btn(1, 15, true);
  await o.plug(0);
  ok((await o.st()).paused, 'unplugging pauses');
  ok((await o.held()).every((m) => !m), 'nothing held after unplug ' + await o.held());
  await o.btn(0, 14, false);
  await o.plug(0, 1); await o.tap(0, 9); await o.tick(200);

  // the first controller goes: the other one must stay with its own player
  await o.plug(1);
  await o.tap(1, 9); await o.tick(200);
  a = await o.xs();
  await o.btn(1, 14, true); await o.tick(1); await o.btn(1, 14, false); await o.tick(1);
  c = await o.xs();
  ok(c[0] === a[0] && c[1] === a[1] - 1, 'after unplugging controller 1, controller 2 still moves player 2 ' + JSON.stringify([a, c]));

  // both at once, then one comes back with its button held
  await o.plug(0, 1); await o.btn(1, 15, true);
  await o.plug();
  ok((await o.st()).paused && (await o.held()).every((m) => !m), 'both unplugged: paused, nothing held');

  // the sheet from the pause menu
  await o.plug(0, 1);
  await page.locator('#panel [data-act=controls]').click();
  await page.locator('#sheetCard [data-act=controllers]').click();
  ok(await page.locator('#sheetCard.controllers').isVisible(), 'sheet opens from pause');
  await page.locator('#sheetCard [data-act=close]').click(); await page.locator('#sheetCard [data-act=close]').click();
  ok((await o.st()).paused && await page.locator('#panel [data-act=controls]').isVisible(), 'sheet closes back to pause');
  ok(!errs.length, 'errors ' + errs.join(' / '));
  await o.ctx.close();
}

/* ---------- rebinding and seats ---------- */
{
  const o = await fresh(1280, 800), { page, errs } = o;
  const open_ = async () => {
    if (!await page.locator('#sheet').isVisible()) await page.locator('#openSettings').click();
    if (await page.locator('#sheetCard [data-act=controls]').count()) await page.locator('#sheetCard [data-act=controls]').click();
    await page.locator('#sheetCard [data-act=controllers]').click();
  };
  const bind = (at) => page.locator(`[data-padbind="${at}"]`);
  const text = async (at) => (await bind(at).locator('b').textContent());
  await page.locator('#wayParty').click(); await page.locator('[data-players="2"]').click(); await page.locator('#back').click();
  await o.plug(0, 1);
  await open_();
  await bind('0LEFT').click(); await o.tap(0, 4);
  ok(await text('0LEFT') === 'L1', 'rebinding works ' + await text('0LEFT'));
  await bind('0LEFT').click(); await o.tap(0, 15);
  ok(await text('0LEFT') === 'Pad right' && await text('0RIGHT') === 'L1', 'a duplicate swaps ' + [await text('0LEFT'), await text('0RIGHT')]);
  await bind('0LEFT').click(); await o.tap(0, 9);
  ok((await page.locator('#sheetCard .keys-note').textContent()).startsWith('Start always pauses') && (await o.st()).screen === 'setup', 'Start is refused');
  ok((await o.st()).settings.padMaps[0].LEFT === 15, 'Start not saved');
  await o.tap(1, 5);
  ok((await o.st()).settings.padMaps[0].LEFT === 15, 'the other controller cannot set it');
  for (let n = 0; n < 3; n++) await page.keyboard.press('Escape');
  await page.reload(); await page.waitForTimeout(150); await o.plug(0, 1);
  const m = (await o.st()).settings.padMaps;
  ok(m && m[0].LEFT === 15 && m[0].RIGHT === 4, 'survives reload ' + JSON.stringify(m && m[0]));
  await o.playing(KEYS);
  let a = await o.xs();
  await o.btn(0, 4, true); await o.tick(1); await o.btn(0, 4, false); await o.tick(1);
  ok((await o.xs())[0] === a[0] + 1, 'L1 now moves right');
  a = await o.xs();
  await o.btn(0, 15, true); await o.tick(1); await o.btn(0, 15, false); await o.tick(1);
  ok((await o.xs())[0] === a[0] - 1, 'rebound button moves in play');
  await page.reload(); await page.waitForTimeout(150); await o.plug(0, 1);
  if ((await o.st()).screen !== 'setup') { await page.locator('#bar .back').click(); await page.locator('#panel [data-act=yes]').click(); }
  await open_();
  await page.locator('[data-act=resetControllers]').click();
  ok(await text('0LEFT') === 'Pad left', 'reset');
  await page.locator('[data-pad="0"]').click();
  ok((await page.locator('[data-pad="0"]').textContent()) === 'Controller 2' && (await page.locator('[data-pad="1"]').textContent()) === 'Controller 1', 'cycling swaps');
  await page.locator('#sheetCard [data-act=close]').click();
  ok(await page.locator('#sheetCard [data-act=controllers]').isVisible(), 'controllers leads back to Controls');
  await page.locator('#sheetCard [data-act=close]').click();
  ok(await page.locator('#sheetCard [data-act=controls]').isVisible(), 'Controls leads back to Settings');
  await page.locator('#sheetCard [data-act=close]').click();
  await o.playing(KEYS);
  a = await o.xs();
  await o.btn(0, 14, true); await o.tick(1); await o.btn(0, 14, false); await o.tick(1);
  let c = await o.xs();
  ok(c[1] === a[1] - 1 && c[0] === a[0], 'after the swap controller 1 moves player 2 ' + JSON.stringify([a, c]));

  // five controllers: cycling must still move on
  await page.evaluate(() => window.__rowdy.start({ players: 2, padSeats: [0, 1, 2, 3] }));
  await o.tap(0, 9); await o.tap(0, 9);
  await home(page);
  await o.plug(0, 1, 2, 3, 4);
  await open_();
  const got = [];
  for (let i = 0; i < 5; i++) { await page.locator('[data-pad="0"]').click(); got.push(await page.locator('[data-pad="0"]').textContent()); }
  ok(got.join() === 'Controller 2,Controller 3,Controller 4,Controller 1,Controller 2', 'cycling with five controllers ' + got);
  ok(!errs.length, 'errors ' + errs.join(' / '));
  await o.ctx.close();
}

/* ---------- one player ---------- */
{
  const o = await fresh(1280, 800), { errs } = o;
  await o.plug(0);
  await o.start({ ...KEYS, solo: true });
  await o.tap(0, 0); await o.tick(200);
  ok((await o.st()).screen === 'play', 'solo: one Turn starts');
  const a = await o.xs();
  await o.btn(0, 14, true); await o.tick(1); await o.btn(0, 14, false); await o.tick(1);
  ok((await o.xs())[0] === a[0] - 1, 'solo: the first controller plays player 1');
  await o.plug();
  ok((await o.st()).paused, 'solo: unplugging pauses');
  ok(!errs.length, 'errors ' + errs.join(' / '));
  await o.ctx.close();
}

/* ---------- left-handed ---------- */
{
  const o = await fresh(390, 700, { touch: true }), { page, errs } = o;
  const sides = () => page.evaluate(() => [0, 1].map((p) => {
    const x = (c) => { const n = document.querySelector(`.mod.p${p} .ctl.${c}`); let l = n.offsetWidth / 2; for (let e = n; e && !e.classList.contains('mod'); e = e.offsetParent) l += e.offsetLeft; return l; };
    return x('left') > x('turn') ? 'right' : 'left';
  }));
  await page.evaluate(() => window.__rowdy.manual(true));
  const settings = (fn) => inControls(page, fn, 'tap');
  const play = async () => { await toCards(page, { blocks: 'bricks' }); await o.tick(2); };
  const home = async () => { await page.locator('#bar .back').tap(); if (await page.locator('#panel [data-act=yes]').isVisible()) await page.locator('#panel [data-act=yes]').tap(); };
  await settings((press) => press('#sheetCard [data-kind=touch]'));
  await page.locator('#wayParty').tap(); await page.locator('[data-players="2"]').tap(); await page.locator('#back').tap();
  await play();
  ok((await sides()).join() === 'left,left', 'arrows start on the left ' + await sides());
  await home();
  await settings((press) => press('#sheetCard [data-lefty="1"]'));
  await page.reload(); await page.waitForTimeout(150);
  if ((await o.st()).screen !== 'setup') await home();
  const pressed = (p) => page.locator(`#sheetCard [data-lefty="${p}"]`).getAttribute('aria-pressed');
  await settings(async () => ok(await pressed(1) === 'true' && await pressed(0) === 'false', 'left-handed persists'));
  await page.evaluate(() => window.__rowdy.manual(true));
  await play();
  ok((await sides()).join() === 'left,right', 'only that player mirrors ' + await sides());
  ok(!errs.length, 'errors ' + errs.join(' / '));
  await o.ctx.close();
}

/* ---------- funny scenes ---------- */
// fill a board (column 0 open) so that the next piece does not fit
const sink = (o, p) => o.page.evaluate((p) => {
  const r = window.__rowdy, m = r.state().match, q = m.players[p], w = 9;
  q.board = q.board.map((v, i) => (i % w ? 12 : 0)); q.links = q.board.map(() => 0); q.goods = q.board.map(() => 0);
  q.piece = null; q.state = 'wait'; q.timer = 1;
  r.load(m);
}, p);
const skitOn = (o) => o.page.locator('#skit').isVisible();
const until = async (o) => { for (let i = 0; i < 40 && !await skitOn(o); i++) await o.tick(1); return skitOn(o); };
const through = (o) => o.tick(125);
{
  const o = await fresh(1280, 800);
  await o.start(KEYS); await o.page.keyboard.press('KeyW'); await o.page.keyboard.press('ArrowUp'); await o.tick(200);
  await sink(o, 1); await o.tick(40);
  ok(!await skitOn(o), 'no scenes in tests unless asked');
  await o.ctx.close();
}
for (const [w, h, touch] of [[1280, 800, false], [390, 700, true]]) {
  const o = await fresh(w, h, { touch }, true), { page, errs } = o, tag = `${w}x${h}`;
  const s = { ...KEYS, kind: touch ? 'touch' : 'keys', rounds: 1 };
  const go = async (more) => {
    await o.start({ ...s, ...more });
    if ((more.players || 2) > 2) await page.locator('#bar .start').click();
    else if (touch) { await page.locator('.mod.p0 .turn').tap(); await page.locator('.mod.p1 .turn').tap(); }
    else { await page.keyboard.press('KeyW'); await page.keyboard.press('ArrowUp'); }
    await o.tick(200);
    ok((await o.st()).screen === 'play', tag + ' game started');
  };
  // with three players one can go out while the others play on
  const three = { players: 3, kind: 'keys' }; // keys: three windows also fit the phone size
  const seen = [];
  const shot = async () => {
    const kind = await page.locator('#skit .scene').evaluate((e) => e.classList[1]);
    seen.push(kind);
    await page.waitForTimeout(100);
    await page.evaluate(() => document.querySelector('#skit').getAnimations({ subtree: true }).forEach((a) => { a.pause(); a.currentTime = 850; }));
    await page.screenshot({ path: `/tmp/skit-${kind}-${tag}.png` });
  };
  // somebody goes out, four times over to see all four scenes
  for (let i = 0; i < 4; i++) {
    await go({});
    await sink(o, 1);
    ok(await until(o), tag + ' going out shows a scene ' + i);
    if (i === 0) {
      ok(await page.locator('#skit .doll').count() === 2, tag + ' two characters');
      const box = await page.locator('#skit .scene').boundingBox();
      ok(box && Math.abs(box.x + box.width / 2 - w / 2) < 4 && Math.abs(box.y + box.height / 2 - h / 2) < h * 0.08 && box.x >= 0 && box.x + box.width <= w, tag + ' in the middle ' + JSON.stringify(box));
    }
    await shot();
    await through(o);
    await o.tick(200);
  }
  // the start is random, the rotation is not: after the restart take any kind still missing
  for (let i = 0; i < 60 && new Set(seen).size < 4; i++) {
    await go({}); await sink(o, 1); await until(o);
    const kind = await page.locator('#skit .scene').evaluate((e) => e.classList[1]);
    if (!seen.includes(kind)) await shot();
    await through(o);
  }
  ok(new Set(seen).size === 4, tag + ' all four scenes ' + seen);

  // round end
  await go({ rounds: 2 }); await sink(o, 1);
  ok(await until(o) && (await o.st()).screen === 'roundEnd', tag + ' round end scene');
  await through(o);
  ok(!await skitOn(o) && (await o.st()).screen === 'roundEnd', tag + ' round end goes on');
  await o.tick(200);
  ok(['countdown', 'play'].includes((await o.st()).screen), tag + ' next round ' + (await o.st()).screen);
  // match end
  await go({}); await sink(o, 1);
  ok(await until(o) && (await o.st()).screen === 'matchEnd', tag + ' match end scene');
  ok(!await page.locator('#panel [data-act=rematch]').isVisible(), tag + ' no Rematch during the scene');
  await through(o);
  ok(!await skitOn(o) && await page.locator('#panel [data-act=rematch]').isVisible(), tag + ' Rematch afterwards');

  // Start on a controller during the match-end scene must not skip to a rematch under it
  await o.plug(0, 1);
  await go({}); await sink(o, 1); await until(o); await o.tick(45); await o.tap(0, 9);
  ok((await o.st()).screen === 'matchEnd' || !await skitOn(o), tag + ' Start during the scene: ' + (await o.st()).screen + ' with the scene still up');
  await through(o);

  // mid-game: the match waits for the scene
  await go(three); await sink(o, 1); await until(o);
  const before = (await o.st()).match.tick;
  await o.tick(30);
  ok((await o.st()).match.tick === before && await skitOn(o), tag + ' the match waits');
  await through(o);
  ok(!await skitOn(o) && (await o.st()).match.tick > before, tag + ' then play goes on');

  // pause and restart during a scene
  await go(three); await sink(o, 1); await until(o);
  await o.tap(0, 9);
  ok((await o.st()).paused, tag + ' can pause during a scene');
  await page.locator('#panel [data-act=restart]').click(); await page.locator('#panel [data-act=yes]').click();
  ok(!await skitOn(o), tag + ' restart match clears the scene');
  await through(o);

  // home during a scene
  await go(three); await sink(o, 1); await until(o);
  await page.locator('#bar .back').click(); await page.locator('#panel [data-act=yes]').click();
  ok((await o.st()).screen === 'setup' && !await skitOn(o) && await page.locator('#veil').isHidden(), tag + ' home during a scene');
  await go({}); await o.tick(10);
  ok(!await skitOn(o) && (await o.st()).screen === 'play', tag + ' the next game is clean');
  const t = (await o.st()).match.tick; await o.tick(5);
  ok((await o.st()).match.tick === t + 5, tag + ' and runs');

  // reduced motion
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await go({}); await sink(o, 1);
  ok(await until(o) && await page.locator('#skit .scene.still').count() === 1, tag + ' reduced motion scene');
  ok(await page.evaluate(() => document.querySelector('#skit').getAnimations({ subtree: true }).length) === 0, tag + ' reduced motion: nothing moves');
  await page.screenshot({ path: `/tmp/still-${tag}.png` });
  await through(o);
  ok(!await skitOn(o), tag + ' reduced motion scene ends');

  ok(!errs.length, tag + ' errors ' + errs.join(' / '));
  await o.ctx.close();
}
await b.close();
console.log(`${good} passed, ${bad} failed`);
process.exit(bad ? 1 : 0);
