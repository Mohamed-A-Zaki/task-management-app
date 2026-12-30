# PRD-035: Only the Owner can confirm transfer to an active Admin or Member

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-036](PRD-036-owner-departure.md), [PRD-037](PRD-037-workspace-deletion.md)

## Context
Teams need to hand over responsibility without giving control to outsiders. The former owner needs a defined role after transfer.

## Options offered and your choice
The user adopted [ClickUp ownership transfer](https://help.clickup.com/hc/en-us/articles/6310482663063-Transfer-Workspace-ownership) with narrower eligibility. Only active Admins and Members qualify as recipients. Assumed default, confirmed by the user in the summary.

## Decision
On every plan only the current Owner may explicitly confirm a transfer to an active Admin or Member of the same workspace. The recipient becomes sole Owner and the former Owner becomes Admin together.

## Consequences
Guests, Limited Members, outsiders and pending invitees cannot receive ownership. The eligibility check applies at confirmation.

## Acceptance criteria
- **Given** an active Member in the same workspace, **When** the Owner confirms transfer, **Then** the Member becomes sole Owner and the former Owner becomes Admin.
- **Given** an eligible Admin, **When** the Owner cancels before confirmation, **Then** both roles stay unchanged.
- **Given** a selected Admin whose membership ended before confirmation, **When** the Owner confirms, **Then** the transfer fails and ownership stays unchanged.
- **Given** a Guest or Limited Member, **When** the Owner attempts to select them, **Then** transfer is unavailable.
- **Given** a non-owner, **When** they request transfer, **Then** ownership does not change.
