# PRD-269: Sprint closure freezes metrics before carrying work forward

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-045](../features/FEAT-045-sprints.md)
- **Related:** [PRD-169](PRD-169-sprint-window.md), [PRD-170](PRD-170-sprint-carryover.md), [PRD-171](PRD-171-sprint-reports.md)

## Context
A later estimate change should not rewrite a past commitment. A destination Sprint may not yet exist.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6303829495703-Manage-sprint-spillover-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Record scope, points and completion at close in the Sprint calendar zone. Use the recorded completion for velocity and retain dated scope changes for burn charts. If no next Sprint exists keep unfinished tasks in a pending carryover set. On creation of the next Sprint apply configured automatic or confirmed manual transfer once. Recheck access and skip work completed since close.

## Consequences
A delayed transfer does not revise closed metrics.

## Acceptance criteria
- **Given** a completed five-point item later changes to eight, **When** prior velocity opens, **Then** it still contributes five.
- **Given** no successor Sprint exists, **When** the current one closes, **Then** unfinished work stays identifiable.
- **Given** a waiting task completes before transfer, **When** the successor opens, **Then** that task is skipped.
