# Deploy

- All that runs on Cloudflare, GitHub and Google Play, in one page: [INFRASTRUCTURE.md](../tech/INFRASTRUCTURE.md).
- The web page goes live from `main`. After a merge, the release robot raises the version, commits it to `main` and tags it; Cloudflare builds that commit. Nobody changes the version by hand, except a new major. Releases and versions: [WORKFLOW.md](../WORKFLOW.md).
- Before publishing anywhere, follow [PLATFORMS.md](../tech/PLATFORMS.md).
- The host is Cloudflare Workers (free plan), project `rowdy-bricks`:
  https://rowdy-bricks.petroliaschristopher.workers.dev
- It builds from the GitHub repository by itself: no token, no upload by hand.
- The same Worker runs the relay for playing with friends (`server/`, one Durable Object, set up in `wrangler.jsonc`). To try it on your computer: `node build.mjs && npx wrangler dev`.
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

## Beta: one throwaway branch, one stable address
The `beta` branch has its own Cloudflare Preview at a stable address:

https://beta-rowdy-bricks.petroliaschristopher.workers.dev

Throw anything on it at any time: any code, any branch, any old version. It
never touches the live page, raises no version, writes no changelog and makes
no tag. The beta page says `beta` next to its version. Preview builds watch
every file, so every push to `beta` builds; the build runs the tests first,
so broken code does not replace the beta page that is up.

```
git fetch origin
git push --force origin origin/main:refs/heads/beta        # beta = main again
git push --force origin <branch-or-commit>:refs/heads/beta  # beta = that code
git push --force origin v4.6.0:refs/heads/beta              # beta = an old version
```

`beta` is never merged into `main` and no pull request is opened from it.
Work that should live is copied to a `feature/...` or `fix/...` branch.

## Beta for a collaborator: their own branch, their own address
Every collaborator is tied to one beta branch, `beta-<github-username>`,
which Cloudflare builds at its own stable preview address, the branch name
in front of the worker name. (Not `beta/<username>`: git cannot hold both
`beta` and `beta/...`.) The owner's is the
default `beta` above. Current collaborators:

| Person | Branch | Address |
|---|---|---|
| Christoforos (owner) | `beta` | https://beta-rowdy-bricks.petroliaschristopher.workers.dev |
| Tassos Kapernekas (`tassosk`) | `beta-tassosk` | https://beta-tassosk-rowdy-bricks.petroliaschristopher.workers.dev |

The same commands work with the collaborator's branch in place of `beta`,
for example `git push --force origin <branch-or-commit>:refs/heads/beta-tassosk`.
Only that collaborator throws code on their beta branch. It is never merged
into `main` and no pull request is opened from it; work that should live is
copied to a `feature/...` or `fix/...` branch and goes through a pull
request to `main`, where everyone may add. A new collaborator gets a new
`beta-<github-username>` branch from `main` and a row in this table.

## Trying another branch
Preview builds are on. Push any branch that is not `main` and Cloudflare builds
it the same way, then gives it its own preview address, without touching the
live page. The address is in the Cloudflare dashboard under the Worker, and in
the comment Cloudflare leaves on the pull request.

**For agents:** after you push a new branch, always give the owner its link. It
is `https://<branch, with - for every />-rowdy-bricks.petroliaschristopher.workers.dev`.
Keep the branch name at most 50 characters, or the address cannot hold it. The
`Workers Builds` check of the commit says when the build is ready, and the link
in its details has the exact name after `previews/`.

A branch build says its
branch name next to the version in the game, so a preview cannot be mistaken
for the live page.

## Publish a branch to beta from GitHub
Actions, `beta-publish`, Run workflow: type the branch (for example
`feature/12-pirates`) and pick `beta` or `beta-tassosk`. The workflow force-pushes
that branch onto the chosen beta branch, and Cloudflare builds it at that beta
address. It refuses `main` and any branch that does not exist on origin, and it
can write only to the two beta branches. Source: `.github/workflows/beta-publish.yml`.

## Roll back the live page to an earlier version
Actions, `rollback`, Run workflow.
1. Leave the tag empty and run it. It lists the version tags of `main`, newest first, with their dates (the list is in the run's summary). Every version is in `RELEASES.md` in the root too.
2. Run it again and type one tag, for example `v4.11.4`. It builds that tag the way Cloudflare does (`npm test && node build.mjs`) and deploys it to the live Worker `rowdy-bricks`.

After a rollback the live page is that old version, and `main` is not changed. The next release that goes live from `main` replaces it, so a rollback lasts only until then. Needs two secrets in the repository settings, set by the owner: `CLOUDFLARE_API_TOKEN` (permission to edit Workers) and `CLOUDFLARE_ACCOUNT_ID`. Source: `.github/workflows/rollback.yml`.

## Release log
Every release to `main` adds one row to `RELEASES.md` in the root: version, date and time (UTC), tag and pull request. The release robot writes it in the same commit as the version (`tools/release.mjs`). Nobody edits it by hand.

## Rules for the GitHub actions
These rules are written here and checked by `test/workflows.test.mjs`, which runs in `npm test`. Change a rule only together with that test.
- The beta action writes only to `beta` and `beta-tassosk`, and never to `main`.
- The rollback action deploys only a version tag that is on `main`, and pushes nothing to git.
- No action forces a push to `main`, and none deletes a branch or a tag.
- Only the release robot in `check.yml` commits to `main`, and only the version, the changelog and the release log.
- A draft pull request runs no screen tests; they run when it is marked ready for review.
- `main` does not test again files (a git tree) that passed all the tests on a pull request. Any other tree runs all of them on `main`, and the release waits for them.
- The screen tests run only when a changed file can change what the player sees or touches; the path list is `tools/screens-needed.mjs`, and a path it does not know runs them.
- The actions read the branch and the tag from their inputs through environment variables, never by putting them straight into a command.
- The Android release action runs by hand or after a release, builds only the signed bundle (`bundleRelease`), pushes nothing to git and uploads nothing to Play: the owner uploads the bundle in Play Console. Its signing key comes only from the owner's GitHub secrets.

## Android APK by hand (after #127)
The workflow `android-apk` is run by hand, from the branch you choose.
1. On GitHub, open Actions, choose android-apk, press Run workflow.
2. When the run is green, open it and download the APK from Artifacts.
3. Copy it to the phone and install it. Android asks to allow installs from this source.
4. Rollback: each run also makes a GitHub Release named `apk-<version>-<run number>` with the APK attached. To go back, download the older APK from its release and install it. Releases are marked as prereleases (debug-signed).
The APK holds the game itself, and the app then gets newer pages from the site by itself. A new APK is needed only for a change in the Android app. See [PLATFORMS.md](../tech/PLATFORMS.md).

## Android release bundle for Google Play (after #128)
The workflow `android-release` runs by itself after every release: `check.yml` calls it with the new version tag. It can also be run by hand, from `main`. It tests, builds the page, makes the Android project, signs the release bundle with the owner's upload key from GitHub secrets, and keeps the AAB as a download for 30 days. It uploads nothing to Play. Until the four signing secrets are set, the run after a release is skipped. A merge of documents only makes no release, so no bundle.
1. On GitHub, open Actions, then the `check` run of the merge (or an `android-release` run started by hand).
2. When the run is green, open it and download `rowdy-release-aab` from Artifacts. The run summary names the version, the version code and the SHA-256 of the file.
3. In Play Console, upload that AAB to the closed test (or, later, to production) by hand.
The version name is the version in `package.json`, and the version code comes from it (`tools/version-code.mjs`): 4.49.0 is 4049000. Play takes each code once. The key, the secrets and the rest of the launch steps: [PLATFORMS.md](../tech/PLATFORMS.md#play-launch-checklist).

## By hand before a release
A real iPhone and Android phone (sound, two people touching at once), a real controller, one child who has never seen it: can they start a game without help?
