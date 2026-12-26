// node test/place-shot.mjs <id> <out.png>: every picture of one place on one sheet
import { chromium, root } from './ui-lib.mjs';
import { readdirSync } from 'node:fs';
const [id, out] = process.argv.slice(2);
const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 1500, height: 1100 } });
page.on('pageerror', e => console.log('ERROR', e.message));
await page.setContent('<style>body{margin:0;padding:8px;background:#888;display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}.b svg{display:block;width:100%;height:100%}</style>');
for (const f of ['cast.js', 'scenes.js', ...readdirSync(root + 'src/places').filter(f => f.endsWith('.js')).sort().map(f => 'places/' + f)]) await page.addScriptTag({ path: root + 'src/' + f });
await page.evaluate(id => {
  const S = RowdyScenes, put = (w, h, x) => document.body.insertAdjacentHTML('beforeend', `<div class="b" style="width:${w}px;height:${h}px;overflow:hidden">${x}</div>`);
  put(900, 375, S.facade(id, ['moon', 'yeti', 'donut']));
  put(320, 192, S.picture(id)); put(200, 250, S.winner(id, 'fish'));
  put(720, 480, S.backdrop(id)); put(223, 400, S.backdrop(id)); put(300, 50, S.awning(id, 'robo', 300, 50));
  const c = document.createElement('canvas'); c.width = 480; c.height = 200; document.body.append(c); const g = c.getContext('2d'), sym = new Path2D(RowdyCast.symbol ? RowdyCast.get('moon').symbol || '' : '');
  g.fillStyle = S.tokens(id).boardA; g.fillRect(0, 0, 480, 200);
  ['#1D4FB8', '#FFC928', '#7FE0C0', '#D93A2B'].forEach((col, i) => { S.paintJunk(g, id, i * 70, 0, 64, col, sym); S.paintJunk(g, id, 300 + i * 26, 0, 24, col, sym); });
  for (let i = 0; i < 6; i++) { S.paintSolid(g, id, i * 64, 90, 64, i); S.paintSolid(g, id, i * 24, 170, 24, i); }
}, id);
await page.screenshot({ path: out, fullPage: true });
await b.close();
