# PRD-231: Scheduled comments are private until successful publication

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-016](../features/FEAT-016-task-discussions.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-303](PRD-303-threaded-feedback.md), [PRD-320](PRD-320-r1-event-delivery.md)

## Context
Authors may change their mind. Publication rights can expire while waiting.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/33641615889303-Schedule-comments-and-emails). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Authors can edit or cancel their own scheduled comments before the scheduled instant. At that instant recheck comment rights, thread existence, mentions and attachments. Publish once or return a failed private draft with its reason. After publication author edit and deletion rights apply, and a full manager can delete but never impersonate the author.

## Consequences
Cancelled or rejected work produces no public event.

## Acceptance criteria
- **Given** a changed draft, **When** the time arrives, **Then** the latest text appears once.
- **Given** the author cancels before dispatch, **When** the due time passes, **Then** no notice is sent.
- **Given** the parent disappears or the author loses access, **When** delivery runs, **Then** no comment is published.
