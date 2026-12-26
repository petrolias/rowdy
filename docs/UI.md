# Rowdy: screens, controls, layout, wording (for src/shell.html, src/style.css, src/input.js, src/ui.js)

Runs inside a sandboxed iframe (sandbox="allow-scripts", maybe no allow-same-origin): no alert/confirm/prompt/window.open; localStorage access itself may throw; audio and fullscreen only from a user gesture and may be refused. html/body height:100% (never 100vh), margin 0, overflow hidden, overscroll-behavior none, `color-scheme: light`. Viewport meta `width=device-width, initial-scale=1`. Text >= 13px. Sentence case. No sideways scroll from 320px up.
Look: see ART.md (colours, type). Pink wall page, bottle-ink outlines 3px, flat colour, windows with awnings. Buttons: white or ink fill with a 3px ink outline and a flat 4px ink "ledge" below that disappears when pressed (translateY). No blurred shadows, no gradients.

## 1. Flow
Setup -> Stage: ready -> countdown 3,2,1,"Shove!" (700ms a step, last one 500ms) -> play -> round end (shutters fall, "Moon wins the round", 3 s) -> next round's countdown ... -> match end -> Rematch or Change setup.

### Setup (scrolls vertically if needed; touch-action pan-y)
Title "Rowdy" (Gasoek One, clamp 56-104px), line "Clear rows. Shove your junk next door.", facade picture (updates with the player count), then:
- Players: 2 / 3 / 4 (radio group, big segments)
- Play with: Keyboard / Touch screen. Default = the pointerType of the first pointer event on the page or matchMedia('(pointer: coarse)'); never the user agent.
- Mode: 4 radio cards, each with modePicture, name and one-line rule:
  - Junk. "Rows you clear land next door as boxes."
  - Pranks. "One row speeds them up, two bring fog, three swap left and right, four send clunkers."
  - Time thief. "Every row steals seconds from the richest clock. Run out and you're out."
  - Hot potato. "Clear a row to throw the potato next door before it blows."
- Rounds needed to win: 1 / 2 / 3 / 5 (default 3 with 2 players, 2 with 3-4)
- Easy for: a toggle per active player (symbol + name). Help text "Slower blocks and gentler attacks. Good for kids and first-timers."
- Seating (only with touch and 2 players): Face to face / Side by side. Default by orientation: portrait face to face, landscape side by side.
- Play (large, always reachable: sticky at the bottom on phones). Sound on/off and Full screen (only if document.fullscreenEnabled) at the top right.
Choices are remembered (localStorage in try/catch, validated on load).
3-4 players with touch need a screen of short side >= 600 and long side >= 760. If not: disable 3 and 4 while Touch is chosen and show "Three or four players need a tablet or a keyboard." With 3+ on the keyboard show "Some keyboards miss keys when many are pressed at once. If yours does, plug in a second one."
Everything is a native input/button with a visible focus ring (3px ink + 3px white offset). Desktop >= 900px wide: picture and title across the top, options in two columns so that Play is visible at 1280x720 without scrolling.

### Stage: ready state
The real game layout with shutters half down over each board. Shutter text: mode name, its rule, "Press Turn when you're ready" (touch: "Tap Turn when you're ready"). Every player sees and can try all their own keys/buttons now: they light up while held. Turn toggles nothing: once ready stays ready ("Ready"). When all are ready the countdown starts. A central "Start now" button skips waiting, "Back" returns to setup.

### In play, per player ("module", top to bottom)
Head row (symbol + name, round wins as pots: icon pot / bloom, target symbol when 3+ players, next-piece previews at the right) -> awning in the player's colour with what is coming at them on top of it -> window: board canvas in a 3px ink frame -> sill -> controls.
- What is coming: junk queue = one little taped cardboard box per row on the awning (sender's tape colour; more than 8 = 8 boxes and the number). Pranks: the waiting prank as a sign with its icon + sender symbol. An active prank = sign over the bottom edge of the window with icon, name and a shrinking bar: "Rush", "Fog", "Flipped", "Clunkers 3". Flipped must be big and still: label "Left and right are swapped". Time thief: the clock, large, in the head row, m:ss (under 10 s: s.t), still ink text on white, turns to a red #D93A2B field below 10 s, no blinking. Hot potato: the holder's awning shows the potato with the seconds left large; the others show nothing.
- Attacks fly between windows via RowdyArt.createFx; the box row on the awning only gains the boxes when the flight lands (cosmetic delay of 450ms; the engine is instant). If the attack is cancelled earlier, never show negative or stale boxes: always derive from match state minus flights still in the air, clamped at 0.
- Squeeze start: small still banner "Squeeze! The floor is rising."
- Out: shutter falls with "Out" and place; controls dim.
- Do not rebuild DOM every frame; only write on change.

### Pause
Anyone: Escape, KeyP or the Pause button (44x44, in the middle strip on touch, top bar on desktop). Shutters down over all boards ("Paused") so nobody plans ahead. Central panel: Resume / Restart match / Quit. Restart and Quit ask inside the same panel: "Restart this match? Round wins will be lost." [Restart match] [Keep playing]; "Quit this match? Round wins will be lost." [Quit match] [Keep playing]. Resume runs the 3-2-1 countdown again.
Auto-pause (never auto-resume): document hidden, pagehide, a change of orientation or of cell size during play; window blur only when playing by keyboard. With the keyboard, if the page lacks focus at the start or after a blur, the panel says "Click here to use the keyboard" / "Paused. Click here to carry on."
Clear all held inputs on blur, hidden, pause, resume, round end.

### Round end / match end
Shutters: "Moon wins the round" / "Nobody wins this round" (a drawn round is replayed), pots update, "Next round in 3". Match end panel: big winner symbol and tenant, "Fish wins the match", pots per player, [Rematch] [Change setup]. Ignore Turn/Enter/taps on it for the first 600ms. In face-to-face seating the far player's result text is on their own rotated shutter.

## 2. Keyboard (event.code only)
| Set | Left / Down / Right | Turn | Slam |
|---|---|---|---|
| A | KeyA / KeyS / KeyD | KeyW | KeyE |
| B | KeyF / KeyG / KeyH | KeyT | KeyY |
| C | KeyJ / KeyK / KeyL | KeyI | KeyO |
| D | ArrowLeft / ArrowDown / ArrowRight | ArrowUp | Enter |
2 players: A, D. 3: A, C, D. 4: A, B, C, D (seat order left to right). Numpad always mirrors D: Numpad4/5/6, Numpad8 turn, Numpad9 and NumpadEnter slam. In 2-player games Space also slams for player 1 and ShiftRight is NOT used.
Capture-phase keydown/keyup on window while the stage is open: ignore e.repeat and anything with ctrl/alt/meta; preventDefault bound codes plus Space, arrows, Enter, Slash, Quote, Backspace, PageUp, PageDown, Home, End, Tab is left alone. But when a panel (pause, result) is open, its buttons must work normally with Tab/Enter/Space. Blur the focused button when play starts so that Enter/Space never re-press it. A Meta keydown releases everything (macOS swallows keyups). keyup must release even if a modifier is down.
Key hints under each board: chips shaped like keycaps, arranged as on the keyboard (Turn and Slam above, Left Down Right below), each with the key label and a small icon; they light while pressed. Labels: letters as A..Z; if navigator.keyboard?.getLayoutMap exists and resolves (try/catch, may reject) use its label only when it matches /^[a-z]$/i. Arrows as arrow icons, "Enter", "Space".

## 3. Touch: on-screen buttons, no gestures
**Since 2026-12-26 (replaces the button places below):** arrows and Item on the left; Slam, Down, Turn on the right, Turn lowest. Each player can swap any two buttons or move the arrows to the other side (`settings.pads`). Block size never depends on the button order. See DECISIONS.md.

Seats: 2 face to face = far half rotated 180deg with CSS transform on the whole module (hit-testing just works). 2 side by side = both upright. 3-4 = corners, the far row rotated 180deg, 3 players = two near, one far centred. A 44px strip between the rows (or a slim one between side-by-side modules / at the top) holds Pause and Sound.
For each module of w x h try both and keep the one with the larger cell (tie: FLANK):
- FLANK: controls in columns left and right of the board. cell = min(floor((h-44)/18), floor((w-2*colMin-8)/10)), colMin 94 (124 when the screen's short side >= 600). Column width max 180, columns hug the outer edges on phones. Left column top to bottom: head (name, pots, clock), Down, then a Left|Right pad at the bottom. Right column: next previews, Slam, then Turn (largest) at the bottom. Awning above the board, sill below.
- UNDER: head row 44, awning, board, then one row of five buttons Left Right Down Slam Turn, 72px high on phones, 90 on tablets. cell = min(floor((h-44-44-rowH-8)/18), floor((w-8)/10)).
Outer edge padding max(8px, env(safe-area-inset-*)). If the best cell < 10: try the other seating; if still < 10 show "Make this window bigger or turn the screen." instead of the boards (and pause).
Keyboard layout: one upright row of modules, max 340px wide each, centred, gap 12; bar 44 on top; head 48, awning 30, sill 12, key hints about 96. cell = min(floor((H - all that - paddings)/18), floor((moduleW-12)/10), 36). If cell < 13 because of height, drop the hints' second line or hide the hints (they were shown in the ready state); if width is the problem try 2x2.
Reference results to verify: 1280x720 with 4 keyboard players and 390x700 / 360x640 face to face and 768x1024, 1024x768 with 4 touch players must all fit fully with cell >= 12.
Buttons act on pointerdown with setPointerCapture (try/catch), tracked by pointerId; pointerup, pointercancel, lostpointercapture release. Left/Right is one pad: sliding a finger across the middle by 6px switches direction. Sliding off keeps holding. Touch handling = {das:12, arr:3}; if the keyboard is used {das:10, arr:2}. Buttons show a pressed state per pointer. Several fingers and several players at once must all work.
Stage CSS: touch-action:none; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; -webkit-tap-highlight-color:transparent. JS on the stage: non-passive touchstart/touchmove preventDefault, gesturestart, dblclick, contextmenu, selectstart, dragstart preventDefault. Because this suppresses click, stage buttons (Pause, Sound, Start now, Back, panel buttons) must work by touch AND by mouse AND by keyboard without double firing.

## 4. Loop
```
frame(now): dt = min(now-last, 100); last = now
 if playing: acc += dt; while acc >= 1000/60: events = step(match, inputs); acc -= 1000/60; handle(events)
 draw only what changed or is animating
```
input.take(p) hands over held plus at most one queued press per action per step, so two very fast taps both count. held is a set of sources (key code or pointer id) per action so releasing one never releases another. One opaque canvas per player, devicePixelRatio capped at 2, whole device pixels per cell. Resize via ResizeObserver, debounced 150ms, redraw even when paused. 120Hz screens must run at the same speed.
Pass handling to createMatch. Round seeds: crypto.getRandomValues or Date-based in ui.js (never in the engine).
Reduced motion (matchMedia, live): RowdyArt.setReducedMotion, shutters appear without sliding.
A polite aria-live region gets results and attacks ("Bolt sent 3 rows to Fish."), at most one message a second. Canvas has role="img" and an aria-label.
Hot reload: register `window.claude?.hot?.snapshot?.(() => plainState)` (settings, wins, match, screen) and boot with `const h = window.claude?.hot; h?.ready ? h.ready(start) : start(h?.data ?? {})`; a restored match comes back paused; anything malformed falls back to setup.
Test hook, only when `window.__ROWDY_TEST__ === true` at load: `window.__rowdy = { state(), start(settings), manual(on), tick(n), load(match), held(), layout(), errors }`; state() returns a deep copy of {screen, settings, wins, match, paused}.
