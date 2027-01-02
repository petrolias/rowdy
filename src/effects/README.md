# Effects

What the screen does when something happens: rows clear, a rival takes seconds or rows, a sticker is won. Anything may use them; they live here so no part of the app draws its own. The rules never know about this folder, and effects never change the game.

One effect is one file, named by its id, which is the name it is called by. Each file calls `RowdyFx.add(id, {...})`:

| File | Id | What it does | Called from |
|---|---|---|---|
| `rowSlide.js` | `rowSlide` | the cleared rows move away, left and right | `drawing/board.js`, `cells(prog, i, cols, reduced)` |
| `landing.js` | `landing` | a piece that lands squashes; a drop kicks up dust and nudges the pile | `drawing/board.js`, `squash(t, dropped)`, `nudge(t)`, `dust(...)`, `lines(...)` |
| `boardShake.js` | `boardShake` | the window shakes; its look is in `boardShake.css` | `ui/stage/events.js`, `start(el, ms)` |
| `balloons.js` | `balloons` | balloons rise over the screen | the album, `rise(howMany)` |
| `stars.js` | `stars` | stars pop out and spin | the album, `burst(el, howMany)` |
| `hearts.js` | `hearts` | hearts float up | the album, `burst(el, howMany)` |
| `bubbles.js` | `bubbles` | soap bubbles drift up | the album, `burst(el, howMany)` |
| `fireworks.js` | `fireworks` | three rings of sparks | the album, `burst(el, howMany)` |
| `lineParty.js` | `lineParty` | paper bursts from a window; for four rows the pet crosses it | `ui/stage/events.js`, `show(el, rows, pet)`, behind `featureLineParty` |
| `grumpy.js` | `grumpy` | a frowning neighbour pops up over a window | `ui/stage/events.js`, `show(el, portrait)`, behind `featureGrumpy` |
| `sweat.js` | `sweat` | a drop beside a face on a high stack | `drawing/board.js`, `paint(g, x, y, size, ink)`, behind `featureFear` |
| `confetti.js` | `confetti` | paper rains from the top of the screen | the album, `rain(howMany)` |
| `hop.js` | `hop` | a jump with a squash | the same, `start(el)` |
| `wiggle.js` | `wiggle` | a shake of the head | the same, `start(el)` |
| `popIn.js` | `popIn` | lands big and settles | the same, `start(el)` |
| `flyTo.js` | `flyTo` | a copy flies into another node | the same, `start(from, to, done)` |

To add an effect:

1. Add `<id>.js` here with `RowdyFx.add('<id>', {...})`. Put the look in `<id>.css` in the same folder if it needs CSS.
2. Call it with `RowdyFx.get('<id>')` from the drawing or page that shows it. Never copy its code there.
3. The folder is picked up by `src/files.mjs` by itself: `_kit.js` loads first, and every other `.js` and `.css` here loads with the page.

`_kit.js` is the registry. It has no effect of its own.
