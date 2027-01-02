# Modules

A module is a part beside the game, like the [sticker album](album/README.md). It listens to the game; the game does not know its name. One module is one folder here.

## module.json
| Key | Says |
|---|---|
| `enabled` | `false`: nothing of it is built |
| `scripts`, `styles` | its files, in load order |
| `words` | its words in every language (`words.json`) |
| `config` | its settings, a JSON file; the module gets it as `app.config` |
| `logic` | files that must not touch the page (the guard checks) |
| `check` | a `.mjs` that the guard runs on its settings |

`src/files.mjs` finds the folders by itself. Removing the folder removes the module.

## Listening
A script calls `RowdyModules.add('<folder>', function (app) { app.on('<event>', function (news) { ... }); });`.

| Event | When |
|---|---|
| `screen` | the game changes screen |
| `places` | the cards of the themes are drawn |
| `friends` | the choice of a character is drawn |
| `rows` | rows are cleared |
| `finished` | a game is finished |

`news` holds `screen` and, during a game, `place`, `placeName`, `group`, `mode`, `people` (the characters of this device), `rows` they cleared, `seconds` it was played (pauses not counted) and `won`.

## The app
What a module may use: `config, storage, flag(name), el, button, closeX(card, title, back), sheetTitle(card, text), letterBar(card, items, names) (the letters of "Where?" beside a sheet, for a list that is A to Z by name), setText, compare, sound(name), fx(id), sheet(opener), closeSheet(), over(), awning() (the awning of the player's window, or the sill under it when a clock hangs there), markPlaces(ids, className), homeCard({id, className, press}), world(), lang(), lock(fn), redraw(), menuButton({icon, title, press}) (a button in Settings), codePad(parent, typed, press), faces, setCodes(flags), playBadge(html), placesNote(html), friendsNote(html), resultNote(html)` (the last one is the note on the card of a finished game; `''` takes a note away). `lock(fn)`: the game asks `fn(kind, id)` (`'place'` or `'friend'`) when it draws a choice; it returns nothing, or `{ dress(node, face), tap(again) }` for a locked one (`again()` draws the choice anew). `world()` gives the places, characters and mascots the game has now, so a new theme is there by itself. Effects are the app's, from [src/effects](../effects/README.md). A module must not name `RowdyEngine`, `RowdyScenes`, `RowdyCast` or another part of the game; if it needs more, add it to `ui/app/modules.js`, for every module.
