# PRD-165: Workload compares each person's assignments with their capacity

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-042](../features/FEAT-042-workload-and-team.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-091](PRD-091-assignee-count.md)

## Context
Two people may have different availability. Work estimates use different units.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-042-workload-and-team.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/30799771936279-Set-capacity-limits-in-Workload-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Workload compares each person's scheduled work to their capacity for the selected period in hours, points or task count. Team view groups visible assignments by person. Use the same unit on both sides.

## Consequences
A viewer cannot infer hidden task details from assignment lists.

## Acceptance criteria
- **Given** six assigned hours and eight available, **When** the period opens, **Then** two hours remain.
- **Given** eight hours assigned against eight, **When** capacity is checked, **Then** the person is at capacity.
- **Given** nine hours against eight, **When** the view refreshes, **Then** one excess hour is indicated.
