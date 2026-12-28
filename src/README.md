# What each kind of file must contain

Copy the nearest neighbour; all files of one kind have the same shape. `src/files.mjs` finds new themes, characters and languages by itself.

**Theme** `themes/<nn>-<id>/theme.js`: `RowdyScenes.add(function (K) { return {...}; })` with `id, name, group, tokens, look, pet, back, front, backdrop, picture, closed, winnerBack, winnerFront, junk, solid`; optional `awningHeight, confetti, awningEdge, awningTop, awningDrop, sillTop, frame, tilt, emblemAt`. `K` holds the pencils of `themes/_kit.js`; `K.live('spin'|'flap'|'wag'|'bob', part)` marks a moving part. Countries use the shared frame `themes/_country.js`.
Best example: `themes/13-aquarium`.

**Tune** `themes/<nn>-<id>/music.js`: `RowdyScenes.addTune(id, {...})`. The notation is explained at the top of `core/music.js`.

**Character** `characters/<nn>-<id>.js`: `RowdyCast.add(function (K) { return { id, name, color, light, ink, pattern, symbol, figure }; })`. First line of the file: the personality. Its move is `mv-<id>` in `styles/08-motion.css`.

**Skill** `skills/<id>.js` and **game** `modes/<id>.js`: see `_list.js` in each folder. Rules in `docs/game/RULES.md`, numbers in `balance/balance.js`.

**Screen** `ui/page/<nn>-<name>.js`: one screen or one job. The files are joined in order into one function. Visible words go through `t()` and into `lang/keys.json`.
