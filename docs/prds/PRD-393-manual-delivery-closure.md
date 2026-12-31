# PRD-393: Restrict manual closure of failed deliveries to authorized operators

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-388](PRD-388-event-processing.md), [PRD-387](PRD-387-server-permissions.md)

## Context
An exhausted delivery remains available for investigation. Ending further attempts requires an attributable decision.

## Options offered and your choice

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | An explicitly authorized operator can close failed work with an audited administrative action and no new screen | Yes | Yes |
| B | Define product permissions and a management screen first | No | No |
| C | Not decided yet | No | No |

## Decision
Only an operator with explicit operational permission for the target may close a failed delivery. Require a reason and retain the operator, event, consumer, time and reason for one year without sensitive event content. Workspace roles alone confer no closure authority.

## Consequences
Closure ends retries for that consumer without claiming success. It leaves other consumers unchanged. No new product screen is required.

## Acceptance criteria
- **Given** an authorized operator and a failed delivery, **When** a reason is supplied and recorded, **Then** the delivery closes with attributable evidence.
- **Given** missing permission, a different scope or a blank reason, **When** closure is requested, **Then** the delivery remains unchanged.
- **Given** a pending, successful or closed delivery, **When** closure is requested, **Then** no new closure is recorded.
- **Given** an unavailable audit trail, **When** closure is attempted, **Then** it cannot take effect.
- **Given** a closed delivery whose source has been removed, **When** its decision is reviewed within the retention period, **Then** the evidence remains available without the event payload.
