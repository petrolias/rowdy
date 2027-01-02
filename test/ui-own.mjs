// A player's own blocks and sets in the browser (issue #334): the empty places, drawing, changing and removing a
// block, the question before a set goes, and a store of version 1. node test/ui-own.mjs [folder for pictures]
import { chromium, open, toCards } from './ui-lib.mjs';

const shots = process.argv[2];
let pass = 0, fail = 0;
const ok = (v, what) => { if (v) pass++; else { fail++; console.log('FAIL', what); } };
const piece = shape => ({ shape, color: '#3E7BF0', mouth: 'smile', sleep: 'o' });
const two = piece(['E.', '.X']), three = piece(['..X', 'EX.', '...']);
const old = { v: 1, sets: [{ name: 0, blocks: ['mat', 'square', 'step', two, three] }, { name: 1, blocks: ['mat', 'square', three] }] };

const b = await chromium.launch();
for (const [w, h, touch] of [[390, 780, true], [844, 390, true], [1280, 720, false]]) {
  const { ctx, page, errs } = await open(b, w, h, { touch, dpr: shots ? 2 : 1 });
  await page.evaluate(v => localStorage.setItem('rowdy.sets', JSON.stringify(v)), old);
  await page.reload();
  const at = `${w}x${h}`;
  const q = s => page.locator('#sheetCard ' + s);
  const snap = async name => { if (shots) await page.screenshot({ path: `${shots}/${name}-${at}.png` }); };
  const kept = () => page.evaluate(() => JSON.parse(localStorage.getItem('rowdy.sets')));
  const own = () => q('.ownblock');
  const cell = xy => q(`[data-cell="${xy}"]`);

  await page.locator('#openSettings').click();
  await page.locator('#sheetCard [data-act=sets]').click();
  ok(await q('.blockbtns > .blockbtn b').count() === 1, at + ' an old set under 5 is gone');
  ok(await q('.newblock').count() === 1, at + ' one empty place for a set');
  ok(await q('.blockbtn .setpic img').count() === 3, at + ' the picture of a set has its first 3 blocks');
  await snap('1-sets');

  await q('.blockbtns > .blockbtn').first().click();
  ok(await own().count() === 2, at + ' the blocks of the old sets are kept');
  ok(await q('.editblock').count() === 2, at + ' a chosen own block has a pencil');
  await own().nth(0).locator('.blockbtn').click();
  ok(await own().nth(0).locator('.editblock').count() === 0 && await q('.editblock').count() === 1, at + ' one that is not chosen has none');
  await own().nth(0).locator('.blockbtn').click();
  ok(await q('.blockbtn.empty').count() === 1, at + ' one empty square');
  await snap('2-set');

  // the same shape turned is refused
  await q('.blockbtn.empty').click();
  ok(await q('.hint').count() === 0 && await q('.ncount').count() === 0, at + ' no text under an empty drawing');
  // a tap fills, a second tap empties; any number of squares can be kept
  const filled = () => q('.cells [aria-pressed=true]').count();
  for (const xy of ['0,0', '1,0', '2,0', '3,0']) await cell(xy).click();
  ok(await q('[data-sets=made]').isEnabled(), at + ' 4 squares can be kept');
  await snap('2b-four');
  for (const xy of ['4,0', '0,1']) await cell(xy).click();
  ok(await filled() === 6, at + ' no limit of squares');
  for (const xy of ['0,0', '1,0', '2,0', '3,0', '4,0', '0,1']) await cell(xy).click();
  ok(await filled() === 0, at + ' a second tap empties');
  for (const xy of ['0,0', '1,1']) await cell(xy).click();
  ok(await q('[data-sets=made]').isEnabled() === false, at + ' a shape that is there cannot be made again');
  await snap('3-twice');
  await cell('2,2').click(); // three in a slant: new
  await q('[data-sets=made]').click();
  ok(await own().count() === 3 && await q('.blockbtn.empty').count() === 1, at + ' a new block, and again one empty square');
  ok((await kept()).blocks.length === 3, at + ' a drawn block is kept at once');

  // change the new one: it becomes an L of five
  await own().nth(2).locator('.editblock').click();
  ok(await q('.cells [aria-pressed=true]').count() === 3 && await q('[data-sets=delete]').count() === 1, at + ' the pencil opens the block');
  await q('[data-color="#C92F2F"]').click();
  await q('[data-sets=made]').click();
  ok((await kept()).blocks[2].color === '#C92F2F', at + ' the change is kept');

  // the set has 5 (and the new one 6): the first removal is silent, the next one asks
  await q('[data-sets=done]').click();
  await q('.blockbtns > .blockbtn').first().click();
  await own().nth(0).locator('.editblock').click();
  await q('[data-sets=delete]').click();
  ok((await kept()).sets[0].blocks.length === 5, at + ' a removed block leaves the set');
  await own().nth(0).locator('.editblock').click();
  await q('[data-sets=delete]').click();
  ok(await q('[data-sets=keep]').count() === 1, at + ' it asks before a set goes');
  await snap('4-ask');
  await q('[data-sets=keep]').click();
  ok((await kept()).sets.length === 1 && await own().count() === 2, at + ' "Keep it" keeps all');
  await own().nth(0).locator('.editblock').click();
  await q('[data-sets=delete]').click();
  await q('[data-sets=yes]').click();
  ok((await kept()).sets.length === 0 && (await kept()).blocks.length === 1, at + ' the set went with the block');
  await page.locator('#sheet [data-act=close]').click(); // back to Settings
  await page.locator('#sheet [data-act=close]').click();

  // 5 sets: no new place, on the card of the blocks too
  await page.evaluate(() => {
    const sets = [0, 1, 2, 3, 4].map(name => ({ name, blocks: ['mat', 'square', 'step', 'corner_j', 'shelf'] }));
    localStorage.setItem('rowdy.sets', JSON.stringify({ v: 2, blocks: [], sets }));
  });
  await page.locator('#openSettings').click();
  await page.locator('#sheetCard [data-act=sets]').click();
  ok(await q('.blockbtns > .blockbtn').count() === 5 && await q('.newblock').count() === 0, at + ' at most 5 sets');
  await page.locator('#sheet [data-act=close]').click();
  await page.locator('#sheet [data-act=close]').click();
  await toCards(page, { game: 'battle' });
  ok(await page.locator('#step [data-blocks="mine4"]').count() >= 1 && await page.locator('#step [data-blocks="new"]').count() === 0, at + ' no "New set" when full');
  await snap('5-cards');

  ok(!errs.length, at + ' no errors: ' + errs.join(' | '));
  await ctx.close();
}
// a drawn block keeps its colour once it lands (#405), on a phone and on a desktop
for (const [w, h] of [[390, 780], [1280, 720]]) {
  const { ctx, page, errs } = await open(b, w, h);
  const colour = '#F2882E';
  const shapes = [['E'], ['EX', '..'], ['E.', '.X'], ['EXX', '...', '...'], ['EX', 'X.']];
  await page.evaluate(set => localStorage.setItem('rowdy.sets', JSON.stringify({ v: 2, blocks: [], sets: [set] })),
    { name: 0, blocks: shapes.map(shape => ({ ...piece(shape), color: colour })) });
  await page.reload();
  await toCards(page, { players: 2, game: 'battle', blocks: 'mine0' });
  await page.evaluate(() => { window.__rowdy.manual(true); window.__rowdy.start(); });
  await page.keyboard.press('KeyW');
  await page.keyboard.press('ArrowUp');
  await page.evaluate(() => window.__rowdy.tick(181));
  // both slam until both have a block down: a key is held over some steps, so the game cannot miss it
  for (let i = 0; i < 4 && await page.evaluate(() => window.__rowdy.state().match.players.some(p => !p.board.some(v => v >= 26))); i++) {
    for (const key of ['Space', 'Enter']) await page.keyboard.down(key);
    await page.evaluate(() => window.__rowdy.tick(3));
    for (const key of ['Space', 'Enter']) await page.keyboard.up(key);
    await page.evaluate(() => window.__rowdy.tick(40));
  }
  await page.waitForTimeout(600);
  const seen = await page.evaluate(() => {
    const m = window.__rowdy.state().match;
    return m.players.map((player, p) => {
      const at = player.board.findIndex(v => v >= 26);
      if (at < 0) return 'nothing landed';
      // the window is the biggest canvas of the player; the others show what comes next
      const canvas = [...document.querySelectorAll('.mod.p' + p + ' canvas')].sort((a, c) => c.width * c.height - a.width * a.height)[0], S = canvas.width / 9;
      const d = canvas.getContext('2d').getImageData(Math.floor((at % 9 + 0.25) * S), Math.floor((Math.floor(at / 9) - 4 + 0.25) * S), 1, 1).data;
      return '#' + [...d].slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    });
  });
  ok(seen.every(c => c === colour), `${w}x${h} a landed block of one's own keeps its colour: ` + seen.join(' '));
  if (shots) await page.screenshot({ path: `${shots}/6-landed-${w}x${h}.png` });
  ok(!errs.length, `${w}x${h} landed: no errors: ` + errs.join(' | '));
  await ctx.close();
}
await b.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
