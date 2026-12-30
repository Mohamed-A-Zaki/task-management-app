# PRD-016: Activation issues ten recovery codes

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-013](PRD-013-authenticator-enrollment.md), [PRD-018](PRD-018-recovery-sign-in.md), [PRD-019](PRD-019-recovery-code-replacement.md)

## Context
Users may lose their authenticator device. A backup set provides another way to finish authentication.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [Account and workspace rules](../../ref/BUSINESS.md).

## Decision
Each successful authenticator activation issues exactly 10 recovery codes for that account.

## Consequences
Replacement and visibility follow [PRD-019](PRD-019-recovery-code-replacement.md).

## Acceptance criteria
- **Given** a first activation, **When** setup succeeds, **Then** the user receives 10 distinct codes.
- **Given** a previously disabled account, **When** activation succeeds again, **Then** the new set contains exactly 10 codes.
- **Given** an incomplete activation, **When** setup fails, **Then** no codes are issued.
