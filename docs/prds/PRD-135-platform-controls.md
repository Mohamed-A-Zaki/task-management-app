# PRD-135: Platform operations do not grant content access

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-027](../features/FEAT-027-platform-support.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md)

## Context
Support needs operational visibility. Workspace content remains private.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-027-platform-support.md). Project-specific limits come from the brief.

## Decision
Internal Super Admins can review platform metrics and suspend or reinstate a Workspace. Suspension blocks ordinary Workspace use without acting as deletion.

## Consequences
Platform controls confer no general content access.

## Acceptance criteria
- **Given** a functioning Workspace, **When** a Super Admin suspends it, **Then** ordinary use is blocked.
- **Given** a suspended Workspace, **When** it is reinstated, **Then** existing memberships govern access again.
- **Given** a Workspace Admin, **When** they attempt platform suspension, **Then** the operation is denied.
