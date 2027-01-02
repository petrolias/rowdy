# Inventory: names, logos, tunes, fonts, sounds, pictures

What is in the game and whose it is (issue #23). Checked 2026-12-28 by reading the files. Add a line when something new of another kind comes in.

Marks: **ours** (made for this project), **PD** (public domain or generic, free to everyone), **licensed**, **owner** (owner to decide). No trademark register was searched.

## Names
| Item | Where | Mark |
|---|---|---|
| Game name "Rowdy Bricks", modes "Rowdy" and "Bricks" | `src/shell.html` | ours; a web search on 2026-12-28 found no game or toy of this name (not a trademark check) |
| 30 character names: Moon, Volta, Clover, Fish, Yiayia, Robo, Yeti, Spike, Octi, Donut, Kiki, Zumzo, Bruno, Rita, Gus, Lola, Tex, Tiny, Poopy, Mizabu, Famimu, Zizela, Klak, Kaseris, Pikilo, Kaltsina, Pik Pok, Tokso, Sbouro, Fotis | `src/characters/` | ours (made up, or everyday words and first names); a web search on 2027-01-02 for the last six found no character of that name (not a trademark check) |
| 109 place names (32 places and parties, 77 countries) | `src/themes/` | PD (ordinary words) |
| Mode, skill and screen words, and their translations | `src/mechanics/`, `src/skills/`, `src/modes/`, `src/ui/`, `src/lang/` | ours |
| Portal and host names (CrazyGames, Cloudflare) | `docs/`, `src/platforms/` | only to say where the game is published |

## Logos
| Item | Where | Mark |
|---|---|---|
| The Yiayia character, happy, as the icon (web page, Android app, Play listing); the logo banner: the title written in Gasoek One over the street | `src/shell.html`, `platforms-extra/android/`, `src/characters/`, `src/styles/` | ours, made for this project and approved by the owner on 2027-01-01 |
| Logos of others | none found | - |

## Game design
| Item | Where | Mark |
|---|---|---|
| The seven four-cell shapes | `src/core/pieces.js`; a player may also draw them in the block editor (issue #378) | **owner**: they are the pieces of the known falling-block game |

## Tunes
| Item | Where | Mark |
|---|---|---|
| 109 tunes, one for each place, written as notes | `src/themes/*/music.js` | ours; see below |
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
| All effects (move, turn, clear, bomb, win and the rest), synthesised by code | `src/core/sound.js`, `look.js` of skills and mechanics | ours |
| Two "yoohoo" calls and "Rowdy Bricks", recorded voices (small mp3 files in base64), 2027-01-02 | `src/core/voices.js` | ours: recorded by the owner's family, published with the owner's yes |

## Pictures
| Item | Where | Mark |
|---|---|---|
| 30 characters in three moods, drawn as code | `src/characters/`, copies in `art/characters/` | ours |
| 109 places: backdrop, house front, picture, pet, winner scene | `src/themes/`, copies in `art/places/` | ours |
| Monuments and landmarks (Parthenon, pyramids and Sphinx, Eiffel Tower by day, Colosseum, Pisa tower, Westminster clock tower, Statue of Liberty, Taj Mahal, Great Wall and others) | country themes | PD subjects, our drawings |
| Heroes, pirates, princesses, knights, mummies, zombies | places | PD (generic figures), our drawings |
| Icons, symbols, effects and funny scenes | `src/drawing/`, `src/ui/`, `src/styles/` | ours |
| Photos or picture files from others | none | - |

## Open points (issue #44)
1. The shapes of the sets: the seven of four are no longer dealt together; still ask a lawyer before adverts or a portal ([DECISIONS.md](../DECISIONS.md)).
2. Somebody should listen to the 109 tunes.
3. "Rowdy Bricks": a trademark search before a store.
