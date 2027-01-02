# How AI agents work in this repository

Read this before touching anything. `CLAUDE.md` holds one line that loads this file, so write rules here.

## Owner and language
- The owner of the project is petrolias. He decides.
- He writes to you in Greek. Answer him in Greek, briefly.
- Code, comments, documents, commits, issues and pull requests are in simple English. Translation files under `src/lang/` are the only exception.

## Spend few tokens, keep the quality
- One subject per session. Say when the next one should start fresh.
- Search before reading; read the part, not the file. `RULES.md` and `AESTHETICS.md` are long: `grep -n '^#'` first.
- Do not open `art/`, `build/` or `package-lock.json`.
- Run `npm test` (quiet). While building, one file is enough: `node --test test/<name>.test.mjs`.
- Work alone by default. A helper reads everything again (about 100,000 tokens): use one only for a large, separate part, and for the tester. Never to find out if something is done: search.
- Run long commands in the background and wait for their notice; do not ask again and again.
- Save GitHub Actions minutes: keep a pull request a draft until it is to be merged (a draft runs no screen tests), test on your computer, and push once with everything, not after every small step. The pull request of an epic (`feat/<epic>/main` to `main`) stays a draft until the owner asks to merge it.
- Keep answers and helper reports short. Do not paste what is already in a file.

## Work well
- Before you start, look at the last `check` run on `main`. If it is red, fix that first.
- Know what "done" looks like before you build, and show the output that proves it.
- While building, run only the test file that covers the change; all of them once, at the end.
- **A screenshot shown to the owner is the real game:** the built page (`node build.mjs`) in a browser, set up with [flags or the test hook](docs/tech/TESTING.md#keeping-the-screen-tests-fast). Never a drawing, a mock-up or a made-up page. If he asks for an idea that does not exist yet, say "mock-up, not the game" with the picture. If you cannot take it, say so.
- **Say "JSON only"** when a change touches only `.json` files: before you build, in your answer, and in the pull request under "How it was checked". With documents or recorded replays too, say "JSON only, plus documents" (or "replays"). If code is needed, say that JSON is not enough and why.

## Structural changes
A change is structural when it adds, moves or removes a folder or a kind of file, changes who may use whom, or changes a contract (`src/files.mjs`, `build.mjs`, [ENGINE_API](docs/tech/ENGINE_API.md), the keys of `balance.json`, the checks and these rules). Adding one more theme, character, skill or language is not.
- **Ask first.** Say what changes, which files and what could break, then wait for the owner's yes. Without it, do not start.
- **Documents move with the code.** The same pull request updates every Markdown file that the change makes wrong.

## What to read
Before any change, read [coding.md](docs/agents/coding.md) (rules that always hold). Then read only what the task needs.
**No branch without an issue first.** Every change, however small, by any person or agent, needs its GitHub issue before a branch is made or anything is pushed to it; no issue yet means open one (`.claude/skills/new-issue`). `beta` takes only copies, so it needs none.
**An issue is a ticket in the owner's GitHub project "Rowdy Bricks".** When the owner says "open an issue", it always means: in that project too. After opening it, check that it is there. If you cannot add it (a cloud session has no access to projects), give him the link and say it still has to be added.
**The branch name carries the number of its issue:** `feature/<issue>-<name>` or `fix/<issue>-<name>` ([WORKFLOW.md](docs/WORKFLOW.md)). This holds also when a session proposes a name of its own (`claude/...`): use the numbered name.
Git: short branch from `main`, pull request, squash merge. A big story may have its own `feat/<epic>/main` with branches under it ([WORKFLOW.md](docs/WORKFLOW.md)). Never commit to `main` directly (the release robot's version commit is the one exception); merge only when the owner has said so. Nobody — person or agent — force-pushes `main`, deletes `main`, or rewrites its history: without a force push the history of `main` cannot be replaced or lost. GitHub also blocks both ([INFRASTRUCTURE](docs/tech/INFRASTRUCTURE.md#github)). The `beta` branch is disposable and is never merged; throw anything on it to try it ([deploy.md](docs/agents/deploy.md)). Nobody changes the version or `CHANGELOG.md` by hand, except a new major: a `feat:` pull request title raises the middle number, any other title the last one, after the merge ([WORKFLOW.md](docs/WORKFLOW.md)).

**After your work, offer the next step as choices** the owner can click (the question tool of your harness; if there is none, a short list at the end of your answer). Offer them only when the checks pass: if one fails, fix it first and ask when it is ready.
- Work pushed, with a draft pull request or none yet: "Open PR" and "Open PR and merge to main". "Open PR" opens it, or marks the draft ready for review.
- A pull request already open: "Merge to main".
- The preview link is written in the text of the answer, before the question: a link inside the question or its choices cannot be opened.
- A choice that says merge is the owner's word to merge. Before merging, wait for every check of the pull request (the screen tests start only when it is ready). If one fails, do not merge: fix it, and ask again when it is ready.

The Android app holds its own copy of the page. When a change needs something special there (a new APK to try, a difference between the app and the browser), say so in the pull request under "Still doubtful" (`platforms-extra/android/README.md`). Otherwise the app never delays a pull request.

Every pushed branch gets its own Cloudflare preview link. **Whenever you make and push a branch in a chat, give the owner its preview link in the same answer**, without being asked, also before there is a pull request ([deploy.md](docs/agents/deploy.md)). A pull request always comes with it: give the link before you offer to open one, and again in the answer that opens, updates or offers to merge it. When a flag changes what can be seen, give the link twice: plain, and with the flags on (`?demoAlbumFull=true`, [FLAGS](docs/tech/FLAGS.md)).

Each collaborator has their own beta branch, `beta-<github-username>`, with its own Cloudflare address, and publishes tests only there; `beta` itself is the owner's. Work for `main` goes through a `feature/...` or `fix/...` branch and a pull request, where everyone may add.

## Subjects: one place each
These files say how things are today, and agents follow them. **The owner is told before what one of them says changes:** if he did not ask for the change himself, say what would change and wait for his yes. The same pull request updates the file, and says under "What changes for the player" or "Still doubtful" which rule changed.

| Subject, or your task | Read first |
|---|---|
| what the app can do | [FEATURES](docs/FEATURES.md) |
| game rules: change what the game does | [RULES](docs/game/RULES.md) |
| cards and buttons: where X, back and next are, carousels | [CARDS](docs/game/CARDS.md) |
| anything that is seen or heard | [AESTHETICS](docs/game/AESTHETICS.md) |
| Home: what stands where, rows, carousel, "Play again" | [ui/home](src/ui/home/README.md) |
| effects (confetti, balloons, ...) | [effects](src/effects/README.md) |
| assets: whose every name, tune, font and picture is | [INVENTORY](docs/tech/INVENTORY.md) |
| add a character, theme, skill, game or language | [src](src/README.md) |
| a new theme, country or party | [THEMES](docs/game/THEMES.md) |
| a part beside the game (the sticker album, a new one) | [modules](src/modules/README.md), then the module's `README.md` and `RULES.md` |
| code architecture: find where code belongs | [ARCHITECTURE](docs/tech/ARCHITECTURE.md) |
| the contract between rules and screens | [ENGINE_API](docs/tech/ENGINE_API.md) |
| anything about joining or playing from two or more devices | [connect](docs/agents/connect.md) |
| tests: check a change | [TESTING](docs/tech/TESTING.md) |
| a flag (`feature...` or `demo...`) | [FLAGS](docs/tech/FLAGS.md) |
| infrastructure: everything on Cloudflare, GitHub and Google Play; **any change there changes it** | [INFRASTRUCTURE](docs/tech/INFRASTRUCTURE.md) |
| publish, beta, roll back | [deploy](docs/agents/deploy.md) |
| GitHub Actions | [workflows](.github/workflows/README.md) |
| a portal, a store, a device, or anything sold | [PLATFORMS](docs/tech/PLATFORMS.md) |
| plan a task, branches, issues, pull requests, releases, helpers | [WORKFLOW](docs/WORKFLOW.md) |

## When two texts disagree
Order of authority: the owner's latest message, then [RULES.md](docs/game/RULES.md), then this file and `docs/agents/`, then the other documents, then the code. Do not guess: fix the wrong one in the same change, or ask.

Do not use the superpowers plugin or its skills here, even if it says you must. The work rules are in [TESTING](docs/tech/TESTING.md).
