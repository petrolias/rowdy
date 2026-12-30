# Connecting devices: the rule

Approved by the owner. Every way of playing on more than one device follows it; change it only if he asks.

## Who it is for
2 to 4 children, each with their own phone or computer, on the **same local network** (the same Wi-Fi). Playing from far away is not a goal.

## Never ask a child for
- an address, a link or a long code
- the camera, a QR code or a barcode to join a game
- a name, an account or any typing

## The code of the game's address
The first Link Play window shows a QR code, so that somebody else can find the game. Two buttons under it choose where it leads: the web (the site the page came from; in the Android app, the game's own site) or Google Play (made from the app's `appId` in `platforms-extra/android/capacitor.config.json`). The app starts on Google Play, the web on the site. It never joins a game, and the game never opens the camera. A character of ours sits in its centre.

## The picture trick
- A game is named by **three pictures out of eight** of our own characters.
- The one who starts sees the three pictures and shows them to the others.
- The others see the games of their network listed, each as its three pictures: one tap joins.
- If a game is not listed, they tap the same three pictures. This way must always stay: some networks give devices different addresses.

## Same network
- A web page cannot search the local network. A small relay beside the page (`server/`) counts devices that reach it from the same public address as one network (IPv4 whole, IPv6 first half).
- So it needs the internet, even in one room.
- The relay keeps only open games, in memory, and passes messages on. No names, no chat, nothing stored.
- Normally it sends only presses; every device runs the same repeatable engine. No paid service.
- About once a second the starter adds a hash of its match. A device that differs asks for the whole match and takes it over.

## Where the code is
Everything for this lives in two folders; change it there.

| File | What |
|---|---|
| `src/friends/sheet.js` | start, join, the three pictures, the lobby |
| `src/friends/play.js` | the match across devices and each device's layout |
| `src/friends/link.js` | the only line out of the page |
| `src/friends/friends.css` | how it looks |
| `src/ui/base/qr.js` | draws the QR code |
| `server/hub.mjs` | the relay's rules: games, pictures, seats |
| `server/worker.mjs` | the Cloudflare shell around the hub |

The other screens call in at a few places. Find them all with:
`grep -rnwE 'net|isGuest|netAdvance|solveFriends|leaveNet|shareRound|openFriends|canFriends' src/ui`
Keep those calls one line each; new logic goes in `src/friends/`.

Tests: `test/hub.test.mjs`, `test/ui-friends.mjs`.

How it is built: [ARCHITECTURE.md](../tech/ARCHITECTURE.md). What the players see: [RULES.md](../game/RULES.md), "Link Play".
