# Τι έχει φτιαχτεί

Κάθε νέο πράγμα φτιάχνεται σε δικό του branch με όνομα `feature/...`. Μπαίνει στο `main`, άρα και online, μόνο όταν το εγκρίνει ο ιδιοκτήτης. Ό,τι είναι σε `feature/...` branch περιμένει έγκριση. Η έκδοση φαίνεται στο κάτω μέρος της αρχικής σελίδας, και οι δοκιμαστικές εκδόσεις γράφουν δίπλα και το branch τους.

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


## 3.2.0, branch `feature/balance` (περιέχει και το 3.1.0)
- Όλοι οι αριθμοί της ισορροπίας και της στρατηγικής του υπολογιστή είναι στο `src/balance.js`, με εξηγήσεις.
- `node tools/balance.mjs` παίζει εκατοντάδες γύρους και δείχνει διάρκεια, ανατροπές και ποιος κερδίζει. Με `--set junk.rows=0,1,2,4,6` δοκιμάζεις αριθμούς χωρίς να τους αποθηκεύσεις.
- Junk: 1, 2, 3, 4 γραμμές στέλνουν 1, 3, 5, 8 φορτία (πριν 1, 2, 3, 5).
- Το πάτωμα αρχίζει να ανεβαίνει νωρίτερα, ώστε ο γύρος να κρατά περίπου 2 με 3 λεπτά (πριν έως 4,5).
- Οι βαθμοί δυσκολίας του υπολογιστή είναι πιο κοντά ο ένας στον άλλο.

## 3.1.0, branch `feature/neighbours-and-levels`
- Έξι νέοι χαρακτήρες: Bruno, Diva, Gus, Lola, Tex, Tiny. Κάθε σχήμα του παιχνιδιού έχει τώρα δικό του χαρακτήρα.
- Κάθε χαρακτήρας έχει δική του κίνηση, στην επιλογή και όταν τον πατάς στην αρχική σελίδα.
- Ο υπολογιστής έχει τέσσερις βαθμούς δυσκολίας και παίζει πιο ανθρώπινα.
- Καλύτερες αστείες σκηνές.

## 3.0.0, στο `main` από 2026-12-26
- Δικά μας κομμάτια και ταμπλό, σκουπίδια που πέφτουν, ένας παίκτης με τον υπολογιστή, χειριστήρια, επιλογή για αριστερόχειρα, πέντε νέα μέρη, 31 γλώσσες, αστείες σκηνές.
