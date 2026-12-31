# PRD-066: External recipients need a verified account and accepted invitation

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-004](PRD-004-email-verification.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-327](PRD-327-r1-scoped-invitations.md), [PRD-044](PRD-044-invitation-lifetime.md), [PRD-045](PRD-045-invitation-acceptance.md), [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-064](PRD-064-internal-links.md)

## Context
A workspace may share a single item with a new collaborator. Sending an invitation alone does not establish access.

## Options offered and your choice
The user adopted [ClickUp sharing behavior](https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks) within the [product rules](../../ref/BUSINESS.md).

## Decision
Sharing with someone outside the workspace follows the invitation rules. The recipient must verify their account and accept a valid invitation before receiving access within the shared scope.

## Consequences
External shares retain invitation expiry, recipient checks and role limits. An internal link is not a substitute for acceptance.

## Acceptance criteria
- **Given** a verified external recipient, **When** they accept a valid scoped invitation, **Then** the shared target becomes available within their permissions.
- **Given** a verified invited person who has not accepted, **When** they follow an internal item link, **Then** the pending invitation grants no access.
- **Given** an unverified recipient, **When** they try to accept, **Then** access remains blocked.
- **Given** a cancelled or expired invitation, **When** the recipient tries to redeem it, **Then** no share takes effect.
