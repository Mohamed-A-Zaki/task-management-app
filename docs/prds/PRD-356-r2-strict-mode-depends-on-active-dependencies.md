# PRD-356: Strict mode depends on active Dependencies

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-033](../features/FEAT-033-dependencies.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-332](PRD-332-r1-space-switches.md), [PRD-084](PRD-084-dependency-enforcement.md), [PRD-150](PRD-150-dependency-closure.md), supersedes [PRD-083](PRD-083-space-tools.md), [PRD-218](PRD-218-space-switches.md) for R2

## Context
Different teams use different planning methods. One Space may need time tracking while another does not.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
An authorized manager controls Dependencies and Strict Dependencies independently per Space within entitlement. Keep the strict preference dormant while its parent tool is off. An unresolved chain blocks disabling Dependencies.

## Consequences
Disabling the parent tool cannot silently enable strict closure.

## Acceptance criteria
- **Given** strict mode in one Space, **When** another Space opens, **Then** its setting is unchanged.
- **Given** Dependencies disabled, **When** strict activation is attempted, **Then** it stays dormant.
- **Given** an unfinished chain remains, **When** deactivation is requested, **Then** Dependencies stays active.
