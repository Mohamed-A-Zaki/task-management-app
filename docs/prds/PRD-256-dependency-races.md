# PRD-256: Blocking state follows the current graph at commit

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-033](../features/FEAT-033-dependencies.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-084](PRD-084-dependency-enforcement.md), [PRD-319](PRD-319-r1-completion-effects.md), [PRD-149](PRD-149-dependency-cycle.md), [PRD-150](PRD-150-dependency-closure.md), [PRD-332](PRD-332-r1-space-switches.md), [PRD-336](PRD-336-r1-state-reopening.md), [PRD-360](PRD-360-r2-blockers-follow-completion-and-reopening.md), [PRD-356](PRD-356-r2-strict-mode-depends-on-active-dependencies.md), [PRD-357](PRD-357-r2-placement-settings-retain-secondary-list-data.md)

## Context
Concurrent edits may each appear valid alone. Hidden blockers still affect completion.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6304547785367-Rescheduling-dependencies). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Validate the complete resulting graph at acceptance. Reject the later edge of any cycle. Mark Done and Closed sources satisfied, restoring blocking on reopen without undoing completed work. For a hidden dependency or relationship on a readable item show only an unavailable placeholder with no identifier, title, schedule or target link. Keep direct lookup indistinguishable from missing. Date changes follow explicit scheduling consent.

## Consequences
Strict blocking cannot be bypassed by hiding a blocker.

## Acceptance criteria
- **Given** opposite edges arrive together, **When** both edits finish, **Then** only one survives.
- **Given** a hidden blocker remains under strict mode, **When** completion is requested, **Then** closure is denied without private details.
- **Given** the blocker reaches Done then reopens, **When** the dependent is still open, **Then** blocking resumes without a silent date shift.
