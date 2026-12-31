# PRD-325: Location triggers evaluate conditions before actions

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-048](../features/FEAT-048-automation-rules.md)
- **Related:** [PRD-323](PRD-323-r2-plan-access.md), supersedes [PRD-175](PRD-175-automation-trigger.md) for R3

## Context
Teams repeat routine work. Different locations need different rules.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
A Space, Folder or List rule combines a trigger, conditions and actions. Triggers include creation, changes to status, priority, assignee or field, due date arrival, comments, Form submissions and schedules. Evaluate conditions before running actions.

## Consequences
One false required condition prevents all actions.

## Acceptance criteria
- **Given** a matching Form submission, **When** all conditions pass, **Then** configured actions run.
- **Given** a due date outside the location, **When** the rule evaluates, **Then** no action runs.
- **Given** one false condition, **When** a matching comment arrives, **Then** all actions are skipped.
