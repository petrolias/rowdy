// Screenshots of every screen at many sizes, with busy states. node test/ui-tour.mjs
import { chromium, open, root, finishAnimations } from './ui-lib.mjs';
const b = await chromium.launch();
const sizes = [[1280,720],[1440,900],[700,720],[1024,768],[768,1024],[390,700],[360,640],[390,600],[844,390],[820,1180],[360,600]];
const problems = [];
// text under 13px, sideways scroll, shutter or sign text cut off
const audit = () => {
  const out = [];
  if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways');
  const st = document.querySelector('#setup');
  if (!st.hidden && st.scrollWidth > st.clientWidth) out.push('setup scrolls sideways');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode, e = t.parentElement;
    if (!t.textContent.trim() || /^(SCRIPT|STYLE)$/.test(e.tagName) || !e.getClientRects().length || e.closest('#live,[hidden]')) continue;
    if (getComputedStyle(e).visibility === 'hidden') continue;
    if (parseFloat(getComputedStyle(e).fontSize) < 13) out.push('small text ' + t.textContent);
  }
  for (const s of document.querySelectorAll('.shutter:not(.up) .shutter-text, .sign:not([hidden]), .head, .card')) {
    if (!s.getClientRects().length) continue;
    const box = s.closest('.shutter') ? s.closest('.win') : s;
    if (s.scrollWidth > s.clientWidth + 1) out.push('wide ' + s.className + ' ' + s.scrollWidth + '>' + s.clientWidth);
    if (s.closest('.shutter') && s.offsetHeight > box.clientHeight) out.push('shutter text taller than window ' + s.offsetHeight + '>' + box.clientHeight);
    if (s.classList.contains('head') && s.closest('.mod')) {
      const hr = s.getBoundingClientRect();
      // name, target and previews must not touch one another
      const bits = [...s.querySelectorAll('.id .badge,.name,.tgt'), s.parentElement.querySelector('.next')].filter((c) => c && c.getClientRects().length);
      bits.forEach((a, i) => bits.slice(i + 1).forEach((c) => {
        const p = a.getBoundingClientRect(), q = c.getBoundingClientRect();
        if (p.left < q.right - 0.5 && q.left < p.right - 0.5 && p.top < q.bottom - 0.5 && q.top < p.bottom - 0.5) out.push('head overlap ' + a.getAttribute('class') + ' / ' + c.getAttribute('class'));
      }));
      for (const c of s.querySelectorAll('.badge,.name,.tgt')) {
        if (!c.getClientRects().length) continue;
        const r = c.getBoundingClientRect();
        if (r.left < hr.left - 1 || r.right > hr.right + 1 || r.top < hr.top - 1 || r.bottom > hr.bottom + 1) out.push('head overflow ' + c.getAttribute('class') + ' ' + Math.round(r.right - hr.right) + ',' + Math.round(r.bottom - hr.bottom));
      }
    }
  }
  for (const m of document.querySelectorAll('.mod')) {
    const kids = [...m.querySelectorAll('.clock,.coming > *')];
    if (!kids.length) continue;
    const a = m.querySelector('.awning').getBoundingClientRect();
    const rs = kids.map((k) => k.getBoundingClientRect());
    rs.forEach((r, i) => {
      if (r.left < a.left - 6 || r.right > a.right + 6) out.push('awning chip wider than awning ' + kids[i].className + ' ' + Math.round(r.width) + ' on ' + Math.round(a.width));
      rs.slice(i + 1).forEach((q) => { if (r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1) out.push('awning chips overlap on ' + Math.round(a.width)); });
    });
  }
  const panel = document.querySelector('#veil:not([hidden]) .card');
  if (panel) {
    const p = panel.getBoundingClientRect();
    if (panel.scrollHeight > panel.clientHeight + 1) out.push('panel needs scrolling ' + panel.scrollHeight + '>' + panel.clientHeight);
    for (const t of document.querySelectorAll('.shutter:not(.up) .shutter-text')) {
      const r = t.getBoundingClientRect();
      if (getComputedStyle(t).visibility !== 'hidden' && r.left < p.right && p.left < r.right && r.top < p.bottom && p.top < r.bottom) out.push('shutter text half under panel');
    }
  }
  return [...new Set(out)];
};
const busy = (state) => {
  const r = window.__rowdy, m = r.state().match, n = m.players.length;
  if (m.shared) {
    for (let y = 16; y < 22; y++) for (let x = 0; x < m.shared.cols; x++) if ((x * 7 + y * 3) % 9) { m.shared.board[y * m.shared.cols + x] = 1 + ((x >> 1) + y) % 8; m.shared.links[y * m.shared.cols + x] = 0; }
    m.shared.pocket = ['bomb'];
  } else m.players.forEach((p, i) => {
    for (let y = 16; y < 22; y++) for (let x = 0; x < 10; x++) if ((x * 7 + y * 3 + i) % 9) { p.board[y * 10 + x] = y > 20 ? 10 : y > 18 ? 11 + ((i + 1) % n) : 1 + ((x >> 1) + y) % 8; p.links[y * 10 + x] = 0; }
    p.boardRev++;
    p.pocket = m.mode === 'clock' ? ['bomb', 'clock'] : ['bomb', 'cloud', 'press'];
    if (m.mode === 'battle') {
      p.queue = [{ rows: i === 0 ? 12 : 3 + i, from: (i + 1) % n, ready: m.tick + 9999, hole: 2 }];
      p.effects[['rush', 'cloud', 'press'][i % 3]] = i % 3 === 2 ? 4 : m.tick + 300;
    }
    if (m.mode === 'clock') p.clock = i === 0 ? 7 * 60 : 118 * 60 - i * 1000;
  });
  if (m.mode === 'potato') m.bomb = { live: true, holder: 0, fuse: 600, booms: 1, nextTick: 0 };
  r.load(m); r.tick(3);
};
const only = process.argv[2];
const todo = sizes.filter(([w, h]) => !only || only === `${w}x${h}`);
// four sizes at a time, each in its own browser context
await Promise.all(Array.from({ length: 4 }, async () => { for (let size; (size = todo.shift());) {
  const [w, h] = size;
  const touchy = !(w === 1280 || w === 1440);
  const { ctx, page, errs } = await open(b, w, h, { touch: touchy, dpr: w < 500 ? 3 : 1 });
  const shot = async (name) => { await finishAnimations(page); await page.screenshot({ path: `${root}shots/ui-${name}-${w}x${h}.png`, scale: 'css' }); for (const p of await page.evaluate(audit)) problems.push(`${w}x${h} ${name}: ${p}`); };
  await page.evaluate(() => window.__rowdy.manual(true));
  await shot('setup');
  await page.evaluate(() => { const s = document.querySelector('#setup'); s.scrollTop = s.scrollHeight; });
  if (await page.evaluate(() => { const s = document.querySelector('#setup'); return s.scrollHeight > s.clientHeight; })) await shot('setup-end');
  const crowd = Math.min(w, h) >= 600 && Math.max(w, h) >= 760;
  const runs = touchy ? [['touch', 2, 'battle'], ['touch', 2, 'clock'], ['touch', 2, 'coop']] : [['keys', 2, 'battle'], ['keys', 4, 'clock']];
  if (touchy && crowd) runs.push(['touch', 4, 'battle'], ['touch', 4, 'clock'], ['touch', 3, 'potato']);
  // the widest head: four players by keyboard, also on the narrowest awnings
  if (!touchy) runs.push(['keys', 4, 'battle'], ['keys', 3, 'potato']);
  else runs.push(['keys', 4, 'clock'], ['keys', 4, 'battle'], ['keys', 3, 'potato']);
  for (const [kind, players, mode] of runs) {
    const tag = `${kind}${players}-${mode}`;
    await page.evaluate((s) => window.__rowdy.start(s), { kind, players, mode, rounds: 5 });
    const L = await page.evaluate(() => window.__rowdy.layout());
    if (!L.ok) { await shot(`toosmall-${tag}`); continue; }
    await shot(`ready-${tag}`);
    await page.locator('#bar .start').dispatchEvent('click');
    await page.evaluate((n) => window.__rowdy.tick(n), mode === 'battle' ? 140 : 176);
    if (mode === 'battle') { await shot(`shove-${tag}`); await page.evaluate(() => window.__rowdy.tick(40)); }
    await page.evaluate(busy);
    await shot(`busy-${tag}`);
    if (mode === 'clock') {
      // end the round by the clocks, then the match
      await page.evaluate(() => { const r = window.__rowdy, m = r.state().match; m.players.forEach((p, i) => { if (i) p.clock = 1; }); r.load(m); r.tick(2); });
      await shot(`roundend-${tag}`);
      await page.evaluate(() => window.__rowdy.tick(200 + 170));
      for (let k = 0; k < 4; k++) await page.evaluate(() => { const r = window.__rowdy, m = r.state().match; m.players.forEach((p, i) => { if (i) p.clock = 1; }); r.load(m); r.tick(2); r.tick(380); });
      await shot(`matchend-${tag}`);
      const screen = await page.evaluate(() => window.__rowdy.state().screen);
      if (screen !== 'matchEnd') problems.push(tag + ' not at match end: ' + screen);
    }
  }
  const e = await page.evaluate(() => window.__rowdy.errors);
  if (e.length || errs.length) problems.push(`${w}x${h} errors ${e} ${errs}`);
  await ctx.close();
} }));
await b.close();
console.log(problems.join('\n') || 'no problems');
