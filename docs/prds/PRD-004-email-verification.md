# PRD-004: Email ownership is mandatory before workspace access

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-006](PRD-006-google-verification.md), [PRD-008](PRD-008-pending-access.md), [PRD-009](PRD-009-verification-link-lifecycle.md)

## Context
Accounts rely on email for identity. An unconfirmed address cannot establish ownership.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
Email ownership is mandatory before workspace access.

## Consequences
Both registration paths need evidence of ownership.

## Acceptance criteria
- **Given** a pending registration, **When** valid proof is supplied, **Then** the address is verified.
- **Given** an unverified address, **When** credentials alone are accepted, **Then** workspace access remains blocked.
- **Given** a pending registration, **When** invalid proof is submitted, **Then** the address remains unverified.
