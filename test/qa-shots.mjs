// QA: screenshots of awkward screens. node test/qa-shots.mjs [outdir]
import { chromium, open } from './ui-lib.mjs';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] || '/tmp/qa';
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const sizes = [[390,700],[360,640],[390,844],[768,1024],[1024,768],[844,390],[700,720],[1280,720],[820,1180]];
for (const [w,h] of sizes) for (const n of [2,3,4]) for (const mode of ['clock']) {
  if (n > 2 && !(Math.min(w,h) >= 600 && Math.max(w,h) >= 760)) continue;
  const { ctx, page } = await open(b, w, h, { touch: true });
  await page.evaluate((s) => { const r = window.__rowdy; r.manual(true); r.start(s); }, { players: n, kind: 'touch', mode, rounds: 5 });
  await page.screenshot({ path: `${out}/ready-${w}x${h}-${n}.png` });
  await page.locator('#bar .start').click(); await page.evaluate(() => window.__rowdy.tick(200));
  await page.screenshot({ path: `${out}/play-${w}x${h}-${n}.png` });
  // overlap of bar buttons (with their ledge) against every module part
  const hits = await page.evaluate(() => {
    const res = [];
    const btns = [...document.querySelectorAll('#bar button')].filter((e) => !e.hidden);
    const parts = [...document.querySelectorAll('.mod .head .badge, .mod .head .name, .mod .head .pots, .mod .tgt, .mod .next, .mod .awning, .mod .ctl')];
    for (const x of btns) { const a = x.getBoundingClientRect();
      for (const y of parts) { const r = y.getBoundingClientRect();
        if (!r.width) continue;
        const ox = Math.min(a.right, r.right) - Math.max(a.left, r.left), oy = Math.min(a.bottom + 4, r.bottom) - Math.max(a.top, r.top);
        if (ox > 0 && oy > -2) res.push(`${x.className.split(' ').pop()} vs ${y.closest('.mod').className.match(/p\d/)[0]} ${y.getAttribute('class')} ox=${ox.toFixed(0)} oy=${oy.toFixed(0)}`);
      } }
    return res;
  });
  console.log(w, h, n, JSON.stringify(hits));
  await ctx.close();
}
await b.close();
