# The album: look, choices and next stories

## Why
A reason to play again that asks nothing of a child: no pressure, no luck, no losing what you have (issue #133, [RULES](../../../docs/game/RULES.md)). The child can tell how each sticker is won, so choosing a new place or friend is the whole game of collecting.

## Look
It follows [AESTHETICS](../../../docs/game/AESTHETICS.md): flat paint, thick bottle-ink outlines, no gradients.
- **On Home** it is a card among the ways to play, shaped like a book: a spine, the edge of its pages, a ribbon, three sticker places.
- **Where a theme is chosen** a won theme has a yellow check mark in its corner; one still to be won has an empty dashed frame there, the sign of a missing sticker (#183). Its picture stays in full colour: nothing is locked.
- **A win** is a card over the screen, confetti raining from the top and balloons.
- **A book** is a card with a thick spine on the left and a cover with characters of the game: a globe with a plane and a friend who travels, a pet, two friends. The books stand one under the other (side by side on a low wide screen), each with a big title, a bar and a big `3 / 77`; the top of the album and of each book says how many were found.
- **The passport** is not a sticker book: cream pages, a red stamp frame and a tick on each country visited.
- **A sticker** won is white, cut out, outlined, a little crooked, with a shadow under it, as if stuck by hand.
- **A sticker missing** is a dashed frame. Countries stay pale and grey, so a child can look at all of them. Pets and friends are only a shadow: something to guess.
- **A new one** drops in big and settles, once.
- **A frame** is flat bands of paint, never a gradient: plain gold, many colours, then gold with pink and turquoise and four white stars that grow and shrink (still with "reduce motion").
- **What is next** is a bar and the count; the cards also say it in words.
- **Motion** is 0.7 seconds, never flashing, none with "reduce motion".
- No new drawings of pets, places or characters: the album shows the game's own, so a new theme or character is in it by itself.

- **Effects** (confetti, balloons, stars, hearts, bubbles, fireworks, hop, wiggle, pop in, fly) are the app's own, in [src/effects](../../effects/README.md).

## Choices
| Choice | Why | Price |
|---|---|---|
| Countries have no pet sticker | they are in the passport; 109 pets would never fill | a country's pet is not a sticker |
| Everything counts, win or lose | small children lose often | the fastest way is to start and finish games |
| Steps of 5, 15, 30, 50 games (#249) | a favourite place keeps giving something | the first game no longer gives a sticker |
| A module that only listens | the album can change without the game, and the other way | the world is built again at each open, which is cheap |
| Books are data | a new book is one entry in `album.json` | a book that needs something new also changes the seam |

## Branches
The album is a big story: `feat/album/main` collects it and goes to `main` once, when the owner says so. Each story below is `feat/album/<issue>-<name>`, starts from `feat/album/main` and is merged back into it. Take `main` into `feat/album/main` often. See [WORKFLOW](../../../docs/WORKFLOW.md).

## Stories
| Story | State |
|---|---|
| Three books, new stickers after a game, the old passport kept (#133) | built |
| Cards, a road to a sticker, more effects, the card on Home (#133) | built |
| A module that listens (#155); flags to try it half or full (#154) | built |
| A check mark on won themes (#160), an empty frame on the others (#183) | built |
| Games counted, frames at more games (#249) | built |
| Hidden places to reveal (#153), outside the album | idea |
| Tap a shadow to start a game with that place or friend | idea, needs a yes |
| A sound of its own when a sticker drops | idea |
| A page to share or print one's album | idea; nothing may leave the device without the owner's word |
| A full book gives a small party | idea |

Each new story needs its own issue before its branch.
