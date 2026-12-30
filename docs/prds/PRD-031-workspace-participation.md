# PRD-031: Verified users can create or join any number of workspaces

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-004](PRD-004-email-verification.md), [PRD-032](PRD-032-workspace-onboarding.md), [PRD-034](PRD-034-workspace-switching.md)

## Context
One person may collaborate with several organizations. Each organization needs an independent membership boundary.

## Options offered and your choice
The user adopted the [ClickUp creation and switching rules](https://help.clickup.com/hc/en-us/articles/6310502590487-Create-a-new-Workspace) subject to account verification and workspace permissions.

## Decision
A verified account can create or join workspaces without a numerical limit. Existing memberships do not grant entry to another workspace.

## Consequences
Joining still requires authorization from the destination workspace under [FEAT-005](../features/FEAT-005-membership.md).

## Acceptance criteria
- **Given** a verified account without memberships, **When** the user creates a workspace, **Then** creation is allowed.
- **Given** a verified user with multiple memberships, **When** the user accepts another valid invitation, **Then** existing memberships do not prevent admission.
- **Given** an unverified account, **When** the user attempts to create a workspace, **Then** creation is blocked pending verification.
