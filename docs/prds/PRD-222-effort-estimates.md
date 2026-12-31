# PRD-222: Task estimates allocate planned effort without double counting

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-091](PRD-091-assignee-count.md)

## Context
Capacity uses planned time. Tracked hours measure actual work.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/7255524972055-Set-Time-Estimates-per-assignee). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Editors with Time Estimates enabled enter nonnegative durations in hours or minutes. Blank is unknown and zero is explicit. With multiple assignees enabled split a shared total evenly among individual assignees or sum individually entered estimates. Allocate remaining whole minutes in stable assignment order. Rebalance shared totals after changes. Removing a person drops their individual estimate except that the last remaining value stays on an unassigned task. Team-only work stays unallocated. Disabling individual allocation preserves the total.

## Consequences
A parent rollup sums each distinct task's own estimate once.

## Acceptance criteria
- **Given** a 61-minute estimate and two people, **When** allocation runs, **Then** shares are 31 and 30 minutes.
- **Given** one person leaves shared allocation, **When** the estimate is recalculated, **Then** the remaining person receives 61 minutes.
- **Given** a negative duration is entered, **When** the editor saves, **Then** the prior estimate is retained.
