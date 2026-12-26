# Rowdy: look and sound (for src/art.js, src/sound.js, and the colours in src/style.css)

**Approved by the owner on 2026-12-26: he likes the graphics and the look. Keep this style for everything new; change it only if he asks.**

## The look in ten rules (keep these, for characters, places, icons and covers)
1. Flat poster paint. No gradients, glow, blur, soft shadows or photo textures. Depth comes from a second flat colour.
2. A thick dark outline around everything, about 3 units on a 120-unit character. The outline is a very dark green, plum or navy that suits the place, never pure black.
3. Light from the top left: a thin lighter edge there, a darker flat band at the bottom right.
4. Characters are chunky blocks of joined squares or one simple round body, with thin noodle arms, two white oval eyes with dark pupils, pink cheeks and one costume or prop each.
5. Moods are three: idle (friendly), happy (arms up, open mouth), sad (heavy lids, a tear, arms down).
6. Every character has a colour, a light partner, an awning pattern and a symbol. They always appear together, so nobody is known by colour alone.
7. Every scene is a street of neighbours: windows, awnings, sills, and small jokes in the corners. The middle stays calm because the game is played there.
8. The boards stay pale in every place, so the pieces read the same everywhere.
9. Letters: Gasoek One for titles, Atkinson Hyperlegible for the rest. Short, friendly sentences. White hard offset under the title.
10. Buttons are paper white with a thick outline and a hard shadow below. They sink when pressed.

**Where it is kept:** the drawings are code in `src/cast.js` (12 characters), `src/scenes.js` and `src/places/` (places) and `src/art.js` (pieces, icons). `node tools/export-art.mjs` saves them all as SVG pictures with a colour list in `art/`. Run it after every change to the drawings and commit the result.

**A new place** is one file in `src/places/`; copy `3-capybara.js` and see it with `node test/place-shot.mjs <id> out.png`.

**Concept: noisy neighbours.** Each player's board is an open window in one crowded, sunny apartment block; the pieces are its sleepy tenants. Clearing rows boxes up your junk and shoves it onto the awning next door. It should feel like a bold flat illustrated poster with characterful sprites in a designed housing. Flat fields, dark bottle-green outlines, one light direction (top left). NO glow, NO blur, NO shadowBlur, no gradients on many small things, no neon, no emoji.

| Role | Hex |
|---|---|
| Wall (page) | #F4A9B8 | 
| Bottle ink (outlines, text) | #0E3B32 |
| Daylight (board) | #E4F3EC |
| Shade (alternate board columns) | #CFE6DB |
| Cardboard (junk) | #BF8F5E |
| Shutter | #2F8F74 |
| White | #FFFFFF |

Players: 0 Moon #1D4FB8 crescent, wide awning stripes, white text. 1 Bolt #FFC928 zigzag bolt, chevrons, ink text. 2 Clover #7FE0C0 three circles and a stem, dots, ink text. 3 Fish #D93A2B ellipse and tail, scallops, white text.
Pieces by type id: 1 I #C92F2F, 2 O #3E7BF0, 3 T #FFDD55, 4 S #F78FC4, 5 Z #0F7F63, 6 J #B8ECF7, 7 L #6B2E7E, 8 C #F2882E, 9 P (clunker) #5D6B73. The same palette in light and dark theme (it is a daytime scene): `color-scheme: light`.
Type: display "Gasoek One" (never below 18px), text "Atkinson Hyperlegible" 400/700. Both are embedded by the build as @font-face, just use the family names with fallbacks `"Arial Black",Impact,sans-serif` / `Verdana,sans-serif`. Sentence case. Nothing under 13px.

## Blocks
**Only the falling piece is awake.** Locked tenants close their eyes, so the stack stays calm and the live piece stands out.
A piece is drawn as ONE joined body using `links` bits: outline (ink) only on outer edges, small rounded outer corners, a thin lighter top/left inner edge for light. One face per piece on the cell with bit16.
At 32px cells: outline 3px; awake eyes two white ovals 9x11 with 4px ink pupils that look toward the direction of travel (down by default); asleep: two 8x2 lines; small mouth from 20px cells up. At 12-16px cells: outline 1px, awake eyes two 2x3 white rects with ink outline or pupil, asleep nothing. Eye/sleep-line colour: white on I, O, Z, L, P; ink on T, S, J, C. Scale everything between.
- Ghost: outline only of the piece shape in #5E8A7B, 2px (1px when small), no fill, no face.
- Junk (11-14): separate outlined cardboard boxes, one per cell, horizontal tape strip in the sender's colour, sender's symbol when cell >= 20. 15 (bomb): same box with ink tape. The blame stays visible.
- Solid squeeze rows (10): one long brick/concrete ledge in ink with a lighter brick pattern (use a mix like #0E3B32 and #2A5B4F), clearly not clearable.
- Pre-render sprites per (type, link mask, face state) at the current device-pixel cell size, then only drawImage. Cache the settled stack in an offscreen canvas; rebuild only when boardRev, clearRows or cell size changes.
- Line clear (18 ticks = 300ms, driven by the `clear` event and `now`): eyes pop open, the full rows slide out sideways clipped by the window, the empty space shows until the engine removes the rows.
- Rush active: small speed lines behind the falling piece. Fog: a flat still panel (#F7FBF9 at about 96% opaque with a few flat curl shapes) over visible rows 10..17 (engine y 14..21) hiding the stack; falling piece and ghost are drawn on top. Never flashing.
- Junk rising: a 120ms upward slide is fine; if reduced motion, none.
- Danger: when the stack is within 4 rows of the top, a still dashed ink line under the window top. No blinking.

## Pictures (SVG strings; ids must be unique per call, or avoid ids)
- `facade(n)`: the setup screen hero, viewBox 0 0 720 300, `preserveAspectRatio="xMidYMax slice"`-friendly. A pink apartment wall with cornice, drainpipe and four windows with awnings in the four players' patterns; first n are open with tenants (chunky joined-block characters with awake faces, each a different piece shape and colour, leaning out, one lobbing a taped box to the next window along a dashed arc); the rest have green slatted shutters closed. Plants, a string of laundry or a sleeping cat on a sill are welcome. Must look hand-made and lively, no text in it.
- `modePicture(mode)`: small scenes, 160x96, readable at 110px wide: junk (taped box flying between two awnings), pranks (fog curl + swapped arrows sign + heavy plus-shaped lodger), thief (a hand reaching through a window for an alarm clock), potato (steaming potato with a lit fuse).
- `awning(i,w,h)`: pattern + scalloped lower edge + ink outline, exact pixel size given.
- `symbol(i,size,color?)`, `icon(name,size)`: single-colour (currentColor) solid shapes on a 24 grid, chunky and simple, same weight everywhere. `slam` = down arrow hitting a floor line; `down` = down arrow; `turn` = clockwise circular arrow. pot = empty flowerpot, bloom = pot with a flower (these two may use colour).
- `createFx.fly`: taped boxes (kind junk), a small sign with the prank's icon (prank), a clock (steal), the potato (bomb) travel on an arc for 450ms with a flat 6px dashed trail in the attacker's colour that disappears on landing. n>1 junk = up to 4 boxes slightly staggered. Reduced motion: no flight, a still dashed line between the two windows for 600ms with the object at the target end.

## Sound (WebAudio, synthesised, master gain 0.25, 5ms attack, exponential decay, at most 8 voices, drop the oldest)
move square 180Hz 25ms gain .15; turn triangle 320->420Hz 50ms; lock sine 140->70Hz 80ms; slam sine 110->45Hz 140ms + 30ms noise; clear(n) triangle 392/494/587/784Hz 60ms each, one note per row; throw bandpass noise 400->1600Hz 250ms; land square 95Hz 90ms lowpass 500; drop three sine thuds 80Hz 60ms apart; out sawtooth 300->70Hz 500ms lowpass 900; tick triangle 440Hz 90ms; go triangle 880Hz 250ms; win triangle 392,523,659,784Hz 110ms each; prank two square notes 330, 262Hz 90ms lowpass 1200; steal triangle 988->1319Hz 80ms twice; boom sine 90->30Hz 450ms + noise lowpass 600 300ms; ready triangle 587Hz 80ms. No music.
