import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const load = () => { try { return require('playwright'); } catch { return require('/opt/npm-tools/node_modules/playwright'); } };
export const { chromium } = load();
export const root = fileURLToPath(new URL('..', import.meta.url));
export const page_url = 'file://' + root + 'build/index.html';
export async function open(browser, w, h, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !!opts.touch, deviceScaleFactor: opts.dpr || 1 });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  await page.addInitScript(() => { window.__ROWDY_TEST__ = true; });
  await page.goto(page_url);
  await page.waitForTimeout(150);
  return { ctx, page, errs };
}
