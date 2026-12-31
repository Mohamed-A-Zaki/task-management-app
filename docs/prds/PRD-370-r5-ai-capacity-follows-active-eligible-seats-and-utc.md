# PRD-370: AI capacity follows active eligible seats and UTC months

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R5
- **Feature:** [FEAT-058](../features/FEAT-058-assistant-and-credits.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-346](PRD-346-r2-usage-windows.md), [PRD-195](PRD-195-credit-pool.md), supersedes [PRD-143](PRD-143-usage-allowances.md), [PRD-252](PRD-252-usage-windows.md) for R5

## Context
Automation, AI and API consumption have different units. The tier order is Free, Core, Business, Enterprise.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Monthly pooled credits per active non-Guest seat are 0, 500, 1500 and 3000 for Free, Core, Business and Enterprise respectively. Reset on the first day at 00:00 UTC. On seat or tier change subtract prior usage from recalculated capacity with a floor of zero.

## Consequences
An additional Guest cannot increase the pool.

## Acceptance criteria
- **Given** two Business seats, **When** a new month starts, **Then** the pool receives 3000 credits.
- **Given** a seat is removed after spending above the new allocation, **When** the balance refreshes, **Then** it becomes zero.
- **Given** a Free user requests paid generation, **When** credits are checked, **Then** no use starts.
