# PRD-097: Every task keeps its original unique ID

- **Status:** Superseded by [PRD-220](PRD-220-task-identifiers.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-083](PRD-083-space-tools.md), [PRD-219](PRD-219-creation-validation.md)

## Context
Titles can repeat. Teams may also want readable references.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/6309890818071-Intro-to-task-IDs) documents original IDs. [Custom Task IDs](https://help.clickup.com/hc/en-us/articles/6304361756951-Create-Custom-Task-IDs) specifies the plan and Space settings. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
Each task automatically receives a unique original ID. On Business and higher plans, a Space can enable Custom Task IDs to add a readable identifier such as ABC-123 while retaining the original.

## Consequences
A custom ID does not replace the original identity.

## Acceptance criteria
- **Given** two tasks with identical titles, **When** you inspect their IDs, **Then** the original IDs differ.
- **Given** a Business Space, **When** you enable custom IDs, **Then** a task has a readable custom ID and its original ID remains available.
- **Given** a plan below Business, **When** you attempt to enable custom IDs, **Then** the option is unavailable and original IDs remain usable.
