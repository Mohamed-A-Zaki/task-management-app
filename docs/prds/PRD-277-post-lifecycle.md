# PRD-277: Channel announcements remain under channel moderation

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-051](../features/FEAT-051-posts.md)
- **Related:** [PRD-181](PRD-181-channel-posts.md), [PRD-340](PRD-340-r1-event-routing.md)

## Context
Long-form announcements can be corrected or withdrawn. A following relationship cannot override access.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/36164603633175-Use-Posts-on-the-mobile-app). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Channel managers and current participants with posting rights can author Posts. Only the author edits. Authors and channel managers may withdraw. Readers with comment rights can reply. Notify eligible followers on publication under comment preferences and route mentions separately with deduplication. Withdrawal removes the Post, replies and previews from reader surfaces.

## Consequences
Following a channel does not restore withdrawn material.

## Acceptance criteria
- **Given** a permitted author publishes, **When** an eligible follower opens the notice, **Then** the announcement appears.
- **Given** a manager withdraws a Post, **When** its old link is opened, **Then** no body or comments are shown.
- **Given** a participant loses access before publication, **When** scheduled delivery runs, **Then** nothing is sent to that person.
