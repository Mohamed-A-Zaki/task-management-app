# PRD-289: Chat integrations publish only approved updates

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-180](PRD-180-message-task.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
A channel can have a wider audience than a task. Copying messages requires deliberate intent.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6304968094615-Use-Slack-actions). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Slack and Microsoft Teams support selected task notifications to a confirmed channel and explicit message-to-task conversion. Require posting rights and destination preview. Use a neutral access-checked link for broader audiences. Do not mirror subsequent message edits or deletions into a task. Stop if the channel is deleted, private access changes or the grant fails.

## Consequences
Replaying a provider notice cannot create another task.

## Acceptance criteria
- **Given** an authorized message conversion is retried, **When** the task opens, **Then** one task exists.
- **Given** the original message is edited, **When** the linked task is checked, **Then** the task remains unchanged.
- **Given** the selected channel is no longer authorized, **When** an update occurs, **Then** nothing is posted.
