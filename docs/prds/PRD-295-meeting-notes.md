# PRD-295: Meeting notes require consent and a restricted destination

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-059](../features/FEAT-059-ai-productivity.md)
- **Related:** [PRD-186](PRD-186-syncup-capacity.md), [PRD-187](PRD-187-recorded-clips.md), [PRD-194](PRD-194-assistant-access.md), [PRD-195](PRD-195-credit-pool.md), supersedes [PRD-197](PRD-197-assisted-content.md)

## Context
Attendance alone does not grant transcript access. Notes may contain sensitive decisions. This decision supersedes [PRD-197](PRD-197-assisted-content.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/28928137493015-Use-AI-Notetaker-to-take-notes-and-record-meetings). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Only a host can admit the Notetaker with recording consent from every participant. Pause for late arrivals and stop when consent is withdrawn. Deliver a draft summary, decisions and proposed action items only to authorized participants with destination access. Store the transcript and notes under the meeting attachment's visibility and deletion lifecycle. Purge derived meeting material with its source. Creating action tasks requires a fresh confirmed action.

## Consequences
Notes do not grant recording access or automatically assign work.

## Acceptance criteria
- **Given** all attendees consent, **When** an authorized host opens the result, **Then** a restricted draft includes action items.
- **Given** a new participant enters, **When** consent is outstanding, **Then** no further content is captured.
- **Given** a nonparticipant holds an invitation, **When** they request the transcript, **Then** no content is disclosed.
