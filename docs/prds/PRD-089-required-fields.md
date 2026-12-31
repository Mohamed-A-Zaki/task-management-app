# PRD-089: A title is enough to create a task in a selected List

- **Status:** Superseded by [PRD-219](PRD-219-creation-validation.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-060](PRD-060-primary-list-access.md), [PRD-090](PRD-090-task-description.md)

## Context
People need to capture work before scheduling it. The selected List supplies the location.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/6309647350807-Create-a-task) specifies the required fields. The 500-character limit comes from the [project brief](../../ref/BUSINESS.md). The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
The title is the only required input in a selected List. It must contain 1 to 500 characters inclusive.

## Consequences
Assignment, scheduling and description can wait.

## Acceptance criteria
- **Given** a selected List, **When** you create a task titled Review, **Then** it saves without other input.
- **Given** a 500-character title, **When** you save the task, **Then** the full title is retained.
- **Given** an empty or 501-character title, **When** you submit it, **Then** no task is created.
