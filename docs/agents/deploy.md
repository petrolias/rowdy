# Deploy

- The web page goes live from `main`; after a release, tag it `v<version>`; releases and versions: [WORKFLOW.md](../WORKFLOW.md).
- Before publishing anywhere, follow [PLATFORMS.md](../tech/PLATFORMS.md).
- The host is Cloudflare Pages (free plan). It builds from the GitHub repository by itself: no token, no upload by hand.
- What blocks a bad build: the build command below, which runs the tests first.

## Cloudflare Pages settings
The owner sets these once: Workers & Pages, Create, Pages, Connect to Git, `petrolias/rowdy`.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm test && node build.mjs` |
| Build output directory | `build` |
| Environment variable | `NODE_VERSION` = `22` |

## Vercel (being retired)
It still builds from `main` with `vercel.json`, so the old address keeps working. Keep its `buildCommand` the same as above. Switching it off is the owner's decision; then remove `vercel.json`.

## By hand before a release
A real iPhone and Android phone (sound, two people touching at once), a real controller, one child who has never seen it: can they start a game without help?
