# PRD-392: Demonstrate rollback to a compatible release

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-391](PRD-391-verified-recovery.md)

## Context
A failed change must have a tested recovery path. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Rehearse returning to the previous compatible application version locally and verify continued access to committed data.

## Consequences
A successful restart alone is insufficient evidence of rollback.

## Acceptance criteria
- **Given** A candidate fails verification, **When** operators revert to the compatible version, **Then** the previous version passes its health checks.
- **Given** Data was saved before rollback, **When** the previous version reads it, **Then** committed data remains usable under the same access rules.
- **Given** The prior version cannot use the current data, **When** the rehearsal is reviewed, **Then** rollback is recorded as failed and readiness is withheld.
