# PRD-162: Migration requires authorized source and destination access

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-040](../features/FEAT-040-data-import.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Teams may move existing projects into the Workspace. Source access and target rights are separate.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-040-data-import.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310834724247-Use-the-Spreadsheets-Importer) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Support Trello, Asana, Jira and ClickUp imports. Import only authorized source work into a permitted destination and report inaccessible or unsupported items without exposing hidden content.

## Consequences
A connector cannot bypass destination permissions.

## Acceptance criteria
- **Given** a permitted project, **When** the user confirms migration, **Then** supported work appears in the chosen destination.
- **Given** a source item is unsupported, **When** the report opens, **Then** the omission is identified.
- **Given** source access is revoked, **When** migration is attempted, **Then** protected content is not copied.
