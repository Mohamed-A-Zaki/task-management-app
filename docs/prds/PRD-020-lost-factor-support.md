# PRD-020: Locked-out users must verify ownership with support

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-018](PRD-018-recovery-sign-in.md), [PRD-019](PRD-019-recovery-code-replacement.md)

## Context
Some users lose every backup. A support request alone does not prove account ownership.

## Options offered and your choice
When the authenticator and usable recovery codes are unavailable and no session is open, sign-in remains blocked and the user is directed to support for ownership verification. Email alone does not bypass protection. Assumed default, confirmed by the user in the summary.

## Decision
When the authenticator and usable recovery codes are unavailable and no session is open, sign-in remains blocked and the user is directed to support for ownership verification. Email alone does not bypass protection.

## Consequences
This decision grants no automatic reset or temporary login link.

## Acceptance criteria
- **Given** a locked-out user without an active session, **When** they report losing both methods, **Then** support guidance appears without granting access.
- **Given** one usable recovery code remains, **When** the user supplies it after primary authentication, **Then** normal recovery remains available.
- **Given** a locked-out user, **When** they confirm only their email, **Then** no session starts and protection stays enabled.
