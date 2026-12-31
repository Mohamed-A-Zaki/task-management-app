# PRD-096: Task tags are shared within a Space

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-333](PRD-333-r1-creation-validation.md)

## Context
Teams reuse labels across Lists. Different Spaces may use the same words independently.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/6304056754583-Intro-to-tags) documents this behavior. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
A task tag belongs to a Space and can be reused across its Lists. It is not automatically available in other Spaces.

## Consequences
Matching tag names in different Spaces do not imply a shared tag.

## Acceptance criteria
- **Given** a tag in one List, **When** you apply it in another List of the same Space, **Then** the existing tag is reused.
- **Given** two Folders in one Space, **When** you look up the tag in either Folder's List, **Then** the same tag is available.
- **Given** a tag unique to another Space, **When** you open the current Space's tag picker, **Then** the foreign tag is absent.
