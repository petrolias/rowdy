/* Renders RowdyScenes to shots/v2-scenes-*.png and prints contrast and piece/board distances.
   node test/scenes-preview.mjs */
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fonts = ['src/cast.js', 'test/scenes-stub.js', 'src/scenes.js'].filter(f => fs.existsSync(path.join(root, f)));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1480, height: 900 } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
async function load(html) {
  // the page rule mimics style.css ".facade svg", which also hits nested svgs
  await page.setContent('<style>body{margin:0;padding:8px;background:#888;display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}.b svg{display:block;width:100%;height:100%}</style>');
  for (const f of fonts) await page.addScriptTag({ path: path.join(root, f) });
  await page.evaluate(html);
  await page.waitForTimeout(100);
}
const shot = name => page.screenshot({ path: path.join(root, 'shots', name), fullPage: true });

await load(() => {
  const ids = ['moon', 'bolt', 'clover', 'fish', 'yiayia', 'robo', 'yeti', 'spike', 'inky', 'donut', 'kiki', 'zog'];
  RowdyScenes.LIST.forEach((t, i) => {
    const c = [ids[i % 12], ids[(i + 5) % 12], ids[(i + 7) % 12], ids[(i + 10) % 12]].slice(0, [4, 3, 4, 2, 4][i]);
    for (const w of [1090, 360]) document.body.insertAdjacentHTML('beforeend', `<div class="b" style="width:${w}px;height:${w * 300 / 720}px">${RowdyScenes.facade(t.id, c)}</div>`);
  });
});
await shot('v2-scenes-facades.png');

await load(() => {
  RowdyScenes.LIST.forEach(t => {
    for (const [w, h, k] of [[1280, 720, .5], [390, 700, .5], [844, 340, .5]]) {
      document.body.insertAdjacentHTML('beforeend', `<div style="width:${w * k}px;height:${h * k}px;overflow:hidden"><div class="b" style="width:${w}px;height:${h}px;transform:scale(${k});transform-origin:0 0">${RowdyScenes.backdrop(t.id)}</div></div>`);
    }
  });
});
await shot('v2-scenes-backdrops.png');

await load(() => {
  const div = (w, h, x) => document.body.insertAdjacentHTML('beforeend', `<div class="b" style="width:${w}px;height:${h}px">${x}</div>`);
  const br = () => document.body.insertAdjacentHTML('beforeend', '<div style="flex-basis:100%;height:0"></div>');
  const ids = ['moon', 'yiayia', 'yeti', 'kiki', 'zog'];
  RowdyScenes.LIST.forEach(t => div(270, 162, RowdyScenes.picture(t.id))); br();
  RowdyScenes.LIST.forEach(t => div(110, 66, RowdyScenes.picture(t.id))); br();
  RowdyScenes.LIST.forEach((t, i) => div(270, 338, RowdyScenes.winner(t.id, ids[i]))); br();
  RowdyScenes.LIST.forEach((t, i) => { document.body.insertAdjacentHTML('beforeend', RowdyScenes.awning(t.id, ids[i], 170, 30) + RowdyScenes.awning(t.id, ids[(i + 1) % 5], 260, 46) + RowdyScenes.awning(t.id, ids[(i + 2) % 5], 90, 18)); br(); });
  const chars = ['moon', 'bolt', 'clover', 'fish'];
  RowdyScenes.LIST.forEach(t => {
    const tk = RowdyScenes.tokens(t.id);
    for (const s of [11, 15, 28]) {
      const c = document.createElement('canvas'); c.width = s * 9; c.height = s * 4;
      const g = c.getContext('2d');
      g.fillStyle = tk.boardA; g.fillRect(0, 0, c.width, c.height);
      for (let i = 0; i < 9; i += 2) { g.fillStyle = tk.boardB; g.fillRect(i * s + s, 0, s, c.height); }
      ['#C92F2F', '#3E7BF0', '#FFDD55', '#F78FC4', '#0F7F63', '#B8ECF7', '#6B2E7E', '#F2882E', '#5D6B73'].forEach((col, i) => { g.fillStyle = col; g.fillRect(i * s + 1, 1, s - 2, s - 2); });
      for (let i = 0; i < 9; i++) {
        const id = chars[i % 4], ch = RowdyCast.get(id);
        RowdyScenes.paintJunk(g, t.id, i * s, s, s, i === 8 ? tk.ink : ch.color, new Path2D(RowdyCast.symbol(id).d));
        RowdyScenes.paintSolid(g, t.id, i * s, 3 * s, s, i);
      }
      g.strokeStyle = tk.ghost; g.lineWidth = s < 17 ? 1 : 2;
      g.strokeRect(2 * s + 1, 2 * s + 1, s * 2 - 2, s - 2);
      // shown at 2x so that single pixels can be judged
      c.style.width = c.width * 1.6 + 'px'; c.style.imageRendering = 'pixelated';
      document.body.appendChild(c);
    }
    br();
  });
});
await shot('v2-scenes-small.png');

const rep = await page.evaluate(() => {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
  const lum = h => { const [r, g, b] = rgb(h).map(lin); return .2126 * r + .7152 * g + .0722 * b; };
  const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const lab = h => { const [r, g, b] = rgb(h).map(lin); const f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
    const X = f((.4124 * r + .3576 * g + .1805 * b) / .95047), Y = f(lum(h)), Z = f((.0193 * r + .1192 * g + .9505 * b) / 1.08883);
    return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
  const de = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));
  const PC = ['#C92F2F', '#3E7BF0', '#FFDD55', '#F78FC4', '#0F7F63', '#B8ECF7', '#6B2E7E', '#F2882E', '#5D6B73'];
  return RowdyScenes.LIST.map(({ id }) => {
    const t = RowdyScenes.tokens(id);
    const pairs = [['wallInk', 'wall'], ['buttonInk', 'button'], ['chosenInk', 'chosen'], ['ink', 'boardA']].map(([a, b]) => `${a}/${b} ${cr(t[a], t[b]).toFixed(2)}`);
    const d = PC.flatMap(p => [de(p, t.boardA), de(p, t.boardB)]);
    return `${id}: ${pairs.join(', ')} | ghost ${cr(t.ghost, t.boardA).toFixed(2)}/${cr(t.ghost, t.boardB).toFixed(2)} | min piece dE ${Math.min(...d).toFixed(1)}`;
  }).join('\n');
});
console.log(rep);
console.log('errors:', errors.length ? errors.slice(0, 5) : 'none');
await browser.close();
