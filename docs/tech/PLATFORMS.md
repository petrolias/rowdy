# Targets: one game, several places to publish it

Read this before publishing anywhere new or changing anything a portal or store cares about.

## How it works
- There is one code base. **No long-lived branch per portal or device**: a branch would drift, and every fix would be written many times. Branches stay as in `../WORKFLOW.md`.
- A target is one file, `src/platforms/<name>.js`, with the same names as `web.js`.
- `node build.mjs` builds the web page (`build/index.html`). `node build.mjs crazygames` builds `build/crazygames/index.html`.
- The game asks what a target allows (`RowdyPlatform.fullscreen`), never which target it is (`name === ...`).
- A difference is added as a new name in **every** target file, with a sentence saying why.
- Code that only one target needs (a portal's SDK, a store wrapper) goes behind functions in the target file, or in `platforms-extra/<name>/` if it is more than one file. Rules of the game (`core`, `modes`, `skills`) are the same everywhere.

## Adding a target
1. Copy `web.js`, rename, set each value.
2. Add a section below: the rules of that place, the link they come from, the date they were read.
3. `node --test test/platforms.test.mjs`, then try the built page on desktop and phone.

Rules of portals change. Read their pages again before every submission.

Whose every name, tune, font, sound and picture is: [INVENTORY.md](INVENTORY.md). Read its open decisions before a submission.

## Web (rowdy-bricks.petroliaschristopher.workers.dev)
- Nothing loaded from other sites, nothing to buy, no personal data.
- Hosted on Cloudflare Workers, free plan, from `main`. Other branches get Cloudflare preview addresses; see [deploy](../agents/deploy.md).
- Before any money is made here: read the terms of the host again, and remember that sites for children have their own privacy laws (COPPA, GDPR). The owner decides.

- Link Play needs the relay beside the page (`server/`), so it is on the web page only (`together` in `platforms/`). Devices meet through it over the internet, even on one Wi-Fi. It stores nothing; the free plan has daily limits, after which new games cannot connect until the next day.

- It plays with no network after it has been opened once (`offline` in `platforms/`, `src/offline/sw.js`). A plain copy opened as a file needs no such thing.

## CrazyGames (read 2026-12-27)
Sources: <https://docs.crazygames.com/requirements/gameplay/>, <https://docs.crazygames.com/requirements/technical/>.
- Works in Chrome and Edge, reaches play within 20 seconds, no errors.
- English exists and is the fallback language.
- No button of our own for full screen.
- No links that advertise other sites or games.
- Text at least 11 px at their frame sizes (800x450 desktop frame, about 1080x607 tablet).
- Total at most 250 MB; 20 MB or less at first load for the mobile home page. Relative paths only.
- Content must suit PEGI 12; their audience is 13 and up. **Our game is made for 4-11: the owner must weigh this before submitting.**
- Own name, art and sound. Never a copy of another game.
- **Basic launch**: no SDK needed, no ads, no money. This is what the target does today.
- **Full launch** (earns money): their SDK is required, with gameplay start/stop, their locale and saved data, and a new player must reach play in at most one click (`Quick play`). The SDK is loaded from their site and shows ads, which breaks two rules of `../agents/coding.md`. Do not add it without the owner's word.
- Before submitting *(person)*: tried on a real phone or marked desktop only; someone other than the owner has played a whole match.

## Mobile apps (not started)
An app that shows the web page (TWA) gets the offline copy of the web target: it updates by itself on the next open with a network, with no new upload to a store.

The web page wrapped as an app. Needs its own target file, the wrapper in `platforms-extra/`, and the current store rules for children's apps written here first.
