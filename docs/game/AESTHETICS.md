# The look, the sound and the character of Rowdy Bricks

**Approved by the owner. He likes it a lot. Everything new follows this; it changes only if he asks.**

## Who we are
Rowdy Bricks is a noisy apartment block. Every board is an open window, the pieces are sleepy tenants, and your junk ends up on next door's awning. The neighbours tease each other and stay friends.

- **Warm, cheeky, never mean.** Losing is funny. Nobody is hurt, scared or laughed at for who they are.
- **Cute first.** Round shapes, big eyes, pink cheeks. A child should want to take every character home.
- **One joke in every corner.** A sock in the treasure chest, a knight with a broom.
- **Pictures before words.** Wherever it can be done, a picture says it and a button does one clear thing.
- **Few words.** Short, friendly sentences a seven-year-old can read. No exclamation storms.

## Cards
Where the X, back and next are, and how choices look: [CARDS](CARDS.md).

## Ten rules for every picture
1. Flat poster paint. No gradients, glow, blur, soft shadows, photos. Depth is a second flat colour.
2. A thick dark outline around everything, about 3 units on a 120-unit character. Very dark green, plum or navy to suit the theme, never pure black.
3. Light from the top left: a thin lighter edge there, a darker flat band at the bottom right.
4. Characters are chunky blocks or one round body, thin noodle arms, two white oval eyes, pink cheeks, one costume or prop.
5. Three moods: idle (friendly), happy (arms up, open mouth), sad (heavy lids, a tear).
6. Every character has a colour, a light partner, an awning pattern and a symbol, always together, so nobody is known by colour alone.
7. Every scene is a street of neighbours with small jokes in the corners. The middle stays calm because the game is played there.
8. Boards stay pale in every theme, so bricks read the same everywhere.
9. Letters: Gasoek One for titles, Atkinson Hyperlegible for the rest. Sentence case. Nothing under 13 px.
10. Buttons are paper white with a thick outline and a hard shadow below, and sink when pressed. Cards, buttons and windows take their frame from `src/styles/01-frames.css`, with a thin light edge at the top left, a flat darker band at the bottom right and four corners that are not equal; dots and arrows look the same everywhere.

**On the stage** the theme must stay recognisable in every layout: names and scores stand directly on it, each letter with a thin hard edge and no panel behind. Yellow behind a word means "something just happened" and goes away.

**While something is on its way** (the app opening, Link Play waiting for the server), empty flat shapes stand where things will be and fade out and back: no gradient, no passing light. One style for all, `src/styles/14-loading.css`.

## The title
On Home, "Rowdy Bricks" is written one letter to a tilted brick, in flat colours, with Yiayia sitting on the last one.
Under the title stands the street with its windows, as big as the room allows; it is always there, and everything else gets smaller for it. Its windows shut and open by themselves, one at a time, on different characters.

## The icon and the logo
- **The icon** is Yiayia, the character as the game draws her, happy. Her purple goes to the edges, with no frame. The web page (tab and phone home screen), the Android app and the Play listing use her, and no other picture of Yiayia.
- **The logo** (banner) is the title of Home with the street and its windows under it, on City block. Its file, 1024x500, is `platforms-extra/android/assets/feature-graphic.png`.

## A theme is a small world
How artists make a new one: `docs/game/THEMES.md`.

A folder `src/themes/<nn>-<name>/` with `theme.js`, `music.js` and `words.json` (its name in every language). It brings:
- its **colours**, street, backdrop, shutters, awnings, junk box, confetti;
- its **pet**: one lovable creature with its own way of moving. It crosses the screen when the theme is chosen, waits in the window with the player when the game waits (after a reload, or a screen to be turned), and joins in when something big happens;
- its **own tune**;
- its **moving world**: behind every funny scene the whole street dances to the beat.
Themes come in groups: Cute, Fun, Adventure, Countries. Cute is first. In every group the themes are listed from A to Z by the name the player reads. Countries also have a letter bar on the right side of the screen: a tap or a slide on a letter jumps to the first country that starts with it. The letter we are at is filled in, and shows big beside the finger while it slides. The album's Passport has the same bar.

## Characters
Each has a personality in one sentence (top of its file) and one signature move that shows it. New characters look like a brick shape if a shape has none yet. In the picker the brick-shaped ones come first.

## Movement
- Movement answers something: a tap, a cleared row, a skill, a win. While playing, only the living things breathe.
- The window behind the blocks is plain: the two board colours, no picture.
- A piece that lands squashes for a moment. A dropped one also kicks up two puffs of dust and nudges the pile.
- The character by a window smiles after 3 or more rows and frowns when junk lands, for a moment.
- Squash and stretch from the feet, quick start, soft end, 0.2 to 0.6 seconds. Never flashing.
- With "reduce motion" nothing moves and nothing is lost.

## Stickers
The album has its own page of looks: [the album's design](../../src/modules/album/DESIGN.md).

## Music and sound
- Every tune is ours. 8 to 16 bars, a melody a child can hum, one idea. The scale and the instruments give the place its flavour; never a known song, carol or anthem.
- The tune of the chosen theme plays on the menus too, from the first tap or key (a browser allows no sound before it).
- Music stays under the effects. It gets a little quicker with the levels, waits in pause, has its own switch.
- Effects are short and round: wood, bells, soft thuds. Nothing shrill, no failure buzzers.
- Three recorded voices, the only sounds that are not synthesised: "Rowdy Bricks" with the card before a match, and a happy "yoohoo" after 2 or more rows (the two take turns, at most one every 8 seconds; both numbers are `common.yoohoo` in `src/balance/balance.json`). They are silent when the sounds are off.

## Where it is kept
Drawings are code: `src/characters`, `src/themes`, `src/graphics`, `src/drawing` and the `look.js` of skills, modes and mechanics. `node tools/export-art.mjs` writes them as SVG with a colour list to `art/`; run it after changing drawings. See a theme with `node test/theme-shot.mjs <id> out.png`.

## Details of the first theme, City block
| Role | Hex |
|---|---|
| Wall (page) | #F4A9B8 | 
| Bottle ink (outlines, text) | #0E3B32 |
| Daylight (board) | #E4F3EC |
| Shade (alternate board columns) | #CFE6DB |
| Cardboard (junk) | #BF8F5E |
| Shutter | #2F8F74 |
| White | #FFFFFF |

Players: 0 Moon #1D4FB8 crescent, wide awning stripes, white text. 1 Volta #FFC928 zigzag volta, chevrons, ink text. 2 Clover #7FE0C0 three circles and a stem, dots, ink text. 3 Fish #D93A2B ellipse and tail, scallops, white text.
Piece colours are in `src/blocks/blocks.json`: strong, different in light and dark, the same in every theme. In Together each level shifts them a little.
Type: display "Gasoek One" (never below 18px), text "Atkinson Hyperlegible" 400/700. Both are embedded by the build as @font-face, just use the family names with fallbacks `"Arial Black",Impact,sans-serif` / `Verdana,sans-serif`. Sentence case. Nothing under 13px.

## Blocks
**Only the falling piece is awake.** Locked tenants close their eyes, so the stack stays calm and the live piece stands out.
A piece is drawn as ONE joined body using `links` bits: outline (ink) only on outer edges, small rounded outer corners, a thin lighter top/left inner edge for light. One face per piece on the cell with bit16.
At 32px cells: outline 3px; awake eyes two white ovals 9x11 with 4px ink pupils that look toward the direction of travel (down by default); asleep: two 8x2 lines; small mouth from 20px cells up. At 12-16px cells: outline 1px, awake eyes two 2x3 white rects with ink outline or pupil, asleep nothing. Eye/sleep-line colour: white on I, O, Z, L, P; ink on T, S, J, C. Scale everything between.
- Ghost: outline only of the piece shape in #5E8A7B, 2px (1px when small), no fill, no face.
- Junk (21-25): plain grey (#929BA1, lighter top edge #B1B8BD), ink outline, long pieces run together. The same for every sender and every place: no colour, no symbol. Who sent it shows in the flight and in the waiting sign.
- Solid squeeze rows (10): one long brick/concrete ledge in ink with a lighter brick pattern (use a mix like #0E3B32 and #2A5B4F), clearly not clearable.
- Pre-render sprites per (type, link mask, face state) at the current device-pixel cell size, then only drawImage. Cache the settled stack in an offscreen canvas; rebuild only when boardRev, clearRows or cell size changes.
- Line clear (18 ticks = 300ms, driven by the `clear` event and `now`): eyes pop open, the full rows slide out sideways clipped by the window, the empty space shows until the engine removes the rows.
- Cloud: a flat still panel (#F7FBF9 at about 96% opaque with a few flat curl shapes) over visible rows 10..17 (engine y 14..21) hiding the stack; falling piece and ghost are drawn on top. Never flashing.
- Junk rising: a 120ms upward slide is fine; if reduced motion, none.
- Danger: when the stack is within 4 rows of the top, a still dashed ink line under the window top. No blinking.

## Pictures (SVG strings; ids must be unique per call, or avoid ids)
- `facade(n)`: the setup screen hero, viewBox 0 0 720 300, `preserveAspectRatio="xMidYMax slice"`-friendly. A pink apartment wall with cornice, drainpipe and four windows with awnings in the four players' patterns; first n are open with tenants (chunky joined-block characters with awake faces, each a different piece shape and colour, leaning out, one lobbing a taped box to the next window along a dashed arc); the rest have green slatted shutters closed. Plants, a string of laundry or a sleeping cat on a sill are welcome. Must look hand-made and lively, no text in it.
- `picture(H)` of a mode's and a skill's `look.js`: small scenes, 160x96, readable at 110px wide.
- `awning(i,w,h)`: pattern + scalloped lower edge + ink outline, exact pixel size given.
- `symbol(i,size,color?)`, `icon(name,size)`: single-colour (currentColor) solid shapes on a 24 grid, chunky and simple, same weight everywhere. `slam` = down arrow hitting a floor line; `down` = down arrow; `turn` = clockwise circular arrow.
- `createFx.fly`: taped boxes (kind junk), a small sign with the prank's icon (prank), a clock (steal), the potato (bomb) travel on an arc for 450ms with a flat 6px dashed trail in the attacker's colour that disappears on landing. n>1 junk = up to 4 boxes slightly staggered. Reduced motion: no flight, a still dashed line between the two windows for 600ms with the object at the target end.

## Sound (WebAudio, synthesised, master gain 0.25, 5ms attack, exponential decay, at most 8 voices, drop the oldest)
move square 180Hz 25ms gain .15; turn triangle 320->420Hz 50ms; lock sine 140->70Hz 80ms; slam sine 110->45Hz 140ms + 30ms noise; clear(n) triangle 392/494/587/784Hz 60ms each, one note per row; throw bandpass noise 400->1600Hz 250ms; land square 95Hz 90ms lowpass 500; drop three sine thuds 80Hz 60ms apart; out sawtooth 300->70Hz 500ms lowpass 900; tick triangle 440Hz 90ms; go triangle 880Hz 250ms; win triangle 392,523,659,784Hz 110ms each; prank two square notes 330, 262Hz 90ms lowpass 1200; steal triangle 988->1319Hz 80ms twice; boom sine 90->30Hz 450ms + noise lowpass 600 300ms; ready triangle 587Hz 80ms. No music.

## The card of a player (issue #87)
The character, level, score and next pieces stand on a white card with an ink outline. Alone, or two side by side, by keyboard, the card stands beside the board (side by side: both in the middle, each with its own level). Three or four: each card is above its board. Face to face: each card also shows the other one's score. Where the screen has no room beside a board, the card stays above it. By touch, one or two players: the column beside the board holds the same card (face, score, level), where it is high enough; the next pieces stand on the other side. Alone, the card shows the best score to beat. No flower pots for rounds anywhere.
