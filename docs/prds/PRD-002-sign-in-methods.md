# PRD-002: Users can register and sign in with email and password or Google

- **Status:** Superseded by [PRD-014](PRD-014-sign-in-completion.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-003](PRD-003-password-minimum.md), [PRD-004](PRD-004-email-verification.md), [PRD-007](PRD-007-google-linking.md)

## Context
Some users manage credentials directly. Others use Google for access.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
Users can register and sign in with email and password or Google.

## Consequences
Both paths respect the verification requirement.

## Acceptance criteria
- **Given** a verified password account, **When** valid credentials are submitted, **Then** sign-in succeeds.
- **Given** a new verified Google identity, **When** registration completes, **Then** the user can sign in with Google.
- **Given** a cancelled Google prompt, **When** the user returns, **Then** no session starts.
