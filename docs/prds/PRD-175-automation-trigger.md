# PRD-175: A matching trigger runs actions only when its conditions pass

- **Status:** Superseded by [PRD-325](PRD-325-r3-automation-trigger.md)
- **Release successors:** R3 [PRD-325](PRD-325-r3-automation-trigger.md), R4 [PRD-371](PRD-371-r4-webhook-connections-obey-trigger-and-action-scope.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-048](../features/FEAT-048-automation-rules.md)
- **Related:** [PRD-141](PRD-141-plan-access.md)

## Context
Teams repeat routine work. Different locations need different rules.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-048-automation-rules.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/23477062949911-Automations-feature-availability-and-limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A Space, Folder or List rule combines a trigger, conditions and actions. Triggers include creation, changes to status, priority, assignee or field, due date arrival, comments, Form submissions, schedules and incoming webhooks. Evaluate conditions before actions.

## Consequences
A false condition produces no action consumption.

## Acceptance criteria
- **Given** a matching Form submission, **When** all conditions pass, **Then** configured actions run.
- **Given** a due date outside the location, **When** the rule evaluates, **Then** no action runs.
- **Given** one false condition, **When** a matching comment arrives, **Then** all actions are skipped.
