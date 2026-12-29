# Rules of the sticker album

What the album does for the player is part of the game's rules: [RULES, "Sticker album"](../../../docs/game/RULES.md#sticker-album). A change of behaviour changes that section in the same pull request. Here are the rules for its code.

## For the code
1. The album is a module. It names nothing of the game and the game does not name it ([modules](../README.md)).
2. What can be set is in `album.json`, not in the code.
3. It has no list of places or characters of its own.
4. Effects are the app's, in `src/effects/`.
5. It stays on the device. Nothing is sent anywhere.
