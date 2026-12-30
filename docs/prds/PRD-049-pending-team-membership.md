# PRD-049: Team access starts only when the workspace invitation is accepted

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-044](PRD-044-invitation-lifetime.md), [PRD-045](PRD-045-invitation-acceptance.md), [PRD-047](PRD-047-team-administration.md), [PRD-048](PRD-048-team-membership.md), [PRD-050](PRD-050-team-mentions.md)

## Context
Managers can prepare a roster before a colleague joins. An outstanding invitation cannot establish access.

## Options offered and your choice
The user adopted [ClickUp team behavior](https://help.clickup.com/hc/en-us/articles/6326036524823-Use-Teams-in-your-organization) within the [workspace role and notification rules](../../ref/BUSINESS.md). Cancellation or expiry clears the pending membership. Assumed default, confirmed by the user in the summary.

## Decision
An invited person can be added to a team as pending. Membership activates only on successful acceptance of the workspace invitation. Cancellation or expiry removes the pending membership.

## Consequences
Pending participants receive no team access or team mention alerts.

## Acceptance criteria
- **Given** a pending participant, **When** they accept their valid workspace invitation, **Then** their team membership activates.
- **Given** an unaccepted invitation, **When** the team is mentioned, **Then** the invitee receives no team alert.
- **Given** a pending participant, **When** the invitation is cancelled, **Then** the pending team entry disappears.
- **Given** an unaccepted invitation, **When** its validity period ends, **Then** the team entry is removed and the expired invitation cannot activate it.
