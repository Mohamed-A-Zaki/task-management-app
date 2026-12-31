# PRD-235: Large views have measurable interaction targets

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-019](../features/FEAT-019-list-and-filters.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-120](PRD-120-list-query.md), [PRD-121](PRD-121-saved-views.md)

## Context
A vague speed requirement cannot be verified. Arabic and English datasets need equivalent checks.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6308875427223-Use-filters-to-search-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
For 10,000 tasks across ten Lists, half Arabic and half English with private rows and equal sort values, measure 100 warm interactions per operation on a four-core 8 GB laptop at 20 Mbps and 50 ms round trip. At the 95th percentile show usable filtered, sorted or grouped results within one second. Search service time must be under 500 ms. Use stable task identity to break ties. Apply the same scoped filters and permission checks across supported views before paging.

## Consequences
Each visible task appears once per group across pages.

## Acceptance criteria
- **Given** a grouped result spans pages, **When** all pages are collected, **Then** no matching ID is skipped or duplicated within its group.
- **Given** a third filter nesting is added, **When** the user saves, **Then** the existing two levels remain.
- **Given** a search reaches 500 ms at percentile 95 or discloses a hidden count, **When** the release is assessed, **Then** the check fails.
