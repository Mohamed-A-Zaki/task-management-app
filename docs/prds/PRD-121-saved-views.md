# PRD-121: Saved views preserve presentation independently of access

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-019](../features/FEAT-019-list-and-filters.md)
- **Related:** [PRD-087](PRD-087-required-views.md), [PRD-088](PRD-088-opening-view.md)

## Context
Teams reuse layouts. Individuals also need personal views.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-019-list-and-filters.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6308875427223-Use-filters-to-search-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Save filters, grouping, sorting and visible columns together. Private views are personal, shared views follow location access, protected views restrict shared changes and defaults follow [PRD-088](PRD-088-opening-view.md).

## Consequences
Opening a saved layout always reevaluates current access.

## Acceptance criteria
- **Given** a saved shared layout, **When** a colleague opens it, **Then** the saved grouping and filters apply.
- **Given** a protected view, **When** a viewer without settings rights changes presentation, **Then** the shared configuration stays intact.
- **Given** a private layout, **When** another member searches for it, **Then** it is absent.
