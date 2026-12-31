# PRD-323: Commercial tiers inherit available product capabilities

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-334](PRD-334-r1-task-identifiers.md), supersedes [PRD-141](PRD-141-plan-access.md) for R2

## Context
Workspaces buy a shared capability set. Features must follow that selection.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Free includes unlimited members and tasks, List, Board, Calendar, Table and Docs. Core adds Custom Fields, Forms and Guest permissions. Business adds private Docs and views. Each higher tier inherits the tiers below it.

## Consequences
An upgrade adds capabilities without extending access to private work.

## Acceptance criteria
- **Given** Core access, **When** an authorized user opens Forms, **Then** the capability is available.
- **Given** a Free Workspace, **When** a reader opens an accessible Doc, **Then** reading is available.
- **Given** a Free member, **When** they request a private view, **Then** the paid option is unavailable.
