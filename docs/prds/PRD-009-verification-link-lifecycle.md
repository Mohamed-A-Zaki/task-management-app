# PRD-009: A single-use link expires 24 hours after issue

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-004](PRD-004-email-verification.md), [PRD-008](PRD-008-pending-access.md)

## Context
Delayed mail can prompt duplicate requests. Users need to know which message works.

## Options offered and your choice
A single-use link expires 24 hours after issue. Resending is available after 1 minute and invalidates the previous link. Assumed default, confirmed by the user in the summary.

## Decision
A single-use link expires 24 hours after issue. Resending is available after 1 minute and invalidates the previous link.

## Consequences
Only the latest unused, unexpired link can verify the address.

## Acceptance criteria
- **Given** a current unused link, **When** opened before expiry, **Then** verification succeeds.
- **Given** an unused link, **When** opened exactly 24 hours after issue, **Then** verification fails.
- **Given** a sent message, **When** resend is requested after 59 seconds, **Then** no new message is sent.
- **Given** a sent message, **When** resend succeeds at 60 seconds, **Then** the old link fails and the new link works.
- **Given** a consumed link, **When** opened again, **Then** it cannot verify again.
