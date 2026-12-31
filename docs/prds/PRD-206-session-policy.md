# PRD-206: Enterprise sessions honor the strictest active Workspace timeout

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-011](PRD-011-session-duration.md), [PRD-014](PRD-014-sign-in-completion.md), [PRD-034](PRD-034-workspace-switching.md), [PRD-200](PRD-200-saml-workspace.md)

## Context
Default sessions have no expiry. An enterprise can require periodic sign-in.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6327732937751-Session-management). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owner or Admin on Enterprise can set absolute and idle timeouts independently or leave them disabled. Apply the shortest enabled duration of each kind across active memberships. Warn five minutes before expiry where possible. Activity resets idle only. Reauthenticate after expiry and on enabling an absolute limit for an existing session.

## Consequences
Switching Workspaces cannot extend the effective session.

## Acceptance criteria
- **Given** idle warning, **When** the user resumes, **Then** idle time resets.
- **Given** an active user at the absolute deadline, **When** protected work is requested, **Then** a new sign-in is required.
- **Given** neither policy enabled, **When** time passes, **Then** default session behavior continues.
