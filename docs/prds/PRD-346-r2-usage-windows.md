# PRD-346: Usage windows remain independent of billing changes

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), supersedes [PRD-252](PRD-252-usage-windows.md) for R2

## Context
Different devices can use different timezones. A shared allowance needs a common clock.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Preserve consumption across changes to the active tier. Reject usage above the applicable allowance and show the next reset. Charge a logical use only once. Do not carry unused monthly units forward.

## Consequences
A tier change cannot replenish a spent allocation.

## Acceptance criteria
- **Given** one charge is retried, **When** the balance refreshes, **Then** it is counted once.
- **Given** a monthly window ends, **When** the next begins, **Then** unused units do not roll over.
- **Given** the new allowance is below prior usage, **When** another use is requested, **Then** it is refused.
