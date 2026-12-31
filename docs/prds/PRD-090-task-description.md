# PRD-090: Tasks support optional rich descriptions

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md)

## Context
A short title identifies the work. Instructions may need supporting material.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/34958796358039-Task-fields-and-the-task-description) documents this behavior. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
A task can have a rich-text description with formatting, links, embedded content, images and file attachments.

## Consequences
Removing the description leaves the task intact.

## Acceptance criteria
- **Given** formatted instructions with a link, **When** you save and reopen the task, **Then** the formatting and link remain.
- **Given** an image, an embed and an attached file, **When** you reopen the saved description, **Then** all three remain available.
- **Given** an existing description, **When** you clear it and save, **Then** the task remains accessible with an empty description.
