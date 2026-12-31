# PRD-318: Deactivating an idle tool preserves its data

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-082](PRD-082-clickapp-administration.md), [PRD-317](PRD-317-r1-space-tools.md), [PRD-332](PRD-332-r1-space-switches.md), supersedes [PRD-085](PRD-085-tool-deactivation.md) for R1

## Context
Disabling a tool during live work could interrupt progress. Teams may also need historical data when they turn the tool back on.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Block deactivation while the tool has active work in the affected Space. The user must finish that work before retrying. Successful deactivation stops use but retains saved data for reactivation.

## Consequences
Turning a tool off does not discard existing values.

## Acceptance criteria
- **Given** a disabled tool with saved data, **When** an authorized Admin reactivates it, **Then** the previous records are available again.
- **Given** an edit is in progress, **When** a manager requests deactivation, **Then** the edit continues and deactivation waits.
- **Given** only saved values remain, **When** the manager disables the tool, **Then** new use stops without deleting values.
