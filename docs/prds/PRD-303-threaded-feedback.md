# PRD-303: Task feedback stays in its original thread

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-016](../features/FEAT-016-task-discussions.md)
- **Related:** [PRD-050](PRD-050-team-mentions.md), [PRD-054](PRD-054-permission-levels.md), [PRD-115](PRD-115-assigned-comments.md), [PRD-117](PRD-117-attachment-scan.md), [PRD-230](PRD-230-mention-sharing.md), [PRD-231](PRD-231-scheduled-comments.md), [PRD-232](PRD-232-comment-resolution.md), supersedes [PRD-114](PRD-114-comment-threads.md)

## Context
Discussion, notification and moderation have different rules. A reply should not lose its context. This decision supersedes [PRD-114](PRD-114-comment-threads.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309646134295-Intro-to-comments). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Current commenters may publish rich text, attach permitted files, react and reply on the original thread. Keep a content-free parent marker when a deleted root has readable replies. Apply the separate mention, scheduling, authorship and resolution decisions. Neither a reply nor a reaction grants access. Remove previews immediately when the task becomes inaccessible.

## Consequences
An edit to a root comment cannot rewrite another person's reply.

## Acceptance criteria
- **Given** a rich comment has two replies, **When** the author edits the root, **Then** both replies stay in that thread.
- **Given** a manager deletes the root, **When** readers reopen the thread, **Then** the marker preserves the replies without showing the removed text.
- **Given** a read-only visitor, **When** they react or reply, **Then** no contribution is saved.
