# PRD-375: Destination fields apply after defaults and mapping

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-031](../features/FEAT-031-field-definitions.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-335](PRD-335-r1-task-copy.md), [PRD-337](PRD-337-r1-subtree-move.md), [PRD-339](PRD-339-r1-merge-work.md), [PRD-145](PRD-145-required-fields-by-type.md), [PRD-347](PRD-347-r2-field-enforcement.md), supersedes [PRD-219](PRD-219-creation-validation.md), [PRD-224](PRD-224-task-copy.md), [PRD-226](PRD-226-subtree-move.md), [PRD-229](PRD-229-merge-work.md) for R2

## Context
Ordinary Lists allow rapid capture. Required fields add conditions for certain destinations.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Validate applicable required values after mapping and defaults across manual, bulk, import, template, form, copy, conversion, recurrence and subtree operations. Preserve explicit false. Reject incompatible merge types and prevent partial copies or moves. Newly required values do not erase prior work.

## Consequences
A rejected branch cannot leave partially converted children.

## Acceptance criteria
- **Given** an explicit false is supplied, **When** a required checkbox is checked for presence, **Then** it counts.
- **Given** a child lacks a required value, **When** the branch moves, **Then** the whole branch stays put.
- **Given** an incompatible merge or missing required import value, **When** validation runs, **Then** the invalid operation produces no partial task.
