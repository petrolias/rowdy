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
| `featureCardsRelief` | `true` | cards and buttons with a light edge, a darker band and uneven corners; `false` gives the plain frame | [off](https://rowdy-bricks.petroliaschristopher.workers.dev/?featureCardsRelief=false) |
| `featureLineParty` | `false` | cleared rows are celebrated: paper out of the window, more for more rows; four bring the pet across | [on](https://rowdy-bricks.petroliaschristopher.workers.dev/?featureLineParty=true) |
| `featureFear` | `false` | a high stack: the faces on the board open wide and sweat | [on](https://rowdy-bricks.petroliaschristopher.workers.dev/?featureFear=true) |
| `featureGrumpy` | `false` | a neighbour who gets junk pops up and huffs, and the window shakes | [on](https://rowdy-bricks.petroliaschristopher.workers.dev/?featureGrumpy=true) |
| `featureEndShow` | `false` | the end of a game: confetti and fireworks | [on](https://rowdy-bricks.petroliaschristopher.workers.dev/?featureEndShow=true) |
| `featureHiddenWorlds` | `true` | some worlds and mascots are hidden until won ([rewards](../../src/modules/rewards/README.md)); `false` opens all | [off](https://rowdy-bricks.petroliaschristopher.workers.dev/?featureHiddenWorlds=false) |
| `demoAllOpen` | `false` | every world and mascot open | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAllOpen=true) |
| `demoWorldsOpen` | `false` | every world open | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoWorldsOpen=true) |
| `demoFriendsOpen` | `false` | every character and mascot open | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoFriendsOpen=true) |
| `demoAllHidden` | `false` | like a new player: nothing opened, no stars | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAllHidden=true) |
| `demoStars` | `false` | 30 made-up stars on top of what the player has, to try opening | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoStars=true) |
| `demoAlbumEmpty` | `false` | the sticker album with nothing in it | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumEmpty=true) |
| `demoAlbumHalf` | `false` | the sticker album half full | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumHalf=true) |
| `demoAlbumFull` | `false` | the sticker album full | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumFull=true) |
| `demoCarouselEdges` | `false` | the choice cards in the carousel style `edges` | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoCarouselEdges=true) |
| `demoCarouselDeck` | `false` | the choice cards in the carousel style `deck` | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoCarouselDeck=true) |
| `demoCardsRetro` | `false` | cards and buttons with a light edge, a darker band and square corners | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoCardsRetro=true) |
| `demoLineParty` | `false` | every piece that lands shows the line party of 1, 2, 3 and 4 rows in turn | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoLineParty=true) |
| `demoGrumpy` | `false` | every piece that lands makes its window huff | [open](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoGrumpy=true) |

With `demoAllHidden` or `demoStars` nothing of stars and opening is saved: `demoAllHidden` starts like a new player, `demoStars` from what the player has. With one of the album flags the album is made up and nothing is saved. If more than one is `true`: full, then half, then empty. Of the two carousel flags, `edges` wins ([cards](../../src/ui/cards/README.md)). `demoCardsRetro` wins over `featureCardsRelief`.

## Using one
- **In the address**, on any build, previews and the live page: `?demoAlbumFull=true`. Several are joined with `&`: [a full album and the `deck` cards](https://rowdy-bricks.petroliaschristopher.workers.dev/?demoAlbumFull=true&demoCarouselDeck=true).
- **Somewhere else:** put the same `?...` after the address of the [beta page](https://beta-rowdy-bricks.petroliaschristopher.workers.dev/) or of a preview.
- **In the code:** `RowdyFlags.get('demoAlbumFull')`; a module uses `app.flag('demoAlbumFull')`. Write the name as a plain string.
- **The switch:** `on: false` in `flags.js`, and the address changes nothing.

Anyone who knows a name can use it on the live page, like an old game cheat: that is fine (the owner's word, #153). A flag only changes what is shown or how it behaves: it never saves over what a player has, and never opens anything that is sold.

## Secret codes
Three faces of characters, tapped in Settings (the lock), switch demo flags on until the code that switches all off. The list of codes: [the codes module](../../src/modules/codes/README.md). An address with `?name=false` wins over a code.

## Adding and removing a flag
1. **Add:** an entry in `flags.js` with `value`, `about` and `usedIn`, the code that asks, and a row with its link above. A new flag changes nothing for players.
2. **Test** both `true` and `false`.
3. **Remove:** take the entry out of `flags.js`. `npm test` then names every file that still asks. Delete that code and the row above.
