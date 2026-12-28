# Deploy

- The web page goes live from `main`. After a merge, the release robot raises the version, commits it to `main` and tags it; Cloudflare builds that commit. Nobody changes the version by hand, except a new major. Releases and versions: [WORKFLOW.md](../WORKFLOW.md).
- Before publishing anywhere, follow [PLATFORMS.md](../tech/PLATFORMS.md).
- The host is Cloudflare Workers (free plan), project `rowdy-bricks`:
  https://rowdy-bricks.petroliaschristopher.workers.dev
- It builds from the GitHub repository by itself: no token, no upload by hand.
- What blocks a bad build: the build command below, which runs the tests first.

## Cloudflare settings
Set once by the owner in Workers & Pages, `rowdy-bricks`, Settings, Build.
`wrangler.jsonc` in the repository says the same thing for the deploy itself:
the Worker is `rowdy-bricks` and it serves the `build` folder as static assets.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm test && node build.mjs` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Root directory | `/` |
| Production build watch paths: include | `package.json` |
| Production build watch paths: exclude | (empty) |
| Preview build watch paths: include | `*` |
| Preview build watch paths: exclude | (empty) |

The production watch path is what makes each merge build once: the merge commit does not touch `package.json`, so Cloudflare skips it; the release robot's commit does, so Cloudflare builds and publishes the new version. Preview builds watch everything, so every branch push still gets its preview. These watch paths live in Cloudflare's build settings, not in `wrangler.jsonc`.

## Trying another branch
Preview builds are on. Push any branch that is not `main` and Cloudflare builds
it the same way, then gives it its own preview address, without touching the
live page. The address is in the Cloudflare dashboard under the Worker, and in
the comment Cloudflare leaves on the pull request. A branch build says its
branch name next to the version in the game, so a preview cannot be mistaken
for the live page. To watch one long-lived test branch, keep pushing to it:
its preview address follows the newest build. Nothing else to set up.

## By hand before a release
A real iPhone and Android phone (sound, two people touching at once), a real controller, one child who has never seen it: can they start a game without help?
