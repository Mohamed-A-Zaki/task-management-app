# PRD-008: Pending users can correct their email, request another message or sign out without entering a workspace

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-004](PRD-004-email-verification.md), [PRD-009](PRD-009-verification-link-lifecycle.md)

## Context
Applicants may mistype an address. They need a way to recover before activation.

## Options offered and your choice
Pending users can correct their email, request another message or sign out without entering a workspace. Assumed default, confirmed by the user in the summary.

## Decision
Pending users can correct their email, request another message or sign out without entering a workspace.

## Consequences
A corrected address still requires proof.

## Acceptance criteria
- **Given** a pending user, **When** the email is corrected, **Then** the new address awaits verification.
- **Given** a pending user, **When** a workspace link is opened directly, **Then** access is denied.
- **Given** a pending user, **When** the user signs out, **Then** the pending session ends.
