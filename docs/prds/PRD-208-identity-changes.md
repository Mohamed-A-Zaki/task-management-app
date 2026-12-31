# PRD-208: Credential changes require fresh proof

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-003](PRD-003-password-minimum.md), [PRD-007](PRD-007-google-linking.md), [PRD-014](PRD-014-sign-in-completion.md), [PRD-017](PRD-017-google-reauthentication.md), [PRD-045](PRD-045-invitation-acceptance.md)

## Context
Account details apply across Workspaces. A pending address must not acquire access early.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6327796171799-Change-your-username-email-and-password). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require fresh primary and configured second factor to change a password or email. Verify the new unique email before switching, notify the previous address and revoke other sessions and outstanding reset links. Keep linked provider identity unchanged. Google-only credentials remain managed by Google.

## Consequences
Pending invitations remain bound to their original recipient.

## Acceptance criteria
- **Given** a verified unused replacement, **When** the switch completes, **Then** only the new address signs in by password.
- **Given** verification is pending, **When** the old address is used, **Then** it remains current.
- **Given** another account owns the proposed address, **When** verification is attempted, **Then** neither account changes.
