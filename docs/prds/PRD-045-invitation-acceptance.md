# PRD-045: Only one verified recipient can redeem an invitation

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-004](PRD-004-email-verification.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-044](PRD-044-invitation-lifetime.md)

## Context
Pending invitations must not expose content. Retries and simultaneous redemption must not create duplicate memberships.

## Options offered and your choice
Account verification is required under [PRD-004](PRD-004-email-verification.md). Links are single-use, email invites are address-bound and existing roles are preserved. Assumed default, confirmed by the user in the summary.

## Decision
Pending invitations grant no access. Each link can be redeemed once by one verified account. Email invitations require the invited email. Acceptance by an existing member neither duplicates membership nor automatically changes their role.

## Consequences
Acceptance respects the invitation scope and lifetime. A repeated redemption cannot expand access.

## Acceptance criteria
- **Given** a verified recipient with the invited email, **When** they accept a valid invitation, **Then** one membership is granted within the invited scope.
- **Given** a pending invitation, **When** an unverified account attempts to join, **Then** no access is granted.
- **Given** a different verified email, **When** the user tries to accept an email invitation, **Then** acceptance is denied.
- **Given** two eligible accounts, **When** both redeem one link concurrently, **Then** only one succeeds and replay fails.
- **Given** an existing Member, **When** they accept an Admin invitation, **Then** one membership remains with the original role.
