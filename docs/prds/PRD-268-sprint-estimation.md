# PRD-268: Sprint points reconcile individual allocations and parent totals

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-045](../features/FEAT-045-sprints.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-091](PRD-091-assignee-count.md), [PRD-104](PRD-104-subtask-fields.md), [PRD-165](PRD-165-team-capacity.md), [PRD-171](PRD-171-sprint-reports.md), [PRD-358](PRD-358-r3-time-tracking-cannot-stop-a-running-timer-through.md), [PRD-359](PRD-359-r3-sprint-points-become-available-with-sprint-planning.md)

## Context
A task can involve multiple contributors. Rollups can count children twice.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6303883602327-Use-Sprint-Points). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
With Sprint Points enabled an editor sets nonnegative task points or, when multiple assignees are enabled, independent individual values. Blank is unknown. Zero is explicit. Sum individual points. Remove a departing person's share unless they were last, in which case retain it as a task value. Optional root rollup sums unique descendant own values once. Exclude display rollups from velocity totals.

## Consequences
An additional List placement never earns more points.

## Acceptance criteria
- **Given** two people carry five and eight points, **When** their task is inspected, **Then** the total is thirteen.
- **Given** the last assignee leaves with five points, **When** the task is inspected, **Then** five points remain unallocated.
- **Given** a child appears twice in views, **When** its parent rolls up, **Then** its points contribute once.
