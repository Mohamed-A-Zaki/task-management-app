# PRD-041: Owners and Admins manage membership

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-035](PRD-035-ownership-transfer.md), [PRD-036](PRD-036-owner-departure.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-327](PRD-327-r1-scoped-invitations.md), [PRD-046](PRD-046-membership-removal.md)

## Context
Workspace managers need to review pending and active participants. Ordinary role changes must preserve ownership.

## Options offered and your choice
The user adopted [ClickUp membership administration](https://help.clickup.com/hc/en-us/articles/6310540689047-Manage-the-people-in-your-Workspace) subject to the existing ownership rules.

## Decision
Only Owners and Admins can manage the workspace roster and pending invitations, change non-owner roles and remove other non-owner participants. Ownership changes require [PRD-035](PRD-035-ownership-transfer.md).

## Consequences
Sharing an item under [PRD-327](PRD-327-r1-scoped-invitations.md) does not grant roster administration.

## Acceptance criteria
- **Given** an Admin, **When** they review pending invitations and change a Member to Limited Member, **Then** the roster reflects the change.
- **Given** an Owner, **When** they remove another non-owner participant, **Then** the roster reflects removal.
- **Given** an Admin, **When** they attempt to demote or remove the Owner, **Then** ownership is unchanged and the request is denied.
- **Given** a Member, **When** they request a role change for themselves, **Then** the request is denied.
