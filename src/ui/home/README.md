# Home

| File | Job |
|---|---|
| `home.json` | what stands where on Home, for each range of screen sizes |
| `arrange.js` | lays Home out as `home.json` says, and runs a carousel |
| `first-page.js` | what each button does, Home and the cards after it |
| `home.js` | the pictures on the cards and buttons, and "Play again" |
| `welcome.js` | the welcome of the first visit |

## home.json

```json
{ "layouts": [
  { "name": "phone", "width": [0, 599],
    "rows": [["title"], ["street"],
             { "carousel": ["party", "playAgain", "solo", "cpu"], "start": "playAgain" },
             ["link", "module:album"],
             ["tutorial", "scores", "settings", "info"]] },
  { "name": "everything else", "rows": [ ] }
] }
```

**Which layout.** The first one whose `width` and `height` hold the screen. Each is `[from, to]` in CSS pixels, both included, `null` for no limit; left out means any. The last layout has neither, so every screen has one.

**Rows,** from top to bottom:
- a list of names: they stand side by side, equally wide;
- `{ "carousel": [names], "start": name }`: a carousel, the names from left to right, `start` in the middle when Home shows. It is the carousel of the choice cards: arrows, swipe, one dot for each card, the neighbours behind the middle one; a tap on a neighbour brings it to the middle, a tap on the middle card chooses it. Optional: `"arrows": false`, `"dots": false`, `"style"`: `depth` (as shipped), `edges` or `deck`. A card that does not show (no last match yet) takes no place, and Solo is then in the middle.

**Names.**

| Name | What | Rules |
|---|---|---|
| `title` | "Rowdy Bricks" in bricks | alone in its row; needed |
| `street` | the windows; takes the height the other rows leave | alone in its row; needed |
| `playAgain` | the last match, one tap away | may be left out. Alone it is a wide button; among cards or in a carousel it is a card. Shows only after a first match |
| `solo`, `cpu`, `party` | the ways to play | needed |
| `link` | Link Play; shows only where it can work | needed |
| `module:album` | the card of a module (`src/modules/<name>`) | may be left out: it then gets a row of its own. A module that is off shows nothing |
| `tutorial`, `scores`, `settings`, `info` | the small buttons | needed; not in a row with cards |

A name stands once in a layout. A row where nothing shows takes no room. `home.json` says where things stand, not how big they are: the sizes are in `src/styles/02-first-page.css`, which makes everything fit.

## Examples
- No carousel on a phone: write `["party", "playAgain", "solo", "cpu"]` in place of `{ "carousel": [...], "start": "playAgain" }`.
- "Play again" as a wide button above the cards, as on a wide screen: take it out of the carousel and add the row `["playAgain"]`.
- No "Play again" at all: take its name out, from its row or from the carousel.

## Check a change
`node --test test/home.test.mjs`, then `node build.mjs` (it stops and says why on a wrong file; the rules are in `tools/check-home.mjs`), then look at it on a phone size and a desktop size. It reaches players with the next publish (a new APK for the Android app).
