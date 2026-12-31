# PRD-196: AI suggestions respect task edit rights

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-059](../features/FEAT-059-ai-productivity.md)
- **Related:** [PRD-144](PRD-144-field-scope.md), [PRD-194](PRD-194-assistant-access.md), [PRD-195](PRD-195-credit-pool.md)

## Context
Teams want help with routine triage. A proposed change and a saved value have different effects.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-059-ai-productivity.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/18450100382871-What-are-AI-Fields) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Suggest eligible assignees, priorities and subtasks from permitted context. AI Fields can populate compatible fields under current edit rights and field rules. Suggestions alone leave the task unchanged.

## Consequences
Accepting a suggestion still requires a valid change.

## Acceptance criteria
- **Given** a suggested priority, **When** an authorized editor accepts, **Then** the valid priority is saved.
- **Given** a proposed subtask at the depth limit, **When** creation is attempted, **Then** the limit still applies.
- **Given** an incompatible generated value, **When** the field is evaluated, **Then** the existing value remains.
