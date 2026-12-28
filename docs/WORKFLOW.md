# Branches, issues, pull requests, releases

We use git flow.

| Branch | Holds | Comes from | Goes to |
|---|---|---|---|
| `main` | what players see; every push goes live on Vercel | `release/*`, `hotfix/*` | |
| `develop` | finished work for the next version | `main` | `release/*` |
| `feature/<issue>-<name>` | one story | `develop` | `develop` |
| `release/<version>` | last checks, version number, changelog | `develop` | `main` and back to `develop` |
| `hotfix/<issue>-<name>` | something broken for players | `main` | `main` and `develop` |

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
- `npm test`: the guard and the rules of the game;
- the page builds, and the browser tests pass;
- `docs/game/RULES.md` changed too, if the rules changed *(person)*;
- it looks right on a phone and follows `docs/game/AESTHETICS.md` *(person)*;
- into `main`: the owner has approved *(person)*.

## Where the rules are enforced
1. **On the computer**: `.githooks/pre-commit` runs the guard. Switch on once with `git config core.hooksPath .githooks`.
2. **On GitHub**: the `check` workflow shows a red cross on a pull request. Blocking the merge button needs GitHub Pro or a public repository.
3. **On Vercel**: the build runs `npm test` first. If it fails, nothing goes live.

## Versions
`MAJOR.MINOR.PATCH` in `package.json`, shown in the game under Info. New game rules or screens: minor. Fixes: patch. A different game: major. Each version has an entry in `CHANGELOG.md`.
