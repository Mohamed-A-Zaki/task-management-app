# PRD-317: Space tools are independently enabled within release scope

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-082](PRD-082-clickapp-administration.md), [PRD-318](PRD-318-r1-tool-deactivation.md), [PRD-222](PRD-222-effort-estimates.md), supersedes [PRD-083](PRD-083-space-tools.md) for R1

## Context
A team may want estimates without logging actual work. Each Space needs its own settings.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Authorized managers control released tools independently per Space. Include Priorities, Tags and Time Estimates in beta. Unreleased tools cannot be enabled. Time Estimates record planned effort only.

## Consequences
Enabling planned effort leaves actual time recording outside beta.

## Acceptance criteria
- **Given** two Spaces with an available tool disabled, **When** an authorized Admin enables it in one, **Then** the other remains unchanged.
- **Given** a beta Space, **When** a manager enables estimates, **Then** planned effort can be entered without a running timer.
- **Given** a tool has not shipped, **When** activation is requested, **Then** it remains unavailable.
