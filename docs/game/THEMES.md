# A new theme: how the artists work

Read this when the owner asks for a new theme (a place, a country, a party, a season). Also read the theme part of `docs/game/AESTHETICS.md`.

## 1. Who does what
| Role | Does | Touches only |
|---|---|---|
| Planner (strongest model) | takes the names, gives each theme an id, a number, a group, a short idea; opens the issue | the issue |
| Artist (cheaper model) | draws one theme and writes its tune; up to four themes per artist | `src/themes/<nn>-<id>/` |
| Translator | writes the display name in every language | `src/themes/<nn>-<id>/words.json` |
| Planner again | looks at the pictures, runs the checks, reports to the owner | the rest |

Several artists may work at the same time, never on the same folder. Artists do not commit.

## 2. Before drawing
- **Number:** 01 to 39 and 117 and up for places and parties, 40 to 116 for countries. After 99 comes 100; the list follows the number.
- **Group:** `cute`, `fun`, `adventure` or `countries`.
- **Idea, one line:** the big thing behind, three or four small things, the pet and the funny scene.
- Only ask the owner when the name can mean two very different things. Otherwise choose, and say what was chosen.

## 3. The folder
- `theme.js`, `music.js` and `words.json`, the same shape as the neighbours. A country copies `40-greece` and uses `_country.js`; anything else copies a close neighbour and uses `_kit.js`. The build finds new folders by itself.
- It needs: id, name, group, colour tokens (boards stay pale, words readable), a card picture, a backdrop, the window front, the porch, the winner scene, a pet that knows how to move, a funny scene, a tune of its own.

## 4. Rules
- Friendly and funny for children 4 to 11. Nothing scary, gross or violent.
- Our own drawings and our own tune. No brands, company characters, real songs or anthems, real people.
- Countries: landmarks, nature and food. No politics, no disputed flags, no stereotypes of people.
- Feasts and traditions are shown with respect.
- Files under 420 lines.

## 5. Checks before handing back
1. `node tools/guard.mjs` (an untranslated name is the only error allowed at this stage).
2. `node test/theme-shot.mjs <id> out.png`, then look at the picture: nothing broken or cut off, the pet fits its box.
3. Report in a few words: folders, display names, anything not checked.

## 6. Finishing (planner)
Translate the names, run `docs/tech/TESTING.md`, look at the theme on a phone size and a desktop size. `CHANGELOG.md` is written by the release robot.
