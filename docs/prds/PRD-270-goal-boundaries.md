# PRD-270: Goal calculations use explicit baselines and readable targets

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-046](../features/FEAT-046-goals.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-172](PRD-172-goal-progress.md)

## Context
Some targets decrease toward a goal. Incomplete visibility can reveal a hidden value through averages.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6325733579671-Create-a-Goal). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owners, Admins and Members may create Goals. For numeric or currency targets compute progress from initial value toward target in its stated direction and currency, clamped to zero through 100 percent. Reject identical start and target or mixed currency. Count unique Done or Closed tasks over currently linked tasks. Exclude removed links. Empty target sets have no percentage. Withhold a composite result when a required target is unreadable.

## Consequences
A restricted target cannot be inferred by subtraction.

## Acceptance criteria
- **Given** a target falls from 100 toward 60, **When** the current value reaches 80, **Then** progress is 50 percent.
- **Given** a goal has no measurable targets, **When** progress is requested, **Then** no percentage appears.
- **Given** a linked target is private, **When** the reader requests the mean, **Then** the restricted aggregate is unavailable.
