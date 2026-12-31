# PRD-282: Feedback stays attached to a file version and position

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-055](../features/FEAT-055-proofing.md)
- **Related:** [PRD-117](PRD-117-attachment-scan.md), [PRD-188](PRD-188-annotation-anchor.md), [PRD-232](PRD-232-comment-resolution.md)

## Context
Replacing a file can change coordinates. A video also needs a time position.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6325985679383-Annotate-images-videos-and-PDFs-with-Proofing). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
For readable images and PDFs preserve version, page where relevant and point. For a playable uploaded video support feedback at a timestamp and optional frame position within its duration. Apply assigned-comment resolution and reopening. Never transplant annotations to a replacement file. Hide prior comments if the old version is unavailable. This is review of supplied media only.

## Consequences
Reviewing an uploaded video does not provide video generation.

## Acceptance criteria
- **Given** a reader opens a video comment, **When** the original version is readable, **Then** playback seeks to the marked instant.
- **Given** a PDF is replaced, **When** the new version opens, **Then** no old mark is drawn on it.
- **Given** a timestamp is beyond the clip or the old grant is revoked, **When** the annotation is requested, **Then** no invalid preview appears.
