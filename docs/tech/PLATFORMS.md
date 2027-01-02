# Targets: one game, several places to publish it

Read this before publishing anywhere new or changing anything a portal or store cares about.

## How it works
- There is one code base. **No long-lived branch per portal or device**: a branch would drift, and every fix would be written many times. Branches stay as in `../WORKFLOW.md`.
- A target is one file, `src/platforms/<name>.js`, with the same names as `web.js`.
- `node build.mjs` builds the web page (`build/index.html`). `node build.mjs crazygames` builds `build/crazygames/index.html`.
- The game asks what a target allows (`RowdyPlatform.offline`), never which target it is (`name === ...`).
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
- **Full launch** (earns money): their SDK is required, with gameplay start/stop, their locale and saved data, and a new player must reach play in at most one click (the game has no such button today; it would have to be built). The SDK is loaded from their site and shows ads, which breaks two rules of `../agents/coding.md`. Do not add it without the owner's word.
- Before submitting *(person)*: tried on a real phone or marked desktop only; someone other than the owner has played a whole match.

## Mobile apps (Android, Capacitor: issue #127)
Status: a debug APK is built by the `android-apk` workflow, and the signed release bundle (AAB) for Google Play by the `android-release` workflow; neither is tested on a phone yet. The Android app is a Capacitor shell: `node build.mjs` makes `build/index.html`, and `cap sync` puts that page inside the app. The game works without internet for one phone, from the first start, and gets new versions by itself (below). The project lives in `platforms-extra/android/`; the Android project itself is made fresh in each workflow run and is never committed.
The relay for "together" (phones on one Wi-Fi) is still the Cloudflare Worker. In the app, `src/friends/link.js` names it (`APP_RELAY`), and the guard in `tools/guard.mjs` allows only that name.

To build the APK and try it on a phone, follow the owner's steps in `platforms-extra/android/README.md`. The APK is debug-signed. The bundle is signed with the owner's Play upload key, which the workflow reads from GitHub secrets through `platforms-extra/android/release.init.gradle`; that file also stamps the version name (from `package.json`) and the version code (made from that version by `tools/version-code.mjs`). The bundle is built after every release, once the signing secrets are set.

The app holds the page inside the APK, so it plays offline at once; the web page gets its offline copy from `src/offline/sw.js` (issue #129). The store rules are below.

### The app updates itself (issue #383)
`src/offline/update.js` is a script of its own in the page, before the game. It does nothing in a browser. In the app, at each start:
1. It reads `version.txt` on the site (written by `build.mjs`). The same version: nothing more.
2. Otherwise it fetches the page, checks that it is whole and can update itself, and keeps it on the phone.
3. The next start shows it. The one before stays until then, so nothing changes during a match.

- With no network, or a broken download, the page on the phone stays. Scores and settings stay.
- The site decides: after a web rollback the app goes back too.
- A new APK or bundle starts again from its own page.
- **A new APK or bundle is still needed** for a change in the Android app itself (icon, name, permissions, plugins, Capacitor, the target API level). A page that uses a new plugin must still work in an older app without it.
- It uses Capacitor's own plugins only (`CapacitorHttp`, `Filesystem`, `Preferences`). No third-party update service.
- Whatever is merged to `main` reaches the app with no review by Google, so the Families rules hold for every merge.

### Google Play rules (read 2026-12-29)
Read again before every submission. Sources are Google's help pages, read through search snippets, not the full pages.
- **Personal accounts, created after 13 Nov 2023:** a closed test with at least 12 testers, opted in continuously for the 14 days before applying for production access. Open testing does not count. Source: [Google Play help, 14151465](https://support.google.com/googleplay/android-developer/answer/14151465). Organization accounts are generally exempt but need a D-U-N-S number.
- **Apps that target children:** if the audience is only children, any ads SDK must be self-certified for Families. Mixed audiences: ads shown to children come only from such SDKs. The mediation group must use only those SDKs. Source: [Families Self-Certified Ads SDK Policy, 12918983](https://support.google.com/googleplay/android-developer/answer/12918983).
- **Code from outside Play:** an app may not download dex, JAR or .so files. The page says this does not apply to JavaScript in a WebView, which the self-update relies on; such code still must follow every Play policy. The same section also says an app may not update itself outside Play. Source: [Device and Network Abuse, 9888379](https://support.google.com/googleplay/android-developer/answer/9888379) (read 2027-01-02).
- **Unclear:** Google's pages disagree on whether new applicants can join the Families Self-Certified Ads SDK program. Check the Play Console Help Center before relying on it.
- **Not checked yet:** the full Families policy page (`9900633`) and the current payment and subscription rules.

### Apple (iPhone) rules (read 2026-12-29)
Read again before every submission. Sources were search snippets, not full pages.
- **No APK on iPhone.** A web app is added to the Home Screen from Safari. It works without the store, but this is not a store app.
- **Developer Program:** $99 a year. Source: [Apple Developer, membership details](https://developer.apple.com/programs/whats-included/?product=WM).
- **TestFlight:** Apple's page lists up to 10,000 external testers. A secondary guide says 100 internal testers. Not checked on Apple's own page. Whether internal testers skip beta review is not confirmed. Source: [Apple Developer, membership details](https://developer.apple.com/programs/whats-included/?product=WM).
- **Guideline 4.2 (minimum functionality):** a site in a wrapper is often rejected unless the app does more than the web page does in Safari. This comes from developer forum threads, not Apple's text. Source: [Apple Developer Forums, thread 835422](https://developer.apple.com/forums/thread/835422). The App Review Guidelines are at [developer.apple.com](https://developer.apple.com/support/downloads/terms/app-review-guidelines/App-Review-Guidelines-English-UK.pdf).
- **Kids Category rules:** not checked yet.

### Children: audit (2026-12-29)
The audience is children of 4 to 11 and the grown-ups beside them (`docs/game/RULES.md`), so the Families rules apply. Checked in the code:
- **No ads, no analytics, no third-party SDK.** Nothing in `src/` or `server/` loads one.
- **No accounts and no text typed by the player.** There is no `<input>` or `<textarea>`. Names are cast pictures.
- **No links to other sites** from the game (no `href` or `target="_blank"` in `src/`). The QR code on Link Play is a picture of the game's own address (its site or its Google Play page): nothing opens from it on this device. Read the Families policy on this before submission.
- **No permission requests** (camera, microphone, location, notifications).
- **On the device only:** settings and best scores, in `localStorage`. Nothing leaves the phone except the live pairing below.
- **Pairing (`server/`):** phones on one Wi-Fi join through a WebSocket relay on Cloudflare. The relay keeps no logs and no storage. It uses the client's IP only to group phones on one network (`netKey` in `server/hub.mjs`).

What this means for the store: the privacy policy must say that the game collects no personal data itself. Cloudflare hosting still sees IP addresses, and its own logging policy applies. That is a decision for the owner to confirm.

No code change was needed for children. Any new feature that adds ads, analytics, a link out, a text box or an account is a Families change, and goes to the owner first.

### Play launch checklist
Marks: **[x]** checked by an agent in the repo, **[ ]** not yet, **(owner)** only the owner can do it.
- [ ] (owner) Google Play Console account created and identity verified. The owner said on 2027-01-01 that the account exists; identity verification is not recorded yet.
- [ ] (owner) Upload key created, copied in two places, and stored as GitHub secrets (never in the repo). Make it once, on a computer with a JDK, and keep the file and both passwords in a password manager and one more place:
  `keytool -genkeypair -v -keystore rowdy-upload.jks -alias rowdy-upload -keyalg RSA -keysize 2048 -validity 10000`
  Then in the repository, Settings, Secrets and variables, Actions, set `ANDROID_UPLOAD_KEYSTORE_BASE64` (the file as base64: `base64 -w0 rowdy-upload.jks`), `ANDROID_UPLOAD_KEYSTORE_PASSWORD`, `ANDROID_UPLOAD_KEY_ALIAS` (`rowdy-upload`) and `ANDROID_UPLOAD_KEY_PASSWORD`. In Play Console, keep Play App Signing on: Google holds the app signing key, this key only uploads.
- [ ] Release signing key set in the Capacitor build (AAB), and the app's `versionCode` raised for each upload (it follows the version). Ready in the repo: the `android-release` workflow and `platforms-extra/android/release.init.gradle`. Check this after the first green run with the real key.
- [ ] AAB builds in CI, with a `versionCode` higher than the last upload. The version code follows the version; Play refuses a code that was uploaded before, even to a test track.
- [ ] Closed test running with 12 or more testers opted in, for 14 days before production access is requested. Testers are (owner).
- [ ] Pre-launch report: no crashes or security warnings.
- [ ] Tested by hand on two or three phones of different sizes, one low-end, using the rules in [TESTING.md](TESTING.md).
- [ ] Offline: opens and plays with no connection, and picks up the newest version when online (issue #383).
- [ ] Store listing: title, short and full description, screenshots for phone and tablet, icon, feature graphic (the last two are ready in `platforms-extra/android/assets/`).
- [ ] Content rating questionnaire answered.
- [ ] Data safety form matches the code, including any analytics or ads.
- [ ] Privacy policy at a public address, with the same data as the form.
- [ ] Families policy: no ads or analytics unless certified (see Google Play rules above).
- [ ] Staged rollout planned: starts at 10%, raised only if Android vitals show no crashes or ANRs.
- [ ] Target API level is the one Google currently requires (check in the Console before upload). Capacitor 8 targets API 36, checked in the generated project on 2027-01-01.

### Subscriptions and passes
- In-app purchases and subscriptions use Google Play Billing, and Google takes a share. This is separate code, not part of the Capacitor shell.
- Google Play Pass and Xbox Game Pass are curated programmes that invite or accept titles. There is no switch to turn on.
