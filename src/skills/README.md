# Skills

What a player can find in a piece and use. One folder each; the folder name is the id.

| Folder file | What it holds |
|---|---|
| `rules.js` | `RowdySkills.add(id, { order, keys, needs }, make)`: what it does to a match. Never touches the page |
| `look.js` | `Looks.add('skill', id, look)`: how it is shown and heard |
| `words.json` | its words in every language: `{ "el": { "Bomb": "..." } }` |

## rules.js
`order` places it (lists, weighted draw, order of effects), `keys` are its numbers in `common.skills` besides `target` and `weight`, `needs` what a mechanic must give. `make(K, id)` returns:

| Key | |
|---|---|
| `name` | required |
| `use`, `start`, `tick`, `end` | what happens to the player it lands on |
| `lasting` | it stays for a while; then also `gravity(ticks, player)`, `spawnY(match, player, field, type, x, y)` |
| `wobble(level)` | how much worse the computer judges while it is on it |
| `bot(level, { match, me, tall, full })` | when the computer uses it (without it: a rival skill at once, others never) |

A skill whose `target` is `guard` works by itself: it sends back what comes, and the event has its id.

## look.js
| Key | |
|---|---|
| `line`, `icon`, `picture(H)` | required: the sentence, the icon (layers on a 24 grid), the whole scene of How to play, starting with `H.street` |
| `flat` | a one-colour icon: paths, or the name of one in `drawing/icons.js` |
| `sounds`, `useSound` | its sounds by name; the sound when it is used (`use` if missing, `null` for none) |
| `event(ev, a)` | what the screen does on the event that has its id |
| `board` | what it draws on a window: `step`, `event`, `pile`, `piece`, `over`, `top` (see `drawing/board.js`) |
| `spin` | it turns as it flies |
| `lesson` | `{ words, key, heard, pile(x, y, last, W) }`: the last lesson of the practice window |

## Add, remove
Copy the nearest folder, give it numbers in `common.skills`, list it in the game types that use it and explain its numbers in [balance/README.md](../balance/README.md); a row in [RULES.md](../../docs/game/RULES.md) section 4. To remove one, delete the folder and its entries. Core and screens never name it.

## Checks
The guard: these three files and no other, one id (the folder's), these keys and no other, every word in every language, no id written in core or screens. `test/plug.test.mjs` adds one and removes one. The golden replay: the same matches as before.
