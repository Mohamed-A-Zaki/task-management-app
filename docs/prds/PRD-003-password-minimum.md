# PRD-003: Registration passwords require at least 10 characters

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-005](PRD-005-registration-fields.md)

## Context
Short passwords are excluded. Applicants need a predictable boundary.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
Registration passwords require at least 10 characters.

## Consequences
Google registration does not require a local password.

## Acceptance criteria
- **Given** valid registration details, **When** an 11-character password is supplied, **Then** the length check passes.
- **Given** valid registration details, **When** 10 characters are supplied, **Then** the length check passes.
- **Given** valid registration details, **When** 9 characters are supplied, **Then** registration is rejected.
