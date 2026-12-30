# Rare cases

## Pausing mid-task

If the user stops before the task is finished (a new session, a break, limited context), do not leave the work in an unknown state:

1. Keep the Status **In progress** and update the Implementation record in place: Result "In progress (paused)", the files changed so far, the How steps done, the next step, and every acceptance criterion not yet verified.
2. Leave the code consistent (it builds, or list exactly what is broken and why). Never mark the task Done.
3. Tell the user what was done, what remains, and what to say next session ("continue", or "implement TASK-NNN").
4. Mention once at the start of a long task that they can say "stop and save" at any time.

## Resuming a task

If the task is **In progress**, read its Implementation record and the current code first, compare them with the How, and continue from the first step not yet done. Re-check the gate for new blockers. Do not redo finished, verified work.
