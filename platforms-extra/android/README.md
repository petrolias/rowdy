# The Android app: what the owner does

The app is a shell around the same page as the web game. There is one code base: a change is never written twice, and pull requests do not wait for the app. How it is built and the store rules: [PLATFORMS](../../docs/tech/PLATFORMS.md) ("Mobile apps").

The web game updates by itself after a merge, and so does the app: at a start with internet it gets the site's newer page, and shows it at the next start ([how](../../docs/tech/PLATFORMS.md#the-app-updates-itself-issue-383)). A new APK is needed only for a change in the Android app itself. An APK built from a branch shows the site's page once the site's version differs.

## Try a new version on your phone
1. On GitHub: Actions, `android-apk`, Run workflow, on `main`.
2. When the run is green, open Releases and download `rowdy-<version>-debug.apk` (or take it from the run's Artifacts).
3. Install it on the phone (allow installs from that source). The APK is debug-signed with a new key on each run, so expect to remove the old app first. That also removes its scores and settings.
4. Check by hand: after a release, two starts with internet show the new version (on the About card); it opens with no connection; a solo game plays; sound; the screen fits; "together" with a second phone, if something there changed.

A pull request that needs something special for the app says so under "Still doubtful".

## The icon and the banner
Which picture is the icon and which is the logo: [AESTHETICS](../../docs/game/AESTHETICS.md#the-icon-and-the-logo). In `assets/`:
- `icon.png` (1024x1024): the source of the app icon. `res/` holds the sizes Android needs, and the workflows copy `res/` into the generated Android project.
- `play-icon.png` (512x512) and `feature-graphic.png` (1024x500): the icon and the banner of the Play listing. A build does not send them: upload them by hand in Play Console (Store listing).

To change the icon, replace all of these, the `res/mipmap-*` sizes, the background colour in `res/values/` and the two icons in `src/shell.html`, and check the result on a phone.

## Publish on Google Play
Google Play takes a signed bundle (AAB), not the debug APK.
1. Once: make the upload key and set the four GitHub secrets, as written in the [Play launch checklist](../../docs/tech/PLATFORMS.md#play-launch-checklist) (issue #128). The key file and its passwords never go in this repository.
2. GitHub builds the bundle by itself after every release. To build one by hand: Actions, `android-release`, Run workflow, on `main`. The version code comes from the version (4.49.0 is 4049000).
3. When the run is green, download `rowdy-release-aab` from the run's Artifacts (after a merge, it is in the `check` run).
4. In Play Console, upload that AAB to the closed test, or later to production, by hand. Nothing uploads it for you.
The rest of the launch steps, and which are yours, are in the checklist.
