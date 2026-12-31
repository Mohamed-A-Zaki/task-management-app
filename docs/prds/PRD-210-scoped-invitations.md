# PRD-210: Only Owners Admins and Members with full rights may invite Guests

- **Status:** Superseded by [PRD-327](PRD-327-r1-scoped-invitations.md)
- **Release successors:** R1 [PRD-327](PRD-327-r1-scoped-invitations.md), R2 [PRD-354](PRD-354-r2-guest-permissions-and-seat-checks-follow-the-commercial.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-040](PRD-040-restricted-roles.md), [PRD-041](PRD-041-membership-administration.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-044](PRD-044-invitation-lifetime.md), [PRD-045](PRD-045-invitation-acceptance.md), [PRD-054](PRD-054-permission-levels.md), [PRD-063](PRD-063-guest-sharing-limits.md), [PRD-066](PRD-066-external-sharing.md), supersedes [PRD-043](PRD-043-guest-invitations.md)

## Context
General invitations and item sharing differ. The current Workspace role matrix overrides the older Limited Member exception. This decision supersedes [PRD-043](PRD-043-guest-invitations.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
An Owner, Admin or Member needs full permission on a guest-eligible target to invite a Guest. Limited Members and Guests cannot invite even with full rights. Recheck sender role, target rights, recipient and plan capacity at acceptance and resend. Cancel an invitation when its authority lapses.

## Consequences
No pending invitation can outlive the grant that authorized it.

## Acceptance criteria
- **Given** a Member with full List access, **When** they invite a Guest, **Then** only that List is shared on valid acceptance.
- **Given** a Limited Member with full access, **When** they try the same action, **Then** no invitation is sent.
- **Given** a sender is demoted before acceptance, **When** the recipient follows the link, **Then** no membership or grant is created.
