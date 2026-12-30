# PRD-046: Removing a member ends access while preserving authorship

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-034](PRD-034-workspace-switching.md), [PRD-036](PRD-036-owner-departure.md), [PRD-041](PRD-041-membership-administration.md)

## Context
People leave projects without taking their work with them. Other organizations may still depend on their participation.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [membership rules](../../ref/BUSINESS.md). Removal only affects access and assignments in the selected workspace. Assumed default, confirmed by the user in the summary.

## Decision
Removal ends the person's access to that workspace and clears their task assignments there. Their content retains their name. Memberships and assignments in other workspaces remain unchanged.

## Consequences
Removal is distinct from deleting the account. Other assignees keep their assignments.

## Acceptance criteria
- **Given** a participant with authored content, **When** an Admin removes them, **Then** their content retains attribution and access ends.
- **Given** a task assigned to two people, **When** one is removed, **Then** only the remaining assignee stays assigned.
- **Given** a removed participant, **When** they revisit a saved workspace link, **Then** access is denied.
- **Given** a participant in two workspaces, **When** one membership is removed, **Then** the other membership and its assignments remain intact.
