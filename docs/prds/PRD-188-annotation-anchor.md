# PRD-188: Proofing comments identify a point on an image or PDF

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-055](../features/FEAT-055-proofing.md)
- **Related:** [PRD-303](PRD-303-threaded-feedback.md), [PRD-117](PRD-117-attachment-scan.md)

## Context
A general comment can be ambiguous. Reviewers need to locate the exact detail.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-055-proofing.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6325985679383-Annotate-images-videos-and-PDFs-with-Proofing) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A commenter can attach feedback to a point on an accessible image or a specific page and point of a PDF. Reopening the annotation restores that location.

## Consequences
Reading a comment cannot bypass file access.

## Acceptance criteria
- **Given** an image annotation, **When** a reader selects the comment, **Then** the marked point appears.
- **Given** the same coordinates on two PDF pages, **When** a page two comment opens, **Then** only page two is targeted.
- **Given** file access is revoked, **When** the annotation is requested, **Then** no preview is disclosed.
