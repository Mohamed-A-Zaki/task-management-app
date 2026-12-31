# PRD-140: Failed payment becomes read-only after seven days

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-029](../features/FEAT-029-subscriptions.md)
- **Related:** [PRD-035](PRD-035-ownership-transfer.md)

## Context
Temporary failures need a recovery window. Existing data must remain readable.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-029-subscriptions.md). Project-specific limits come from the brief.

## Decision
The Business trial lasts 14 days. A failed payment starts seven days of grace. An unpaid Workspace becomes read-only when grace expires. Successful settlement removes the payment restriction.

## Consequences
Payment restrictions do not delete content.

## Acceptance criteria
- **Given** a new trial, **When** the 14-day period runs, **Then** Business benefits apply during that period.
- **Given** an unpaid failure, **When** seven days of grace expire, **Then** reads remain available and writes stop.
- **Given** a recovered payment, **When** the Workspace is reopened, **Then** ordinary plan and access rules apply.
