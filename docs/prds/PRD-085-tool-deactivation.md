# PRD-085: Active work blocks deactivation and saved data survives it

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-082](PRD-082-clickapp-administration.md), [PRD-083](PRD-083-space-tools.md)

## Context
Disabling a tool during live work could interrupt progress. Teams may also need historical data when they turn the tool back on.

## Options offered and your choice
**Question:** Approve the seven Space preference decisions, including retaining data and blocking deactivation of a tool with active work?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve and write the files with these proposals to protect work in progress | Yes | Yes |
| B | Approve with a warning before deactivation instead of blocking it | | |
| C | Change something else | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Block deactivation while the tool has active work in the affected Space. The user must finish that work before retrying. Successful deactivation stops use but retains saved data for reactivation.

## Consequences
Historical records alone do not block deactivation. Disabling a tool cannot silently end a running timer.

## Acceptance criteria
- **Given** a running time tracker in the Space, **When** an Admin tries to disable Time Tracking, **Then** the tool stays enabled and the timer continues.
- **Given** the last active timer has stopped and only saved entries remain, **When** the Admin retries, **Then** deactivation succeeds and new tracking is unavailable.
- **Given** a disabled tool with saved data, **When** an authorized Admin reactivates it, **Then** the previous records are available again.
