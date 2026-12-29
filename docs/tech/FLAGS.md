# Feature flags and the demo branch

## The demo branch
`demo` is `main` with the demo values of the flags. It holds **no code of its own**.
- The release robot (`check.yml`) moves it forward to `main` after every merge, and tags that commit `v<version>.demo`.
- **Nobody commits or pushes to `demo`** by hand. A change goes through a pull request to `main`, as always.
- Its build runs no tests (`tools/test.mjs`): the same code ran them on `main`.
- It shows its version as `<version>.demo`, and changes nothing of the live page.

## Flags
All flags are in `src/flags.json`: `live` (players), `demo`, `values` (what it can be) and `about`.

| Flag | live | demo | Values |
|---|---|---|---|
| `albumFill` | `real` | `half` | `real`: what was won on this device. `empty`, `half`, `full`: a made-up album, nothing is saved |

**Trying a value:** on any build but the live page, add it to the address: `?albumFill=full`. The live page ignores it.

## Adding and removing a flag
1. Add it to `flags.json`, with the same behaviour for `live` as before.
2. Read it with `flag('name')`; a module uses `app.flag('name')`.
3. Test both values on `main`: `demo` runs no tests.
4. Add its row above. When the flag is no longer needed, take out the entry, the row and the code of the other value.
