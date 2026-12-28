# Branches, issues, pull requests, releases

We use git flow.

| Branch | Holds | Comes from | Goes to |
|---|---|---|---|
| `main` | what players see; every push goes live on Vercel | `release/*`, `hotfix/*` | |
| `develop` | finished work for the next version | `main` | `release/*` |
| `feature/<issue>-<name>` | one story | `develop` | `develop` |
| `release/<version>` | last checks, version number, changelog | `develop` | `main` and back to `develop` |
| `hotfix/<issue>-<name>` | something broken for players | `main` | `main` and `develop` |

```mermaid
gitGraph
  commit id: "live"
  branch develop
  branch feature/12-pirates
  commit id: "story 12"
  checkout develop
  merge feature/12-pirates
  branch release/4.1.0
  commit id: "version, changelog"
  checkout main
  merge release/4.1.0 tag: "4.1.0"
  checkout develop
  merge release/4.1.0
```

## Issues are stories
The owner writes issues in his own words, in Greek or English. The agent that picks one up:
1. adds what is missing: why, what the player will see, "done when"; asks in the issue if something cannot be guessed;
2. makes `feature/<issue>-<name>` from `develop`;
3. opens a pull request that says `Closes #<issue>`.
Big stories are split. Bugs get a test that fails first.

## When a pull request may be merged
All of these, checked by `.github/workflows/check.yml` unless marked *(person)*:
- the branch name and the target branch fit the table above;
- the description names an issue and has the checklist filled in;
- `node tools/guard.mjs`: the house rules a machine can check;
- `node --test`: the rules of the game;
- the page builds, and the browser tests pass;
- `docs/game/RULES.md` changed too, if the rules changed *(person)*;
- it looks right on a phone and follows `docs/game/AESTHETICS.md` *(person)*;
- into `main`: the owner has approved *(person)*.

## Where the rules are enforced
1. **On the computer**: `.githooks/pre-commit` runs the guard. Switch on once with `git config core.hooksPath .githooks`.
2. **On GitHub**: the `check` workflow runs on every pull request and shows a red cross.
3. **On Vercel**: the build runs the guard and the rule tests first. If they fail, nothing goes live.

GitHub can also *block* the merge button until the checks are green, but for a private repository that needs GitHub Pro (or a public repository). With it: Settings, Rules, New ruleset, for `main` and `develop`: require a pull request, require the check `check`, block force pushes. Until then the red cross is a warning and layer 3 is the lock.

## Versions
`MAJOR.MINOR.PATCH` in `package.json`, shown in the game under Info. New game rules or screens: minor. Fixes: patch. A different game: major. Each version has an entry in `CHANGELOG.md`.
