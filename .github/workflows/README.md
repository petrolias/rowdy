# GitHub Actions

What runs on GitHub. The rules these actions must keep are in [deploy.md](../../docs/agents/deploy.md#rules-for-the-github-actions) and are checked by `test/workflows.test.mjs`.
When an action is added, changed or removed, this page changes in the same pull request.

| File | Runs | What it does | Changes |
|---|---|---|---|
| `check.yml` | every pull request; every push to `main` | shape of the pull request, house rules, rule tests, build; screen tests; then the release | on `main` only: version, changelog, release log, tag |
| `beta-publish.yml` | by hand | copies one branch onto `beta` or `beta-tassosk`; Cloudflare builds it at that beta address | only those two branches |
| `rollback.yml` | by hand | with no tag it lists the versions; with a tag it puts that version on the live page | the live page, nothing in git |
| `android-apk.yml` | by hand | builds a debug APK, keeps it as a download and as a prerelease | a GitHub release and its tag |
| `android-release.yml` | after every release, and by hand | builds the signed release bundle (AAB) for Google Play, keeps it as a download for 30 days | nothing in git, nothing in Play: the owner uploads the AAB by hand |

## The jobs of `check.yml`
| Job | When |
|---|---|
| `shape` | only when the title or description of a pull request is edited |
| `seen` | on `main`: were these exact files already tested on a pull request? |
| `check` | every pull request; `main` only for files not tested yet |
| `screens` (4 parts) | pull requests that are not drafts, and `main` for files not tested yet; only if a changed file can change the screen (`tools/screens-needed.mjs`) |
| `mark` | a pull request that passed `check` and `screens`: leaves the artifact `tested-<git tree>`, kept 30 days |
| `release` | on `main`, after `check` and `screens` are green or not needed ([versions](../../docs/WORKFLOW.md#versions)) |
| `bundle` | after a new version: calls `android-release.yml` for its tag; skipped while the signing secrets are not set |

## Secrets
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, set by the owner, used by `rollback.yml`.
`ANDROID_UPLOAD_KEYSTORE_BASE64`, `ANDROID_UPLOAD_KEYSTORE_PASSWORD`, `ANDROID_UPLOAD_KEY_ALIAS` and `ANDROID_UPLOAD_KEY_PASSWORD`, set by the owner, used by `android-release.yml` to sign the bundle with the Play upload key. How the owner makes the key and sets these: [PLATFORMS.md](../../docs/tech/PLATFORMS.md#play-launch-checklist).

## The rest of the infrastructure
| What | Where |
|---|---|
| Everything on Cloudflare, GitHub and Google Play, in one page | [INFRASTRUCTURE.md](../../docs/tech/INFRASTRUCTURE.md) |
| Publishing, beta and preview addresses (Cloudflare builds them by itself, not GitHub) | [deploy.md](../../docs/agents/deploy.md) |
| The Cloudflare Worker and the relay for Link Play | [wrangler.jsonc](../../wrangler.jsonc), `server/` |
| How the page is built | [build.mjs](../../build.mjs), `src/files.mjs` |
| Checks on your computer before a commit or push | `.githooks/` |
| Android shell | `platforms-extra/android/` (its `README.md`) |
