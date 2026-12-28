---
name: new-issue
description: Use when the owner describes a task, a bug or an idea and an issue should be opened for it on GitHub.
---
Write the issue in English with the story template (`.github/ISSUE_TEMPLATE/story.md`): Why, What the player will see, Done when.

1. Keep it close to what the owner said. Use his points, his words for things, and his order. Do not add scope, features or open questions he did not raise. Ideas go in "Open points" only when he asked for options.
2. If the issue would be clearly bigger or different from his description (new scope, many more files or screens, a decision he has not made), do not create it. Write a short draft of 3 to 5 lines and ask him first, in Greek, whether to create it as drafted.
3. Otherwise create it with `gh api repos/petrolias/rowdy/issues`, then add labels (`story` plus one of `rule`, `json`, `art`, `score`, `legal`, `multiplayer`, `agents`).
4. Reply in Greek with the issue number and link. Do not paste the body into chat.
