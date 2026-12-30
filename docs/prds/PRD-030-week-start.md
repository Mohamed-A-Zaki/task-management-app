# PRD-030: Calendar weeks can start on Saturday, Sunday or Monday

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-026](PRD-026-personal-timezone.md), [PRD-029](PRD-029-date-format.md)

## Context
Workweeks differ across teams. The user requested Saturday alongside the two documented options.

## Options offered and your choice
**Question:** Should the ten profile decisions include Saturday alongside the [documented Sunday and Monday options](https://help.clickup.com/hc/en-us/articles/6311968998167-My-Settings)?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve and write the files with Saturday added for teams whose week starts on Saturday | Yes | Yes |
| B | Approve and write the files with Sunday and Monday only, as in ClickUp | | |
| C | Change something else | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Each user can select Saturday, Sunday or Monday as the first day of their calendar week.

## Consequences
Changing the first column changes the week layout without moving scheduled work.

## Acceptance criteria
- **Given** a calendar week, **When** Saturday is selected, **Then** Saturday is first and Friday is last.
- **Given** a calendar week, **When** Sunday is selected, **Then** Sunday is first and Saturday is last.
- **Given** a week spanning two months, **When** Monday is selected, **Then** Monday is first and each task retains its date.
- **Given** a saved start day, **When** the user cancels a change, **Then** the saved start day remains in effect.
