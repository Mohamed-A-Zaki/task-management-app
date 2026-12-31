# PRD-287: Task correspondence deduplicates replies within the authorized thread

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-192](PRD-192-task-email.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Email recipients can be external. A repeated provider notice must not create multiple comments.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6303747270807-Use-Email-in-ClickUp). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Gmail and Outlook send only explicitly composed mail after recipient and attachment preview. Match inbound replies by connected mailbox, provider thread and message identity. Append one copy to the linked task under current rights. Leave unmatched mail in the mailbox. Never forward internal comments automatically. Keep delivered history when disconnected and stop new transfers. An uncertain send requires confirmation of its provider outcome before retry.

## Consequences
A matching subject alone cannot route private mail.

## Acceptance criteria
- **Given** one reply arrives twice, **When** the task refreshes, **Then** one entry appears.
- **Given** an identical subject belongs to another thread, **When** mail is received, **Then** the task is unchanged.
- **Given** the sender loses task access, **When** a queued send runs, **Then** no email leaves.
