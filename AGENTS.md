# How AI agents work in this repository

Read this before touching anything.

## Owner and language
- The owner of the project is petrolias. He decides.
- He writes to you in Greek. Answer him in Greek, briefly.
- Code, comments, documents, commits, issues and pull requests are in simple English. Translation files under `src/lang/` are the only exception.

## Spend few tokens, keep the quality
- One issue per session. Say when the next one should start fresh.
- Search before reading; read the part, not the file. `RULES.md` and `AESTHETICS.md` are long: `grep -n '^#'` first.
- Do not open `art/`, `build/` or `package-lock.json`.
- Run `npm test` (quiet). While building, one file is enough: `node --test test/<name>.test.mjs`.
- Work alone by default. A helper reads everything again: use one only for a large, separate part, and for the tester.
- Keep answers and helper reports short. Do not paste what is already in a file.

## What to read
Before any change, read [coding.md](docs/agents/coding.md) (rules that always hold). Then read only what the task needs.
Git: never commit to `main` or `develop` directly; merge to `main` only when the owner has said so.

| Your task | Read first |
|---|---|
| plan a task, share it between agents, learn from a correction | [workflow](docs/agents/workflow.md) |
| add a character, theme, skill, game or language | [src](src/README.md) |
| check a change | [TESTING](docs/tech/TESTING.md) |
| publish | [deploy](docs/agents/deploy.md) |
| change what the game does | [RULES](docs/game/RULES.md) |
| anything that is seen or heard | [AESTHETICS](docs/game/AESTHETICS.md) |
| a new theme, country or party | [THEMES](docs/game/THEMES.md) |
| find where code belongs | [ARCHITECTURE](docs/tech/ARCHITECTURE.md) |
| the contract between rules and screens | [ENGINE_API](docs/tech/ENGINE_API.md) |
| a portal, a store, a device, or anything sold | [PLATFORMS](docs/tech/PLATFORMS.md) |
| branches, issues, pull requests, releases | [WORKFLOW](docs/WORKFLOW.md) |

## When two texts disagree
Order of authority: the owner's latest message, then [RULES.md](docs/game/RULES.md), then this file and `docs/agents/`, then the other documents, then the code. Do not guess: fix the wrong one in the same change, or ask.

Do not use the superpowers plugin or its skills here, even if it says you must. The work rules are in [TESTING](docs/tech/TESTING.md).
