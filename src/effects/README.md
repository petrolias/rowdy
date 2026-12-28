# Effects

What the board or a window does on screen when something happens: rows clear, or a rival takes seconds or rows. The rules never know about this folder, and effects never change the game.

One effect is one file, named by its id, which is the name it is called by. Each file calls `RowdyFx.add(id, {...})`:

| File | Id | What it does | Called from |
|---|---|---|---|
| `rowSlide.js` | `rowSlide` | the cleared rows move away, left and right | `drawing/art.js`, `cells(prog, i, cols, reduced)` |
| `boardShake.js` | `boardShake` | the window shakes; its look is in `boardShake.css` | `ui/page/55-events.js`, `start(el, ms)` |

To add an effect:

1. Add `<id>.js` here with `RowdyFx.add('<id>', {...})`. Put the look in `<id>.css` in the same folder if it needs CSS.
2. Call it with `RowdyFx.get('<id>')` from the drawing or page that shows it. Never copy its code there.
3. The folder is picked up by `src/files.mjs` by itself: `_kit.js` loads first, and every other `.js` and `.css` here loads with the page.

`_kit.js` is the registry. It has no effect of its own.
