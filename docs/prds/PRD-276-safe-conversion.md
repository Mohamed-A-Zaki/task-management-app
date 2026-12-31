# PRD-276: Private message conversion previews the destination audience

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-050](../features/FEAT-050-messaging.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-180](PRD-180-message-task.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-377](PRD-377-r4-external-writes-follow-destination-validation.md)

## Context
A task can be more public than the message that inspired it. A link alone should not copy private text.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/26425806391703-Create-or-connect-tasks-from-Chat-messages). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Preview destination visibility before converting. If anyone at the destination lacks source access, exclude the body, attachments, author and private title from automatic copying. Require an explicit new shareable title and confirmation. Keep a source reference only for authorized readers. Recheck audiences at commit and request confirmation again if they change.

## Consequences
Cancelling never publishes a task or alters the source.

## Acceptance criteria
- **Given** a private thread targets a public List, **When** the user supplies a safe title and confirms, **Then** only that title is published.
- **Given** the audience changes after preview, **When** the user submits, **Then** a new preview is required.
- **Given** a reader lacks thread access, **When** they open the task, **Then** no source snippet or link is exposed.
