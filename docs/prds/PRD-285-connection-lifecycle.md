# PRD-285: Connections require active grants at both ends

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-189](PRD-189-developer-authorization.md), [PRD-191](PRD-191-calendar-connection.md), [PRD-192](PRD-192-task-email.md), [PRD-329](PRD-329-r1-access-recheck.md), supersedes [PRD-193](PRD-193-tool-connections.md)

## Context
Provider accounts and Workspace roles can change independently. A connector cannot delegate another person's authority. This decision supersedes [PRD-193](PRD-193-tool-connections.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/12580135233559-Intro-to-the-App-Center). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Google Drive, Dropbox, OneDrive, Slack, Microsoft Teams, GitHub, GitLab, Figma, Zoom, Zapier and Make use a named connection with explicit provider account, Workspace and allowed actions. Apply the same lifecycle to Calendar and email. Show pending, current, failed or disconnected status. Deduplicate retries by provider event and destination. On revocation stop queued work and clear restricted previews. Require renewed consent to resume and reconcile existing links before retrying. Do not delete source objects on disconnect.

## Consequences
A failure remains visible to the connection owner without revealing provider secrets.

## Acceptance criteria
- **Given** a permitted connection succeeds, **When** a repeated event arrives, **Then** one destination result exists.
- **Given** a remote item is deleted, **When** its reference refreshes, **Then** only an unavailable marker remains.
- **Given** a provider grant ends, **When** a queued operation runs, **Then** no new content is transferred.
