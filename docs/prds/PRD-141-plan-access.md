# PRD-141: Higher plans include lower plan capabilities

- **Status:** Superseded by [PRD-323](PRD-323-r2-plan-access.md)
- **Release successors:** R2 [PRD-323](PRD-323-r2-plan-access.md), R3 [PRD-365](PRD-365-r3-planning-entitlements-inherit-lower-tiers.md), R4 [PRD-366](PRD-366-r4-communication-and-webhook-entitlements-use-the-tier-catalog.md), R5 [PRD-367](PRD-367-r5-enterprise-services-and-ai-usage-have-distinct-gates.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-063](PRD-063-guest-sharing-limits.md), [PRD-220](PRD-220-task-identifiers.md)

## Context
Workspaces buy a shared capability set. Features must follow that selection.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-030-plan-entitlements.md). Project-specific limits come from the brief.

## Decision
Free includes unlimited members and tasks, List, Board, Calendar, Table, Docs and Chat. Core adds Custom Fields, Gantt, Goals, Time Tracking, Forms and guest permissions. Business adds Dashboards, Timeline, Workload, Timesheets, sprint reports, webhooks and private Docs and views. Enterprise adds SAML, SCIM, audit logs, custom roles and priority support. Each tier includes lower tiers.

## Consequences
A subscription cannot override a user's item rights.

## Acceptance criteria
- **Given** Core access, **When** an authorized user opens Forms, **Then** the capability is available.
- **Given** Business access, **When** a user opens a Core capability, **Then** it remains available.
- **Given** a Free Workspace, **When** a member requests an Enterprise role, **Then** the capability is unavailable.
