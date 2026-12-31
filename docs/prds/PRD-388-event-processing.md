# PRD-388: Preserve committed events through delivery failures

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-390](PRD-390-operational-alerts.md)

## Context
A temporary interruption must not silently discard committed work. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Keep committed events available for processing, handle repeat delivery without repeating completed changes and retain exhausted failures for investigation.

## Consequences
Cancelled changes must never trigger downstream effects.

## Acceptance criteria
- **Given** A change commits, **When** processing resumes after an interruption, **Then** the pending event is processed.
- **Given** A completed event arrives again, **When** the consumer handles it, **Then** the completed change is not applied twice.
- **Given** A change is rolled back, **When** pending work is processed, **Then** no event from that change takes effect.
- **Given** Delivery continues to fail, **When** retries are exhausted, **Then** the failure remains visible for investigation.
