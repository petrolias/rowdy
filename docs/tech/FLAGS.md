# Flags

A flag is **true or false**. All flags and their whole logic are in [`src/flags.js`](../../src/flags.js). There are two kinds, told by the name:

| Kind | Name | `value` in `flags.js` |
|---|---|---|
| Feature flag | `feature...` | what players get |
| Demo flag | `demo...` | always `false`: only for a try |

## The flags now
Each link opens the live game with the flag on. Album: open the sticker album from Home. Carousel: look at the choice cards.

| Flag | Value | What `true` does | Try it |
|---|---|---|---|
| `demoAlbumEmpty` | `false` | the sticker album with nothing in it | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumEmpty=true) |
| `demoAlbumHalf` | `false` | the sticker album half full | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumHalf=true) |
| `demoAlbumFull` | `false` | the sticker album full | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumFull=true) |
| `demoCarouselEdges` | `false` | the choice cards in the carousel style `edges` | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoCarouselEdges=true) |
| `demoCarouselDeck` | `false` | the choice cards in the carousel style `deck` | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoCarouselDeck=true) |

With one of the album flags the album is made up and nothing is saved. If more than one is `true`: full, then half, then empty. Of the two carousel flags, `edges` wins ([cards](../../src/ui/cards/README.md)).

## Using one
- **In the address**, on any build, previews and the live page: `?demoAlbumFull=true`. Several are joined with `&`: [a full album and the `deck` cards](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumFull=true&demoCarouselDeck=true).
- **Somewhere else:** put the same `?...` after the address of the [beta page](https://beta-rowdy-bricks.petroliaschristopher.workers.dev/) or of a preview.
- **In the code:** `RowdyFlags.get('demoAlbumFull')`; a module uses `app.flag('demoAlbumFull')`. Write the name as a plain string.
- **The switch:** `on: false` in `flags.js`, and the address changes nothing.

Anyone who knows a name can use it on the live page. So a flag only changes what is shown or how it behaves: it never saves over what a player has, and never opens anything that is sold or kept secret.

## Adding and removing a flag
1. **Add:** an entry in `flags.js` with `value`, `about` and `usedIn`, the code that asks, and a row with its link above. A new flag changes nothing for players.
2. **Test** both `true` and `false`.
3. **Remove:** take the entry out of `flags.js`. `npm test` then names every file that still asks. Delete that code and the row above.
