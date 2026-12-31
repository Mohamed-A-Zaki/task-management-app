# PRD-368: Successful automation actions use monthly UTC allowances

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-049](../features/FEAT-049-run-history.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-346](PRD-346-r2-usage-windows.md), [PRD-178](PRD-178-action-metering.md), supersedes [PRD-143](PRD-143-usage-allowances.md), [PRD-252](PRD-252-usage-windows.md) for R3

## Context
Automation, AI and API consumption have different units. The tier order is Free, Core, Business, Enterprise.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Workspace allowances for Free, Core, Business and Enterprise are respectively 100, 1000, 10000 and 250000 successful actions per month. Reset at 00:00 UTC on day one without rollover.

## Consequences
Retry attempts do not multiply successful action charges.

## Acceptance criteria
- **Given** a Free Workspace has used 99 actions, **When** one succeeds, **Then** 100 are used.
- **Given** a new UTC month begins, **When** usage is inspected, **Then** only the new allowance applies.
- **Given** a Business Workspace has used 10000, **When** another action is requested, **Then** it pauses.
