# PRD-171: Sprint reporting separates remaining work from throughput

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-045](../features/FEAT-045-sprints.md)
- **Related:** [PRD-323](PRD-323-r2-plan-access.md), [PRD-365](PRD-365-r3-planning-entitlements-inherit-lower-tiers.md)

## Context
Teams compare commitments across iterations. Changes in scope can distort completion totals.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-045-sprints.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/40976121279639-How-to-set-up-Sprint-planning-for-Agile-teams) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Business and higher plans provide Burndown for remaining work, Burnup for completed work against scope, Velocity across Sprints and Cumulative Flow by stage. Respect current visibility.

## Consequences
The same accessible work drives all four reports.

## Acceptance criteria
- **Given** a completed task, **When** the reports refresh, **Then** remaining work falls and completed work rises.
- **Given** a newly added task, **When** Burnup refreshes, **Then** scope increases without a completion.
- **Given** an inaccessible item, **When** a reader opens a report, **Then** it contributes no private detail.
