# Rare cases

## Pausing mid-step

The user may need to stop before the step is finished (a new session, a break, limited context). Nothing is written until the confirmation, so unsaved answers would be lost. Mention once, at the start of Phase 2, that they can say "stop and save" at any time.

When the user wants to stop before the confirmation:

1. Ask one choice question: A) Save what we decided so far, then stop (Recommended); B) Stop without saving (the interview for this step restarts next time); C) Keep going; D) Not decided yet (treated as C).
2. If A: show the Phase 3 confirmation summary for the items decided so far and list every item not asked yet as pending. After the user confirms, write the files (Phase 4): decided items exactly as usual; every item not asked yet becomes a decision-log row with Status **Not approved** and the options cell "Not asked yet. Prepared options: A ⭐ ...; B ...; C Not decided yet"; it also appears in the pending section with its question and the recommended option. No content section is written for it.
3. Assumed defaults the user has not confirmed are never written as decisions. List them in the "Not approved (pending)" section under "Unconfirmed defaults".
4. Tell the user exactly what was saved and what was not, and that the next session continues from the pending list through "Approving pending decisions later".

## Approving pending decisions later

When the user comes back to a `docs/DATABASE.md` with Not approved decisions, or asks to approve a specific one:

1. Read the file.
2. Re-check the TDRs and PRDs: a Blocked decision may now be unblocked, and a changed PRD may change the model. Re-ask the saved question as a choice (same options, recommendation first, plus "Not decided yet"), updating the recommendation if inputs changed, unless the user already states their choice.
3. Update only what that decision affects: its text in the right section, its decision-log row (choice, Status Approved, date), the diagram, and the pending list, keeping diagram and details in sync.
4. If the choice affects other decisions or existing data, say which ones and propose changes; do not edit them silently.
