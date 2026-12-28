# Inventory: names, logos, tunes, fonts, sounds, pictures

What is in the game and whose it is (issue #23). Checked 2026-12-28 by reading the files. Add a line when something new of another kind comes in.

Marks: **ours** (made for this project), **PD** (public domain or generic, free to everyone), **licensed**, **owner** (owner to decide). No trademark register was searched.

## Names
| Item | Where | Mark |
|---|---|---|
| Game name "Rowdy Bricks", modes "Rowdy" and "Bricks" | `src/shell.html` | ours; **owner**: no name search was made |
| 21 character names: Moon, Volta, Clover, Fish, Yiayia, Robo, Yeti, Spike, Octi, Donut, Kiki, Grumbo, Bruno, Diva, Gus, Lola, Tex, Tiny, Poopy, Mizabu, Famimu | `src/characters/` | ours (made up, or everyday words and first names) |
| Character name Zirelda | `src/characters/20-zirelda.js` | **owner**: sounds close to a known game princess, "Zelda" |
| 49 place names (City block ... Dragon festival, and 17 countries) | `src/themes/` | PD (ordinary words) |
| Mode, skill and screen words, and their translations | `src/modes/`, `src/skills/`, `src/lang/` | ours |
| Portal and host names (CrazyGames, Vercel) | `docs/`, `src/platforms/` | only to say where the game is published |

## Logos
| Item | Where | Mark |
|---|---|---|
| Page icon (a small shape on pink) and the title written in Gasoek One | `src/shell.html`, `src/styles/` | ours |
| Logos of others | none found | - |

## Game design
| Item | Where | Mark |
|---|---|---|
| The seven four-cell shapes | `src/core/pieces.js` | **owner**: they are the pieces of the known falling-block game |

## Tunes
| Item | Where | Mark |
|---|---|---|
| 49 tunes, one for each place, written as notes | `src/themes/*/music.js` | ours; see below |
| Band that plays them (synthesised instruments, no samples) | `src/core/music.js` | ours |

The notes were read, **not listened to**, and not compared by a tool with any catalogue. No obvious copy of a protected melody was seen; this is not proof. The first bar of the China tune is like the old folk song "Jasmine Flower" (Mo Li Hua), which is PD; the rest goes its own way.

## Fonts
| Item | Where | Mark |
|---|---|---|
| Gasoek One, Copyright 2022 The Gasoek Project Authors | `src/styles/00-fonts.css` | licensed: SIL OFL 1.1 |
| Atkinson Hyperlegible 400 and 700, Copyright 2020 Braille Institute of America, Inc. | `src/styles/00-fonts.css` | licensed: SIL OFL 1.1 |

Licence text: [00-fonts-OFL.txt](../../src/styles/00-fonts-OFL.txt). The built page keeps the copyright lines inside the font data, but not the licence text (the build removes CSS comments).

## Sounds
| Item | Where | Mark |
|---|---|---|
| All effects (move, turn, clear, bomb, win and the rest), synthesised by code | `src/core/sound.js` | ours |
| Recorded sound files | none | - |

## Pictures
| Item | Where | Mark |
|---|---|---|
| 22 characters in three moods, drawn as code | `src/characters/`, copies in `art/characters/` | ours |
| Grumbo and the little space creature, both one-eyed and green | `src/characters/12-grumbo.js`, `src/themes/05-space/theme.js` | **owner**: faintly like a film character; two eyes would avoid it |
| 49 places: backdrop, house front, picture, pet, winner scene | `src/themes/`, copies in `art/places/` | ours |
| Monuments and landmarks (Parthenon, pyramids and Sphinx, Eiffel Tower by day, Colosseum, Pisa tower, Westminster clock tower, Statue of Liberty, Taj Mahal, Great Wall and others) | country themes | PD subjects, our drawings |
| Heroes, pirates, princesses, knights, mummies, zombies | places | PD (generic figures), our drawings |
| Uluru, a red rock with a face | `src/themes/55-australia/theme.js` | **owner**: culturally sensitive; a plain rock would avoid it |
| Icons, symbols, effects and funny scenes | `src/drawing/`, `src/ui/`, `src/styles/` | ours |
| Photos or picture files from others | none | - |

## Open decisions of the owner
1. The seven shapes: ask a lawyer before adverts or a portal ([DECISIONS.md](../DECISIONS.md)).
2. Grumbo and the space creature: keep one eye, or give two.
3. Uluru: keep the face, or draw a generic rock.
4. Zirelda: keep the name, or change it.
5. "Rowdy Bricks": search the name before a portal or a store.
6. Somebody should listen to the 49 tunes.
