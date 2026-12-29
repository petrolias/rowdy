# Feature flags and the demo branch

## The demo branch
`demo` is `main` with the demo values of the flags. It holds **no code of its own**.
- The release robot (`check.yml`) moves it forward to `main` after every merge, and tags that commit `v<version>.demo`.
- **Nobody commits or pushes to `demo`** by hand. A change goes through a pull request to `main`, as always.
- Its build runs no tests (`tools/test.mjs`): the same code ran them on `main`.
- It shows its version as `<version>.demo`, and changes nothing of the live page.

## Flags
**All flags and their whole logic are in [`src/flags.js`](../../src/flags.js).** Each has `live` (players), `demo`, `values`, `about` and `usedIn` (the files that ask for it). Every name starts with `demo`.

| Flag | live | demo | Values |
|---|---|---|---|
| `demoAlbumFill` | `real` | `half` | `real`: what was won on this device. `empty`, `half`, `full`: a made-up album, nothing is saved |

**Asking:** `RowdyFlags.get('demoAlbumFill')`; a module uses `app.flag('demoAlbumFill')`. Always write the name as a plain string, so it can be searched and checked.

**The switch:** `on: false` in `flags.js` makes every flag as for players: the demo values and the address are ignored.

**Trying a value:** add it to the address of any build, the live page too: `?demoAlbumFill=full`. Several: `?demoA=x&demoB=y`. Anyone who knows the name can do this on the live page. So a flag only changes what is shown: it never saves over what a player has, and never opens anything that is sold or kept secret.

## Adding and removing a flag
1. **Add:** an entry in `flags.js` (with `live` behaving as before), the code that asks, and a row above.
2. **Test** both values on `main`: `demo` runs no tests.
3. **Remove:** take the entry out of `flags.js`. `npm test` then names every file that still asks: keep the code of the value that stays, delete the rest, and delete the row above.
