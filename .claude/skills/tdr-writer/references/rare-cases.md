# Rare cases

## Pausing mid-step

The user may need to stop before the step is finished (a new session, a break, limited context). Nothing is written until the confirmation, so unsaved answers would be lost. Mention once, at the start of Phase 2, that they can say "stop and save" at any time.

When the user wants to stop before the confirmation:

1. Ask one choice question: A) Save what we decided so far, then stop (Recommended); B) Stop without saving (the interview for this step restarts next time); C) Keep going; D) Not decided yet (treated as C).
2. If A: show the Phase 3 confirmation summary for the items decided so far and list every item not asked yet as pending. After the user confirms, write the files (Phase 4): decided items exactly as usual; every item not asked yet becomes a file with Status **Not approved**. In "Options offered and your choice" write "Question (prepared, not asked yet): <question>" followed by the options you would have offered (recommended marked, "Not decided yet" included) and no choice; Outcome: "Not approved: not asked yet (paused on YYYY-MM-DD)."; Decision: "Not asked yet. Recommended: <option>. To be approved later."; acceptance criteria: "To be defined once the decision is approved."
3. Assumed defaults the user has not confirmed are never written as decisions. List them in the README's "Not approved (pending)" section under "Unconfirmed defaults".
4. Tell the user exactly what was saved and what was not, and that the next session continues from the pending list through "Approving pending decisions later".

## Approving pending decisions later

When the user comes back to a folder that has Not approved TDRs, or asks to approve a specific one:

1. Read the TDR and the README.
2. Re-ask the saved question as a choice (same options, recommendation first, plus "Not decided yet"), unless the user already states their choice. If constraints changed, update the recommendation and say why.
3. Update that file only: mark the chosen row, set Outcome and Status to Approved, fill Decision, Verification, and Revisit when, mark the chosen option in Options considered, set the date, and update the README table, the stack table, and the pending list.
4. If the choice affects other TDRs or PRDs, say which ones and propose changes; do not edit them silently.
