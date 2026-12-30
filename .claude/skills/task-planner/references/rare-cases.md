# Rare cases

## Pausing mid-step

The user may need to stop before the step is finished (a new session, a break, limited context). Nothing is written until the confirmation, so unsaved answers would be lost. Mention once, at the start of Phase 2, that they can say "stop and save" at any time.

When the user wants to stop before the confirmation:

1. Ask one choice question: A) Save what we decided so far, then stop (Recommended); B) Stop without saving (the interview for this step restarts next time); C) Keep going; D) Not decided yet (treated as C).
2. If A: show the Phase 3 confirmation summary for the items decided so far and list every item not asked yet as pending. After the user confirms, write the files (Phase 4): decided items exactly as usual; every task whose planning questions were not asked becomes a task file with Status **Not approved**: What and Why filled when known; How: "Not asked yet. To be planned once the open questions are approved."; Open questions list each prepared question with its recommended option; Planning decisions: "Question (prepared, not asked yet)" with the options you would have offered and no choice; acceptance criteria only if they hold whatever the choice is.
3. Assumed defaults the user has not confirmed are never written as decisions. List them in `docs/tasks/README.md` section 3 (Not approved and Blocked) under "Unconfirmed defaults".
4. Tell the user exactly what was saved and what was not, and that the next session continues from the pending list through "Approving pending decisions later".
