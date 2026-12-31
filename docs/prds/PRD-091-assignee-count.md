# PRD-091: The Space setting controls how many assignees a task accepts

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-051](PRD-051-team-assignments.md), [PRD-317](PRD-317-r1-space-tools.md), [PRD-092](PRD-092-assignment-access.md)

## Context
Some teams share responsibility. Others need a single owner.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/6309029762583-Multiple-Assignees) documents this behavior. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
Tasks may be unassigned. With Multiple Assignees disabled in the Space, selecting a person or Team replaces the current assignee. With it enabled, people and Teams can be assigned together.

## Consequences
A Team counts as one assignee regardless of membership.

## Acceptance criteria
- **Given** multiple assignment enabled and one person assigned, **When** you add a Team, **Then** both remain assigned.
- **Given** single assignment and a Team assigned, **When** you select a person, **Then** only that person remains assigned.
- **Given** one remaining assignee, **When** you remove that assignee, **Then** the task becomes unassigned.
