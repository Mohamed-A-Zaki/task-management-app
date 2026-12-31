# PRD-365: Planning entitlements inherit lower tiers

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-323](PRD-323-r2-plan-access.md), [PRD-345](PRD-345-r2-entitlement-resolution.md), [PRD-171](PRD-171-sprint-reports.md), supersedes [PRD-141](PRD-141-plan-access.md), [PRD-250](PRD-250-entitlement-resolution.md) for R3

## Context
Workspaces buy a shared capability set. Features must follow that selection.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Core adds Gantt, Goals and Time Tracking. Business adds Dashboards, Timeline, Workload, Timesheets and Sprint reports. Released Sprints and points use the unlisted capability fallback.

## Consequences
Basic planning does not confer access to paid reports.

## Acceptance criteria
- **Given** a Free user opens Sprints, **When** their role permits access, **Then** basic planning is available.
- **Given** a Business member opens Gantt, **When** rights are checked, **Then** Core capabilities are included.
- **Given** a Free member requests Sprint reports, **When** availability is evaluated, **Then** reports remain gated.
