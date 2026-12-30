# PRD-019: Recovery sets are shown once and replaced in full

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-015](PRD-015-disable-protection.md), [PRD-016](PRD-016-recovery-code-issue.md), [PRD-017](PRD-017-google-reauthentication.md), [PRD-018](PRD-018-recovery-sign-in.md)

## Context
Saved codes may be lost or exposed. Users need a way to revoke all remaining copies.

## Options offered and your choice
Each set is visible only at issuance. After fresh identity confirmation a user can replace the entire set with a new set of the size in [PRD-016](PRD-016-recovery-code-issue.md). Replacement or disabling protection invalidates all prior codes. Assumed default, confirmed by the user in the summary.

## Decision
Each set is visible only at issuance. After fresh identity confirmation a user can replace the entire set with a new set of the size in [PRD-016](PRD-016-recovery-code-issue.md). Replacement or disabling protection invalidates all prior codes.

## Consequences
Reopening settings cannot reveal existing codes.

## Acceptance criteria
- **Given** a newly issued set, **When** the user leaves and reopens settings, **Then** codes are no longer visible.
- **Given** unused codes remain, **When** replacement succeeds after identity confirmation, **Then** only the new set works.
- **Given** a failed confirmation, **When** replacement is attempted, **Then** the existing set remains unchanged.
- **Given** a protected account, **When** protection is disabled, **Then** all remaining codes become invalid.
