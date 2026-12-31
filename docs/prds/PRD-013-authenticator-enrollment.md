# PRD-013: Activation requires proof from the paired app

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-305](PRD-305-r1-authenticator-access.md), [PRD-016](PRD-016-recovery-code-issue.md), [PRD-017](PRD-017-google-reauthentication.md)

## Context
A scanned QR code alone cannot show that the app works. Premature activation could lock out the owner.

## Options offered and your choice
The user adopted the documented [ClickUp authenticator behavior](https://help.clickup.com/hc/en-us/articles/6327741965591-Activate-and-manage-two-factor-authentication) and approved this rule in the summary.

## Decision
The user confirms their password or uses [PRD-017](PRD-017-google-reauthentication.md), scans the setup QR code and submits a valid authenticator code before protection becomes active.

## Consequences
Recovery codes become available only after successful activation.

## Acceptance criteria
- **Given** a confirmed user with a paired app, **When** they submit a valid code, **Then** protection activates.
- **Given** a scanned QR code, **When** the user cancels before verification, **Then** protection stays off.
- **Given** an invalid code, **When** the user submits it, **Then** activation fails.
- **Given** failed identity confirmation, **When** setup is requested, **Then** pairing cannot proceed.
