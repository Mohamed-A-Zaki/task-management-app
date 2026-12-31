# PRD-275: Chat messages preserve thread context after changes

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-050](../features/FEAT-050-messaging.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-180](PRD-180-message-task.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Editing an announcement must not impersonate the author. Removing a root should not erase other authors' work.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/30092637130263-Edit-or-delete-messages). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Current participants can reply, react, mention eligible readers and track unread state independently. Authors may edit or delete their own messages while eligible. Channel managers may pin and remove but never rewrite another person's message. Show edited state and a content-free marker for deleted roots with replies. Remove deleted bodies from pins and search.

## Consequences
Reading or deleting one message does not mark other participants' replies read.

## Acceptance criteria
- **Given** an author edits a pinned message, **When** readers reopen it, **Then** the edited content is marked.
- **Given** a root with replies is deleted, **When** the thread opens, **Then** only a marker and readable replies remain.
- **Given** a manager tries to rewrite another message, **When** the change is submitted, **Then** the original remains.
