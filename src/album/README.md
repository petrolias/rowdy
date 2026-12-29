# The sticker album

A module of its own (issue #133). The game plays without knowing what is in it. How it looks and why, and the stories still open: [DESIGN.md](DESIGN.md).

## How it works for the player
The book button on Home opens three books and says how many of all were found. A tap on a sticker you have opens it big; a shadow wiggles and says how to win it. The pet or country of a place still to be won walks along a small road on the awning of the player's window during the game, a step for every row cleared; at the end of it (`rows` of the `win` rules) it is won there and then. A finished game wins it too, and the friends. After the game each new sticker gets a card that says what it is and why, and the last one flies into the album's button. Confetti for every win and every book opened.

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
| `album.json` | the settings and the books | no |
| `album.js` | what a game wins, what is kept | no |
| `art.js` | the button, and the covers a book can name | no |
| `screen.js` | the books, one book, the road, the cards | yes, through the host |
| `album.css` | the look | |
| `words.json` | the words only the album says, in every language | |
| `RULES.md`, `DESIGN.md` | its rules; its look, choices and next stories | |

```mermaid
flowchart LR
  game[end of a game<br/>ui/page] -->|finished| seam[ui/page/29-album.js<br/>the only seam]
  seam -->|world, storage, game| album[album.js + books]
  seam -->|host| screen[screen.js]
  screen --> album
```

## The seam
`src/ui/page/29-album.js` is the one file that knows both sides. The rest of the game calls only `openAlbum(button)`, `albumScreen(name)` when the screen changes, `albumRows()` when rows clear, and `albumFinished()`. The album is handed:
- a **world**: `places` (`id, name, country, picture(), pet()`) and `friends` (`id, name, figure()`);
- a **host**: `storage, el, button, closeX, setText, sheet(opener), over(), compare(a, b), world(), sound(name), changed()` and the effects `confetti, balloons, hop, wiggle, popIn, fly`, which are the app's own ([src/effects](../effects/README.md)): the album draws none;
- a **finished game**: `{ place, friends: [ids] }`.

Nothing in `src/album/` may name `RowdyEngine`, `RowdyScenes`, `RowdyCast` or another part of the game, and `album.js` never touches the page. `tools/guard.mjs` checks both. So the logic runs in node: `test/album.test.mjs`. In the page: `test/ui-album.mjs`.

## What is kept
`localStorage`, key `rowdy.album`: `{ "have": { "<book>": [ids] }, "fresh": { "<book>": [ids] } }`. It stays on the device. A book with `legacy` takes over an older key once (the passport takes `rowdy.passport`).

## It follows the game
The album has no list of places or friends. It asks for them each time it opens: a new theme, country or character is in its book and in the totals with nothing to change here, and one that leaves stops being counted. A country is any place of a theme group listed by letter; every other place gives a pet. `test/album.test.mjs` checks it.

## album.json
| Key | Says |
|---|---|
| `enabled` | `false` takes the album out: no button, no road, nothing kept or shown |
| `win` | how a sticker is won, below |
| `special` | places that wear a sign: `when` and `symbol` |
| `fullBookEffect` | the effect when a book gets full |
| `books` | the books, in their order |

A book: `id`; `title`; `cover` (a name in `art.js`); `from` (`places` or `friends`); `only` (which of them, by `country` or theme `group`); `art` (`picture`, `pet` or `figure`); `shadow` (`grey` or `shape`); `why` and `how` (the lines of its cards); `effect` (one of [the app's effects](../effects/README.md)); and when needed `look: "passport"`, `byName`, `legacy`.

**Another book** is one more entry, and its new words in `words.json`. For example `{ "id": "adventures", "title": "...", "cover": "paw", "from": "places", "only": { "group": "adventure" }, "art": "pet", ... }`.

## Winning rules and special places
A rule is "when → then". `when` names `place` (theme id), `group` (theme group) or `mode` (game type), one or a list; without `when` it fits always. Rules are read in order and a later one changes only the keys it names.

| `then` key | Says |
|---|---|
| `finish` | a finished game wins the stickers |
| `onlyWinner` | only if somebody at this device won it (a game with nobody to beat counts as won) |
| `rows` | rows cleared in one game that win the place on the road; 0 is no road |

```json
"win": [
  { "then": { "finish": true, "rows": 5 } },
  { "when": { "mode": "race" }, "then": { "onlyWinner": true } },
  { "when": { "place": ["castle"] }, "then": { "finish": false, "rows": 12 } }
]
```

`special` puts a sign on the stickers of some places: `[{ "when": { "place": ["castle", "space"] }, "symbol": "★" }]`. The two places there now are an example. Hidden places are not the album's: they are issue #153.

## Taking it out
- **Switch off:** `"enabled": false` in `album.json`. Collected stickers stay on the device for when it is back.
- **Remove:** delete `src/album/`, `src/ui/page/29-album.js` and `test/*album*`; take out the calls `albumScreen`, `albumRows`, `albumFinished`, `openAlbum` (`git grep -nE 'album[A-Z][a-z]+\(|openAlbum' src/ui`), the button `#openAlbum` in `shell.html`, the `album` lines of `files.mjs`, `build.mjs` and `tools/guard.mjs`. The effects stay: they are the app's.
