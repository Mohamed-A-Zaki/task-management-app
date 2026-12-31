# PRD-083: Optional tools are selected independently per Space

- **Status:** Superseded by [PRD-317](PRD-317-r1-space-tools.md)
- **Release successors:** R1 [PRD-317](PRD-317-r1-space-tools.md), R2 [PRD-356](PRD-356-r2-strict-mode-depends-on-active-dependencies.md), R2 [PRD-357](PRD-357-r2-placement-settings-retain-secondary-list-data.md), R3 [PRD-358](PRD-358-r3-time-tracking-cannot-stop-a-running-timer-through.md), R3 [PRD-359](PRD-359-r3-sprint-points-become-available-with-sprint-planning.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-082](PRD-082-clickapp-administration.md), [PRD-084](PRD-084-dependency-enforcement.md), [PRD-085](PRD-085-tool-deactivation.md)

## Context
Different teams use different planning methods. One Space may need time tracking while another does not.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
Each Space independently controls Sprints, Time Tracking, Time Estimates, Priorities, Tags, Dependencies, Multiple Lists and Sprint Points. A tool can be enabled only when available in both the release and the workspace plan.

## Consequences
Space configuration cannot grant a plan entitlement. Plan rules belong to [FEAT-030](../features/FEAT-030-plan-entitlements.md).

## Acceptance criteria
- **Given** two Spaces with an available tool disabled, **When** an authorized Admin enables it in one, **Then** the other remains unchanged.
- **Given** a released tool excluded from the plan, **When** an Admin attempts activation, **Then** the tool remains unavailable.
- **Given** a plan includes a tool scheduled for a later release, **When** activation is requested before release, **Then** the tool cannot be enabled.
