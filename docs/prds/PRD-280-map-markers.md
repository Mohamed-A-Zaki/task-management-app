# PRD-280: Geographic results use one explicitly selected Location field

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-053](../features/FEAT-053-mind-maps-and-maps.md)
- **Related:** [PRD-144](PRD-144-field-scope.md), [PRD-185](PRD-185-location-map.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Several addresses can belong to one task. Nearby hidden work must not affect counts.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310294337815-Create-and-share-a-Map-view). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Select one available Location field per Map. Require a choice when several exist. Exclude empty or unresolvable values from markers and offer correction to authorized editors. Group coincident visible points, counting distinct readable tasks only. Refresh on field or permission changes.

## Consequences
A location correction never edits a different address field.

## Acceptance criteria
- **Given** two readable tasks share a point, **When** the marker opens, **Then** both tasks appear once.
- **Given** one is hidden, **When** the point refreshes, **Then** only one is counted.
- **Given** an address cannot be located, **When** the Map opens, **Then** no invented coordinate is shown.
