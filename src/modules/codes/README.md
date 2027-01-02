# Secret codes

A module of its own (issue #335): a lock button in Settings. Four faces of characters are tapped, like in Link Play (there the code has three). **A code is always faces, never numbers or letters** ([coding rules](../../../docs/agents/coding.md#players)). The player's rules: [RULES, "Secret codes"](../../../docs/game/RULES.md#secret-codes).

## The codes
| Code | What it does | Flags |
|---|---|---|
| Clover, Robo, Octi, Donut | 30 stars | `demoStars` |
| Robo, Donut, Clover, Moon | every character and mascot | `demoFriendsOpen` |
| Donut, Clover, Fish, Octi | every world | `demoWorldsOpen` |
| Octi, Moon, Donut, Clover | the sticker album full | `demoAlbumFull` |
| Fish, Octi, Volta, Robo | all four | all of the above |
| Yeti, Fish, Moon, Volta | switches all codes off | none |

Codes add up. They stay on the device (`localStorage`, key `rowdy.codes`) until switched off. They never save over what the player has: what is won *inside* a made-up state (stars with `demoStars`, stickers with `demoAlbumFull`) is not kept.

## codes.json
| Key | Says |
|---|---|
| `codes` | the list of codes |
| `codes[].faces` | four of: `moon`, `volta`, `clover`, `fish`, `robo`, `octi`, `donut`, `yeti` |
| `codes[].flags` | the demo flags it switches on ([FLAGS](../../../docs/tech/FLAGS.md)); an empty list switches all codes off |

A change here changes the table above and the one in the [main README](../../../README.md) too. Logic: `test/codes.test.mjs`. To take it out: `"enabled": false` in `module.json`.
