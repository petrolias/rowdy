# Branches, issues, pull requests, releases

We use GitHub Flow: one long-lived branch and short branches for the work.

| Branch | Holds | Comes from | Goes to |
|---|---|---|---|
| `main` | what players see; the release commit goes live on Cloudflare | | |
| `beta` | the owner's throwaway copy of anything, to try it on Cloudflare | anywhere | nowhere: never merged |
| `beta-<username>` | one collaborator's own throwaway copy, to try it on their own Cloudflare address | anywhere | nowhere: never merged |
| `feature/<issue>-<name>` | one story, or a few small ones | `main` | `main` |
| `fix/<issue>-<name>` | a bug | `main` | `main` |
| `claude/<name>` | work of a cloud session, which gets its name given | `main` | `main` |
| `feat/<epic>/main` | a big story made of several stories | `main` | `main`, once, when the owner says so |
| `feat/<epic>/<issue>-<name>` | one story of that big one | `feat/<epic>/main` | `feat/<epic>/main` |

```mermaid
gitGraph
  commit id: "live"
  branch feature/12-pirates
  commit id: "story 12"
  checkout main
  merge feature/12-pirates tag: "v4.5.0"
```

- Nobody commits to `main` directly. The one exception is the release robot below, which commits the new version after a merge. A branch lives for days, not weeks, and is deleted after the merge.
- Nobody — person or agent — force-pushes `main`, deletes `main`, or rewrites its history. Changes reach `main` only by squash-merging a pull request (plus the release robot's version commit). Without a force push, the history of `main` cannot be replaced or lost; a force push is exactly what could replace it.
- A big story has one issue and its own main, `feat/<epic>/main`. Its stories each have an issue, or are named in that one. Take `main` into it often, so that the last merge is small.
- Merge with **squash**: one pull request, one commit on `main`.
- To try something before it is live, open the Cloudflare preview of its branch, or throw it on `beta`.
- `beta` is disposable: reset or force-push it to any commit, branch or version at any time. Nothing on `beta` is precious, it is never merged into `main`, and no pull request is opened from it. Work that should live is copied to a `feature/...` or `fix/...` branch and goes through a pull request. Putting code on `beta` raises no version, writes no changelog and makes no tag; that happens only on `main`. Commands and the beta address: [deploy.md](agents/deploy.md).
- Every collaborator is tied to one beta branch of their own, `beta-<github-username>`, with its own stable Cloudflare address. There they publish and test whatever they like; nobody else throws code on it. The owner's is the default `beta`. Current collaborators: `beta-tassosk` is Tassos Kapernekas. A beta branch is never merged into `main` and no pull request is opened from it; work that should live is copied to a `feature/...` or `fix/...` branch and goes through a pull request to `main`, where everyone may add.
- Behind `main`? Merge `main` into the branch. Never rewrite a branch that somebody else uses.

## How a task runs
1. **Story.** No branch without an issue first: every change, however small, by any person or agent, has its issue before a branch is made (`beta` takes only copies, so it needs none). Every task is a GitHub issue: why, what the player will see, "done when". If the owner asks in chat, open it (`.claude/skills/new-issue`). The branch name starts with that issue's number, so the branch and the issue are always linked: `feature/12-pirates`, `fix/15-login-crash`, `feat/<epic>/13-<name>`. The pull request says `Closes #12`.
2. **Look first.** Is it done already? Search the code. For a big or unclear story, write which files change and what could break, and ask one short question if something cannot be guessed.
3. **Build** from `main`. Bugs get a test that fails first. Big stories are split.
4. **Check** with [TESTING.md](tech/TESTING.md).
5. **Pull request** to `main` that says `Closes #<issue>`: what changes for the player, how it was checked, what is doubtful. A title that starts with `feat:` means a new feature for the player and raises the middle version number; any other title raises the last one. "What changes for the player" becomes the `CHANGELOG.md` entry, so write it for the player.
6. **Merge** when the list below is met. An agent offers the choice ([AGENTS.md](../AGENTS.md)); choosing a merge is the owner saying it may go live. Check that the issue is closed.

## Helpers
Only for a large story that splits into parts that do not share files. Each gets the goal, the files, the rules and a cap on its report; one folder, one owner:
rules (`src/core`, `skills`, `mechanics`, `balance`, `computer`), screens (`src/ui`, `styles`, `shell.html`), art (one theme or character), music (`music.js`), translation (`src/lang`), tests (`test`, `tools`).

## When a pull request may be merged
All of these, checked by `.github/workflows/check.yml` unless marked *(person)*:
- the branch name and the target fit the table above;
- the description names an issue and has the checklist filled in;
- `node tools/guard.mjs`: the house rules a machine can check;
- a structural change ([AGENTS.md](../AGENTS.md)) changes at least one document in the same pull request;
- `node --test`: the rules of the game;
- the page builds, and the browser (screen) tests pass. They run on the pull request, are skipped when only documents changed, and run again on `main` only if the merge gave other files than the tested ones;
- `docs/game/RULES.md` changed too, if the rules changed *(person)*;
- it looks right on a phone and follows `docs/game/AESTHETICS.md` *(person)*;
- the owner has said it may go live *(person)*.

## Where the rules are enforced
1. **On the computer**: `npm install` switches on `.githooks/`. Before a commit the guard runs; a push to `main` is refused.
2. **On GitHub**: the `check` workflow runs on every pull request and on `main`. The screen tests run on the pull request, in four parts on four machines. After the merge `main` tests again only if its files differ from the ones that passed on the pull request (for example `main` moved in between). A draft runs only the quick `check`: the screen tests start when it is marked ready for review.
3. **On Cloudflare**: the build runs the guard and the rule tests first. If they fail, nothing goes live.

GitHub blocks a force push and a delete of `main` with the ruleset `Protect main` ([INFRASTRUCTURE](tech/INFRASTRUCTURE.md#github)). It does not ask for a pull request, because the release robot commits the version directly to `main`; "nobody commits to `main`" stays a rule for people and agents.

## Versions
`MAJOR.MINOR.PATCH` in `package.json`, shown at the bottom of the home page. Nobody changes the version or `CHANGELOG.md` by hand, with one exception: a different game (a new major) is set by hand in its pull request, with its changelog entry, and the robot only tags it.

After a pull request is merged and the checks on `main` are green (or its files were already tested), the `release` job of the same workflow does the rest by itself, as `github-actions[bot]`:

1. A title that starts with `feat:` raises the middle number (`4.6.0` to `4.7.0`); any other title raises the last one (`4.6.0` to `4.6.1`). Documents only: no new version.
2. It writes the `CHANGELOG.md` entry from the pull request's "What changes for the player", and a row in `RELEASES.md` with the version, the date and time (UTC) and the pull request (`tools/release.mjs`).
3. It commits `package.json`, `package-lock.json`, `CHANGELOG.md` and `RELEASES.md` to `main` — the one exception to "nobody commits to `main`" — and tags it `v<version>`. Two merges close together wait for each other in a queue; neither is dropped.
4. Cloudflare builds that commit, and the new version is live. Production builds watch only `package.json` (see [deploy.md](agents/deploy.md)), so the merge commit itself is not built and each merge is built once. If the robot fails, nothing new is published and the old version stays live: fix it and run the job again.
5. The same run then builds the signed Android bundle of the new version ([deploy.md](agents/deploy.md#android-release-bundle-for-google-play-after-128)).

## Learning from corrections
If the owner has to say something twice, it becomes a rule: in `tools/guard.mjs` when a machine can check it, otherwise one line in `AGENTS.md` or `docs/agents/`. Remove rules that no longer apply.
