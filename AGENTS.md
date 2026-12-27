# How AI agents work in this repository

Read this before touching anything. The owner writes to you in Greek; code, comments, documents, commits, issues and pull requests are in simple English. Answer him in Greek, briefly.

## 1. What to read
| You are about to change | Read first |
|---|---|
| what the game does | `RULES.md` |
| where code belongs | `docs/ARCHITECTURE.md` |
| anything that is seen or heard | `docs/AESTHETICS.md` |
| a new theme, country or party | `docs/THEMES.md` |
| a portal, a store, a device, or anything sold | `docs/PLATFORMS.md` |
| branches, issues, pull requests, releases | `docs/WORKFLOW.md` |
| how to prove it works | `docs/TESTING.md` |

Read only what the task needs. Order of authority: the owner's latest message, then `RULES.md`, then this file, then the other documents, then the code. When two disagree, do not guess: fix the wrong one in the same change, or ask.

## 2. How a task runs
1. **Story.** Every task is a GitHub issue. If the owner asks in chat, open the issue yourself with the template: why, what, "done when".
2. **Plan with the strongest model** (Opus). Write which files change, which rules apply, what could break. Settle unclear points in one short question.
3. **Build with cheaper models** (Sonnet; Haiku for mechanical work). Split by role, one owner per folder, never two agents in one file:
   - *Rules engineer*: `src/core`, `src/skills`, `src/modes`, `src/balance`, `src/computer`
   - *Screen builder*: `src/ui`, `src/styles`, `src/shell.html`
   - *Artist*: one theme folder or one character file
   - *Composer*: `music.js` of a theme
   - *Translator*: `src/lang`
   - *Tester*: `test`, `tools`; did not write the code being tested
   Give each agent the goal, the files, the rules and a cap on its report. Agents do not commit; the planner reviews the diff and commits.
4. **Check** with the list in `docs/TESTING.md`. Look at a picture of every screen you changed, on a phone size and a desktop size.
5. **Pull request** to `develop`, linked to the issue. Say what changed for the player, how it was checked, what is still doubtful.

A one-line fix does not need helpers or a plan. It still needs an issue number or a sentence in the pull request, and the checks.

## 3. Rules that always hold
**Legal**
- Never write the name of the famous falling-block brand or its invented words. The word "classic" is not used either. No other company's characters, logos, songs, fonts or sounds.
- Every drawing and tune is our own. Heroes, princesses, pirates and monuments are generic or in the public domain.

**Players**
- Children first: big pictures, few words, one question per screen, nothing scary, nothing to buy.
- No personal data, nothing loaded from other sites.
- English is always first in the language list. Every visible word exists in every language.

**Look**
- The style in `docs/AESTHETICS.md` is approved by the owner. New things follow it; the style changes only if he asks.
- Score, name and hearts have no colour behind them. Yellow behind words only means "something just happened".

**Code**
- Plain JavaScript, no framework, no runtime dependency. One page is built from `src/files.mjs`.
- One subject, one folder. New theme, character, skill or game = new file with the same shape as its neighbours, not a new branch in an `if`.
- One code base for every portal and device: a difference lives in `src/platforms`, never in a long-lived branch. Before publishing anywhere, follow `docs/PLATFORMS.md`.
- `core`, `skills`, `modes` and `balance` never touch the page, the clock or `Math.random`.
- Every number that changes how the game feels is in `src/balance/balance.js`.
- Files stay under 420 lines. A file starts with one sentence saying what it is for.
- Do not add an option, setting or word that nobody asked for.
- Fix the cause, not the test. Never weaken a check to get a green result.

**Git**
- Never commit to `main` or `develop` directly. `main` is what players see.
- Merge to `main` only when the owner has said so.

## 4. Learning from corrections
If the owner has to say something twice, it becomes a rule: in `tools/guard.mjs` when a machine can check it, otherwise here in one line. Remove rules that no longer apply.

## 5. Saving effort
Search before reading. Read parts, not whole files. Edit in place. Run the quick checks while building and the full list once at the end. Do not paste into chat what is already in a file.
