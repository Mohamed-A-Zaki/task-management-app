# PRD-265: Capacity counts unique assignments in the selected period

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-042](../features/FEAT-042-workload-and-team.md)
- **Related:** [PRD-091](PRD-091-assignee-count.md), [PRD-165](PRD-165-team-capacity.md), [PRD-222](PRD-222-effort-estimates.md)

## Context
A task can occur in several Lists. Planned and tracked hours measure different things.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/30799771936279-Set-capacity-limits-in-Workload-view). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Use each person's local schedule and selected inclusive day, week or month. Allocate their hours or points evenly across scheduled working days in the task span. A single known date supplies the whole span. Show undated, unestimated and nonworking-only assignments separately. Count a distinct task once per person in task mode. In points mode use explicit shares or divide the shared amount evenly. Never add parent rollups twice.

## Consequences
Team-only and hidden work cannot inflate individual totals.

## Acceptance criteria
- **Given** an eight-hour task split between two people across two working days, **When** one day is selected, **Then** each shows two hours.
- **Given** one assigned task appears in two Lists, **When** task mode opens, **Then** it counts once.
- **Given** no estimate or no working day exists, **When** capacity is calculated, **Then** the item is flagged separately rather than counted as zero work.
