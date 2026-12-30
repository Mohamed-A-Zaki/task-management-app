# PRD-044: Pending invitations expire after seven days

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-041](PRD-041-membership-administration.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-045](PRD-045-invitation-acceptance.md)

## Context
Recipients may miss an invitation. Senders need to invalidate old links when resending or cancelling.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [membership rules](../../ref/BUSINESS.md). Resending replaces the link and restarts the full lifetime. Assumed default, confirmed by the user in the summary.

## Decision
Pending invitations can be cancelled or resent. An invitation expires exactly 7 days after sending. Cancellation invalidates it immediately. Resending invalidates the previous link and starts a fresh 7-day period.

## Consequences
An expired, replaced or cancelled invitation cannot create a membership.

## Acceptance criteria
- **Given** a valid pending invitation, **When** the recipient accepts just before 7 days elapse, **Then** the time check passes.
- **Given** a pending invitation, **When** exactly 7 days elapse, **Then** acceptance is rejected.
- **Given** an invitation sent 6 days ago, **When** an Admin resends it, **Then** the original link stops working and the replacement has 7 days remaining.
- **Given** a cancelled invitation, **When** the recipient opens it, **Then** no membership is granted.
