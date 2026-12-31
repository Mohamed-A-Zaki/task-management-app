# PRD-298: AI field automation is distinct from an ordinary suggestion

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-059](../features/FEAT-059-ai-productivity.md)
- **Related:** [PRD-145](PRD-145-required-fields-by-type.md), [PRD-196](PRD-196-task-suggestions.md), [PRD-198](PRD-198-agent-approval.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-378](PRD-378-r5-assistant-created-work-passes-ordinary-validation.md)

## Context
A proposed assignee is not a saved assignment. A configured computed field has a specific scope.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/18450100382871-What-are-AI-Fields). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Ordinary priority, assignment and subtask suggestions require acceptance and full current validation. Automatic AI Fields need explicit configuration by a full manager for named inputs, destination type and trigger. Apply only compatible outputs while authorization and credits remain valid. Never overwrite a conflicting manual edit. Agent-driven changes additionally require the agent approval policy.

## Consequences
An ordinary suggestion cannot trigger an automatic assignment.

## Acceptance criteria
- **Given** an editor accepts a valid priority, **When** the change is saved, **Then** the selected priority appears.
- **Given** a configured field receives a valid result, **When** the authorized trigger fires, **Then** only that field updates.
- **Given** the user edits while generation runs, **When** the result arrives, **Then** their newer value is preserved.
