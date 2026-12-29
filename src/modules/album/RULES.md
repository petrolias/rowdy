# Rules of the sticker album

The game's rules are in [RULES](../../../docs/game/RULES.md); these are only the album's.

## For the player
- The album is a card on Home, shaped like a book, with the last stickers and how many were found. It holds the **Passport** (a stamp for every country place), **Pets** (the pet of every other place) and **Friends** (the characters). It says how many were found out of all.
- A finished game, won or lost, alone or together, gives the sticker of its place and of each person's character. `album.json` can ask more for a game type or a place.
- Where a theme is chosen, the won ones have a check mark.
- Special places wear a sign.
- A place's sticker can be won during the game: it walks along a road on the awning, a step for every row the people at this device clear, and 5 rows win it (`album.json`).
- The computer collects nothing. In Link Play each device collects its own. A game left before the end gives only what was won on the road.
- A win is celebrated with a card that says what and why, confetti and balloons.
- Nothing to lose: no streaks, no luck, no dates, nothing locked, nothing to buy.

## For the code
1. The album is a module. It names nothing of the game and the game does not name it ([modules](../README.md)).
2. What can be set is in `album.json`, not in the code.
3. It has no list of places or characters of its own.
4. Effects are the app's, in `src/effects/`.
5. It stays on the device. Nothing is sent anywhere.
