# PRD-007: An existing password account requires original sign-in followed by explicit Google linking in settings

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-014](PRD-014-sign-in-completion.md), [PRD-006](PRD-006-google-verification.md)

## Context
A matching address can identify an existing account. It does not by itself authorize linking.

## Options offered and your choice
An existing password account requires original sign-in followed by explicit Google linking in settings. Assumed default, confirmed by the user in the summary. Adapted from [optional Google SSO](https://help.clickup.com/hc/en-us/articles/6305105918615-Google-single-sign-on).

## Decision
An existing password account requires original sign-in followed by explicit Google linking in settings.

## Consequences
Users retain their original identity across sign-in methods.

## Acceptance criteria
- **Given** a signed-in password user, **When** Google linking succeeds in settings, **Then** Google sign-in reaches the same account.
- **Given** an unlinked matching email, **When** Google reports it verified, **Then** no automatic link occurs.
- **Given** an existing account, **When** original authentication fails, **Then** linking is unavailable.
