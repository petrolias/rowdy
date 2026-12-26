# Rowdy

A falling-block battle for 2 to 4 people on one device, by keyboard or touch. Clear rows and shove your junk next door.

The finished game is one HTML file with no server, no accounts and nothing loaded from other sites.

## Run it

```
node build.mjs
```

Then open `build/index.html` in a browser. Vercel runs the same command on every push to `main`.

## What is where

- `src/engine.js`: the rules. No screen code, so it can be tested on its own.
- `src/art.js`, `src/sound.js`: everything you see and hear.
- `src/input.js`, `src/ui.js`: keyboard, touch, layouts and screens.
- `src/fonts.css`: Gasoek One and Atkinson Hyperlegible, both under the SIL Open Font License 1.1.
- `docs/`: the rules, screens and look, written down.

## Test the rules

```
node --test test/*.test.mjs
```

`FUZZ=5` in front makes the random-match test shorter.
