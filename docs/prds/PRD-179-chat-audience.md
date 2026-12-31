# PRD-179: Conversation membership determines message visibility

- **Status:** Superseded by [PRD-274](PRD-274-conversation-access.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-050](../features/FEAT-050-messaging.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-061](PRD-061-sharing-authority.md)

## Context
Some discussions concern a whole Space. Direct exchanges need a narrower audience.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-050-messaging.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/30090074843415-What-are-Channels) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Support public and private channels, channels linked to a Space or List, one-to-one messages and group direct messages. Restrict linked conversations to eligible location participants and direct messages to participants. Threads, mentions, reactions, pins, unread state and search respect that audience.

## Consequences
Mentioning an outsider never adds them to a private conversation.

## Acceptance criteria
- **Given** two participants, **When** one replies in a thread, **Then** the reply stays attached to the message.
- **Given** a pinned message, **When** one participant reads it, **Then** the other's unread state is unchanged.
- **Given** a nonparticipant, **When** they search a private thread, **Then** the thread is absent.
