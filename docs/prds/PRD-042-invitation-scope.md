# PRD-042: General membership invitations require an Owner or Admin

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-041](PRD-041-membership-administration.md), [PRD-327](PRD-327-r1-scoped-invitations.md), [PRD-044](PRD-044-invitation-lifetime.md), [PRD-045](PRD-045-invitation-acceptance.md)

## Context
A general invitation may expose public work. Collaborators with limited scope need an explicit share.

## Options offered and your choice
The [business description](../../ref/BUSINESS.md) defines invitation channels. Restricted roles follow [scoped invitations](https://help.clickup.com/hc/en-us/articles/6310498173079-Invite-people-to-your-Workspace). Only Owners and Admins issue general invitations. Assumed default, confirmed by the user in the summary.

## Decision
Only an Owner or Admin can send general workspace invitations by email or link. Guest and Limited Member invitations require an identified item or location to share.

## Consequences
A scoped Guest invitation may also originate from [PRD-327](PRD-327-r1-scoped-invitations.md). Plan limits belong to [FEAT-030](../features/FEAT-030-plan-entitlements.md).

## Acceptance criteria
- **Given** an Owner or Admin, **When** they invite a Member by email or link, **Then** the invitation is pending.
- **Given** a Guest or Limited Member invitation, **When** no shared target is selected, **Then** the invitation cannot be sent.
- **Given** a Member, **When** they attempt a general invitation, **Then** the request is denied.
