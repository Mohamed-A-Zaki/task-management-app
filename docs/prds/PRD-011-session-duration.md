# PRD-011: Sessions have no default absolute or idle expiry

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-010](PRD-010-failed-sign-in-limit.md)

## Context
Returning users need continuity. Elapsed time and inactivity have separate meanings.

## Options offered and your choice
The user adopted the documented [ClickUp session defaults](https://help.clickup.com/hc/en-us/articles/21797055143575-Default-security-settings) and confirmed this rule in the summary.

## Decision
Sessions have no default absolute or idle expiry. Users can sign out.

## Consequences
Sign-out ends access through the signed-out session.

## Acceptance criteria
- **Given** an active session, **When** time passes, **Then** age alone does not end access.
- **Given** an idle session, **When** the user returns after inactivity, **Then** inactivity alone does not end access.
- **Given** a signed-out session, **When** protected work is requested, **Then** authentication is required.
