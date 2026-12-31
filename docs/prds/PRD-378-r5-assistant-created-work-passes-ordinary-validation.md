# PRD-378: Assistant-created work passes ordinary validation

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R5
- **Feature:** [FEAT-059](../features/FEAT-059-ai-productivity.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-196](PRD-196-task-suggestions.md), supersedes [PRD-219](PRD-219-creation-validation.md) for R5

## Context
Ordinary Lists allow rapid capture. Required fields add conditions for certain destinations.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Validate accepted AI creation requests against current creation authority, destination, type, title and required values. Report rejected items without saving partial work.

## Consequences
An accepted suggestion can still fail if its destination changes.

## Acceptance criteria
- **Given** a valid suggested subtask, **When** an authorized editor accepts it, **Then** it is created.
- **Given** a mandatory checkbox is false, **When** validation runs, **Then** the answer counts.
- **Given** rights lapse before confirmation, **When** the assistant creates work, **Then** no task is saved.
