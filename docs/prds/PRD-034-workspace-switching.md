# PRD-034: Switching applies the destination workspace's access rules

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-014](PRD-014-sign-in-completion.md), [PRD-031](PRD-031-workspace-participation.md), [PRD-033](PRD-033-workspace-owner.md)

## Context
An account can hold different roles in different organizations. A switch must respect the selected organization's login requirements.

## Options offered and your choice
The user adopted the [ClickUp creation and switching rules](https://help.clickup.com/hc/en-us/articles/6310502590487-Create-a-new-Workspace) subject to account verification and workspace permissions.

## Decision
Users can switch among their memberships. Access requires satisfying the destination's authentication requirements and uses only its role and permissions.

## Consequences
Privileges from the previous workspace never carry over.

## Acceptance criteria
- **Given** an Owner in one workspace and a Guest in another, **When** the user switches to the latter, **Then** only the Guest permissions apply.
- **Given** a destination requiring further authentication, **When** the user has not completed it, **Then** destination content remains unavailable.
- **Given** a revoked membership, **When** the user attempts to switch using a saved link, **Then** access is denied.
