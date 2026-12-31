# PRD-360: Blockers follow completion and reopening

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-033](../features/FEAT-033-dependencies.md)
- **Related:** [PRD-319](PRD-319-r1-completion-effects.md), [PRD-336](PRD-336-r1-state-reopening.md), [PRD-256](PRD-256-dependency-races.md), supersedes [PRD-100](PRD-100-completion-effects.md), [PRD-225](PRD-225-state-reopening.md) for R2

## Context
Completed work can still need attention from another team. Teams need to distinguish this work from tasks they have closed.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Done and Closed tasks stop blocking. Reopening restores applicable blocking links without undoing downstream status changes.

## Consequences
Downstream history remains unchanged when earlier work reopens.

## Acceptance criteria
- **Given** one blocker remains, **When** it becomes Done, **Then** the dependent clears.
- **Given** two blockers exist, **When** one closes, **Then** the other still blocks.
- **Given** a blocker reopens after downstream completion, **When** the link is evaluated, **Then** downstream status remains unchanged.
