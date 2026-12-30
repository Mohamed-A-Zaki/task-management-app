# PRD-015: Turning off protection requires explicit confirmation

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-017](PRD-017-google-reauthentication.md), [PRD-019](PRD-019-recovery-code-replacement.md)

## Context
Disabling protection changes future sign-ins. Accidental cancellation must leave the account protected.

## Options offered and your choice
The user adopted the documented [ClickUp authenticator behavior](https://help.clickup.com/hc/en-us/articles/6327741965591-Activate-and-manage-two-factor-authentication) and approved this rule in the summary.

## Decision
Users must confirm their password or use [PRD-017](PRD-017-google-reauthentication.md) and explicitly confirm disabling 2FA.

## Consequences
Disabling invalidates recovery codes under [PRD-019](PRD-019-recovery-code-replacement.md).

## Acceptance criteria
- **Given** a protected user, **When** identity and disabling are confirmed, **Then** future sign-ins no longer require the second factor.
- **Given** a confirmed user, **When** they cancel the final action, **Then** protection remains active.
- **Given** a failed identity check, **When** the user requests disabling, **Then** protection remains active.
