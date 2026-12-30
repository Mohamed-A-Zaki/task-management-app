# PRD-017: Google-only accounts confirm identity through Google

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-007](PRD-007-google-linking.md), [PRD-013](PRD-013-authenticator-enrollment.md), [PRD-014](PRD-014-sign-in-completion.md), [PRD-015](PRD-015-disable-protection.md)

## Context
Google-only users have no local password. They still need to prove control before changing protection.

## Options offered and your choice
Accounts with Google as their only sign-in method must reauthenticate with the same Google identity to enable or disable protection. Ordinary Google sign-in follows [PRD-014](PRD-014-sign-in-completion.md). Assumed default, confirmed by the user in the summary.

## Decision
Accounts with Google as their only sign-in method must reauthenticate with the same Google identity to enable or disable protection. Ordinary Google sign-in follows [PRD-014](PRD-014-sign-in-completion.md).

## Consequences
A different Google account cannot authorize the change.

## Acceptance criteria
- **Given** a Google-only account, **When** the same identity reauthenticates, **Then** setup may proceed.
- **Given** a protected Google-only account, **When** reauthentication succeeds, **Then** explicit confirmation is still required to disable.
- **Given** a different identity or cancelled prompt, **When** the user attempts a change, **Then** the protection state is unchanged.
