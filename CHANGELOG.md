# What has been built

Every new thing is built in its own `feature/...` branch. It reaches `main`, and so the web, only when the owner approves it. Whatever sits in a `feature/...` branch waits for approval. The version shows at the bottom of the home page and goes up by itself after a merge; test versions also show their branch next to it.

## 4.81.0
- The game "Battle" is now called "Falling ceiling" (in Greek: «Το ταβάνι πέφτει»), in every language.

## 4.80.0
- In Battle the ceiling comes down after a while, one row at a time, instead of the floor rising. It does not go up again, and a pile that it reaches is out.
- The Battle card shows the ceiling coming down.

## 4.79.0
- Speedy and Step Up share one card, called Rowdy, with a picture switch: an hourglass (the level comes with time) or stairs (with rows).
- Two or more players, also against the computer and in Link Play, can play them as rivals (VS) or together (a heart). One person alone plays as before.
- Rivals: everybody has their own window and the last one in it wins. In Step Up each climbs with their own rows.
- The last card has no titles, and how tough the computer is stands there as four faces (it left "Who plays?").
- While a game is played, its name stands faint in the corner of the window.

## 4.78.0
- Pieces carry only three skills: the bomb in every game, the cloud in every game with a rival (Battle, Beat the clock, Hot potato, Race), with Bricks and with Rowdy, and the clock only in Beat the clock. Rush, press and boomerang no longer come.

## 4.77.2
- The cloud now reaches the floor and hides the two bottom rows too.

## 4.77.1
- Blocks you drew in "My blocks" keep their colour after they land. They no longer turn grey like the rows a rival sends.

## 4.77.0
- The "yoohoo" is heard after 2 or more rows, not only after 3. AESTHETICS.md says this. The rows and the pause between two yoohoos are `common.yoohoo` in balance.json.

## 4.76.0
- In the block editor, the pencil of your own block now shows next to its tick, only when the block is chosen. Tap it to change or delete the block.

## 4.75.0
- The three dots at the top right of the cards before a game (Who plays? Where? Which game?) can be tapped: each one opens its card. They stand a little further apart, so a finger finds them. New rule in `docs/game/CARDS.md`.

## 4.74.1
- On a computer, the card of a sticker with the sparkle frame no longer shows a scroll bar.

## 4.74.0
- A voice says "Rowdy Bricks" with the card before a match, and a "yoohoo" is heard after 3 or more rows (at most one every 8 seconds). Silent when sounds are off. AESTHETICS.md says this.

## 4.73.0
- The card before a match now shows in Link Play too, on every device. Team games have their own card: one shared colour and a heart instead of VS. RULES.md §6 says this.

## 4.72.0
- In Speedy and Team Speedy a new level comes every 60 seconds (was 20), or at once after 5 rows cleared since the last level (10 in a team). The other games stay as they were.

## 4.71.0
- After Start, when neighbours play against each other (Vs Computer and Party Play), a VS card shows them big for under two seconds. A tap or a key skips it. It is off when the funny scenes are off. RULES.md §6 says this.

## 4.70.0
- The way to the next level, on the sill under the window, now fills from left to right in every game.
- Behind `featureSillWalker` (off): in place of the pet, one of four at random on each level: your character and a door, a snail, a parcel, a growing flower.

## 4.69.0
- The Android app gets new versions of the game by itself, and still plays with no internet. A newer page is fetched at a start with internet and shown at the next start. Nothing changes on the web.

## 4.68.0
- The Best scores screen is new: one box for each game, games with scores first. The first place is large, with the character or team who made it, the points, the level and the stars. The others have a silver or bronze cup or a medal.
- A game that enters the best five shows its cup or medal beside "New best!" at the end, and confetti rains (more for first place; none with reduced motion).

## 4.67.1
- Nothing. The built page is a little harder to read.

## 4.67.0
- A drawn block may have any number of squares, from 1 to all 25 of the grid, joined or apart, the shapes of four included. The crossed out number is gone.
- A block 5 squares tall no longer puts its player out as it appears.

## 4.66.3
- The choice cards are no longer built again when only the height changes (a phone hiding its browser bar), so nothing jumps while you scroll. In the list of friends of a seat, only the friends in sight move, and they hold still while you scroll.

## 4.66.2
- With one player, the top (back, stars, dots) and the buttons stay still: only the friends scroll, smoothly. Only the chosen friend keeps moving. Easy is a small button with a sleepy face beside Next.

## 4.66.1
- In the block editor a tap on an empty square fills it and a tap on a filled one empties it; the face places itself. No sixth square can be filled. With 4 squares a crossed-out 4 shows next to the grey ✓.

## 4.66.0
- Six new friends, 30 in all: Kaltsina (a caterpillar of bricks) and Pik Pok (two dice) are brick shaped and open from the start. Pikilo (a chameleon), Tokso (a rainbow), Sbouro (a hamster) and Fotis (a firefly firefighter) open with stars.

## 4.65.1
- The hop of the chosen character and theme is smooth: no jump at the start and no stops on the way.

## 4.65.0
- The album's Passport has letters down the side, as the countries of "Where?" do: a tap or a slide on a letter jumps to its first country.

## 4.64.0
- Cards, buttons and windows have a new look: a light edge, a darker band and uneven corners.

## 4.63.0
- On "Where?", the chosen theme (also Surprise) is a little bigger, has a green tick and hops when tapped, like the chosen character on Solo. The sticker album's marks on a theme moved from the top right to the top left.

## 4.62.1
- Nothing. Two other looks of cards and buttons can be tried with `?demoCardsRelief=true` or `?demoCardsRetro=true` in the address.

## 4.62.0
- The card of a sticker is made for little children. A ring fills up with the next frame in the middle, and beside it the games played and the games needed are written in big playful digits. The sentence "Games left ..." and the count of the book are gone from the card. The card opened from a book has no Close button: a tap beside it closes it.

## 4.61.0
- While the app loads, and while Link Play waits for the server, empty shapes stand where things will be and fade out and back in. New look rule in `AESTHETICS.md`: flat shapes, no gradient, no passing light.

## 4.60.1
- On a phone, the street with the windows is much wider and keeps a small gap on each side, also when the browser bars are showing. On short phones the title and the cards are a little smaller.

## 4.60.0
- The secret codes in Settings now have four faces instead of three, with new mixed combinations. The old codes no longer work; what they had already switched on stays on. Link Play keeps three pictures. Rule changed: "Secret codes" in RULES.md.

## 4.59.2
- The hearts open a bit wider, and each burst looks a little different.

## 4.59.1
- The stickers on the album card on Home change every 10 seconds instead of every 3.

## 4.59.0
- Solo only:.
- the first card shows every character at once, with no "Who plays?" title and the stars held at the top;.
- the chosen one is bigger, has a green tick and hops when tapped;.
- Easy stays in sight above Next;.
- no "Player 2" label under a character.
- Vs Computer and Party Play are as before. RULES.md and CARDS.md say the new rule.

## 4.58.0
- The three album books stand one under the other, with big names, a bar and a big count. Their covers show the earth with a plane, a pet and two friends of the game. On Home the little stickers on the album card change every few seconds. Boomerang has a new icon: a boomerang inside a returning arrow.

## 4.57.1
- On a phone the street with the windows fills the width of the screen, with a small gap on each side. The title has no extra space above it.
- The yellow "Play again" card is a little bigger.
- The version number no longer shows in the bottom-right corner; it stays in the info sheet.
- The info sheet lists only the 12 main neighbours, not the others and the mascots.

## 4.57.0
- A new lock button in Settings, "Codes". Tap three faces of characters, like in Link Play:.
- a right code gives 30 stars, opens every character, opens every world, or fills the sticker album; one code does all four.
- it lasts until the code that switches all off, and never saves over what the player has.
- the codes are listed in `src/modules/codes/README.md`.
- Rules that changed: new "Secret codes" section in RULES; new coding rule: a code is always faces of characters, never numbers or letters. The flag `demoStars` now adds its stars to what the player has, not to an empty player.

## 4.56.0
- Blocks of your own: as many as you like, with always one empty square for the next. The pencil under a block changes or removes it, in every set.
- A drawn block may be a single square, or squares that do not join (1, 2, 3 or 5; never 4). The text under the drawing is gone.
- No shape twice, whatever the colour or face; a turned shape counts as the same.
- At most 5 sets, each of 5 to 12 blocks. A set left with fewer is deleted, after a question. The game's rule changed from "3 to 12".
- The picture of a set shows its first three blocks.
- Sets saved before with 3 or 4 blocks go; their blocks stay. More than 5 old sets all stay.

## 4.55.0
- Together is now two games on the shared window. Team Speedy: a new level every 20 seconds, the sill empties, no goal. Team Step Up: a new level every 10 rows, the points of a clear times the level, the sill fills, the team wins at 30 rows. Each has its own best scores; the old list of Together goes to Team Step Up. RULES.md says it.

## 4.54.0
- A new place, Cheese, in the Fun group: hills and shelves of different cheeses, a mouse and its own tune.
- A new neighbour, Kaseris, a triangle of cheese with a moustache.

## 4.53.2
- In Link Play, a tap on the card of a game starts the match. The "Start now" button under the cards is gone. The blocks are picked before the card is tapped. (Rule changed in `docs/game/RULES.md`, "Link Play".).

## 4.53.1
- Nothing. The build actions now run on Node.js 24, so the runs no longer show deprecation warnings.

## 4.53.0
- The shadow that shows where a piece will land is now only for a player on Easy, and the "Shadow" button is gone from Settings and from the pause. "My blocks" in Settings has a paintbrush, in one colour, and with no set yet it opens the editor at once.

## 4.52.1
- On a phone, Link Play stands beside the album again, not in the carousel. This reverts #305.

## 4.52.0
- Solo has two games. Speedy: a new level every 20 seconds (the old game, its best scores stay). Step Up: a new level every 5 rows, the points of a clear times the level, the sill fills row by row. Each has its own best scores and stars. RULES.md says it.

## 4.51.0
- In Solo the sill under the window empties until the next level, with the pet of the place at its end. At every new level the pet pops up with the number of the level. New rule line in RULES.md.

## 4.50.0
- Make your own blocks. An editor draws a block (2, 3 or 5 squares that touch), with a colour, one of three pairs of eyes and one of three mouths. A player keeps sets of their own, made of the game's blocks and up to ten drawn ones; each set gets a funny name. The editor is in Settings ("My blocks") and on the block cards before a game. In Link Play everybody plays with the blocks of the one who started. The Bricks set no longer deals the two corner-touching pairs: it has six shapes.

## 4.49.2
- Nothing in the game. The Android bundle now has the same version as the game and is built after every release.

## 4.49.1
- The tune of the chosen theme now plays on the first page and the menus, starting with the first tap or key. Choosing another theme changes it. The music and sound switches still silence it. (AESTHETICS.md, "Music and sound", says so now; before, choosing a theme played a short taste only.).

## 4.49.0
- With one or two players, the score card looks the same on a computer and on a phone: face, score and level. On a computer with two players each card shows its own level. The score is no longer cut off on a phone with one player.

## 4.48.5
- Nothing. Documents and rules for agents only.

## 4.48.4
- In the sticker album, a tap on a sticker still to be won opens a card that says how to win it, how many games are left and the bar. No text is added under the sticker any more.

## 4.48.3
- On a phone, Link Play is now a card of the carousel on Home, next to Party Play, and the sticker album stands alone below it. Wider screens do not change. [CARDS.md](docs/game/CARDS.md) says the new carousel.

## 4.48.2
- After a game you see how many stars you hold, without the "+1". The number is also where you choose a character, and it no longer lies on top of other graphics. The choice of a character and of a theme have no title, so there is more room.

## 4.48.1
- The rows that come from rivals are plain grey, in every place, so they look solid instead of see-through.

## 4.48.0
- No set deals the long bar of four or the zigzags of four any more. Bricks has a straight three, a corner of three and two pairs that touch at a corner instead; Rowdy has two long stairs of five. Clover is drawn longer, as a long stair. RULES, "the block sets", changed.

## 4.47.0
- A game gives its star only when it was played for at least 2 minutes; time in the pause does not count. A shorter game gives no star, but it still counts towards the mascot of the place. RULES, "Stars", changed.

## 4.46.0
- The pictures of all six games and all six skills are new and richer: every scene is a street with windows and neighbours. The Bomb, Rush, Cloud, Press, Boomerang and Clock icons are redrawn, also during a match. Parts of the moving pictures now shake and turn around their own middle.

## 4.45.0
- A new place, Secret garden: a hidden door in a hedge, flowers, butterflies, a ladybird and its own tune.

## 4.44.0
- A new place, Painter: a bright studio with easels, the painter Bob and its own tune.

## 4.43.0
- A new place, Sushi bar: a wooden counter, lanterns, a smiling nigiri and its own tune.

## 4.42.0
- A new place, Pizza: a pizzeria with a wood oven, its mascot Special (a slice of pizza) and its own tune.

## 4.41.0
- A new place, Lambs: a meadow with little lambs, a shy wolf far in the back, and its own tune.

## 4.40.0
- A new place, Rock: a concert with the guitarist Joe, his band and a crowd, and its own tune.

## 4.39.1
- Nothing. The workflow that builds the Google Play bundle can be read again.

## 4.39.0
- The icon of the game is now Yiayia as she is drawn in the game, happy: browser tab, phone home screen and Android app. The painted picture is gone.

## 4.38.0
- A new place, Pitsi Pitsi: a pink garden of hearts with its own tune, and two little hearts as its mascot.
- A new place, 1983: a neon arcade night in pixel art, with its own tune, a car and the mascot Retro.

## 4.37.2
- "Rowdy Bricks" under the icon on the phone home screen. The package name app.rowdy.game stays unchanged on purpose.

## 4.37.1
- Nothing in the game; the Android builds work again.

## 4.37.0
- Yiayia is now the face of the game in the browser tab and on the phone home screen.

## 4.36.0
- Nothing changes in the game yet. This prepares the signed bundle for Google Play.

## 4.35.3
- In Link Play, the one who starts a game now sees only the three pictures while friends connect. When somebody joins, the card says "Connected!", and Next leads to the choice of game and blocks. An arrow top left goes back to the pictures.

## 4.35.2
- Nothing: this changes only the checks on GitHub.

## 4.35.1
- On a phone the title letters are a little smaller, so the street with its balconies fills the full width of the screen (360 to 430 px wide). Tablet and desktop are unchanged.

## 4.35.0
- Playing now opens new things. A sticker is won after 5 games in its world or with its friend, and playing on gives it a gold frame (15), a many-coloured one (30) and a sparkling one (50). Every finished game gives a star. Twelve worlds, most countries and the second group of characters start hidden and open with stars. Every world has a hidden mascot you can play with after 5 games there. What you have already played stays yours.

## 4.34.0
- "Rowdy Bricks" is written in brick letters, with Yiayia on the last one.
- The street with the windows is always there, on a phone too; its shutters close and open by themselves on different characters.
- The Solo card is one big play button.
- On a phone, "Play again", Solo, Vs Computer and Party Play are one carousel with arrows, as where the game is chosen. "Play again" starts in the middle once there is a last match.
- A double click on a card no longer goes two cards ahead.
- The board has no faded pictures behind the bricks, and a brick that lands squashes a little and raises dust.

## 4.33.0
- Playing alone, against the computer or on Link Play, the buttons stand where they stand when two people play on one screen, and the board is as big as the screen allows.
- Upright phone: arrows and turns under the board; the others are small windows above the next pieces.
- Phone held sideways: the board reaches the top; Home, pause and sound move to a top corner.
- Tablet: one column of buttons on each side, the others small above the next pieces.
- Keyboard: the board is in the middle; the others are full windows side by side.
- Rule changed: RULES.md §3 (against the computer, one person on a phone or tablet) and §6 (Link Play).

## 4.32.2
- Page dots are one small size everywhere, and the back and next arrows of the carousels are now the drawn arrow of the Tutorial. Nothing else looks different.
- Under the hood, every graphic and UI part that repeats is now written once and reused: the frame of cards, buttons and windows, page dots, arrows, sheet titles, the whole neighbour and the dark outline colour. New rule in `docs/agents/coding.md` ("One component for one thing"); AESTHETICS rule 10 points to the frame file.

## 4.32.1
- Controls has no "Left-handed" buttons any more. The arrows can still be moved to the other side on the Buttons page.

## 4.32.0
- The match starts at once: the card that explained the game and the card that explained new skills are gone. Tutorial on Home explains everything.
- Each game card shows the skills it can hand out with the chosen blocks.
- The arrows of the games carousel stand at the middle of the card.

## 4.31.0
- Home has a new "Play again" button after the first match: one tap starts the last match again, with the same players, characters, place, game, blocks and difficulty. New rule in RULES.md §6.

## 4.30.2
- In games with a clock, nothing hides the numbers of the clock any more: the sticker road now runs under the board and the clock is a little smaller. In a game on two or more devices, the name of the other player can be read above their small board.

## 4.30.1
- Back is an arrow only, on the pages before a game and on a Tutorial card. A Tutorial card goes back with the round button on its top right corner. The Controls page no longer shows a controller picture on top.
- Documents: new `docs/game/CARDS.md` (rules all cards share), `docs/FEATURES.md` and `.github/workflows/README.md`; `AGENTS.md` lists one document per subject and says the owner is told before what one says changes. Stale lines in `THEMES.md`, `INVENTORY.md` and `deploy.md` are fixed.

## 4.30.0
- Settings and the pause are now the same menu of big picture buttons: sound, music, shadow, controls and language. The pause also has a big play button, Again and Home. Everything about controls has its own page. The next two pieces are always shown, and there are no more switches for skills, funny scenes or full screen. A button that is off or not chosen is crossed out. On every card the X and the back arrow are a round button half outside the top right corner.

## 4.29.8
- Nothing to see. The drawing code is split into one file per job.

## 4.29.7
- Nothing.

## 4.29.6
- Nothing.

## 4.29.5
- Link Play: if one device ever shows another match than the starter's, it now takes the starter's match back within about a second.

## 4.29.4
- Nothing.

## 4.29.3
- The Info screen no longer says that the public website counts visits and games. It does not.

## 4.29.2
- The card of the one-player game on "Which game?" shows its picture only, with no word.

## 4.29.1
- The first card on Home has no word any more: the character, with a play button under it. A screen reader still says "Solo".

## 4.29.0
- The Capybara spa theme is gone from the list of themes. A player who had it chosen gets the usual theme.

## 4.28.1
- On Home, Tutorial, Best scores, Settings and Info are now in one row.

## 4.28.0
- Link Play has two big picture buttons: a flag to start a game, friends and a plus to join one. Under them a code shows friends where to find the game: the website or Google Play.

## 4.27.0
- On the Which game? card, Race holds its choices on its own carousel card. The minutes are a bar you tap or slide. Start and finish level share one track with two flags that you drag, or you tap a number.

## 4.26.0
- On the last card the game and the blocks are each a carousel: swipe or press an arrow, and the choices before and after show at the sides. The same on phone, tablet and computer. Beat the clock comes first, then Race and Battle; a new player starts with Beat the clock marked. Start now sits at the bottom and the two carousels in the middle. The minute and level buttons of Race are centred and a little higher.

## 4.25.2
- The Slam and Down buttons on the board show only their arrow, like the turn buttons. The tutorial and the help still show the words. Screen reader labels are unchanged.

## 4.25.1
- The two blue turn buttons on the board show only their arrow. The word "Turn" is gone, so it no longer runs past the button and gets cut at the screen edge on phones. Slam and Down keep their words. Screen reader labels are unchanged.

## 4.25.0
- Where a theme is chosen, a place whose sticker is not won now shows a small empty dashed frame. Once the sticker is won, it shows the check mark as before.

## 4.24.2
- On the "Which game?" screen the game cards are bigger. On a phone, one wide card per row (picture left, name right), and the page scrolls. On a tablet, two cards per row. On a large screen, all the games in one row.

## 4.24.1
- When playing against the computer, the card under the computer's picture shows the robot of the "Vs Computer" card instead of the word "Computer". A screen reader still says "Computer".

## 4.24.0
- Getting into a game takes fewer steps. The game, the blocks and **Start now** are on one last card, then confetti flies and 3, 2, 1 starts the game: no welcome and no "are you ready". Rowdy blocks are the first choice, and Bricks or Rowdy can also be changed in Settings. Cards have Next and Back. The Quick play button and the small text under the Home cards are gone. The game remembers your place, your blocks and the game you last played with others. On "Where?" the top stays put while the places scroll, and every group has letters.

## 4.23.0
- A sticker album, a card shaped like a book on Home, with a Passport of countries, Pets and Friends. It says how many were found.
- Every finished game wins stickers. A place can also be won during the game, at the end of a road on the awning.
- A win shows a card that says what was won, with confetti and balloons. A missing sticker says how to win it.
- Where a theme is chosen, the themes already won have a check mark.
- Games alone and Together now stamp the passport too.

## 4.22.0
- Solo no longer offers Together. After Solo the only game is Alone, and its card stands in the middle.

## 4.21.2
- In Party Play the row with 2, 3 and 4 players stands in the middle of the screen.

## 4.21.1
- Screen tests only when the UI changes.

## 4.21.0
- A new passport button on Home: every country you finish a game in gets a stamp.
- The web page plays with no internet once it has been opened, and takes the newest version when there is a connection.
- The character by a window smiles after 3 or more rows and frowns when junk lands.
- Without Link Play, the cards on Home stay in the middle.

## 4.20.0
- In Together, the team has a goal of 30 rows cleared together. When it is reached, the game ends with "Goal reached!". Nobody is out and nobody wins alone.

## 4.19.0
- There is an Android app now, built as an APK by a GitHub action that the owner runs by hand. One phone can play the game with no internet. Phones on one Wi-Fi still join through the game's relay on Cloudflare, and that needs internet.

## 4.18.3
- In Battle, clearing four rows at once sends two junk rows to a rival. One, two or three rows still send one row each.

## 4.18.2
- Nothing in the game itself. The checks behind it use fewer paid minutes.

## 4.18.1
- Every window now closes the same way: with an X in its top right corner. The Close, Done and Got it buttons that only closed a window are gone.

## 4.18.0
- In Countries, a letter bar on the right side of the screen: tap or slide on a letter and the list jumps to the first country that starts with it. The letter the list is at is filled in, and shows big beside the finger while it slides. The themes of every group are now listed from A to Z by the name the player reads, in the chosen language. Surprise stays first. The letter bar stays on Countries only: this is a choice.

## 4.17.1
- On a phone held sideways, the turn buttons are under the right thumb also against the computer, on Link Play and when playing Together alone. Solo already had it.
- Where the buttons are: Left and Right at the bottom left, the pocket (skills) above them. The two turns at the bottom right edge, Down and Slam above them. Against the computer and on Link Play, the small windows of the others moved between your window and your right-hand buttons. The pause bar stays where it was.

## 4.17.0
- Against the computer you can now choose Together: you and the computer share one window and fill rows together. Its score goes in the best list for one person.
- Fixed: after a Party Play of three or four, Vs Computer showed that many seats instead of you and the computer.

## 4.16.0
- The key help under the board shows only each key and its picture, without the words "Turn", "Left", "Down" and so on.

## 4.15.1
- Nothing in the game. The rules now say that sideways moves made while a piece is in the air are not limited.
- This is allowed behaviour, not a bug. The cause: on the row before landing the piece has not landed yet, so the lock time and its 12 restarts (`lockSeconds`, `lockResetMoves`, both defined for a landed piece) do not apply. A held or repeated direction moves it as far as there is room. The piece still falls at its own speed (48 ticks at level 1, 72 on Easy), so the moves cannot delay it.

## 4.15.0
- Against the computer your window is now the big one, with your buttons, and the computer's window is small at the side, as on Link Play.

## 4.14.0
- A new game, **Race**, for two to four players (or one against the computer). Nobody can hurt anybody: the only skill is the bomb. The race ends when the time is up or somebody reaches the finish level, and the most points win. Under "Which blocks?" you can pick the minutes (2, 3, 5), the start level (1, 2, 3) and the finish level (5, 7, 10); 3, 1 and 5 are already marked.

## 4.13.0
- The app version is shown in the bottom-right corner on every screen, above the overlays.

## 4.12.1
- Nothing. The game is not changed; this is for the owner: the publish and rollback actions, the rules of the actions, and the release log.

## 4.12.0
- Home has four picture cards: Solo, Vs Computer, Party Play and Link Play, then Quick play and Tutorial, and picture buttons for Best scores, Settings and Info.
- "How to play" is now "Tutorial"; its practice button is "Try it".
- Score, level and next pieces stand on a card. With a keyboard and one or two players it stands beside the board where there is room.
- The flower pots that counted rounds are gone.

## 4.11.4
- Nothing. Tests only.

## 4.11.3
- Nothing new. The rows that clear and the window that shakes look and behave as before.

## 4.11.2
- In "Where?" the countries are in alphabetical order, in your language.

## 4.11.1
- Nothing. The checks run faster and the full fuzz is in its own script.

## 4.11.0
- Twenty more well-known countries to play in: Mexico, Canada, Argentina, Peru, Cuba, Chile, Colombia, Jamaica, Morocco, Kenya, South Africa, Tanzania, Thailand, South Korea, Vietnam, Indonesia, Philippines, Israel, United Arab Emirates and New Zealand.

## 4.10.0
- Twenty more countries of Europe to play in: Estonia, Latvia, Lithuania, Belarus, Moldova, Russia, Albania, North Macedonia, Montenegro, Bosnia and Herzegovina, Malta, Luxembourg, Monaco, Andorra, San Marino, Vatican City, Liechtenstein, Georgia, Armenia and Azerbaijan.

## 4.9.0
- Twenty new countries to play in: Portugal, Ireland, Iceland, Norway, Sweden, Denmark, Finland, Switzerland, Austria, Poland, Czechia, Slovakia, Hungary, Romania, Bulgaria, Croatia, Slovenia, Serbia, Turkey and Ukraine.

## 4.8.8
- Nothing: the game looks and plays the same.

## 4.8.7
- Nothing: the game plays the same.

## 4.8.6
- Nothing: the game looks and plays the same.

## 4.8.5
- Nothing: tests only.

## 4.8.4
- The "Info" page names the maker by email address.

## 4.8.3
- Nothing in the game changes.

## 4.8.2
- Nothing in the game itself. Each person helping with the game now has their own test address.

## 4.8.1
- Nothing in the game changes. The checks on GitHub run faster.

## 4.8.0
- Play with friends: 2 to 4 children on the same Wi-Fi, each on their own phone or computer. One starts a game, the others join by three pictures; no typing, no camera. Together can now be played by one to four people. The boomerang is easier to recognise, Best scores is a trophy on Home, and Info has a question mark.
- The owner tried all of this on `beta` and said to put it on `main`. It contains the work of #61 and #62, plus a fix for the check that failed on #62 (in the waiting screen a player's window turned ready only when everybody was).

## 4.7.1
- Nothing. The comments are back inside `src/balance/balance.json`, for whoever tunes the numbers.

## 4.7.0
- In the games against each other, every player now gets their own random bricks, also against the computer. Skills still come to everybody after the same number of bricks.
- For the owner: `sameBricksForAll` in `src/balance/balance.json`, one per game type, gives all the same bricks again when `true`.

## 4.6.2
- Playing alone on a wide upright phone, the board is big and in the middle again, not small and low.

## 4.6.1
- Nothing in the game itself. The version at the bottom of the home page now goes up by itself after a merge.

## 4.6.0
- Klak is new: two wooden swords who duel about everything.
- Diva is now Rita. A player who had chosen Diva chooses again.
- Lola is turned the right way: their body is now the broom, not its mirror image, so every piece has its own neighbour.

## 4.5.0
- How to play and Skills are one button on Home. It opens one page with a picture of every game and every skill; a tap on one explains it.

## 4.4.1
- Grumbo is now Zumzo and is lavender, like the small space creature. Zirelda is now Zizela. A player who had chosen either one chooses again.
- Australia: the red rock is a plain rock, with no face.

## 4.4.0
- No hearts: one game is one run. A rematch keeps the score on the end screen.
- New skills are explained before a game starts.
- Bigger score, and best scores.
- A character for every brick shape, new and renamed characters, and famimu the dinosaur, in two sections.
- Hot potato: with Bricks it goes to the next player, with Rowdy to a random one. The game says so before it starts.
- The faint China picture inside the player windows is drawn again.
- All settings for how the game feels are in one file.
- For the builders: faster tests, more checks, clearer documents, GitHub Flow instead of git flow, a list of everything we use and the font licences.

## 4.3.1
- Beat the clock and Hot potato: cleared rows no longer fall on a rival.
- Beat the clock: the clock skill appears with Bricks too.
- Hot potato: the first potato comes after the first cleared row, not after 10 seconds.
- All numbers are in `src/balance/balance.json`.

## 4.3.0

- Bigger score and level.
- Alone: no hearts, one try. The five best games are kept on this device, with stars.
- Quick play: one tap from the first screen to the game.
- A separate copy of the page for CrazyGames.

## 4.2.0

- Play alone: with one player, "Alone" gives one window and no computer. Score and best score.

## 4.1.0, branch `feature/countries-and-simple-modes`

- Beat the clock and Hot potato: with Bricks only the bomb, and no rows fall on rivals. With Rowdy every skill, and cleared rows fall on a rival too. Battle is unchanged.
- Seven new countries: Netherlands, Belgium, Spain, Germany, Cyprus, Australia, Africa.
- Five new places: Silly poop, Carnival party, Kite day, Cosy fireplace, Dragon festival.
- A new character, Poopy.
- Every character has three moves; each tap shows the next one.
- Bigger hearts. A lost heart, lost seconds and a potato blast are shown big on your own window.
- `docs/THEMES.md`: how artists make a new theme.
- `art/README.md`: all the pictures, browsable on GitHub.

## 4.0.0, branch `feature/v4`

- Bricks mode uses only the seven simple shapes. Rowdy has its own extra pieces.
- Skills: bomb, rush, cloud, press, boomerang, clock. You keep the skills you win and pick them by tapping.
- Game modes: Battle (hot potato, timer, skills), Beat the clock, and Together (two pieces on one shared board).
- Start screens: pick who plays, where, the game, and the blocks, one question per screen, then 3, 2, 1.
- Home, settings, info, how to play and a tutorial.
- 37 themes, each with its own drawings and its own tune. Themes stay visible in every layout.
- Language packs for 30 languages, English first.
- Rules, architecture, aesthetics, workflow and checks are documented, and the checks run before every commit and build.

## 3.2.0, branch `feature/balance` (includes 3.1.0)
- Every number of the balance and of the computer's strategy is in `src/balance.js`, with explanations.
- `node tools/balance.mjs` plays hundreds of rounds and shows length, comebacks and who wins. With `--set junk.rows=0,1,2,4,6` you try numbers without saving them.
- Junk: 1, 2, 3, 4 rows send 1, 3, 5, 8 loads (before 1, 2, 3, 5).
- The floor starts rising earlier, so a round lasts about 2 to 3 minutes (before up to 4.5).
- The computer levels are closer to each other.

## 3.1.0, branch `feature/neighbours-and-levels`
- Six new characters: Bruno, Diva, Gus, Lola, Tex, Tiny. Every shape of the game now has its own character.
- Every character has its own movement, in the choice screen and when you tap it on the home page.
- The computer has four levels and plays more like a person.
- Better funny scenes.

## 3.0.0, on `main` since 2026-12-26
- Our own pieces and board, falling junk, one player against the computer, controllers, a choice for left-handed players, five new places, 31 languages, funny scenes.
