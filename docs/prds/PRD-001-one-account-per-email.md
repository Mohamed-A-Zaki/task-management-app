# PRD-001: An email identifies one account across workspaces

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-007](PRD-007-google-linking.md)

## Context
Membership can vary by workspace. Duplicate accounts would split a person's work.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
An email identifies one account across workspaces.

## Consequences
Joining another workspace preserves the original identity.

## Acceptance criteria
- **Given** a new email, **When** registration succeeds, **Then** one account exists.
- **Given** an existing account, **When** a second workspace invitation is accepted, **Then** both memberships use that account.
- **Given** two simultaneous registrations for one email, **When** both finish, **Then** at most one account exists.
