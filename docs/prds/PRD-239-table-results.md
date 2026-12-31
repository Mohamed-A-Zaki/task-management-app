# PRD-239: Table calculations and exports share a readable snapshot

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-022](../features/FEAT-022-table.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-125](PRD-125-table-editing.md), [PRD-126](PRD-126-table-export.md)

## Context
Visible cells and exported rows can diverge after a permission change. Null is different from zero.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Compute totals on filtered readable rows, ignoring nulls and counting numeric zero. A completely empty numeric set displays no result. Export visible columns in displayed order across all matching pages or only checked matching rows when explicitly requested. Preserve Arabic, commas, quotes and line breaks. Revalidate at delivery and withhold the file on loss of export authority.

## Consequences
Selections cannot restore filtered or hidden data.

## Acceptance criteria
- **Given** values null, zero and six, **When** average is requested, **Then** the result is three.
- **Given** an Arabic title contains a comma and quote, **When** CSV is reopened, **Then** one cell retains the full title.
- **Given** export rights lapse before download, **When** the user follows the link, **Then** no file is delivered.
