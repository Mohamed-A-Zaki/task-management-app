# PRD-018: Each recovery code replaces one second-factor challenge

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-016](PRD-016-recovery-code-issue.md), [PRD-019](PRD-019-recovery-code-replacement.md), [PRD-020](PRD-020-lost-factor-support.md)

## Context
A lost device should not force permanent removal of protection. Each backup is consumable.

## Options offered and your choice
After primary authentication a valid unused recovery code completes one challenge and becomes unusable. Protection remains enabled. Assumed default, confirmed by the user in the summary.

## Decision
After primary authentication a valid unused recovery code completes one challenge and becomes unusable. Protection remains enabled.

## Consequences
Exhaustion leaves the authenticator available.

## Acceptance criteria
- **Given** a pending challenge, **When** an unused account code is accepted, **Then** sign-in succeeds and protection stays enabled.
- **Given** one remaining code, **When** it is accepted, **Then** no unused codes remain.
- **Given** a used code, **When** it is submitted again, **Then** access is denied.
- **Given** no primary authentication, **When** a recovery code is supplied, **Then** no session starts.
- **Given** two challenges using the same code, **When** both are submitted together, **Then** at most one succeeds.
