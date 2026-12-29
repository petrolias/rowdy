# The sticker album

A module of its own (issue #133). The game plays without knowing what is in it. How it looks and why, and the stories still open: [DESIGN.md](DESIGN.md).

## How it works for the player
The book button on Home opens three books, and says how many of all were found. A finished game shows a card for each new sticker: what it is, which book, how many are in it now and why it was won. A tap on a sticker you have makes it jump, with confetti; a tap on a shadow says how to win it and can start that game. The top of the album names the next goal. Before a game, a gift and a shadow show what the place gives. The button on Home has a dot while something is new. In a book, what was collected is in colour and the rest is a shadow. A new sticker hops in its book the first time it is opened, and its cover has a yellow dot until then.

| Book | A sticker is | Won by |
|---|---|---|
| Passport | a stamp with the country's picture | finishing a game there |
| Pets | a sticker of the pet of any other place | finishing a game there |
| Friends | a character | finishing a game with that character |

Win or lose counts. A game left early gives nothing. The computer collects nothing. In Link Play each device collects its own player's stickers. No chance, no streaks, no dates, nothing locked.

**Preview only:** the build of a `feat/album/...` branch shows every book half full, without saving, so the look can be judged. A build of `main` never does. It is in the seam and goes away before the merge to `main`.

## The parts
| File | What it is | Touches the page |
|---|---|---|
| `album.js` | the books' list, what a game wins, what is kept | no |
| `books/<nn>-<id>.js` | one book each: cover, items, what a game earns | no |
| `art.js` | the button on Home | no |
| `screen.js` | the bookcase, one book, the new stickers | yes, through the host |
| `album.css` | the look | |
| `words.json` | the words only the album says, in every language | |

```mermaid
flowchart LR
  game[end of a game<br/>ui/page] -->|finished| seam[ui/page/29-album.js<br/>the only seam]
  seam -->|world, storage, game| album[album.js + books]
  seam -->|host| screen[screen.js]
  screen --> album
```

## The seam
`src/ui/page/29-album.js` is the one file that knows both sides. The rest of the game calls only `openAlbum(button)`, `albumScreen(name)` when the screen changes, and `albumFinished()`. The album is handed:
- a **world**: `places` (`id, name, country, picture(), pet()`) and `friends` (`id, name, figure()`);
- a **host**: `storage, el, button, closeX, sheet(opener), over(), compare(a, b), world(), sound(name), changed(), play(kind, id)`;
- a **finished game**: `{ place, friends: [ids] }`.

Nothing in `src/album/` may name `RowdyEngine`, `RowdyScenes`, `RowdyCast` or another part of the game, and `album.js` and the books never touch the page. `tools/guard.mjs` checks both. So the logic runs in node: `test/album.test.mjs`. In the page: `test/ui-album.mjs`.

## What is kept
`localStorage`, key `rowdy.album`: `{ "have": { "<book>": [ids] }, "fresh": { "<book>": [ids] } }`. It stays on the device. A book with `legacy` takes over an older key once (the passport takes `rowdy.passport`).

## It follows the game
The album has no list of places or friends. It asks for them each time it opens: a new theme, country or character is in its book and in the totals with nothing to change here, and one that leaves stops being counted. A country is any place of a theme group listed by letter; every other place gives a pet. `test/album.test.mjs` checks it.

## Adding a book
Copy a file in `books/` and give it the next number. It calls `RowdyAlbum.addBook({ id, title, look, tint, play, why, how, shadow, byName, items(world), earned(game) })`:
- `items` gives `{ id, name, art() }`, `art` being an SVG string;
- `earned` gives the ids a finished game wins; ids that are not items are ignored;
- `shadow` is `grey` (a picture stays visible, pale) or `shape` (only the outline);
- `byName` sorts by the translated name;
- `tint` colours its cover; `play` is `place` or `friend`, what its button starts;
- `why` and `how` are the lines of its cards, in `words.json`;
- `look` is `passport` for stamps; without it the page holds stickers.

Put its title in `words.json`. If it needs something the world or the finished game does not have, add it in the seam.
