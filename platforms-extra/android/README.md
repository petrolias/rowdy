# The Android app: what the owner does

The app is a shell around the same page as the web game. There is one code base: a change is never written twice, and pull requests do not wait for the app. How it is built and the store rules: [PLATFORMS](../../docs/tech/PLATFORMS.md) ("Mobile apps").

The web game updates by itself after a merge. **The app does not**: it changes only when a new APK is built and installed.

## Try a new version on your phone
1. On GitHub: Actions, `android-apk`, Run workflow, on `main`.
2. When the run is green, open Releases and download `rowdy-<version>-debug.apk` (or take it from the run's Artifacts).
3. Install it on the phone (allow installs from that source). The APK is debug-signed with a new key on each run, so expect to remove the old app first. That also removes its scores and settings.
4. Check by hand: it opens with no connection; a solo game plays; sound; the screen fits; "together" with a second phone, if something there changed.

A pull request that needs something special for the app says so under "Still doubtful".

## The icon
Yiayia's face, the same as the web page icon and the Play listing. The source picture is `assets/icon.png` (1024x1024); `res/` holds the sizes Android needs, and the workflows copy `res/` into the generated Android project. To change the icon, replace `assets/icon.png`, regenerate the `res/mipmap-*` sizes from it, and check the result on a phone.

## Publish on Google Play
Google Play takes a signed bundle (AAB), not the debug APK.
1. Once: make the upload key and set the four GitHub secrets, as written in the [Play launch checklist](../../docs/tech/PLATFORMS.md#play-launch-checklist) (issue #128). The key file and its passwords never go in this repository.
2. On GitHub: Actions, `android-release`, Run workflow, on `main`. Type a version code higher than every earlier Play upload; the first upload is `1`.
3. When the run is green, download `rowdy-release-aab` from the run's Artifacts.
4. In Play Console, upload that AAB to the closed test, or later to production, by hand. Nothing uploads it for you.
The rest of the launch steps, and which are yours, are in the checklist.
