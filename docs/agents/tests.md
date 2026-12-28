# Tests: check a change without asking the owner

1. Run `npm ci` once.
2. While building, run `npm test` (house rules and rules of the game).
3. Run the other commands for what you changed: the table in [TESTING.md](../tech/TESTING.md).
4. If you moved or edited a document, open each relative link you touched: the file must exist.
5. Look at a picture of every screen you changed, on a phone size and a desktop size.
6. Before a pull request, go through the list in [TESTING.md](../tech/TESTING.md). Run the quick checks while building and the full list once at the end.

The tester did not write the code being tested.

## How to work (no plugin needed)

- Write or update a test that shows the problem before you fix it.
- Find the cause before you change code; do not guess.
- Say a task is done only after the checks have run and passed.
