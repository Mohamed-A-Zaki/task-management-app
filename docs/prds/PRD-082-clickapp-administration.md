# PRD-082: Only authorized Owners and Admins can change ClickApps

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-040](PRD-040-restricted-roles.md), [PRD-058](PRD-058-private-administration.md), [PRD-083](PRD-083-space-tools.md), [PRD-085](PRD-085-tool-deactivation.md)

## Context
Optional tools affect everyone working in a Space. Configuration rights must respect private Space boundaries.

## Options offered and your choice
The user adopted [ClickApp administration](https://help.clickup.com/hc/en-us/articles/6304327753111-Intro-to-ClickApps) subject to Space authorization. Limited Members cannot see the settings. Assumed default, confirmed by the user in the summary.

## Decision
Owners and Admins can enable or disable ClickApps only in Spaces they are authorized to manage. Members with Space access can inspect these settings without changing them. Limited Members and Guests cannot see the settings.

## Consequences
Having full item access alone does not grant ClickApp administration.

## Acceptance criteria
- **Given** an Admin authorized to manage a Space, **When** they enable an available tool, **Then** the Space reflects the change.
- **Given** a Member with full access, **When** they inspect the settings and attempt a change, **Then** the settings are visible but unchanged.
- **Given** a Guest or Limited Member, **When** they request ClickApp settings, **Then** the settings are unavailable.
- **Given** an Owner without management access to a private Space, **When** they attempt to change a tool there, **Then** the change is denied.
