# PRD-050: Team mentions notify only eligible members

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-048](PRD-048-team-membership.md), [PRD-049](PRD-049-pending-team-membership.md), [PRD-051](PRD-051-team-assignments.md), [PRD-052](PRD-052-team-removal.md)

## Context
A single mention should reach colleagues who can act on it. Private work must not be exposed in a notification.

## Options offered and your choice
The user adopted [ClickUp team behavior](https://help.clickup.com/hc/en-us/articles/6326036524823-Use-Teams-in-your-organization) within the [workspace role and notification rules](../../ref/BUSINESS.md). A mention grants no access. Assumed default, confirmed by the user in the summary.

## Decision
Users can mention a team in a task description or comment. Notifications go only to active team members who can access the item, subject to their notification preferences and excluding the actor. A mention grants no access.

## Consequences
A mention can have no eligible recipients. Notification delivery belongs to [FEAT-024](../features/FEAT-024-inbox-and-delivery.md).

## Acceptance criteria
- **Given** an accessible task and an opted-in teammate, **When** another user mentions the team in its description, **Then** the teammate is notified.
- **Given** a comment author on the mentioned team, **When** they mention that team, **Then** they receive no notification for their own action.
- **Given** a private task, **When** the team is mentioned in a comment, **Then** members without access get neither access nor an alert.
- **Given** a teammate who disabled mention alerts, **When** the team is mentioned, **Then** their preference is respected.
