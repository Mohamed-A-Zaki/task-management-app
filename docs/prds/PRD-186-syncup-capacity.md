# PRD-186: A SyncUp admits at most 50 participants

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-054](../features/FEAT-054-calls-and-recordings.md)
- **Related:** [PRD-274](PRD-274-conversation-access.md)

## Context
Conversation members may need live discussion. Calls have a capacity boundary.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-054-calls-and-recordings.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/27613433847063-What-are-SyncUps) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Eligible participants can join voice or video calls and share their screen. A call supports at most 50 simultaneous participants.

## Consequences
Leaving releases capacity without ending other participants' sessions.

## Acceptance criteria
- **Given** an eligible participant, **When** they join and share their screen, **Then** the call displays the shared screen.
- **Given** 49 participants, **When** one more joins, **Then** the count reaches 50.
- **Given** 50 participants, **When** another attempts to join, **Then** the count stays at 50.
