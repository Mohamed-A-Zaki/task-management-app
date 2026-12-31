# PRD-160: Reusable templates create independent work

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-039](../features/FEAT-039-template-library.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Common projects repeat across locations. Reuse should not give recipients access to source work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-039-template-library.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6326080034199-Find-a-template) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
The template library offers ready-made and reusable Task, List, Folder, Space, Doc, View and Checklist structures. Applying a template requires creation rights at the destination and creates an independent instance.

## Consequences
Later edits to the instance leave the source intact.

## Acceptance criteria
- **Given** a Task template, **When** an editor applies it twice, **Then** two independent tasks exist.
- **Given** a copied checklist, **When** one item changes, **Then** the template stays unchanged.
- **Given** a restricted destination, **When** a viewer applies a template, **Then** nothing is created.
