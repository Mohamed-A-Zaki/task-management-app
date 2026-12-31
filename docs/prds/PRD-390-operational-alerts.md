# PRD-390: Alert operators to actionable failures

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-388](PRD-388-event-processing.md)

## Context
Operators need to detect failures without exposing user secrets. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Record operational failures and alert responsible operators when intervention is required, without exposing credentials or sensitive payloads.

## Consequences
Diagnostic evidence must support investigation without revealing private content.

## Acceptance criteria
- **Given** An actionable failure occurs, **When** monitoring detects it, **Then** operators receive an alert identifying the affected operation.
- **Given** A failure involves credentials, **When** diagnostics are recorded, **Then** logs and alerts exclude the credentials.
- **Given** Background processing exhausts retries, **When** the failure is recorded, **Then** operators can locate the failed work from the alert.
