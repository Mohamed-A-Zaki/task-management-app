# PRD-014: Protected accounts require a second factor on every new sign-in

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-003](PRD-003-password-minimum.md), [PRD-004](PRD-004-email-verification.md), [PRD-007](PRD-007-google-linking.md), [PRD-010](PRD-010-failed-sign-in-limit.md), [PRD-011](PRD-011-session-duration.md), [PRD-305](PRD-305-r1-authenticator-access.md), [PRD-017](PRD-017-google-reauthentication.md), [PRD-018](PRD-018-recovery-sign-in.md), supersedes [PRD-002](PRD-002-sign-in-methods.md)

## Context
[PRD-002](PRD-002-sign-in-methods.md) described successful sign-in without accounting for optional protection. This decision supersedes it while preserving both registration methods.

## Options offered and your choice
The user adopted the documented [ClickUp authenticator behavior](https://help.clickup.com/hc/en-us/articles/6327741965591-Activate-and-manage-two-factor-authentication) and approved this rule in the summary. The user also confirmed the sign-in clarification for protected accounts.

## Decision
Users register and sign in with email and password or Google. After successful primary authentication, a protected account requires a valid authenticator code or [PRD-018](PRD-018-recovery-sign-in.md) recovery code before a new session starts. Ongoing use of an existing session does not trigger this challenge.

## Consequences
Email verification and Google linking still apply. Existing sessions follow [PRD-011](PRD-011-session-duration.md).

## Acceptance criteria
- **Given** a verified unprotected account, **When** valid password credentials are submitted, **Then** sign-in succeeds.
- **Given** a new verified Google identity, **When** registration succeeds, **Then** Google sign-in is available.
- **Given** a protected account, **When** password or linked Google authentication succeeds alone, **Then** no new session starts.
- **Given** a pending challenge, **When** a valid app code is submitted, **Then** the session starts.
- **Given** a pending challenge, **When** the code is invalid or the user cancels, **Then** access remains denied.
- **Given** an active session, **When** the user continues working, **Then** no new sign-in challenge appears.
- **Given** a Google prompt, **When** the user cancels it, **Then** no session starts.
