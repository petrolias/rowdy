# Infrastructure: Cloudflare, GitHub, Google Play

Everything that runs outside the game itself: what it is, where it is written, and what is set by hand.

**The rule:** a change to anything here, also one made by clicking in a dashboard, changes this page in the same pull request. A change made only in a dashboard still gets an issue and a pull request for this page.

## The whole picture
```mermaid
flowchart LR
  branch[any branch pushed] --> preview[Cloudflare preview address]
  pr[pull request] --> check[GitHub check.yml]
  check -->|squash merge| main[main]
  main --> robot[release job:<br/>version, changelog, tag]
  robot --> live[Cloudflare production<br/>the live page and the relay]
  robot -->|new version| aab[android-release.yml<br/>signed AAB]
  aab -->|by hand| play[Play Console]
```

## What is code, and what is not
"Infrastructure as code" here means the files below. Changing the file changes what runs. There is no Terraform or other tool that sets the dashboards: those settings are written down in this page and the pages it links, and changed by hand.

| File | What it sets up |
|---|---|
| [wrangler.jsonc](../../wrangler.jsonc) | the Cloudflare Worker `rowdy-bricks`: static page from `build/`, preview addresses, the relay and its Durable Object `Together` |
| `server/worker.mjs`, `server/hub.mjs` | the relay for Link Play, at `/together` |
| [build.mjs](../../build.mjs), `src/files.mjs`, `package.json` | how the page is built and tested |
| `.github/workflows/*.yml` | what runs on GitHub ([list](../../.github/workflows/README.md)) |
| `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md` | the shape of issues and pull requests |
| `.githooks/` | checks on your computer before a commit or push |
| `tools/guard.mjs`, `tools/pr-check.mjs`, `tools/release.mjs`, `tools/screens-needed.mjs` | the house rules, the pull request check, the release robot, which screen tests run |
| `platforms-extra/android/capacitor.config.json`, `package.json` | the Android app: id `app.rowdy.game`, name, Capacitor version |
| `platforms-extra/android/release.init.gradle` | signing and version of the Play bundle |
| `platforms-extra/android/res/`, `assets/` | app icons and the pictures of the Play listing |

## The built page: minified, local names renamed
Every build (`main`, previews, `beta`, the Android app) is the same in this:
- `build.mjs` removes spaces and comments, simplifies the code and renames local names (`esbuild`). Top-level names stay as they are, because files use each other through them.
- This makes the page harder to read. It is not a protection: anyone can still read it.
- No heavier obfuscator: when tried (issue #380), the page became much bigger and slower to open.
- `NO_MINIFY=1 node build.mjs` keeps the readable code, for debugging on your computer.

## Cloudflare
| What | How it is set | Where it is explained |
|---|---|---|
| Worker, assets, relay, Durable Object | code: `wrangler.jsonc` | [ARCHITECTURE](ARCHITECTURE.md#link-play-phones-on-one-wi-fi) |
| Connection to the GitHub repository (Cloudflare builds by itself, no token) | by hand | [deploy](../agents/deploy.md) |
| Build, deploy and preview commands, watch paths | by hand: Workers & Pages, `rowdy-bricks`, Settings, Build | [the table](../agents/deploy.md#cloudflare-settings) |
| Live page | https://rowdy-bricks.petroliaschristopher.workers.dev | [deploy](../agents/deploy.md) |
| Beta and preview addresses | by the branch name | [deploy](../agents/deploy.md#beta-one-throwaway-branch-one-stable-address) |
| API token for `rollback.yml` | by hand: made in Cloudflare, stored as a GitHub secret | [deploy](../agents/deploy.md#roll-back-the-live-page-to-an-earlier-version) |

Plan: free. The relay has daily limits; after them new Link Play games cannot connect until the next day.

## GitHub
Repository `petrolias/rowdy-bricks`. The settings below were read from GitHub on 2027-01-01, except where the row says "from the documents".

| Setting | Today | Changed |
|---|---|---|
| Visibility | **public**: everybody can read the code, the issues and the documents | by hand, Settings, General |
| Default branch | `main` | by hand |
| Ruleset `Protect main` | active, on `main`: no delete, no force push, nobody can bypass it. It does not ask for a pull request, because the release robot commits to `main` | by hand, Settings, Rules, Rulesets |
| Merge buttons | squash, merge commit and rebase are all on; the rule is squash ([WORKFLOW](../WORKFLOW.md)) | by hand, Settings, General |
| Delete branch after merge | off: delete it by hand | by hand, Settings, General |
| Auto-merge | off | by hand, Settings, General |
| Labels | the ones in `.claude/skills/new-issue/SKILL.md`, plus GitHub's own | by hand or API |
| Project "Rowdy Bricks" (from the documents) | every issue is a ticket in it | by hand |
| Long-lived branches | `main`; `beta` (owner) and `beta-tassosk`, which are throwaway copies | [deploy](../agents/deploy.md) |
| Actions secrets (from the documents; values are never readable) | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `ANDROID_UPLOAD_KEYSTORE_BASE64`, `ANDROID_UPLOAD_KEYSTORE_PASSWORD`, `ANDROID_UPLOAD_KEY_ALIAS`, `ANDROID_UPLOAD_KEY_PASSWORD` | by hand, Settings, Secrets and variables, Actions |
| What runs | `check`, `beta-publish`, `rollback`, `android-apk`, `android-release` | code: [workflows](../../.github/workflows/README.md) |

## Google Play
Nothing is sent to Play by a machine. GitHub builds the file; the owner uploads it in Play Console.

| What | How | Where it is explained |
|---|---|---|
| Debug APK, to try on a phone | `android-apk.yml`, by hand | `platforms-extra/android/README.md` |
| Signed bundle (AAB) | `android-release.yml`, after every release or by hand | `platforms-extra/android/README.md` |
| Upload key | made once by the owner; kept outside the repository and as GitHub secrets | [checklist](PLATFORMS.md#play-launch-checklist) |
| App signing key | held by Google (Play App Signing) | [checklist](PLATFORMS.md#play-launch-checklist) |
| Account, store listing, testers, rating, data safety, privacy policy, rollout | by hand in Play Console | [checklist](PLATFORMS.md#play-launch-checklist): what is done and what is not |
| Store rules | read again before every submission | [PLATFORMS](PLATFORMS.md#google-play-rules-read-2026-12-29) |

## Set it all up again from nothing
1. GitHub: make the repository, push the code, add the ruleset `Protect main` and the secrets above.
2. Cloudflare: connect the repository to a Worker named `rowdy-bricks` and set the [build settings](../agents/deploy.md#cloudflare-settings). The Durable Object is made by the first deploy, from `wrangler.jsonc`.
3. With another account or name, the address changes. It is written in `src/friends/link.js` (`APP_RELAY`), `tools/guard.mjs` and several documents: search for `workers.dev`.
4. Google Play: follow the [checklist](PLATFORMS.md#play-launch-checklist). Without the old upload key, ask Google for an upload key reset.
