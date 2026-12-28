# Branches, issues, pull requests, releases

We use GitHub Flow: one long-lived branch and short branches for the work.

| Branch | Holds | Comes from | Goes to |
|---|---|---|---|
| `main` | what players see; every push goes live on Cloudflare | | |
| `feature/<issue>-<name>` | one story, or a few small ones | `main` | `main` |
| `fix/<issue>-<name>` | a bug | `main` | `main` |
| `claude/<name>` | work of a cloud session, which gets its name given | `main` | `main` |

```mermaid
gitGraph
  commit id: "live"
  branch feature/12-pirates
  commit id: "story 12"
  checkout main
  merge feature/12-pirates tag: "v4.5.0"
```

- Nobody commits to `main` directly. A branch lives for days, not weeks, and is deleted after the merge.
- Merge with **squash**: one pull request, one commit on `main`.
- To try something before it is live, open the Cloudflare preview of its branch.
- Behind `main`? Merge `main` into the branch. Never rewrite a branch that somebody else uses.

## How a task runs
1. **Story.** Every task is a GitHub issue: why, what the player will see, "done when". If the owner asks in chat, open it (`.claude/skills/new-issue`).
2. **Look first.** Is it done already? Search the code. For a big or unclear story, write which files change and what could break, and ask one short question if something cannot be guessed.
3. **Build** from `main`. Bugs get a test that fails first. Big stories are split.
4. **Check** with [TESTING.md](tech/TESTING.md).
5. **Pull request** to `main` that says `Closes #<issue>`: what changes for the player, how it was checked, what is doubtful.
6. **Merge** when the list below is met. Check that the issue is closed.

## Helpers
Only for a large story that splits into parts that do not share files. Each gets the goal, the files, the rules and a cap on its report; one folder, one owner:
rules (`src/core`, `skills`, `modes`, `balance`, `computer`), screens (`src/ui`, `styles`, `shell.html`), art (one theme or character), music (`music.js`), translation (`src/lang`), tests (`test`, `tools`).

## When a pull request may be merged
All of these, checked by `.github/workflows/check.yml` unless marked *(person)*:
- the branch name and the target fit the table above;
- the description names an issue and has the checklist filled in;
- `node tools/guard.mjs`: the house rules a machine can check;
- `node --test`: the rules of the game;
- the page builds, and the browser tests pass (skipped when only documents changed);
- `docs/game/RULES.md` changed too, if the rules changed *(person)*;
- it looks right on a phone and follows `docs/game/AESTHETICS.md` *(person)*;
- the owner has said it may go live *(person)*.

## Where the rules are enforced
1. **On the computer**: `.githooks/pre-commit` runs the guard. Switch on once with `git config core.hooksPath .githooks`.
2. **On GitHub**: the `check` workflow runs on every pull request and on `main`.
3. **On Cloudflare**: the build runs the guard and the rule tests first. If they fail, nothing goes live.

GitHub can also *block* the merge button until the checks are green (for a private repository it needs GitHub Pro): Settings, Rules, New ruleset for `main`: require a pull request and the check `check`, block force pushes.

## Versions
`MAJOR.MINOR.PATCH` in `package.json`, shown in the game. New game rules or screens: minor. Fixes: patch. A different game: major. Each version has an entry in `CHANGELOG.md`. The `check` workflow tags `main` with `v<version>` by itself when the checks pass.

## Learning from corrections
If the owner has to say something twice, it becomes a rule: in `tools/guard.mjs` when a machine can check it, otherwise one line in `AGENTS.md` or `docs/agents/`. Remove rules that no longer apply.
