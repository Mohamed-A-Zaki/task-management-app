# PRD-181: Long-form Posts retain the channel audience

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-051](../features/FEAT-051-posts.md)
- **Related:** [PRD-274](PRD-274-conversation-access.md)

## Context
Announcements need a durable place outside fast discussion. Readers may follow several channels.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-051-posts.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/36164603633175-Use-Posts-on-the-mobile-app) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized authors publish long-form Posts to a channel. Readers can revisit Posts from followed channels while their channel access remains valid.

## Consequences
Following a channel does not bypass its visibility rules.

## Acceptance criteria
- **Given** a new announcement, **When** an eligible follower opens Posts, **Then** the announcement is available.
- **Given** two followed channels, **When** the reader filters by channel, **Then** only the selected channel's Posts appear.
- **Given** a former participant, **When** they reopen a private Post, **Then** the content is unavailable.
