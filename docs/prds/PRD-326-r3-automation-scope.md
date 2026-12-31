# PRD-326: Automation actions stay within the rule location

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-048](../features/FEAT-048-automation-rules.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-324](PRD-324-r2-usage-allowances.md), supersedes [PRD-176](PRD-176-automation-scope.md) for R3

## Context
Automated work needs a recognizable actor. Rule authors may have broader access than the rule.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Use the Automation identity only within its rule location. It may change fields, assign work, create tasks or subtasks, move work, apply templates, notify or send email within scope.

## Consequences
A rule cannot borrow its creator's broader permissions.

## Acceptance criteria
- **Given** a permitted child List, **When** a rule creates a task, **Then** the actor is Automation.
- **Given** a destination outside scope, **When** a move runs, **Then** the task stays in place.
- **Given** the author has broader rights, **When** a rule targets restricted work outside its scope, **Then** no change occurs.
