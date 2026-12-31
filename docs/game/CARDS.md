# Cards: rules they all share

A "card" is any panel or page with buttons: what lies over the game or Home, the pages before a game, and the picture cards a player picks from.
The owner is told before one of these rules changes, and this page changes in the same pull request. The look in general is in [AESTHETICS](AESTHETICS.md).

## Where the buttons are
| What | Where | Picture or word |
|---|---|---|
| **Close** a card over the game or Home | one round button on the top right corner, half outside the card | an X, no word |
| **Back** from a card opened from another card (Settings to Controls) | the same button, in the same place | an arrow, no word |
| **Back** on the pages before a game (Who plays? Where? Which game?) | top left, above the question; the dots beside it | an arrow and "Back" |
| **Next** | bottom of the page; stays in sight while it scrolls | "Next" |
| **Start** | the same place, on the last page only | "Start now" |
| Turn to another **Tutorial** card | under the card: arrows left and right, dots between, and the keyboard's arrows | arrows |
| From a Tutorial card back to all of them | bottom of the card (the X above closes the whole Tutorial) | "Back" |

A screen reader always hears a name for a button that shows only a picture.
`closeX()` in `src/ui/base/sheet.js` makes the round button; no card draws its own.

## What a card holds
- A card that only holds buttons needs no heading picture that does nothing.
- A picture first, then the name, few words. A word is added only when the picture cannot say it.
- Every visible word and label is in every language.
- One menu of pictures, made by one piece of code, serves Settings and the pause.
- A question that loses something (leave or restart a match) has two buttons with words; the safe answer is "Keep playing".

## Switches and choices in the menu
A button with a switch or a choice never changes colour: what is off or not chosen is **crossed out**.

## Choice cards: carousel and grid
The cards of the games and the blocks. How to set them (`cards.json`, styles): [ui/cards](../../src/ui/cards/README.md).

| What | Rule |
|---|---|
| Frame | 3px outline in the ink colour, round corners, a flat shadow below; a press moves the card down |
| Chosen | dark background and a double ring (`aria-pressed=true`); never yellow |
| Size | a touch target is at least 44px, arrows are 48px, cards much bigger |
| Motion | short; with "reduce motion" on the device, no tilt and no animation |
| Ways to choose | tap, swipe, the arrows, the left and right keys |
| Controls on a card | under the picture and name; they work only on the middle card, and sliding on them does not turn the carousel |
| Choosing | only marks. A tap on the marked game explains it the first time, and so does Start |

## Not the same yet (the owner decides)
- "Back" still has a word on the pages before a game and under a Tutorial card; elsewhere it is an arrow only.
- A chosen choice card turns dark; in the menu nothing changes colour and the other choice is crossed out.
- The Controls page has a controller picture as its heading, which does nothing.
