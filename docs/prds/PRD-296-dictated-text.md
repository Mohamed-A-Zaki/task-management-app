# PRD-296: Dictation produces a private editable draft

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-059](../features/FEAT-059-ai-productivity.md)
- **Related:** [PRD-194](PRD-194-assistant-access.md), [PRD-195](PRD-195-credit-pool.md), [PRD-329](PRD-329-r1-access-recheck.md), [PRD-374](PRD-374-r5-assistant-responses-recheck-permissions-at-delivery.md)

## Context
A speaker may need to correct recognition errors. Speech should not be posted without review.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/39485602120087-What-is-Talk-to-Text). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Transcribe only user-supplied speech during explicit capture. Stop on cancellation, discard undelivered audio and let the user review recognized text before inserting into an authorized destination. Recheck rights before insertion. Never send on transcription alone.

## Consequences
Rejected dictation leaves shared content unchanged.

## Acceptance criteria
- **Given** a recording ends, **When** the user reviews text, **Then** the transcript is editable privately.
- **Given** the user cancels capture, **When** the draft closes, **Then** no audio is retained for publication.
- **Given** write access is lost, **When** insertion is attempted, **Then** the destination stays unchanged.
