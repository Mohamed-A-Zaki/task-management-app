# PRD-120: List results honor scope and combined filters

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-019](../features/FEAT-019-list-and-filters.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-308](PRD-308-r1-primary-list-access.md)

## Context
Work spans nested locations. A broad query must preserve private boundaries.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-019-list-and-filters.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6308875427223-Use-filters-to-search-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
List views support Workspace-wide Everything, Space, Folder and List scopes. Search, Me mode, AND or OR filters with up to two nested groups, grouping, multiple sort keys and column visibility apply to accessible tasks. Interactions must remain usable with 10,000 tasks.

## Consequences
Hidden columns do not change matching records.

## Acceptance criteria
- **Given** two matching tasks tied on priority, **When** a secondary date sort applies, **Then** the earlier date sorts first in ascending order.
- **Given** 10,000 tasks, **When** two nested filter groups are applied, **Then** matching rows remain searchable and sortable.
- **Given** private results and a third nested group, **When** a user attempts to extend the query, **Then** the unsupported group is rejected and private rows stay hidden.
