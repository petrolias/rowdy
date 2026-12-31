# What each kind of file must contain

This is the index of `src/`. Every kind of element has its own folder and README: [blocks](blocks/README.md), [mechanics](mechanics/README.md), [modes](modes/README.md), [skills](skills/README.md), [themes](themes/README.md), [characters](characters/README.md), [graphics](graphics/README.md), [effects](effects/README.md) (what happens when rows clear or a window shakes); the numbers are in [balance](balance/README.md). The tree of all folders is in the [root README](../README.md).

The sticker album is a module of its own: a [module](modules/README.md), like the [album](modules/album/README.md).

The folder name (or the key in `blocks.json`) is the id. Core and screens never write one: they ask what exists and what it needs.

Copy the nearest neighbour; all files of one kind have the same shape. `src/files.mjs` finds new themes, characters, skills, modes, mechanics and languages by itself.

Characters and themes have one fixed shape; `test/shape.test.mjs` checks it. To make a new one, copy the template and rename it.

| Kind | File | Required keys | `group` | Template |
|---|---|---|---|---|
| Character | `characters/<nn>-<id>/character.js` | `id, name, group, color, light, ink, pattern, symbol, figure` | `brick` (the one neighbour of a piece) or `other` | `characters/_template/` |
| Theme | `themes/<nn>-<id>/theme.js` | `id, name, group, tokens, look, pet, back, front, backdrop, picture, closed, winnerBack, winnerFront, junk, solid` | `cute`, `fun`, `adventure` or `countries` | `themes/_template/theme.js` |
| Tune | `themes/<nn>-<id>/music.js` | `RowdyScenes.addTune(id, {...})` | none | `themes/_template/music.js` |
| Name of a theme | `themes/<nn>-<id>/words.json` | every language, the name and nothing else | none | `themes/_template/words.json` |

Folders are listed by their number, two or three digits. What each folder holds: [characters/README.md](characters/README.md), [themes/README.md](themes/README.md).

**Character:** `RowdyCast.add(function (K) { return {...}; })`. First line of the file: the name, then the personality. Its move is in `move.css` next to it.

**Theme:** `RowdyScenes.add(function (K) { return {...}; })`; optional keys `awningHeight` (50), `confetti`, `awningEdge, awningTop, awningDrop, sillTop, frame, tilt, emblemAt`. `K` holds the pencils of `themes/_kit.js`; `K.live('spin'|'flap'|'wag'|'bob', part)` marks a moving part. Countries use the shared frame `themes/_country.js`, which fills the keys, so copy `themes/40-greece`.
Best example: `themes/13-aquarium`.

**Tune:** the notation is explained at the top of `core/music.js`.

**Block** an entry of `blocks/blocks.json`, painted by `graphics/blocks/`: see [blocks/README.md](blocks/README.md).

**Skill** `skills/<id>/`: see [skills/README.md](skills/README.md). **Mode** `modes/<id>/`: see [modes/README.md](modes/README.md). **Mechanic** `mechanics/<id>.js`, or a folder when it shows something: see [mechanics/README.md](mechanics/README.md). Each folder holds `rules.js`, `look.js` and `words.json`. A **game type** is an entry of `gameTypes` in `balance/balance.json`, made of mechanics, with a folder in `modes/`. Rules in `docs/game/RULES.md`, numbers in `balance/balance.json`, explained in `balance/README.md`.

**Screen** `ui/<subject>/<name>.js`: one screen or one job; the subjects are `base`, `home`, `choose`, `sheets`, `controls`, `stage` and `app`. The files are joined into one function, in the order of the `page` list in `files.mjs`: a new file gets its line there. Visible words go through `t()` and into `lang/keys.json`, or into the `words.json` of the skill, mode, mechanic or theme that says them. A screen never names a block, a mechanic, a skill or a mode (the guard checks it).

**Home** `ui/home/`: what stands where is in `home.json` ([README](ui/home/README.md)); a new module card or button gets its name there.

**Choice cards** `ui/cards/`: the carousel and its settings `cards.json` ([README](ui/cards/README.md)). The rules of every card: [CARDS](../docs/game/CARDS.md).

## Flags
`flags.js` holds every flag (`feature...` or `demo...`, true or false), all the logic of them, and which files ask. How to use them: [FLAGS](../docs/tech/FLAGS.md).
