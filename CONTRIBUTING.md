# Working on Rowdy Bricks

The rules are the same for people and for AI agents. They are written once; this page only says where.

## Start
1. Install Node 22, then run `npm install`. It also switches on the git hooks.
2. Run `npm test`. It must pass before you change anything.

## Every change
1. Open or pick a GitHub issue. No branch without an issue.
2. Branch from `main`: `feature/<issue>-<name>` or `fix/<issue>-<name>`.
3. Build it, then check it: [TESTING](docs/tech/TESTING.md).
4. Open a pull request to `main` and fill in the template.
5. It is merged (squash) when the list in [WORKFLOW](docs/WORKFLOW.md) is met and the owner has said so.

Never push to `main`, never force-push it, never change the version or `CHANGELOG.md` by hand.

## Read
- [coding rules](docs/agents/coding.md): always.
- [AGENTS.md](AGENTS.md): which document to read for which task, and how AI agents work here.
