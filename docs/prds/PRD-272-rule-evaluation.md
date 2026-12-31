# PRD-272: Each matching rule evaluates once per event in action order

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-048](../features/FEAT-048-automation-rules.md)
- **Related:** [PRD-325](PRD-325-r3-automation-trigger.md), [PRD-326](PRD-326-r3-automation-scope.md), [PRD-177](PRD-177-automation-history.md), [PRD-178](PRD-178-action-metering.md)

## Context
A form submission can also create a task. Cascades can accidentally execute work twice.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6312136485527-Use-Automation-Conditions). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Use one trigger per rule and grouped all or any conditions with equality, inequality, numeric and date comparisons, contains and empty checks for compatible fields. Evaluate the event snapshot once per matching rule. Form submission and task creation may each fire their own rule. Run actions in configured order under Automation authority. Recheck current scope before every action. Pause a rule when its author loses management rights until an authorized manager adopts it. Stop at a failed action and retain previous successes.

## Consequences
A retry resumes at the failed action only.

## Acceptance criteria
- **Given** a Form creates a task, **When** one rule exists for each event, **Then** both run once.
- **Given** the second action fails, **When** the run is inspected, **Then** the first success remains and later actions wait.
- **Given** the creator loses authority, **When** a new trigger fires, **Then** execution pauses without borrowing another user's access.
