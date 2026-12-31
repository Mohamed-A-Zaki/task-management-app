# PRD-192: Task email uses a connected sender account

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-303](PRD-303-threaded-feedback.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Correspondence can belong to a task. Task participation alone cannot authorize a mailbox.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-057-connected-tools.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/12580135233559-Intro-to-the-App-Center) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Connect Gmail or Outlook to send email from a task and retain the related conversation there. Require sender authorization and task access before sending.

## Consequences
A recipient does not automatically gain Workspace access.

## Acceptance criteria
- **Given** a connected sender, **When** they send from a task, **Then** the email is associated with that task.
- **Given** an external reply, **When** it reaches the linked thread, **Then** it appears with that conversation.
- **Given** the mailbox is disconnected, **When** a send is requested, **Then** no email is sent.
