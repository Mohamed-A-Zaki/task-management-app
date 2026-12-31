# PRD-291: Zoom links keep meeting authority with the organizer

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-186](PRD-186-syncup-capacity.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
External calls have a separate host. A copied link must not imply recording consent.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6308446753815-Zoom-integration). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
An authorized host can create a Zoom meeting from a task or attach an existing authorized meeting. Reflect host-confirmed reschedules and cancellations on the reference. Offer joining only to permitted readers under the provider's admission rules. Unlinking does not cancel the meeting. Never import recordings automatically.

## Consequences
A task change does not silently reschedule the host's meeting.

## Acceptance criteria
- **Given** a host moves a meeting, **When** the task refreshes, **Then** the new time appears.
- **Given** the link is removed, **When** the host checks Zoom, **Then** the meeting still exists.
- **Given** the provider cancels the meeting, **When** a reader opens the task, **Then** joining is unavailable.
