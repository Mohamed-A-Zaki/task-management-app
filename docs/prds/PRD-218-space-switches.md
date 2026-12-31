# PRD-218: Strict blocking is an independent Space setting under Dependencies

- **Status:** Superseded by [PRD-332](PRD-332-r1-space-switches.md)
- **Release successors:** R1 [PRD-332](PRD-332-r1-space-switches.md), R2 [PRD-356](PRD-356-r2-strict-mode-depends-on-active-dependencies.md), R2 [PRD-357](PRD-357-r2-placement-settings-retain-secondary-list-data.md), R3 [PRD-358](PRD-358-r3-time-tracking-cannot-stop-a-running-timer-through.md), R3 [PRD-359](PRD-359-r3-sprint-points-become-available-with-sprint-planning.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-082](PRD-082-clickapp-administration.md), [PRD-083](PRD-083-space-tools.md), [PRD-084](PRD-084-dependency-enforcement.md), [PRD-085](PRD-085-tool-deactivation.md), [PRD-150](PRD-150-dependency-closure.md), [PRD-153](PRD-153-secondary-lists.md)

## Context
Tool data can persist after a feature is disabled. Live operations require protection.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309958824727-Tasks-in-Multiple-Lists). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Expose Strict Dependencies per Space only while Dependencies is enabled. Keep its saved preference dormant when Dependencies is off. Active work means a running timer, active Sprint, unresolved blocking chain or in-flight edit, move, allocation or placement for its tool. Block deactivation until completion. Saved priorities, tags, estimates, points and secondary placements persist inactive and return after access checks.

## Consequences
The local retention rule overrides destructive removal of secondary placements.

## Acceptance criteria
- **Given** strict mode in one of two Spaces, **When** a blocked closure is requested, **Then** only the strict Space refuses confirmation.
- **Given** a timer or unresolved blocker remains, **When** the corresponding tool is disabled, **Then** deactivation is refused.
- **Given** only saved placements remain, **When** Multiple Lists is disabled then re-enabled, **Then** permitted placements reappear without new access.
