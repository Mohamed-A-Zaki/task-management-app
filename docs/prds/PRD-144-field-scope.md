# PRD-144: Custom fields flow down the location hierarchy

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-031](../features/FEAT-031-field-definitions.md)
- **Related:** [PRD-086](PRD-086-status-inheritance.md), [PRD-054](PRD-054-permission-levels.md)

## Context
Teams reuse data definitions. A narrow field must stay local.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-031-field-definitions.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6303499162647-Custom-Field-types) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Define fields at Workspace, Space, Folder or List scope and inherit them downward. Supported kinds are short and long text, number, money, checkbox, date, dropdown, labels, people, email, phone, URL, rating, manual or automatic progress, files, relationship, rollup, formula and location.

## Consequences
An inherited field is available without recreating it in each child.

## Acceptance criteria
- **Given** a Space field, **When** a child List opens, **Then** the field is available.
- **Given** a field local to one List, **When** a sibling opens, **Then** it is absent.
- **Given** a number field, **When** an editor enters nonnumeric text, **Then** the invalid value is rejected.
