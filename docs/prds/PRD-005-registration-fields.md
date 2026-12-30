# PRD-005: Email registration requires full name, email and password

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-003](PRD-003-password-minimum.md)

## Context
Teams need to identify colleagues. The timing of name collection was unclear.

## Options offered and your choice
Email registration requires full name, email and password. Assumed default, confirmed by the user in the summary.

## Decision
Email registration requires full name, email and password.

## Consequences
Profile completion cannot substitute for a missing registration name.

## Acceptance criteria
- **Given** a new applicant, **When** all required details are valid, **Then** registration proceeds to verification.
- **Given** an otherwise valid submission, **When** the full name is blank, **Then** registration cannot proceed.
- **Given** an incomplete submission, **When** email or password is missing, **Then** registration cannot proceed.
