# PRD-154: Nested pages support collaborative block editing

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-036](../features/FEAT-036-collaborative-docs.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Knowledge often spans multiple pages. Editors need to see concurrent changes.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-036-collaborative-docs.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/14235667017495-Docs-Hub) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Docs support nested pages, blocks, slash commands, collaborator cursors, inline text comments, tags and task links. Editing follows document access and a task link preserves task permissions.

## Consequences
A comment does not require permission to rewrite the page.

## Acceptance criteria
- **Given** two editors, **When** they edit different blocks, **Then** both contributions appear.
- **Given** comment access, **When** a reader comments on selected text, **Then** the underlying text is unchanged.
- **Given** a private task link, **When** a reader lacks task access, **Then** no protected task details appear.
