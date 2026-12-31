# PRD-359: Sprint Points become available with Sprint planning

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-045](../features/FEAT-045-sprints.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-332](PRD-332-r1-space-switches.md), [PRD-268](PRD-268-sprint-estimation.md), supersedes [PRD-083](PRD-083-space-tools.md), [PRD-218](PRD-218-space-switches.md) for R3

## Context
Different teams use different planning methods. One Space may need time tracking while another does not.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Enable Sprints and Sprint Points per Space once released. Active Sprints block disabling Sprints. An allocation in progress blocks disabling points. Preserve saved points for authorized reuse.

## Consequences
Sprint planning remains separate from entering personal time estimates.

## Acceptance criteria
- **Given** one Space enables points, **When** a second Space is checked, **Then** its setting remains unchanged.
- **Given** an active Sprint exists, **When** Sprints are disabled, **Then** deactivation is refused.
- **Given** stored points remain after disabling, **When** an authorized user reactivates, **Then** saved values return.
