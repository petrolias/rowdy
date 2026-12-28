# How a task runs

Branches, issues, pull requests and releases: [WORKFLOW.md](../WORKFLOW.md).

1. **Story.** Every task is a GitHub issue. If the owner asks in chat, open the issue yourself with the template: why, what, "done when". Keep it close to the owner's words; if it would grow beyond what he described, ask him first (see `.claude/skills/new-issue`).
2. **Plan with the strongest model** (Opus). Write which files change, which rules apply, what could break. Settle unclear points in one short question.
3. **Build with cheaper models** (Sonnet; Haiku for mechanical work). Split by role, one owner per folder, never two agents in one file:
   - *Rules engineer*: `src/core`, `src/skills`, `src/modes`, `src/balance`, `src/computer`
   - *Screen builder*: `src/ui`, `src/styles`, `src/shell.html`
   - *Artist*: one theme folder or one character file
   - *Composer*: `music.js` of a theme
   - *Translator*: `src/lang`
   - *Tester*: `test`, `tools`
   Give each agent the goal, the files, the rules and a cap on its report. Agents do not commit; the planner reviews the diff and commits.
4. **Check** with [tests.md](tests.md).
5. **Pull request** to `develop`, linked to the issue. Say what changed for the player, how it was checked, what is still doubtful.

A one-line fix does not need helpers or a plan. It still needs an issue number or a sentence in the pull request, and the checks.

## Learning from corrections
If the owner has to say something twice, it becomes a rule: in `tools/guard.mjs` when a machine can check it, otherwise in one line in the file of `docs/agents/` for that subject. Remove rules that no longer apply.

## Saving effort
Search before reading. Read parts, not whole files. Edit in place. Do not paste into chat what is already in a file.
