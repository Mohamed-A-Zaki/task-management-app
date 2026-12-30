# PRD-006: Google confirmation counts as proof of the supplied email, otherwise send a verification email

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-004](PRD-004-email-verification.md), [PRD-007](PRD-007-google-linking.md), [PRD-009](PRD-009-verification-link-lifecycle.md)

## Context
A second check can duplicate existing proof. Google may return an address without confirmation.

## Options offered and your choice
Google confirmation counts as proof of the supplied email, otherwise send a verification email. Assumed default, confirmed by the user in the summary.

## Decision
Google confirmation counts as proof of the supplied email, otherwise send a verification email.

## Consequences
Existing account linking remains separate.

## Acceptance criteria
- **Given** a new Google registration, **When** Google confirms the address, **Then** no extra email check is required.
- **Given** a returned address, **When** confirmation is absent, **Then** a verification email is sent.
- **Given** an unconfirmed Google address, **When** the user skips verification, **Then** workspace access is denied.
