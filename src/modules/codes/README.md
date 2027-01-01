# Secret codes

A module of its own (issue #335): a lock button in Settings. Three faces of characters are tapped, like the code of Link Play. **A code is always faces, never numbers or letters** ([coding rules](../../../docs/agents/coding.md#players)). The player's rules: [RULES, "Secret codes"](../../../docs/game/RULES.md#secret-codes).

## The codes
| Code | What it does | Flags |
|---|---|---|
| Moon, Moon, Moon | 30 stars | `demoStars` |
| Octi, Octi, Octi | every character and mascot | `demoFriendsOpen` |
| Fish, Fish, Fish | every world | `demoWorldsOpen` |
| Donut, Donut, Donut | the sticker album full | `demoAlbumFull` |
| Moon, Volta, Clover | all four | all of the above |
| Yeti, Yeti, Yeti | switches all codes off | none |

Codes add up. They stay on the device (`localStorage`, key `rowdy.codes`) until switched off. They never save over what the player has: what is won *inside* a made-up state (stars with `demoStars`, stickers with `demoAlbumFull`) is not kept.

## codes.json
| Key | Says |
|---|---|
| `codes` | the list of codes |
| `codes[].faces` | three of: `moon`, `volta`, `clover`, `fish`, `robo`, `octi`, `donut`, `yeti` |
| `codes[].flags` | the demo flags it switches on ([FLAGS](../../../docs/tech/FLAGS.md)); an empty list switches all codes off |

A change here changes the table above too. Logic: `test/codes.test.mjs`. To take it out: `"enabled": false` in `module.json`.
