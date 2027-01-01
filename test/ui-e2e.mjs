// End-to-end behaviour of screens and controls against the built page. node test/ui-e2e.mjs
import { chromium, open, root, page_url, toCards, choose, setKind, pickWay } from './ui-lib.mjs';
import { readFileSync } from 'node:fs';
const b = await chromium.launch();
let fails = 0, passes = 0;
const ok = (c, msg) => { if (c) passes++; else { fails++; console.log('FAIL', msg); } };
const st = (p) => p.evaluate(() => window.__rowdy.state());
const R = (p, fn, arg) => p.evaluate(fn, arg);
const noErr = async (page, errs, tag) => {
  const e = await R(page, () => window.__rowdy.errors);
  ok(!e.length && !errs.length, `${tag}: errors ${JSON.stringify(e)} ${JSON.stringify(errs)}`);
};
const pieceX = async (p) => (await st(p)).match.players.map((q) => q.piece && q.piece.x);
async function toPlay(page, settings) {
  await R(page, (s) => { const r = window.__rowdy; r.manual(true); r.start(s); }, settings);
  await page.locator('#bar .start').click();
  await R(page, () => window.__rowdy.tick(175));
  ok((await st(page)).screen === 'play', 'toPlay reaches play ' + JSON.stringify(settings));
}

/* ---- nothing leaves the device: opening the game and starting a match makes no request ---- */
{
  const { ctx, page, errs } = await open(b, 1280, 720);
  const requests = [];
  page.on('request', (r) => { if (!r.url().startsWith('data:') && r.url() !== page_url) requests.push(r.url()); });
  await page.reload(); await page.waitForTimeout(150);
  await toPlay(page, { players: 2, kind: 'keys', mode: 'battle' });
  ok(!requests.length, 'the page made requests: ' + requests);
  await noErr(page, errs, 'no requests');
  await ctx.close();
}

/* ---- keyboard, four players ---- */
{
  const { ctx, page, errs } = await open(b, 1280, 720);
  // setup by real clicks
  ok((await R(page, () => { const r = document.querySelector('#wayCpu').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })), 'Play visible at 1280x720');
  await setKind(page, 'keys', 'click');
  await pickWay(page, '#wayParty');
  await page.locator('[data-players="4"]').click();
  await page.locator('#back').click();
  await page.locator('#openSettings').click(); await page.locator('#sheetCard [data-act=controls]').click();
  ok((await page.locator('#kindNote').textContent()).includes('keyboards miss keys'), 'many-keys note');
  await page.locator('#sheet [data-act=close]').click(); await page.locator('#sheet [data-act=close]').click();
  await R(page, () => window.__rowdy.manual(true));
  await toCards(page, { players: 4, game: 'battle', blocks: 'bricks' });
  ok((await st(page)).screen === 'countdown', 'Start -> countdown');
  await R(page, () => window.__rowdy.start()); // the ready window, as a reload of a match shows it
  // every key lights up in the ready state
  const turns = ['KeyW', 'KeyT', 'KeyI', 'ArrowUp'];
  const lefts = ['KeyA', 'KeyF', 'KeyJ', 'ArrowLeft'];
  for (const k of lefts) await page.keyboard.down(k);
  await R(page, () => window.__rowdy.tick(2));
  ok(JSON.stringify(await R(page, () => window.__rowdy.held())) === '[1,1,1,1]', 'four lefts held together');
  ok((await page.locator('.cap.on').count()) === 4, 'four keycaps lit');
  for (const k of lefts) await page.keyboard.up(k);
  await R(page, () => window.__rowdy.tick(2));
  ok((await page.locator('.cap.on').count()) === 0, 'keycaps released');
  for (const k of turns) { await page.keyboard.press(k); await R(page, () => window.__rowdy.tick(2)); }
  let s = await st(page);
  ok(s.screen === 'countdown', 'all ready -> countdown: ' + s.screen);
  await page.keyboard.press('KeyW');       // tapped during the countdown: must not turn the first piece
  await R(page, () => window.__rowdy.tick(180));
  s = await st(page);
  ok(s.screen === 'play', 'countdown -> play');
  await R(page, () => window.__rowdy.tick(3));
  s = await st(page);
  ok(s.match.players.every((p) => p.piece && p.piece.rot === 0), 'no leaked turn');
  // four real keys down at once move four pieces
  let x0 = await pieceX(page);
  for (const k of ['KeyA', 'KeyH', 'KeyJ', 'ArrowRight']) await page.keyboard.down(k);
  await R(page, () => window.__rowdy.tick(1));
  let x1 = await pieceX(page);
  ok(x1[0] === x0[0] - 1 && x1[1] === x0[1] + 1 && x1[2] === x0[2] - 1 && x1[3] === x0[3] + 1, `simultaneous moves ${x0} ${x1}`);
  for (const k of ['KeyA', 'KeyH', 'KeyJ', 'ArrowRight']) await page.keyboard.up(k);
  await R(page, () => window.__rowdy.tick(1));
  // two quick taps both count
  x0 = await pieceX(page);
  await page.keyboard.press('KeyD'); await page.keyboard.press('KeyD');
  await R(page, () => window.__rowdy.tick(2));
  ok((await pieceX(page))[0] === x0[0] + 2, 'two taps = two moves');
  // numpad mirrors the last player
  x0 = await pieceX(page);
  await page.keyboard.press('Numpad4'); await R(page, () => window.__rowdy.tick(1));
  ok((await pieceX(page))[3] === x0[3] - 1, 'numpad4 moves Fish');
  // modifiers are ignored, Meta releases all
  await page.keyboard.down('KeyS'); await page.keyboard.down('Meta'); await page.keyboard.up('Meta');
  ok(JSON.stringify(await R(page, () => window.__rowdy.held())) === '[0,0,0,0]', 'Meta releases');
  await page.keyboard.up('KeyS');
  // Enter after clicking the Pause button does not re-press it
  await page.locator('#bar .pause-b').click();
  ok((await st(page)).paused, 'pause button pauses');
  ok((await page.locator('#panel h2').textContent()) === 'Paused', 'panel title');
  await page.locator('#panel [data-act=resume]').click();
  s = await st(page);
  ok(!s.paused && s.screen === 'countdown', 'resume -> countdown');
  await R(page, () => window.__rowdy.tick(175));
  await page.keyboard.press('Enter'); await R(page, () => window.__rowdy.tick(2));
  ok(!(await st(page)).paused, 'Enter in play does not press a button');
  for (const key of ['Escape', 'KeyP']) {
    await page.keyboard.press(key); ok((await st(page)).paused, key + ' pauses');
    await page.keyboard.press(key); ok(!(await st(page)).paused, key + ' resumes');
    await R(page, () => window.__rowdy.tick(175));
  }
  // held key at pause is released
  await page.keyboard.down('KeyA'); await page.keyboard.press('Escape');
  ok((await R(page, () => window.__rowdy.held()))[0] === 0, 'held cleared on pause');
  await page.keyboard.up('KeyA');
  // panel by keyboard: restart asks, keep playing, then restart
  await page.locator('#panel [data-act=restart]').focus(); await page.keyboard.press('Enter');
  ok((await page.locator('#panel').textContent()).includes('Restart this match? Round wins will be lost.') === false && (await page.locator('#panel h2').textContent()) === 'Restart this match?', 'restart confirm');
  await page.locator('#panel [data-act=no]').focus(); await page.keyboard.press('Space');
  ok((await page.locator('#panel h2').textContent()) === 'Paused', 'keep playing returns');
  const seed = (await st(page)).match.seed;
  await page.locator('#panel [data-act=restart]').click(); await page.locator('#panel [data-act=yes]').click();
  s = await st(page);
  ok(!s.paused && s.screen === 'countdown' && s.match.seed !== seed && s.match.tick === 0, 'restart makes a fresh match');
  // blur shows the click-to-carry-on panel and never resumes by itself
  await R(page, () => window.__rowdy.tick(175));
  await page.keyboard.down('KeyA');
  await R(page, () => window.dispatchEvent(new Event('blur')));
  s = await st(page);
  ok(s.paused && (await page.locator('#panel h2').textContent()) === 'Paused. Click here to carry on.', 'blur pauses');
  ok((await R(page, () => window.__rowdy.held()))[0] === 0, 'held cleared on blur');
  await R(page, () => window.dispatchEvent(new Event('focus'))); await R(page, () => window.__rowdy.tick(60));
  ok((await st(page)).paused, 'no auto resume');
  await page.keyboard.up('KeyA');
  await page.mouse.click(40, 600);
  ok(!(await st(page)).paused, 'click on panel area carries on');
  // resize during play pauses
  await R(page, () => window.__rowdy.tick(175));
  await page.setViewportSize({ width: 1000, height: 650 }); await page.waitForTimeout(500);
  ok((await st(page)).paused, 'cell change pauses');
  await page.setViewportSize({ width: 300, height: 400 }); await page.waitForTimeout(500);
  ok(await page.locator('#tooSmall').isVisible(), 'too small message');
  await page.setViewportSize({ width: 1280, height: 720 }); await page.waitForTimeout(500);
  ok(!(await page.locator('#tooSmall').isVisible()) && (await st(page)).paused, 'back to size, still paused');
  // going back: Home from play asks, and Keep playing (or Escape) goes back to where one was
  await page.locator('#panel [data-act=resume]').click(); await R(page, () => window.__rowdy.tick(175));
  await page.locator('#bar .back').click();
  ok((await st(page)).paused && (await page.locator('#panel h2').textContent()) === 'Leave this match?', 'home from play asks');
  await page.locator('#panel [data-act=no]').click();
  s = await st(page);
  ok(!s.paused && s.screen === 'countdown', 'keep playing: from play, the game goes on');
  await R(page, () => window.__rowdy.tick(175));
  await page.locator('#bar .pause-b').click();
  await page.locator('#panel [data-act=quit]').click();
  await page.locator('#panel [data-act=no]').click();
  ok((await st(page)).paused && (await page.locator('#panel h2').textContent()) === 'Paused', 'keep playing: from pause, still paused');
  await page.locator('#panel [data-act=restart]').click();
  await page.keyboard.press('Escape');
  ok((await st(page)).paused && (await page.locator('#panel h2').textContent()) === 'Paused', 'Escape closes the question only');
  // quit
  await page.locator('#panel [data-act=quit]').click(); await page.locator('#panel [data-act=yes]').click();
  ok((await st(page)).screen === 'setup' && await page.locator('#setup').isVisible() && !(await page.locator('#stage').isVisible()), 'quit -> setup');
  await page.keyboard.press('Escape'); await page.keyboard.press('KeyA');
  await noErr(page, errs, 'keyboard');
  await ctx.close();
}

/* ---- a whole match in every mode, round end, match end, rematch ---- */
const CODES = [['KeyA', 'KeyD', 'KeyE'], ['ArrowLeft', 'ArrowRight', 'Enter']];
for (const [mode, players] of [['battle', 2], ['clock', 3], ['battle', 4], ['potato', 4], ['clock', 4], ['potato', 2]]) {
  const { ctx, page, errs } = await open(b, 1280, 720);
  await toPlay(page, { players, kind: 'keys', mode, rounds: 2 });
  const seen = await R(page, async ({ players }) => {
    const r = window.__rowdy;
    const sets = players === 4 ? ['KeyE', 'KeyY', 'KeyO', 'Enter'] : players === 3 ? ['KeyE', 'KeyO', 'Enter'] : ['KeyE', 'Enter'];
    const screens = new Set(), texts = new Set();
    let i = 0;
    for (; i < 6000; i++) {
      const s = r.state();
      screens.add(s.screen);
      if (s.screen === 'matchEnd') break;
      if (s.screen === 'roundEnd') texts.add(document.querySelector('.shutter-text strong').textContent + ' / ' + document.querySelector('.shutter-text .line1').textContent);
      // everybody but seat 0 slams away
      sets.forEach((code, p) => { if (p > 0) { window.dispatchEvent(new KeyboardEvent('keydown', { code })); window.dispatchEvent(new KeyboardEvent('keyup', { code })); } });
      r.tick(20);
    }
    const s = r.state();
    return { screens: [...screens], texts: [...texts], i, screen: s.screen, wins: s.wins, winner: s.match.winner, ticks: s.match.tick };
  }, { players });
  console.log(mode, players, JSON.stringify(seen));
  ok(seen.screen === 'matchEnd', mode + ' reaches match end');
  ok(seen.screens.includes('roundEnd') && seen.screens.includes('countdown'), mode + ' had round end');
  const h = await page.locator('#panel h2').textContent();
  ok(/^(Winner: .+|Nobody wins.*)$/.test(h), mode + ' result title ' + h);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${root}shots/ui-match-${mode}-${players}.png` });
  // the first 600 ms ignore everything
  await page.locator('#panel [data-act=rematch]').click();
  ok((await st(page)).screen === 'matchEnd', 'early rematch ignored');
  await page.keyboard.press('Escape'); ok((await st(page)).screen === 'matchEnd' && !(await st(page)).paused, 'no pause on result');
  await R(page, () => window.__rowdy.tick(45));
  await page.locator('#panel [data-act=rematch]').click();
  let s = await st(page);
  ok(s.screen === 'countdown' && s.wins.every((w) => w === 0) && s.match.tick === 0 && !s.match.over, mode + ' rematch fresh');
  await noErr(page, errs, mode);
  await ctx.close();
}

/* ---- touch: multi-finger, rotated seat, pad slide, stage buttons ---- */
for (const [w, h, players] of [[390, 700, 2], [360, 640, 2], [768, 1024, 4], [1024, 768, 4], [844, 390, 2], [820, 1180, 3]]) {
  const { ctx, page, errs } = await open(b, w, h, { touch: true, dpr: 2 });
  const cdp = await ctx.newCDPSession(page);
  const tag = `touch ${w}x${h} ${players}p`;
  const touches = new Map();
  const send = (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: [...touches.values()] });
  const down = async (id, pt) => { touches.set(id, { x: pt.x, y: pt.y, id }); await send('touchStart'); };
  const move = async (id, pt) => { touches.set(id, { x: pt.x, y: pt.y, id }); await send('touchMove'); };
  // Chrome lifts the points that touchEnd lists
  const up = async (id) => { const t = touches.get(id); touches.delete(id); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: touches.size ? [t] : [] }); };
  const center = async (sel) => { const r = await page.locator(sel).boundingBox(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
  const tap = async (sel) => { await down(15, await center(sel)); await up(15); };

  await R(page, () => window.__rowdy.manual(true));
  // the default follows the pointer, and every player count can be chosen
  await page.locator('#openSettings').tap(); await page.locator('#sheetCard [data-act=controls]').tap();
  ok((await page.locator('#sheetCard [data-kind=touch]').getAttribute('aria-pressed')) === 'true', tag + ' touch default');
  await page.locator('#sheet [data-act=close]').tap(); await page.locator('#sheet [data-act=close]').tap();
  await pickWay(page, '#wayCpu', 'tap');
  ok((await R(page, () => [...document.querySelectorAll('[data-players]')].every((i) => !i.disabled))), tag + ' no disabled player counts');
  await R(page, (s) => window.__rowdy.start(s), { players, kind: 'touch', mode: 'battle', rounds: 2, arr: players === 4 ? 'facing' : null });
  await page.screenshot({ path: `${root}shots/ui-ready-${w}x${h}-${players}p.png` });
  // try the buttons in the ready state: all at once
  for (let p = 0; p < players; p++) await down(p, await center(`.mod.p${p} .ctl.down-b`));
  await R(page, () => window.__rowdy.tick(1));
  ok(JSON.stringify(await R(page, () => window.__rowdy.held())) === JSON.stringify(Array(players).fill(4)), tag + ' all down held');
  ok((await page.locator('.ctl.down-b.down').count()) === players, tag + ' pressed look');
  for (let p = 0; p < players; p++) await up(p);
  ok((await R(page, () => window.__rowdy.held())).every((m) => m === 0), tag + ' released');
  ok((await st(page)).screen === 'ready', tag + ' still ready');
  for (let p = 0; p < players; p++) { await tap(`.mod.p${p} .ctl.${p % 2 ? 'turnl' : 'turn'}`); await R(page, () => window.__rowdy.tick(1)); }
  ok((await st(page)).screen === 'countdown', tag + ' turns start countdown');
  await R(page, () => window.__rowdy.tick(175));
  let s = await st(page);
  ok(s.screen === 'play' && s.match.handling.das === 12 && s.match.handling.arr === 3, tag + ' play, touch handling');
  await R(page, () => window.__rowdy.tick(2));
  // each player's own "left" moves their piece left, whichever way the seat faces
  let x0 = await pieceX(page);
  for (let p = 0; p < players; p++) await down(p, await center(`.mod.p${p} .ctl.left`));
  await R(page, () => window.__rowdy.tick(1));
  let x1 = await pieceX(page);
  ok(x1.every((x, p) => x === x0[p] - 1), `${tag} everyone left ${x0} -> ${x1}`);
  const split = await R(page, () => window.__rowdy.layout().modules[0].arr === 'split');
  // slide each finger across to right (narrow boards have two separate keys instead of one pad)
  if (split) for (let p = 0; p < players; p++) { await up(p); await down(p, await center(`.mod.p${p} .ctl.right`)); }
  else for (let p = 0; p < players; p++) await move(p, await center(`.mod.p${p} .ctl.right`));
  await R(page, () => window.__rowdy.tick(1));
  ok(JSON.stringify(await R(page, () => window.__rowdy.held())) === JSON.stringify(Array(players).fill(2)), tag + ' slid to right');
  const x2 = await pieceX(page);
  ok(x2.every((x, p) => x === x1[p] + 1), `${tag} slide moves right ${x1} -> ${x2}`);
  // sliding off keeps holding
  const far = await center(`.mod.p0 .ctl.right`);
  await move(0, { x: far.x, y: far.y - 120 });
  ok((await R(page, () => window.__rowdy.held()))[0] === 2, tag + ' off the pad still held');
  // other fingers on other buttons of the same player, and releasing one keeps the rest
  await down(10, await center('.mod.p0 .ctl.turn'));
  ok((await R(page, () => window.__rowdy.held()))[0] === 18, tag + ' two fingers one player');
  await up(10);
  ok((await R(page, () => window.__rowdy.held()))[0] === 2, tag + ' one finger lifts');
  for (let p = 0; p < players; p++) await up(p);
  ok((await R(page, () => window.__rowdy.held())).every((m) => m === 0), tag + ' all up');
  // both turn buttons, through real touches: right is clockwise, left the other way
  await R(page, () => window.__rowdy.tick(2));      // the turn of the test above is still waiting
  const rots = () => R(page, () => window.__rowdy.state().match.players.map((q) => ({ t: q.piece.type, r: q.piece.rot })));
  for (const [cls, step] of [['turn', 1], ['turnl', 3]]) {
    const before = await rots();
    for (let p = 0; p < players; p++) await down(p, await center(`.mod.p${p} .ctl.${cls}`));
    await R(page, () => window.__rowdy.tick(1));
    ok((await R(page, () => window.__rowdy.held())).every((m) => m === (cls === 'turn' ? 16 : 64)), `${tag} ${cls} held`);
    for (let p = 0; p < players; p++) await up(p);
    await R(page, () => window.__rowdy.tick(2));
    const after = await rots();
    ok(after.every((q, p) => q.t === 2 || q.r === (before[p].r + step) % 4), `${tag} ${cls} turns ${JSON.stringify(before)} ${JSON.stringify(after)}`);
  }
  ok((await page.locator('.mod.p0 .ctl.turnl').getAttribute('aria-label')).endsWith(' turn left') && (await page.locator('.mod.p0 .ctl.turn').getAttribute('aria-label')).endsWith(' turn right'), tag + ' turn labels');
  await tap('.mod.p1 .ctl.slam'); await R(page, () => window.__rowdy.tick(12)); await tap('.mod.p1 .ctl.slam'); await R(page, () => window.__rowdy.tick(1));
  ok((await st(page)).match.players[1].stats.pieces >= 1, tag + ' slam works');
  await page.screenshot({ path: `${root}shots/ui-play-${w}x${h}-${players}p.png` });
  // blur does not pause a touch game, hiding does
  await R(page, () => window.dispatchEvent(new Event('blur')));
  ok(!(await st(page)).paused, tag + ' blur ignored on touch');
  await tap('#bar .pause-b');
  ok((await st(page)).paused, tag + ' tap pause');
  await page.screenshot({ path: `${root}shots/ui-pause-${w}x${h}-${players}p.png` });
  await tap('#panel [data-act=resume]');
  s = await st(page);
  ok(!s.paused && s.screen === 'countdown', tag + ' tap resume');
  const muted = s.settings.muted;
  await tap('#bar .sound-b');
  ok(await R(page, () => document.querySelector('#bar .sound-b').getAttribute('data-muted')) === 'true', tag + ' sound toggles exactly once');
  // mouse works on the same button, once
  await page.locator('#bar .sound-b').click();
  ok(await R(page, () => document.querySelector('#bar .sound-b').getAttribute('data-muted')) === 'false', tag + ' mouse toggles once');
  await tap('#bar .pause-b'); await tap('#panel [data-act=quit]'); await tap('#panel [data-act=yes]');
  ok((await st(page)).screen === 'setup', tag + ' quit by touch');
  await noErr(page, errs, tag);
  await ctx.close();
}

/* ---- sandboxed iframe: no storage, keys after a click ---- */
{
  const ctx = await b.newContext({ viewport: { width: 1000, height: 700 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(e.message));
  const html = readFileSync(root + 'build/index.html', 'utf8');
  await page.setContent('<style>body{margin:0}iframe{border:0;width:100%;height:100vh}</style><iframe sandbox="allow-scripts"></iframe>');
  await page.evaluate((h) => { document.querySelector('iframe').srcdoc = h.replace('<head>', '<head><script>window.__ROWDY_TEST__=true</scr' + 'ipt>'); }, html);
  await page.waitForTimeout(600);
  const f = page.frames()[1];
  ok(await f.evaluate(() => { try { window.localStorage.getItem('x'); return false; } catch (e) { return true; } }), 'storage really throws');
  await toCards(f, { game: 'clock', blocks: 'bricks' });
  await page.waitForTimeout(200);
  ok(await f.evaluate(() => window.__rowdy.state().screen === 'countdown' && !window.__rowdy.state().paused), 'iframe: the countdown, without the focus panel');
  await page.keyboard.press('KeyW'); await page.keyboard.press('ArrowUp');
  await page.waitForTimeout(4200); // the confetti, then 3-2-1
  const s = await f.evaluate(() => window.__rowdy.state());
  ok(s.screen === 'play' && s.match.tick > 10, 'iframe: real time play ' + s.screen + ' ' + s.match.tick);
  await page.screenshot({ path: `${root}shots/ui-iframe.png` });
  // clicking outside the frame blurs it
  await f.evaluate(() => window.dispatchEvent(new Event('blur')));
  ok(await f.evaluate(() => window.__rowdy.state().paused), 'iframe: blur pauses');
  ok(!errs.length && !(await f.evaluate(() => window.__rowdy.errors.length)), 'iframe errors ' + errs);
  await ctx.close();
}

/* ---- plain file://, real clock, storage, hot reload ---- */
{
  const ctx = await b.newContext({ viewport: { width: 900, height: 700 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(page_url);
  ok(await page.evaluate(() => window.__rowdy === undefined), 'no test hook by default');
  await toCards(page, { game: 'potato' });
  await page.goto(page_url);
  await pickWay(page, '#wayCpu');
  await page.locator('input[name=easy][value="0"]').click();
  await page.reload();
  ok(await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('rowdy.v1')); return d.mode === 'potato' && d.easy[0] === true; }), 'choices stored');
  await pickWay(page, '#wayCpu');
  ok(await page.locator('input[name=easy][value="0"]').isChecked(), 'choices remembered');
  await page.evaluate(() => localStorage.setItem('rowdy.v1', '{"players":9,"mode":5,"easy":"x"'));
  await page.reload();
  await toCards(page, { place: 'city' });
  ok((await page.locator('[data-game="clock"]').getAttribute('aria-pressed')) === 'true', 'bad storage ignored');
  await ctx.close();

  const c2 = await b.newContext({ viewport: { width: 1000, height: 700 } });
  const p2 = await c2.newPage();
  p2.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p2.on('pageerror', (e) => errs.push(e.message));
  await p2.addInitScript(() => {
    window.__ROWDY_TEST__ = true;
    const saved = window.name;   // survives a reload; sessionStorage on file:// does not always
    window.claude = { hot: { snapshot: (f) => { window.__snap = f; }, data: saved ? JSON.parse(saved) : undefined } };
  });
  await p2.goto(page_url);
  await toPlay(p2, { players: 2, kind: 'keys', mode: 'clock', rounds: 3 });
  await R(p2, () => window.__rowdy.tick(100));
  const before = await st(p2);
  await R(p2, () => { window.name = JSON.stringify(window.__snap()); });
  await p2.reload();
  const after = await st(p2);
  ok(after.screen === 'play' && after.paused && after.match.tick === before.match.tick && JSON.stringify(after.match.players[0].board) === JSON.stringify(before.match.players[0].board), 'hot restore comes back paused');
  await R(p2, () => { window.name = JSON.stringify({ v: 1, screen: 'play', stage: { players: 2 }, match: 7 }); });
  await p2.reload();
  ok((await st(p2)).screen === 'setup', 'broken snapshot -> setup');
  ok(!errs.length, 'file errors ' + errs);
  await c2.close();
}

const box = (page, sel) => page.locator(sel).first().boundingBox();

/* ---- the bug that started it: a phone, and every control on the setup page answers a finger ---- */
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 700 }, screen: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(() => { window.__ROWDY_TEST__ = true; });
  await page.goto(page_url);
  await R(page, () => window.__rowdy.manual(true));
  const tapTile = async (sel, want) => {
    const i = page.locator(`#sheetCard ${sel}`);
    await i.scrollIntoViewIfNeeded();
    await i.tap();
    ok((await i.getAttribute('aria-pressed')) === want, `phone: tapping ${sel} gives ${want}`);
  };
  // every target on the screen in front is at least 40px high
  const targets = async (where) => {
    const low = await R(page, (q) => [...document.querySelectorAll(q)].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 40).map((e) => e.outerHTML.slice(0, 80)), where);
    ok(!low.length, `phone: small targets in ${where} ${low}`);
  };
  await targets('#home button');
  await page.locator('#openSettings').tap();
  for (const want of ['false', 'true']) await tapTile('[data-act=ghost]', want);
  await targets('#sheet button');
  await page.locator('#sheetCard [data-act=controls]').tap();
  for (const k of ['keys', 'touch']) await tapTile(`[data-kind=${k}]`, 'true');
  await targets('#sheet button');
  await page.locator('#sheetCard [data-act=pads]').scrollIntoViewIfNeeded(); await page.locator('#sheetCard [data-act=pads]').tap();
  ok(await page.locator('#sheet').isVisible(), 'phone: touch buttons opens');
  for (let n = 0; n < 3; n++) { await page.locator('#sheet [data-act=close]').scrollIntoViewIfNeeded(); await page.locator('#sheet [data-act=close]').tap(); }
  ok(!(await page.locator('#sheet').isVisible()), 'phone: settings closes');

  await pickWay(page, '#wayParty', 'tap');
  for (const v of [4, 2, 3]) {
    await page.locator(`[data-players="${v}"]`).tap();
    ok((await page.locator(`[data-players="${v}"]`).getAttribute('aria-pressed')) === 'true', `phone: ${v} players selected`);
  }
  ok((await page.locator('.seat').count()) === 3, 'phone: three character cards');
  ok((await page.locator('#crowdNote').textContent()).includes('Turn the screen'), 'phone: says to turn for three');
  const easy = page.locator('input[name=easy][value="1"]');
  await easy.scrollIntoViewIfNeeded(); await easy.tap();
  ok(await easy.isChecked(), 'phone: easy in the card');
  await page.locator('.who-card[data-seat="1"]').tap(); await page.locator('.card.picker').waitFor();
  ok(await page.locator('.card.picker').isVisible() && (await page.locator('.face-pick:not([data-id^="pet-"])').count()) === 24 && await page.locator('.face-pick[data-id^="pet-"].locked').count() > 20, 'phone: picker with 24 and the locked mascots');
  await page.locator('.face-pick[data-id=yeti]').tap(); await page.locator('.card.picker').waitFor({ state: 'hidden' });
  ok((await page.locator('.who-card[data-seat="1"]').textContent()).includes('Yeti'), 'phone: Yeti picked');
  ok((await R(page, () => document.activeElement.getAttribute('data-seat'))) === '1', 'focus returns to the card');
  await targets('#cards button, #cards label');
  ok(await R(page, () => document.querySelector('#setup').scrollWidth <= 390), 'phone: no sideways scroll');
  await page.locator('#next').tap();
  for (const t of ['city', 'beach', 'xmas', 'haunted', 'space', 'tour']) {
    if (!await page.locator(`.pick[data-place="${t}"]`).count()) await page.locator(`[data-tab="${await R(page, (id) => RowdyScenes.LIST.find((q) => q.id === id).group, t)}"]`).tap();
    await page.locator(`.pick[data-place="${t}"]`).tap();
    ok((await R(page, () => JSON.parse(localStorage.getItem('rowdy.v1')).theme)) === t, `phone: place ${t}`);
  }
  await page.locator('[data-tab]').first().tap();
  await page.locator('.pick[data-place]:not(.locked)').nth(1).tap();
  await page.locator('#next').tap();
  for (const m of ['clock', 'potato', 'battle']) {
    await choose(page, 'game', m, 'tap');
    ok((await R(page, () => JSON.parse(localStorage.getItem('rowdy.v1')).mode)) === m, `phone: game ${m}`);
  }
  await targets('#cards button');
  await page.locator('#start').tap();
  ok(await page.locator('#tooSmall').isVisible() && (await page.locator('#smallText').textContent()) === 'Turn your phone sideways' && await page.locator('#turnPic').isVisible(), 'turn prompt');
  await page.screenshot({ path: `${root}shots/v2-ui-turn-390x700.png` });
  await page.setViewportSize({ width: 844, height: 340 }); await page.waitForTimeout(500);
  let s = await st(page);
  ok(!(await page.locator('#tooSmall').isVisible()) && s.screen === 'ready' && !s.paused, 'turned: ready');
  const L = await R(page, () => window.__rowdy.layout());
  ok(L.ok && L.arr === 'row' && L.modules.length === 3 && L.modules[0].arr === 'split', 'turned: split row ' + L.arr + ' ' + L.modules[0].arr + ' ' + L.cell);
  const sizes = await R(page, () => [...document.querySelectorAll('.ctl')].filter((e) => e.offsetParent).map((e) => { const r = e.getBoundingClientRect(); return [r.width, r.height]; }));
  ok(sizes.length === 18 && sizes.every(([w, h]) => w >= 44 && h >= 44), 'turned: 18 targets of 44px ' + sizes.length + ' ' + JSON.stringify(sizes.slice(0, 6)));
  await page.screenshot({ path: `${root}shots/v2-ui-ready3-844x340.png` });
  for (let p = 0; p < 3; p++) await page.locator(`.mod.p${p} .ctl.turn`).tap();
  await R(page, () => window.__rowdy.tick(180));
  s = await st(page);
  ok(s.screen === 'play', 'turned: play');
  let x0 = await pieceX(page);
  for (let p = 0; p < 3; p++) { await page.locator(`.mod.p${p} .ctl.left`).tap(); }
  await R(page, () => window.__rowdy.tick(3));
  let x1 = await pieceX(page);
  ok(x1.every((x, p) => x === x0[p] - 1), `split left ${x0} -> ${x1}`);
  for (let p = 0; p < 3; p++) await page.locator(`.mod.p${p} .ctl.right`).tap();
  await R(page, () => window.__rowdy.tick(3));
  ok((await pieceX(page)).every((x, p) => x === x0[p]), 'split right');
  for (let p = 0; p < 3; p++) await page.locator(`.mod.p${p} .ctl.slam`).tap();
  await R(page, () => window.__rowdy.tick(20));
  ok((await st(page)).match.players.every((q) => q.stats.pieces >= 1), 'split slam');
  // a skill by touch: the slot in the pocket
  await R(page, () => { const r = window.__rowdy, m = r.state().match; m.players[1].pocket = ['rush']; r.load(m); r.tick(1); });
  ok((await page.locator('.mod.p1 .slot:not(.empty)').count()) === 1, 'skill in the pocket');
  await page.screenshot({ path: `${root}shots/v2-ui-play3-844x340.png` });
  await page.locator('.mod.p1 .slot:not(.empty)').tap();
  await R(page, () => window.__rowdy.tick(3));
  s = await st(page);
  ok(s.match.players[1].pocket.length === 0 && (await page.locator('.mod.p1 .slot:not(.empty)').count()) === 0, 'skill used by touch');
  await noErr(page, errs, 'phone');
  await ctx.close();
}

/* ---- too small either way: it says so, next to the buttons ---- */
{
  const { ctx, page, errs } = await open(b, 390, 600, { touch: true });
  await pickWay(page, '#wayParty', 'tap');
  await page.locator('[data-players="3"]').tap();
  ok((await page.locator('#crowdNote').textContent()) === 'This needs a bigger screen.', 'small phone says why');
  await page.locator('#back').tap();
  await toCards(page, { players: 3, game: 'battle', blocks: 'bricks' });
  ok(await page.locator('#smallText').isVisible(), 'and on the stage');
  await page.locator('#tooSmall button').tap();
  ok((await st(page)).screen === 'setup', 'Back from too small');
  await noErr(page, errs, 'small phone');
  await ctx.close();
}

/* ---- keys: remap, swap, refusals, blur, Space, reload, item by key ---- */
{
  const { ctx, page, errs } = await open(b, 1280, 720);
  await page.locator('#openSettings').click(); await page.locator('#sheetCard [data-act=controls]').click();
  await page.locator('#sheetCard [data-kind=keys]').click();
  await page.locator('#sheetCard [data-act=keys]').click();
  const bind = (set, a) => page.locator(`.bind[data-set=${set}][data-bind=${a}]`);
  const key = async (set, a) => (await bind(set, a).locator('b').textContent());
  await bind('A', 'TURN').click();
  ok((await key('A', 'TURN')) === 'Press a key', 'waiting for a key');
  for (const k of ['KeyP', 'Tab', 'F5', 'Alt', 'Control', 'CapsLock']) {
    await page.keyboard.press(k);
    ok((await key('A', 'TURN')) === 'Press a key' && (await page.locator('.keys-note').textContent()).includes('cannot be used'), 'refused ' + k);
  }
  await page.keyboard.press('Escape');
  ok((await key('A', 'TURN')) === 'W' && await page.locator('#sheet').isVisible(), 'Escape cancels, sheet stays');
  await bind('A', 'TURN').click();
  await R(page, () => window.dispatchEvent(new Event('blur')));
  ok((await key('A', 'TURN')) === 'W', 'blur cancels capture');
  await bind('A', 'TURN').click(); await page.keyboard.press('KeyV');
  ok((await key('A', 'TURN')) === 'V', 'A turn is V');
  await bind('A', 'LEFT').click(); await page.keyboard.press('KeyD');
  ok((await key('A', 'LEFT')) === 'D' && (await key('A', 'RIGHT')) === 'A', 'a used key swaps');
  await bind('D', 'USE').click(); await page.keyboard.press('Space');
  ok((await key('D', 'USE')) === 'Space' && await page.locator('#sheet').isVisible(), 'Space can be taken, and does not press the button again');
  ok((await key('D', 'USE')) === 'Space', 'still Space after keyup');
  await page.screenshot({ path: `${root}shots/v2-ui-keys-1280x720.png` });
  await page.keyboard.press('Escape');
  ok((await page.locator('#sheetCard [data-act=keys]').isVisible()), 'Escape goes back to Controls');
  await page.keyboard.press('Escape');
  ok((await page.locator('#sheetCard [data-act=controls]').isVisible()), 'Escape goes back to Settings');
  await page.keyboard.press('Escape');
  ok(!(await page.locator('#sheet').isVisible()), 'Escape closes the sheet');
  await page.reload();
  await toPlay(page, { players: 2, kind: 'keys', mode: 'battle', rounds: 2 });
  ok((await page.locator('.mod.p0 .cap.k-turn .key').textContent()) === 'V', 'hint follows, after reload');
  ok((await page.locator('.mod.p0 .cap.k-slam .key small').count()) === 0, 'Space hint gone');
  await R(page, () => window.__rowdy.tick(3));
  let x0 = await pieceX(page);
  await page.keyboard.press('KeyD'); await R(page, () => window.__rowdy.tick(2));
  ok((await pieceX(page))[0] === x0[0] - 1, 'D now moves left');
  const rot = async () => (await st(page)).match.players[0].piece;
  const r0 = await rot();
  await page.keyboard.press('KeyV'); await R(page, () => window.__rowdy.tick(2));
  ok(r0.type === 2 ? true : (await rot()).rot !== r0.rot, 'V turns');
  await R(page, () => { const r = window.__rowdy, m = r.state().match; m.players[0].pocket = ['rush']; m.players[1].pocket = ['rush', 'cloud']; r.load(m); r.tick(1); });
  await page.keyboard.press('KeyQ'); await page.keyboard.press('Space'); await R(page, () => window.__rowdy.tick(3));
  let s = await st(page);
  ok(s.match.players[0].pocket.length === 0 && s.match.players[1].pocket.length === 1, 'item by key: Q and the remapped Space ' + JSON.stringify(s.match.players.map((p) => p.pocket)));
  ok(s.match.players[0].stats.pieces === 0, 'Space no longer slams for player 1');
  // keys from the pause panel take effect at once
  await page.keyboard.press('Escape');
  await page.locator('#panel [data-act=controls]').click();
  await page.locator('#sheetCard [data-act=keys]').click();
  await page.locator('[data-act=resetKeys]').click();
  await page.locator('#sheet [data-act=close]').click(); // back to Controls
  await page.locator('#sheet [data-act=close]').click();
  ok((await page.locator('.mod.p0 .cap.k-turn .key').textContent()) === 'W' && (await st(page)).paused, 'reset keys from pause');
  await noErr(page, errs, 'keys');
  await ctx.close();
}

/* ---- people, places, tour, shadow, scores, old settings ---- */
{
  const { ctx, page, errs } = await open(b, 1280, 720, { url: page_url + '?demoAllOpen=true' });
  await page.evaluate(() => localStorage.setItem('rowdy.v1', JSON.stringify({ players: 2, kind: 'keys', mode: 'clock', rounds: 2, easy: [true, false, false, false], seating: 'side', muted: true })));
  await page.reload();
  let s = await st(page);
  ok(s.settings.mode === 'clock' && s.settings.easy[0] && s.settings.arr === 'row' && s.settings.ghost && s.settings.skills, 'version 1 settings load ' + JSON.stringify(s.settings));
  await pickWay(page, '#wayCpu');
  await page.locator('.who-card[data-seat="0"]').click(); await page.locator('.card.picker').waitFor();
  ok((await R(page, () => document.activeElement.getAttribute('data-id'))) === 'moon', 'picker focuses the current one');
  await page.locator('.face-pick[data-id=volta]').click(); await page.locator('.card.picker').waitFor({ state: 'hidden' });
  s = await st(page);
  ok(s.settings.cast[0] === 'volta' && s.settings.cast[1] === 'moon', 'swap on duplicate ' + s.settings.cast);
  await page.locator('.who-card[data-seat="0"]').click(); await page.locator('.card.picker').waitFor();
  await page.keyboard.press('Escape');
  ok(!(await page.locator('#sheet').isVisible()), 'Escape closes picker');
  await page.locator('.who-card[data-seat="0"]').click(); await page.locator('.card.picker').waitFor(); await page.locator('.face-pick[data-id=kiki]').click(); await page.locator('.card.picker').waitFor({ state: 'hidden' });
  await page.locator('#next').click();
  const walls = new Set();
  for (const t of ['city', 'beach', 'xmas', 'haunted', 'space']) {
    const group = await R(page, (id) => RowdyScenes.LIST.find((q) => q.id === id).group, t);
    await page.locator(`[data-tab="${group}"]`).click();
    await page.locator(`.pick[data-place="${t}"]`).click();
    const look = await R(page, (id) => ({ wall: getComputedStyle(document.documentElement).getPropertyValue('--wall'), want: RowdyScenes.tokens(id).wall, attr: document.documentElement.getAttribute('data-theme'), svg: !!document.querySelector('#facade svg') }), t);
    walls.add(look.wall);
    ok(look.wall === look.want && look.attr === null && look.svg, 'theme ' + t);
  }
  ok(walls.size === 5, 'five different walls');
  // shadow off really reaches the drawing
  await page.reload();
  await page.locator('#openSettings').click(); await page.locator('#sheetCard [data-act=ghost]').click(); await page.locator('#sheet [data-act=close]').click();
  await R(page, () => {
    const make = RowdyArt.createBoard;
    window.__ghost = [];
    RowdyArt.createBoard = (c) => { const bd = make(c), draw = bd.draw; bd.draw = (m, p, now, o) => { window.__ghost.push(o && o.ghost); return draw(m, p, now, o); }; return bd; };
  });
  await toPlay(page, { players: 2, kind: 'keys', mode: 'battle', rounds: 3, theme: 'tour' });
  ok((await R(page, () => window.__ghost.length && window.__ghost.every((g) => g === false))), 'ghost:false passed');
  await page.keyboard.press('Escape');
  await page.locator('#panel [data-act=ghost]').click();
  ok((await R(page, () => window.__ghost[window.__ghost.length - 1])) === true && (await page.locator('#panel [data-act=ghost]').getAttribute('aria-pressed')) === 'true', 'shadow switched in pause');
  await page.keyboard.press('Escape'); await R(page, () => window.__rowdy.tick(180));
  // tour: a new place every round, without a pause
  const places = [(await st(page)).place];
  const slamOut = () => R(page, () => {
    const r = window.__rowdy;
    for (let i = 0; i < 4000; i++) {
      const sc = r.state().screen;
      if (sc !== 'play') return sc;
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter' })); window.dispatchEvent(new KeyboardEvent('keyup', { code: 'Enter' }));
      r.tick(20);
    }
  });
  ok((await slamOut()) === 'roundEnd', 'round ends');
  ok((await page.locator('.shutter-text').first().textContent()).includes('Winner: '), 'the winner is named between rounds');
  await R(page, () => window.__rowdy.tick(185)); await page.waitForTimeout(300);
  s = await st(page);
  places.push(s.place);
  ok(places[0] === 'city' && places[1] === 'beach' && !s.paused && s.screen === 'countdown', 'tour moves on unpaused ' + places);
  await R(page, () => window.__rowdy.tick(180)); await slamOut(); await R(page, () => window.__rowdy.tick(400)); await slamOut();
  s = await st(page);
  if (s.screen !== 'matchEnd') { await R(page, () => window.__rowdy.tick(400)); await slamOut(); s = await st(page); }
  ok(s.screen === 'matchEnd' && s.scores.some((n) => n > 0) && s.best === Math.max(...s.scores), 'match end scores ' + JSON.stringify([s.screen, s.scores, s.best]));
  const panel = await page.locator('#panel').textContent();
  ok(panel.includes('Best on this device: ' + s.best.toLocaleString('en-US')), 'best shown ' + panel);
  ok((await R(page, () => JSON.parse(localStorage.getItem('rowdy.best')).battle)) === s.best, 'best stored');
  await page.screenshot({ path: `${root}shots/v2-ui-match-end-1280x720.png` });
  await noErr(page, errs, 'looks');
  await ctx.close();
}

/* ---- heads with huge scores never spill, at any size ---- */
for (const [w, h, players, kind] of [[390, 700, 2, 'touch'], [360, 640, 2, 'touch'], [844, 340, 3, 'touch'], [932, 380, 4, 'touch'], [844, 340, 4, 'touch'], [667, 320, 3, 'touch'], [768, 1024, 4, 'touch'], [1280, 720, 4, 'keys'], [667, 320, 4, 'keys'], [390, 700, 4, 'keys'], [390, 600, 2, 'touch']]) {
  const { ctx, page, errs } = await open(b, w, h, { touch: kind === 'touch' });
  await toPlay(page, { players, kind, mode: 'battle', rounds: 5, skills: true, arr: null });
  await R(page, () => { const r = window.__rowdy, m = r.state().match; m.players.forEach((p) => { p.score = 99999; p.pocket = ['bomb', 'cloud']; }); r.load(m); r.tick(1); });
  const cut = () => R(page, () => [...document.querySelectorAll('.mod')].map((mod) => {
    return ['.points', '.level'].filter((q) => {
      const e = mod.querySelector(q), box = e.closest('.head, .tally'), hb = box.getBoundingClientRect(), r = e.getBoundingClientRect();
      const out = (a) => !a.width || a.left < hb.left - 1 || a.right > hb.right + 1 || a.top < hb.top - 1 || a.bottom > hb.bottom + 1;
      return out(r) || e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0 || [...e.children].some((c) => c.getBoundingClientRect().width && out(c.getBoundingClientRect()));
    }).join();
  }).filter(Boolean));
  let spill = await cut();
  ok(!spill.length, `head ${w}x${h} ${players}p ${kind}: score or level cut ${spill}`);
  ok((await R(page, () => [...document.querySelectorAll('.points, .level')].every((e) => /^(Score|Level|Lv)\s*[\d,]+$/.test(e.innerText.replace(/\n/g, ' '))))), `head ${w}x${h}: words ` + await R(page, () => document.querySelector('.level').innerText + '|' + document.querySelector('.points').innerText));
  await R(page, () => { const r = window.__rowdy, m = r.state().match; m.tick = 1200 * 11 - 1; r.load(m); r.tick(2); });
  ok((await R(page, () => [...document.querySelectorAll('.level.is-faster')].map((e) => e.innerText.trim()))).join() === Array(players).fill('Faster!').join(), `head ${w}x${h}: Faster!`);
  spill = await cut();
  ok(!spill.length, `head ${w}x${h} ${players}p ${kind}: cut while faster ${spill}`);
  await R(page, () => window.__rowdy.tick(90));
  ok((await page.locator('.level.is-faster').count()) === 0 && (await R(page, () => document.querySelector('.level').innerText.replace(/\D/g, ''))) === '12', `head ${w}x${h}: level 12 after`);
  await noErr(page, errs, `head ${w}x${h}`);
  await ctx.close();
}

// Blocks: chosen in Settings, reaches the match, survives reload; old pads become the default
{
  const { ctx, page, errs } = await open(b, 390, 700, { touch: true });
  const marked = () => page.evaluate(() => window.__rowdy.state().settings.blocks);
  ok(await marked() === 'rowdy', 'blocks default');
  await toCards(page, { game: 'clock' });
  await choose(page, 'blocks', 'bricks', 'tap');
  ok(await marked() === 'bricks', 'the game card changes the blocks');
  await choose(page, 'blocks', 'rowdy', 'tap');
  await page.screenshot({ path: root + 'shots/v3-setup-390x700.png' });
  await page.locator('#start').tap();
  ok((await st(page)).match.blocks === 'rowdy', 'all blocks reach the match');
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('rowdy.v1')); d.pads = Array(4).fill({ side: 'right', near: 'item', top: 'slam', mid: 'down', big: 'turn' }); localStorage.setItem('rowdy.v1', JSON.stringify(d)); });
  await page.reload();
  let s = await st(page);
  ok(s.settings.blocks === 'rowdy' && s.settings.pads[0].side === 'right' && s.settings.pads[0].inL === 'turnl' && s.settings.pads[0].inR === 'turn', 'blocks and old pads after reload ' + JSON.stringify(s.settings.pads[0]));
  await R(page, () => { window.__rowdy.manual(true); window.__rowdy.start({ players: 2, kind: 'touch', rounds: 1, blocks: 'bricks' }); });
  ok((await st(page)).match.blocks === 'bricks', 'plain reaches the match');
  await noErr(page, errs, 'blocks');
  await ctx.close();
}

// the button screen: swap two, move the arrows, keep it after a reload, reset
{
  const { ctx, page, errs } = await open(b, 390, 700, { touch: true, dpr: 2 });
  await page.locator('#openSettings').tap(); await page.locator('#sheetCard [data-act=controls]').tap();
  await page.locator('#sheetCard [data-kind=touch]').tap();
  await page.locator('#sheetCard [data-act=pads]').tap();
  await page.screenshot({ path: root + 'shots/ui-pads-390x700.png' });
  await page.locator('[data-slot="0inR"]').tap(); await page.locator('[data-slot="0mid"]').tap();
  ok((await page.locator('[data-slot="0inR"]').innerText()).trim() === 'Down', 'pads: turn and down swapped');
  await page.locator('[data-slot="1arrows"]').tap();
  for (let n = 0; n < 3; n++) await page.locator('#sheet [data-act=close]').tap();
  const where = () => page.evaluate(() => [0, 1].map((p) => {
    const q = (c) => { const e = document.querySelector(`.mod.p${p} .ctl.${c}`); return { x: e.offsetLeft + (e.offsetParent.classList.contains('pad') ? e.offsetParent.offsetLeft : 0), y: e.offsetTop }; };
    return { left: q('left'), turn: q('turn'), down: q('down-b') };
  }));
  const start = () => R(page, () => { window.__rowdy.manual(true); window.__rowdy.start({ players: 2, kind: 'touch', mode: 'battle', rounds: 1 }); });
  const check = (w, t) => {
    ok(w[0].left.x < w[0].turn.x && w[0].left.x < w[0].down.x && w[0].down.y > w[0].turn.y, t + ' seat 1 ' + JSON.stringify(w[0]));
    ok(w[1].left.x > w[1].turn.x && w[1].turn.y > w[1].down.y, t + ' seat 2 ' + JSON.stringify(w[1]));
  };
  await start(); check(await where(), 'pads');
  await page.screenshot({ path: root + 'shots/ui-pads-play-390x700.png' });
  await page.goto('about:blank'); await page.goto(page_url);
  await page.waitForTimeout(150);
  await start(); check(await where(), 'pads after reload');
  await noErr(page, errs, 'pads');
  await ctx.close();
}

await b.close();
console.log(`${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
