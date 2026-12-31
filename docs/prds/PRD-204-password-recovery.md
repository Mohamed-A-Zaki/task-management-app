# PRD-204: Password resets preserve the second factor

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-003](PRD-003-password-minimum.md), [PRD-009](PRD-009-verification-link-lifecycle.md), [PRD-014](PRD-014-sign-in-completion.md), [PRD-020](PRD-020-lost-factor-support.md)

## Context
A lost password must not expose membership. Recovery of a password is separate from recovery of an authenticator.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Return the same response for all reset requests. Send verified password accounts a single-use link valid for 30 minutes. A newer link cancels the previous one. Direct Google-only owners privately to Google recovery. Apply the registration minimum, revoke existing sessions on success and require normal sign-in including any second factor.

## Consequences
Only a verified owner can replace a password.

## Acceptance criteria
- **Given** a protected user, **When** a valid reset succeeds, **Then** old sessions end and sign-in still asks for a second factor.
- **Given** a link exactly 30 minutes old or already used, **When** it is submitted, **Then** no credential changes.
- **Given** an unknown address and a Google-only address, **When** both request recovery, **Then** responses match and neither gains a password.
