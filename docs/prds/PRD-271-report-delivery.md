# PRD-271: Reports recompute for the viewer at refresh and delivery

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-047](../features/FEAT-047-dashboards-and-reports.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-173](PRD-173-dashboard-visibility.md), [PRD-174](PRD-174-team-reports.md), [PRD-329](PRD-329-r1-access-recheck.md), [PRD-364](PRD-364-r3-workspace-reports-and-time-exports-enforce-current-rights.md)

## Context
A saved report may outlive a share. Assignment changes complicate attribution.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/31261465371159-Schedule-Dashboard-Reports). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owners, Admins and Members can create Dashboards. Refresh on open, filter or permission change and every minute while visible. Scheduled reports deliver a permission-checked link to current recipients at the configured local time, once per occurrence. Pulse shows current readable activity to eligible viewers only. Attribute completion to assignees at completion. Split intervals at reassignment and period boundaries. Merge overlapping intervals for the same task and status before summing.

## Consequences
An earlier snapshot cannot bypass revocation.

## Acceptance criteria
- **Given** a task is reassigned midway through a two-hour interval, **When** the report groups by assignee, **Then** each receives one hour.
- **Given** the same interval appears twice, **When** totals refresh, **Then** the duration counts once.
- **Given** a scheduled recipient loses access, **When** delivery runs, **Then** neither link nor preview is sent.
