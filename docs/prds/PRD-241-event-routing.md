# PRD-241: Each event has explicit eligible recipients

- **Status:** Superseded by [PRD-340](PRD-340-r1-event-routing.md)
- **Release successors:** R1 [PRD-340](PRD-340-r1-event-routing.md), R2 [PRD-361](PRD-361-r2-cleared-dependency-notices-honor-current-recipients.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-024](../features/FEAT-024-inbox-and-delivery.md)
- **Related:** [PRD-050](PRD-050-team-mentions.md), [PRD-091](PRD-091-assignee-count.md), [PRD-303](PRD-303-threaded-feedback.md), [PRD-129](PRD-129-event-delivery.md), [PRD-130](PRD-130-inbox-state.md)

## Context
Preferences choose channels but cannot identify the intended audience. Multiple paths may reach the same person.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6325918957335-Notification-settings). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Route assignments to new assignees, mentions to named readers and eligible Team members, comments to thread participants and followers, status and due changes to followers and assignees, cleared blockers to dependent assignees and followers, reminders to recipients and invitations to the invited address or existing account. Apply access, actor exclusion and event preferences at send time. An unregistered invitee receives only an invitation email. Deduplicate by person, event and channel. Snooze delays Inbox display only.

## Consequences
A direct mention is independent of following.

## Acceptance criteria
- **Given** a reader follows and is mentioned via two Teams, **When** one event fires, **Then** at most one delivery per enabled channel arrives.
- **Given** a nonmember is invited, **When** routing runs, **Then** no private task text is sent.
- **Given** a queued reader loses access while snoozed, **When** delivery resumes, **Then** the item is withheld.
