# PRD-197: Generated meeting notes and media stay within the source audience

- **Status:** Superseded by [PRD-295](PRD-295-meeting-notes.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-059](../features/FEAT-059-ai-productivity.md)
- **Related:** [PRD-186](PRD-186-syncup-capacity.md), [PRD-194](PRD-194-assistant-access.md), [PRD-195](PRD-195-credit-pool.md)

## Context
Meetings and dictation can contain sensitive details. Derived content needs the same boundaries.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-059-ai-productivity.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/18450100382871-What-are-AI-Fields) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Offer meeting notes from permitted meeting content, speech-to-text for user-provided speech and image generation from authorized prompts. Use the shared credit rules and keep outputs within the requesting user's authorized context.

## Consequences
Creating an output does not publish it to a channel.

## Acceptance criteria
- **Given** a permitted meeting, **When** the participant requests notes, **Then** a draft summary is produced.
- **Given** a user dictates text, **When** transcription completes, **Then** editable text is returned.
- **Given** a restricted meeting, **When** a nonparticipant without access asks for notes, **Then** no meeting content is disclosed.
