# PRD-172: Goal progress is the mean of its target percentages

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-046](../features/FEAT-046-goals.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
Targets use different units. Raw amounts cannot be added together.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-046-goals.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6325733579671-Create-a-Goal) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Organize Goals in Folders. Support number, currency, true or false and task completion targets. Compute overall progress as the equally weighted arithmetic mean of target percentages. A true target contributes 100 percent and false contributes zero.

## Consequences
Large monetary targets carry no extra weight.

## Acceptance criteria
- **Given** targets at 50 and 100 percent, **When** progress is recalculated, **Then** the result is 75 percent.
- **Given** a single false target, **When** it becomes true, **Then** the Goal reaches 100 percent.
- **Given** two equally weighted targets, **When** one is incomplete at zero and the other complete, **Then** the Goal remains at 50 percent.
