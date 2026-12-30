# PRD-033: Every workspace has exactly one owner

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-031](PRD-031-workspace-participation.md), [PRD-035](PRD-035-ownership-transfer.md), [PRD-036](PRD-036-owner-departure.md), [PRD-037](PRD-037-workspace-deletion.md)

## Context
A workspace needs a single person accountable for ownership decisions. Ownership in one workspace carries no authority in another.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [workspace rules](../../ref/BUSINESS.md). The creator is the initial Owner. Assumed default, confirmed by the user in the summary.

## Decision
The creator is the first Owner. Each workspace has exactly one Owner responsible for billing, ownership transfer and deletion.

## Consequences
Assigning a second Owner through ordinary membership changes is prohibited. Ownership changes follow [PRD-035](PRD-035-ownership-transfer.md).

## Acceptance criteria
- **Given** a verified creator, **When** creation succeeds, **Then** the creator is the sole Owner.
- **Given** an Owner in one workspace, **When** the same account joins another as a Member, **Then** ownership remains limited to the first workspace.
- **Given** a workspace with an Owner, **When** someone tries to add another Owner through role assignment, **Then** the original Owner remains the sole Owner.
