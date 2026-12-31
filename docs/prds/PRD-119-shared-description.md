# PRD-119: Task descriptions support joint editing

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-018](../features/FEAT-018-live-activity.md)
- **Related:** [PRD-090](PRD-090-task-description.md), [PRD-054](PRD-054-permission-levels.md)

## Context
A description can contain independent contributions. Replacing the whole document loses work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-018-live-activity.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/20480816374423-Teamwork-best-practices) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized editors can work simultaneously in the same rich description. Nonoverlapping edits are preserved together and visible to current readers.

## Consequences
The ordinary field replacement rule excludes descriptions.

## Acceptance criteria
- **Given** two editors, **When** they edit separate paragraphs, **Then** both edits appear.
- **Given** a reader joins mid-edit, **When** the description opens, **Then** the current shared text appears.
- **Given** a view-only participant, **When** they attempt an edit, **Then** shared content stays unchanged.
