# PRD-292: Workflow providers use scoped triggers and explicit write actions

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-325](PRD-325-r3-automation-trigger.md), [PRD-326](PRD-326-r3-automation-scope.md), [PRD-189](PRD-189-developer-authorization.md), [PRD-190](PRD-190-webhook-delivery.md), [PRD-371](PRD-371-r4-webhook-connections-obey-trigger-and-action-scope.md)

## Context
A connector can receive events and submit changes. Duplicate callbacks can create loops.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/12580135233559-Intro-to-the-App-Center). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Zapier and Make can consume permitted task events and request explicit task creation, field updates or comments under current grants and plan gates. Apply task validation, event identity, loop limits and action metering where a local rule runs. Require review for concurrent edits to the same field. Disallow implicit deletion or echoing a write back to its originating action.

## Consequences
A rejected callback makes no partial task.

## Acceptance criteria
- **Given** a granted creation is delivered twice, **When** the destination is inspected, **Then** one task exists.
- **Given** a newer manual edit conflicts, **When** an update arrives, **Then** the field waits for reconciliation.
- **Given** the payload requests deletion, **When** the action is evaluated, **Then** no task is removed.
