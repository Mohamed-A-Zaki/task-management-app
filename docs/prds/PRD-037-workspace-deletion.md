# PRD-037: Only the Owner can delete a workspace by confirming its name

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-035](PRD-035-ownership-transfer.md), [PRD-038](PRD-038-workspace-recovery.md)

## Context
Workspace deletion interrupts access for the entire team. The requester must identify the intended workspace explicitly.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [workspace rules](../../ref/BUSINESS.md). All content access stops during recovery. Assumed default, confirmed by the user in the summary.

## Decision
Only the current Owner may request deletion by typing the workspace's name to confirm. Confirmed deletion suspends access to the workspace content for everyone, including the Owner.

## Consequences
The workspace enters the recovery period in [PRD-038](PRD-038-workspace-recovery.md). Confirmation does not delete other workspaces belonging to the same account.

## Acceptance criteria
- **Given** the Owner supplies the correct name, **When** deletion is confirmed, **Then** workspace content becomes unavailable to the Owner and all other participants.
- **Given** the Owner supplies a different or empty name, **When** deletion is requested, **Then** the workspace remains accessible as before.
- **Given** an Admin supplies the correct name, **When** deletion is requested, **Then** the request is denied.
- **Given** a former Owner following transfer, **When** they attempt deletion as Admin, **Then** the workspace remains active.
