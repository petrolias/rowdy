---
name: new-game-type
description: Use when adding a new game type (mode) or changing its mechanics.
---
Follow [docs/agents/coding.md](../../../docs/agents/coding.md), [docs/tech/ARCHITECTURE.md](../../../docs/tech/ARCHITECTURE.md) and [docs/game/RULES.md](../../../docs/game/RULES.md).

A game type is an entry of `gameTypes` in `src/balance/balance.json`, made of mechanics: see [src/mechanics](../../../src/mechanics/README.md). The screens still name each game themselves (`src/ui/page`), until step 5 of issue #81.
