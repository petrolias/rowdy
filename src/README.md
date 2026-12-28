# What each kind of file must contain

Copy the nearest neighbour; all files of one kind have the same shape. `src/files.mjs` finds new themes, characters, skills, modes, mechanics and languages by itself.

Characters and themes have one fixed shape; `test/shape.test.mjs` checks it. To make a new one, copy the template and rename it.

| Kind | File | Required keys | `group` | Template |
|---|---|---|---|---|
| Character | `characters/<nn>-<id>.js` | `id, name, group, color, light, ink, pattern, symbol, figure` | `brick` (the one neighbour of a piece) or `other` | `characters/_template.js.txt` |
| Theme | `themes/<nn>-<id>/theme.js` | `id, name, group, tokens, look, pet, back, front, backdrop, picture, closed, winnerBack, winnerFront, junk, solid` | `cute`, `fun`, `adventure` or `countries` | `themes/_template.theme.txt` |
| Tune | `themes/<nn>-<id>/music.js` | `RowdyScenes.addTune(id, {...})` | none | `themes/_template.music.txt` |

**Character:** `RowdyCast.add(function (K) { return {...}; })`. First line of the file: the name, then the personality. Its move is `mv-<id>` in `styles/08-motion.css`.

**Theme:** `RowdyScenes.add(function (K) { return {...}; })`; optional keys `awningHeight` (50), `confetti`, `awningEdge, awningTop, awningDrop, sillTop, frame, tilt, emblemAt`. `K` holds the pencils of `themes/_kit.js`; `K.live('spin'|'flap'|'wag'|'bob', part)` marks a moving part. Countries use the shared frame `themes/_country.js`, which fills the keys, so copy `themes/40-greece`.
Best example: `themes/13-aquarium`.

**Tune:** the notation is explained at the top of `core/music.js`.

**Block** an entry of `blocks/blocks.json`, painted by `graphics/blocks/`: see [blocks/README.md](blocks/README.md).

**Skill** `skills/<id>/`: see [skills/README.md](skills/README.md). **Mode** `modes/<id>/`: see [modes/README.md](modes/README.md). **Mechanic** `mechanics/<id>.js`, or a folder when it shows something: see [mechanics/README.md](mechanics/README.md). Each folder holds `rules.js`, `look.js` and `words.json`. A **game type** is an entry of `gameTypes` in `balance/balance.json`, made of mechanics, with a folder in `modes/`. Rules in `docs/game/RULES.md`, numbers in `balance/balance.json`, explained in `balance/README.md`.

**Screen** `ui/page/<nn>-<name>.js`: one screen or one job. The files are joined in order into one function. Visible words go through `t()` and into `lang/keys.json`, or into the `words.json` of the skill, mode or mechanic that says them. A screen never names a skill or a mode.
