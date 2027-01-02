# The sticker album

A module of its own (issue #133). The game plays without knowing what is in it. How it looks and why, and the stories still open: [DESIGN.md](DESIGN.md).

## How it works for the player
The album's card on Home, shaped like a book, shows a few stickers that change (won ones and shadows) and how many of all were found, and opens three books. A tap on a sticker you have opens it big; a shadow opens the same way and says how to win it. The pet or country of a place still to be won walks along a small road on the awning of the player's window during the game (under the board in a game with a clock), a step for every row cleared; at the end of it (`rows` of the `win` rules) the game counts there and then. A finished game counts too, for the place and the friends. A sticker is won after some games and later gets frames (`levels` below). After the game each new sticker or frame gets a card that says what it is, why and what is needed next, and one card lists what is near. The last new one flies into the album. Confetti and balloons for a win, confetti for every book opened. A book listed by name (the passport) has the letters of "Where?" at the side. Where a theme is chosen, a won one has a check mark and the others an empty dashed frame.

| Book | A sticker is | A game counts when |
|---|---|---|
| Passport | a stamp with the country's picture | finishing a game there |
| Pets | a sticker of the pet of any other place | finishing a game there |
| Friends | a character | finishing a game with that character |

Win or lose counts. A game left early gives nothing. The computer collects nothing. In Link Play each device collects its own player's stickers. No chance, no streaks, no dates, nothing locked.

**Trying it full or empty:** `?demoAlbumEmpty=true`, `?demoAlbumHalf=true` or `?demoAlbumFull=true` in the address ([FLAGS](../../../docs/tech/FLAGS.md)).

## The parts
| File | What it is | Touches the page |
|---|---|---|
| `module.json` | on or off, and which files are the module's | no |
| `album.json` | the settings and the books | no |
| `main.js` | listens to the game, adds the card on Home | yes |
| `check.mjs` | what the guard checks of the settings | no |
| `album.js` | what a game wins, what is kept | no |
| `art.js` | the button, and the covers a book can name | no |
| `screen.js` | the books, one book, the road, the cards | yes, through the host |
| `album.css` | the look | |
| `words.json` | the words only the album says, in every language | |
| `RULES.md`, `DESIGN.md` | its rules; its look, choices and next stories | |

## How it meets the game
It is a module: it listens to `screen`, `rows` and `finished` and uses the app it is handed. See [modules](../README.md). `main.js` is where it listens; `screen.js` gets a small host from it. Nothing here names the game. The logic (`album.js`) runs in node: `test/album.test.mjs`. In the page: `test/ui-album.mjs`.

## What is kept
`localStorage`, key `rowdy.album`: `{ "have": { "<book>": [ids] }, "fresh": { "<book>": [ids] }, "games": { "<book>": { id: number } } }`. A sticker had from before the games were counted is never below the first step. It stays on the device. A book with `legacy` takes over an older key once (the passport takes `rowdy.passport`).

## It follows the game
The album has no list of places or friends. It asks for them each time it opens: a new theme, country or character is in its book and in the totals with nothing to change here, and one that leaves stops being counted. A country is any place of a theme group listed by letter; every other place gives a pet. `test/album.test.mjs` checks it.

## album.json
| Key | Says |
|---|---|
| `win` | how a sticker is won, below |
| `levels` | the steps of a sticker, below |
| `near` | a card after a game says a step is near when this many games or fewer are left |
| `special` | places that wear a sign: `when` and `symbol` |
| `fullBookEffect` | the effect when a book gets full |
| `books` | the books, in their order |

A book: `id`; `title`; `cover` (a name in `art.js`); `from` (`places` or `friends`); `only` (which of them, by `country` or theme `group`); `art` (`picture`, `pet` or `figure`); `shadow` (`grey` or `shape`); `why` and `how` (the lines of its cards); `effect` (one of [the app's effects](../../effects/README.md)); and when needed `look: "passport"`, `byName`, `legacy`.

**Another book** is one more entry, and its new words in `words.json`. For example `{ "id": "adventures", "title": "...", "cover": "paw", "from": "places", "only": { "group": "adventure" }, "art": "pet", ... }`.

## Steps and frames
`levels` is a list, the games rising. The first step wins the sticker; each later one gives a frame. `games` is the total of games counted, `need` is the line that says how many are left (`{0}` is the number; its words are in `words.json`), `frame` is `gold`, `rainbow` or `sparkle` (their look is in `album.css`, their names in `check.mjs`). Fewer or other numbers, or fewer steps, need no code.

```json
"levels": [
  { "games": 5, "need": "Games left for the sticker: {0}" },
  { "games": 15, "frame": "gold", "need": "Games left for the gold frame: {0}" }
],
"near": 2
```

## Winning rules and special places
A rule is "when → then". `when` names `place` (theme id), `group` (theme group) or `mode` (game type), one or a list; without `when` it fits always. Rules are read in order and a later one changes only the keys it names.

| `then` key | Says |
|---|---|
| `finish` | a finished game counts for the stickers |
| `onlyWinner` | only if somebody at this device won it (a game with nobody to beat counts as won) |
| `rows` | rows cleared in one game at which the road counts the place; 0 is no road |

```json
"win": [
  { "then": { "finish": true, "rows": 5 } },
  { "when": { "mode": "race" }, "then": { "onlyWinner": true } },
  { "when": { "place": ["castle"] }, "then": { "finish": false, "rows": 12 } }
]
```

`special` puts a sign on the stickers of some places: `[{ "when": { "place": ["castle", "space"] }, "symbol": "★" }]`. No place wears one now: the owner decides later. Hidden places are not the album's: they are issue #153.

## Taking it out
- **Switch off:** `"enabled": false` in `module.json`. Nothing of it is built. Collected stickers stay on the device for when it is back.
- **Remove:** delete this folder, `test/*album*` and the section "Sticker album" of the game's [RULES](../../../docs/game/RULES.md). No code changes. The effects stay: they are the app's.
