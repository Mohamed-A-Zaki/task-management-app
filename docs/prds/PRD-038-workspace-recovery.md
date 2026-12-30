# PRD-038: Only the owner at deletion can restore a workspace before 30 days elapse

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-037](PRD-037-workspace-deletion.md)

## Context
Accidental deletion can affect every participant. Recovery needs a defined authority and a precise deadline.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [workspace rules](../../ref/BUSINESS.md). Only the Owner at deletion can restore the prior content, memberships and permissions. Assumed default, confirmed by the user in the summary.

## Decision
Only the account that owned the workspace at deletion may restore it before 30 days have elapsed from confirmed deletion. Restoration returns its content, memberships and permissions to their prior state. At 30 days deletion becomes permanent.

## Consequences
Recovery authority does not grant access to suspended content. Restored private items retain their prior restrictions.

## Acceptance criteria
- **Given** a deleted workspace, **When** its owner at deletion restores it after 10 days, **Then** the prior content, memberships and permissions return.
- **Given** a workspace deleted 29 days 23 hours 59 minutes and 59 seconds ago, **When** its owner restores it, **Then** restoration succeeds.
- **Given** exactly 30 days since deletion, **When** the original owner requests restoration, **Then** deletion is permanent and restoration is denied.
- **Given** a workspace within its recovery period, **When** an Admin or previous owner who was not Owner at deletion requests recovery, **Then** restoration is denied.
