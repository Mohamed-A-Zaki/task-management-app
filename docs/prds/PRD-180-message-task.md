# PRD-180: A message can become a task in an authorized List

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-050](../features/FEAT-050-messaging.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-059](PRD-059-hidden-items.md), [PRD-377](PRD-377-r4-external-writes-follow-destination-validation.md)

## Context
A conversation may produce actionable work. The original thread still needs its privacy boundary.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-050-messaging.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/30090074843415-What-are-Channels) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A participant can create a task from a message after choosing a destination where they can create work and supplying a valid title. The original remains in the conversation and source links require conversation access.

## Consequences
Task visibility follows its primary List.

## Acceptance criteria
- **Given** a readable message and eligible List, **When** creation is confirmed, **Then** one task appears in that List.
- **Given** the original thread, **When** the task is edited, **Then** the message is unchanged.
- **Given** no creation rights, **When** the participant tries to create work, **Then** no task is created.
