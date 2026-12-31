# PRD-376: Automated task writes enforce current field rules

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-048](../features/FEAT-048-automation-rules.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-347](PRD-347-r2-field-enforcement.md), [PRD-325](PRD-325-r3-automation-trigger.md), supersedes [PRD-219](PRD-219-creation-validation.md), [PRD-254](PRD-254-field-enforcement.md) for R3

## Context
Ordinary Lists allow rapid capture. Required fields add conditions for certain destinations.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Validate creation after defaults and check closure against current destination requirements for every automated path. Report invalid items without creating or closing them.

## Consequences
Automatic changes cannot bypass the human completion checks.

## Acceptance criteria
- **Given** all required defaults exist, **When** automation creates work, **Then** one valid item appears.
- **Given** an explicit false is supplied, **When** a mandatory checkbox is validated, **Then** it counts as present.
- **Given** an older item lacks a required value, **When** automation closes it, **Then** it remains open.
