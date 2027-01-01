---
name: new-issue
description: Use when the owner describes a task, a bug or an idea and an issue should be opened for it on GitHub.
---
Write the issue in English with the story template (`.github/ISSUE_TEMPLATE/story.md`): Why, What the player will see, Done when.

1. Keep it close to what the owner said. Use his points, his words for things, and his order. Do not add scope, features or open questions he did not raise. Ideas go in "Open points" only when he asked for options.
2. If the issue would be clearly bigger or different from his description (new scope, many more files or screens, a decision he has not made), do not create it. Write a short draft of 3 to 5 lines and ask him first, in Greek, whether to create it as drafted.
3. Otherwise create it with `gh api repos/petrolias/rowdy-bricks/issues`, then add labels: `story` plus one of `rule`, `json`, `art`, `score`, `legal`, `multiplayer`, `agents`, and the labels below that fit:
   - `chore`: work the player does not see: build, checks, hosting, docs.
   - `area:ui`: screens, menus and styles.
   - `area:gameplay`: rules of the game.
   - `area:content`: places, characters and tunes.
   - `area:platform`: Android app, offline and Google Play.
   - `needs-owner`: waits for a decision, an account or a test by the owner.
4. Every issue is a ticket in the GitHub project "Rowdy Bricks". Add it there; if you cannot, say so in the reply so the owner adds it.
5. Reply in Greek with the issue number and link. Do not paste the body into chat.
